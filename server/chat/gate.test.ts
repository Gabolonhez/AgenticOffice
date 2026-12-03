import { describe, expect, it } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CHECK_TAIL_MAX, failureOutput, fixable, fixRequest, gatePassed, gateReport, gateVerified, listShots, missingProgram, REPORT_COMMITS_MAX, parseReview, refineArgs, refinerFor, REPORT_MAX, reviewerFor, runChecks, runQa } from './gate';

const cwd = process.cwd();

describe('portão: checagens', () => {
  it('código diferente de 0 reprova; 0 aprova; a saída vem mascarada', async () => {
    expect(await runChecks('node -e "process.exit(1)"', cwd)).toMatchObject({ ok: false });
    const pass = await runChecks(`node -e "console.log(['sk','ant','api03',String('a').repeat(40)].join('-')); console.log('fim')"`, cwd);
    expect(pass.ok).toBe(true);
    expect(pass.tail).toContain('fim');
    expect(pass.tail).not.toContain('aaaaaaaaaaaaaaaaaaaa');
  });

  it('falhou com saída longa: o erro do começo vai junto com o fim; nome de teste que passou não conta como erro', () => {
    const ok = Array.from({ length: 200 }, (_, i) => `✓ mostra Error ${i}`).join('\n');
    const out = failureOutput(`FAIL soma.test.ts\nAssertionError: expected 1 to be 2\n\n${ok}\nfim da saída`);
    expect(out.startsWith('FAIL soma.test.ts\nAssertionError: expected 1 to be 2\n[...]\n')).toBe(true);
    expect(out.endsWith('fim da saída')).toBe(true);
    expect(failureOutput('curta')).toBe('curta');
    expect(failureOutput('x\n'.repeat(5000))).toHaveLength(CHECK_TAIL_MAX);
  });

  it('programa do vboards.check que não existe: marca missing, não volta ao agente e o relatório avisa', async () => {
    const r = await runChecks('hb-nao-existe --x', cwd);
    expect(r).toMatchObject({ ok: false, missing: 'hb-nao-existe' });
    expect(fixable(r, undefined)).toBe(false);
    expect(gatePassed(r, undefined)).toBe(false);
    expect(gateReport({ branch: 'b', checks: r })).toContain('Falta instalar "hb-nao-existe"');
    // Com problema da revisão, volta só a revisão.
    const review = { ok: false, findings: 'PROBLEMAS', by: 'codex' };
    expect(fixable(r, review)).toBe(true);
    expect(fixRequest(r, review)).not.toContain('Checagens falharam');
    expect(fixable({ ok: false, tail: 'x' }, undefined)).toBe(true);
  });

  it('missingProgram: avisos do sh e do Windows em outras línguas; programa de dentro de um script volta ao agente', () => {
    expect(missingProgram('pnpm test', 127, 'sh: 1: pnpm: not found')).toBe('pnpm');
    expect(missingProgram('pnpm test', 127, '/bin/sh: pnpm: command not found')).toBe('pnpm');
    expect(missingProgram('pnpm test', 1, "'pnpm' n�o � reconhecido como um comando interno")).toBe('pnpm');
    expect(missingProgram('npm test', 1, "'vitest' is not recognized as an internal or external command,")).toBeUndefined();
    expect(missingProgram('npm test', 2, "'npm' is not recognized")).toBeUndefined();
  });

  it('passou do prazo: reprova', async () => {
    expect(await runChecks('node -e "setTimeout(() => {}, 20000)"', cwd, 300)).toMatchObject({ ok: false });
  }, 15_000);
});

describe('portão: QA visual', () => {
  const dir = () => join(mkdtempSync(join(tmpdir(), 'hb-qa-')), 'out');
  it('o comando recebe HABBLAUD_QA_DIR e os PNGs viram capturas (até o limite, só .png)', async () => {
    const d = dir();
    const script = "const fs=require('fs'),p=require('path');const d=process.env.HABBLAUD_QA_DIR;for(const n of ['b.png','a.png','c.png','nota.txt'])fs.writeFileSync(p.join(d,n),'x')";
    const r = await runQa(`node -e "${script}"`, cwd, d);
    expect(r.ok).toBe(true);
    expect(r.shots).toEqual(['a.png', 'b.png', 'c.png']);
    expect(listShots(d, 2)).toEqual(['a.png', 'b.png']);
  });

  it('falha não reprova: o relatório só avisa, e o portão segue passando', async () => {
    const r = await runQa('node -e "process.exit(2)"', cwd, dir());
    expect(r.ok).toBe(false);
    expect(gatePassed({ ok: true, tail: '' }, undefined)).toBe(true);
    expect(gateReport({ branch: 'b', checks: { ok: true, tail: '' }, qa: r })).toContain('QA visual: FALHOU');
    expect(gateReport({ branch: 'b', qa: { ok: true, tail: '', shots: ['a.png'] } })).toContain('QA visual: 1 captura');
  });

  it('passada nova limpa as capturas antigas', async () => {
    const d = dir();
    await runQa('node -e "1"', cwd, d);
    writeFileSync(join(d, 'velha.png'), 'x');
    expect((await runQa('node -e "1"', cwd, d)).shots).toEqual([]);
  });
});

describe('portão: revisão e relatório', () => {
  it('primeira linha OK passa; PROBLEMAS (ou nada) reprova; revisão indisponível não reprova', () => {
    expect(parseReview('OK\n- nada').ok).toBe(true);
    expect(parseReview('**OK**').ok).toBe(true);
    expect(parseReview('PROBLEMAS\n- a.ts: quebra o login').ok).toBe(false);
    expect(parseReview('').ok).toBe(false);
    expect(gatePassed({ ok: true, tail: '' }, { error: 'sem rede', by: 'claude' })).toBe(true);
    expect(gatePassed({ ok: false, tail: '' }, undefined)).toBe(false);
    expect(gatePassed(undefined, { ok: false, findings: 'PROBLEMAS', by: 'codex' })).toBe(false);
  });

  it('gateVerified (o que a subida sem PIN exige): check configurado e ok E revisão OK; sem check ou revisor com erro, não', () => {
    const ok = { ok: true, tail: '' };
    const review = { ok: true, findings: 'OK', by: 'claude' };
    expect(gateVerified(ok, review)).toBe(true);
    expect(gateVerified(undefined, review)).toBe(false); // sem vboards.check
    expect(gateVerified(ok, { error: 'sem rede', by: 'claude' })).toBe(false); // revisor com erro
    expect(gateVerified(ok, undefined)).toBe(false); // sem revisão
    expect(gateVerified({ ok: false, tail: '' }, review)).toBe(false);
    expect(gateVerified(ok, { ok: false, findings: 'PROBLEMAS', by: 'codex' })).toBe(false);
  });

  it('relatório: branch, checagens, revisão e resumo, cortado em REPORT_MAX', () => {
    const r = gateReport({ branch: 'agentic/lista-1', checks: { ok: false, tail: 'x'.repeat(5000) }, review: { ok: false, findings: 'PROBLEMAS\n- a.ts', by: 'claude/sonnet' }, summary: 'y'.repeat(5000), retried: true, missing: ['falta.env'] });
    expect(r).toContain('falta.env');
    expect(r.length).toBeLessThanOrEqual(REPORT_MAX);
    expect(r).toContain('agentic/lista-1');
    expect(r).toContain('FALHARAM');
    expect(r).toContain('PROBLEMAS');
    expect(r.endsWith('…')).toBe(true);
  });

  it('relatório: custo do agente e commits (SHA curto + mensagem), com corte na lista', () => {
    const r = gateReport({ branch: 'b', checks: { ok: true, tail: '' }, usd: 0.756, commits: ['abc1234 feat: botão novo', 'def5678 fix: cor'] });
    expect(r).toContain('Custo do agente: US$ 0.76.');
    expect(r).toContain('- abc1234 feat: botão novo');
    expect(r).toContain('- def5678 fix: cor');
    expect(gateReport({ branch: 'b', commits: [] })).toContain('Commits: nenhum');
    const many = gateReport({ branch: 'b', commits: Array.from({ length: REPORT_COMMITS_MAX + 3 }, (_, i) => `sha${i} c${i}`) });
    expect(many).toContain('(e mais 3)');
    expect(many).not.toContain(`sha${REPORT_COMMITS_MAX} `);
    // Sem os dados (lista antiga, sem a função): nada de linha de custo/commits.
    expect(gateReport({ branch: 'b' })).not.toMatch(/Custo|Commits/);
  });

  it('revisor por provedor; sem a CLI do codex/agy cai no claude e diz no relatório', () => {
    const bin = { file: 'x', prefix: [] };
    expect(reviewerFor({ reviewer: 'codex', reviewerModel: 'gpt-5' }, cwd, () => bin).by).toBe('codex/gpt-5');
    expect(reviewerFor({ reviewer: 'antigravity' }, cwd, () => bin).by).toBe('agy');
    expect(reviewerFor({ reviewer: 'claude', reviewerModel: 'opus' }, cwd, () => bin).by).toBe('claude/opus');
    expect(reviewerFor({ reviewer: 'codex' }, cwd, (p) => (p === 'claude' ? bin : undefined)).by).toMatch(/^claude\/sonnet .*codex/);
  });
});

describe('Refinar: rodada só de leitura por provedor', () => {
  it('claude só com Read/Grep/Glob e o orçamento; codex read-only; agy em plan; sem a CLI cai no claude', () => {
    const claude = refineArgs('claude', 1.5, 'pedido');
    expect(claude).toEqual(expect.arrayContaining(['--tools', 'Read,Grep,Glob', '--strict-mcp-config', '--max-budget-usd', '1.5']));
    expect(claude.join(' ')).not.toMatch(/bypassPermissions|pedido/);
    expect(refineArgs('codex', 1, 'pedido')).toEqual(expect.arrayContaining(['exec', '--sandbox', 'read-only', '-']));
    expect(refineArgs('antigravity', 1, 'pedido')).toEqual(expect.arrayContaining(['--mode', 'plan', '--print=pedido']));
    expect(refineArgs('antigravity', 1, 'x').join(' ')).not.toContain('dangerously');
    // Pesquisa (vboards_research): sem --allowedTools o -p nega WebSearch/WebFetch e a pesquisa roda sem web.
    const web = refineArgs('claude', 1, 'p', true);
    expect(web.slice(web.indexOf('--tools'), web.indexOf('--tools') + 4)).toEqual(['--tools', 'WebSearch,WebFetch', '--allowedTools', 'WebSearch,WebFetch']);
    // Produto com vários repos: os outros entram como leitura extra, e o variádico termina antes da próxima opção.
    const extra = refineArgs('claude', 1, 'p', false, ['/p/app', '/p/web']);
    expect(extra.slice(extra.indexOf('--add-dir'), extra.indexOf('--add-dir') + 4)).toEqual(['--add-dir', '/p/app', '/p/web', '--strict-mcp-config']);
    expect(refineArgs('claude', 1, 'p')).not.toContain('--add-dir');
    const bin = { file: 'x', prefix: [] };
    expect(refinerFor('codex', cwd, 1, () => bin).by).toBe('codex');
    expect(refinerFor('antigravity', cwd, 1, () => bin).by).toBe('agy');
    expect(refinerFor('antigravity', cwd, 1, (p) => (p === 'claude' ? bin : undefined)).by).toMatch(/^claude .*agy/);
  });

  it('sem nenhuma CLI: falha com motivo (vira failed no VBoards)', async () => {
    await expect(refinerFor('claude', cwd, 1, () => undefined).run('x')).rejects.toThrow(/Claude Code/);
  });
});
