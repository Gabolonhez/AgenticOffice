import { describe, expect, it } from 'vitest';
import { checkFile, DELIVERY_FILE_MAX_BYTES, fileType, insideKnownFolder, pathProblem } from './files';

describe('arquivos das entregas', () => {
  it('só tipos de ver e nada com cara de segredo', () => {
    expect(fileType('/a/b.PNG')).toEqual({ kind: 'image', type: 'image/png' });
    expect(fileType('/a/b.pdf')?.kind).toBe('pdf');
    expect(fileType('/a/b.json')).toBeUndefined();
    expect(pathProblem('/Users/a/p/relatorio.pdf')).toBeUndefined();
    for (const bad of ['/Users/a/.ssh/x.png', '/Users/a/p/.env.png', '/Users/a/p/secret-plan.pdf', '/Users/a/p/server.key', '/Users/a/.aws/c.txt', '/Users/a/.habblaud/remote-tls/ca.pdf', 'rel.png', '/a/../b.png', '/a/b.sh', '/a/id_ed25519']) {
      expect(pathProblem(bad), bad).toBeDefined();
    }
  });

  it('caminhos do Windows: aceita C:\\ e C:/; recusa segredo, rede, fluxo escondido e ..', () => {
    expect(pathProblem('D:\\Projects\\loja\\print.png')).toBeUndefined();
    expect(pathProblem('d:/Projects/loja/print.png')).toBeUndefined();
    for (const bad of ['C:\\Users\\a\\.ssh\\x.png', 'C:\\Users\\a\\p\\.env.png', 'C:\\Users\\a\\AppData\\Roaming\\x\\hist.txt', 'C:\\p\\..\\x.png', 'C:x.png', 'C:\\p\\a.txt:b.png', '\\\\servidor\\p\\x.png', '//servidor/p/x.png', '\\\\?\\C:\\p\\x.png', '/Users/a\\.ssh\\x.png']) {
      expect(pathProblem(bad), bad).toBeDefined();
    }
    const fs = (real: string) => ({ realpath: () => real, stat: () => ({ isFile: () => true, size: 10 }) });
    expect(checkFile('C:\\p\\x.png', fs('C:\\p\\x.png'))).toEqual({ path: 'C:\\p\\x.png', size: 10 });
    expect(checkFile('C:\\p\\x.png', fs('C:\\Users\\a\\.ssh\\x.png'))).toEqual({ error: 'arquivo protegido' });
    expect(checkFile('Z:\\p\\x.png', fs('\\\\servidor\\p\\x.png'))).toHaveProperty('error');
  });

  it('insideKnownFolder no Windows', () => {
    const opts = { accountDirs: ['/h/.claude'], roots: ['C:\\Users\\ana\\AppData\\Local\\Temp'], exists: (p: string) => p.replace(/\\/g, '/') === '/h/.claude/projects/D--Projects-loja' };
    expect(insideKnownFolder('D:\\Projects\\loja\\docs\\a.png', opts)).toBe(true);
    expect(insideKnownFolder('c:\\users\\ana\\appdata\\local\\temp\\x\\a.png', opts)).toBe(true);
    expect(insideKnownFolder('D:\\Projects\\outra\\a.png', opts)).toBe(false);
    expect(insideKnownFolder('C:\\Users\\ana\\AppData\\Local\\Temp2\\a.png', opts)).toBe(false);
  });

  it('checkFile: confere o caminho real (link para segredo cai), tamanho e tipo', () => {
    const fs = (real: string, size = 10, file = true) => ({ realpath: () => real, stat: () => ({ isFile: () => file, size }) });
    expect(checkFile('/Users/a/p/x.png', fs('/Users/a/p/x.png'))).toEqual({ path: '/Users/a/p/x.png', size: 10 });
    expect(checkFile('/Users/a/p/x.png', fs('/Users/a/.ssh/x.png'))).toEqual({ error: 'arquivo protegido' });
    expect(checkFile('/Users/a/p/x.png', fs('/Users/a/p/x.png', DELIVERY_FILE_MAX_BYTES + 1))).toHaveProperty('error');
    expect(checkFile('/Users/a/p/x.png', fs('/Users/a/p/x.png', 1, false))).toEqual({ error: 'não é um arquivo' });
    expect(checkFile('/nao/existe.png')).toEqual({ error: 'arquivo não encontrado' });
  });

  it('insideKnownFolder: só pastas de projeto que alguma conta conhece, as temporárias e os anexos', () => {
    const known = new Set(['/h/.claude/projects/-Users-ana-loja', '/h/.claude-2/projects/-Users-ana-x-y']);
    const opts = { accountDirs: ['/h/.claude', '/h/.claude-2'], roots: ['/tmp', '/h/.habblaud/attachments'], exists: (p: string) => known.has(p.replace(/\\/g, '/')) };
    expect(insideKnownFolder('/Users/ana/loja/docs/print.png', opts)).toBe(true);
    expect(insideKnownFolder('/Users/ana/x-y/a.pdf', opts)).toBe(true);
    expect(insideKnownFolder('/tmp/claude/scratch/tela.png', opts)).toBe(true);
    expect(insideKnownFolder('/h/.habblaud/attachments/20261013-ab/foto.jpg', opts)).toBe(true);
    // Fora dos projetos: o resto da pasta pessoal, outra pasta de projeto que ninguém usou e o próprio "/Users".
    expect(insideKnownFolder('/Users/ana/Documents/extrato.pdf', opts)).toBe(false);
    expect(insideKnownFolder('/Users/ana/lojas/a.png', opts)).toBe(false);
    expect(insideKnownFolder('/tmpx/a.png', opts)).toBe(false);
  });
});
