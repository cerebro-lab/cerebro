const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const elements = new Map();
function fakeElement(id = '') {
  return {
    id, value: '', innerHTML: '', textContent: '', style: {}, dataset: {},
    disabled: false, addEventListener() {}, querySelectorAll() { return []; },
    appendChild() {}, remove() {}, focus() {}, play: async () => {},
    getContext() { return { drawImage() {}, getImageData() { return { data: new Uint8ClampedArray(64 * 64 * 4) }; } }; }
  };
}
const document = {
  activeElement: null,
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, fakeElement(id));
    return elements.get(id);
  },
  createElement(tag) { return fakeElement(tag); }
};
const localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
const context = {
  console, document, localStorage,
  window: { addEventListener() {}, DeviceMotionEvent: null, DeviceOrientationEvent: null },
  navigator: {}, fetch: async () => ({ ok: false, json: async () => ({}) }),
  setTimeout, clearTimeout, Date, Math, JSON, Set, Map, Promise, URL,
  SpeechSynthesisUtterance: function SpeechSynthesisUtterance() {}
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'js/cerebro-legado.js'), 'utf8'), context, {
  filename: 'js/cerebro-legado.js'
});
function run(expression) { return vm.runInContext(expression, context); }

const dictionaryFiles = fs.readdirSync(path.join(root, 'dic')).filter(f => f.endsWith('.json'));
const dictionaryEntries = dictionaryFiles.reduce((sum, file) => {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'dic', file), 'utf8'));
  return sum + Object.keys(data).length;
}, 0);

test('base do dicionário contém 75.965 verbetes', () => {
  assert.equal(dictionaryEntries, 75965);
});

test('arquivos do dicionário são JSON válidos e têm objetos como raiz', () => {
  assert.ok(dictionaryFiles.length >= 20);
  for (const file of dictionaryFiles) {
    const data = JSON.parse(fs.readFileSync(path.join(root, 'dic', file), 'utf8'));
    assert.ok(data && typeof data === 'object' && !Array.isArray(data), file);
  }
});

test('classificação reconhece palavras conhecidas e verbos', () => {
  assert.equal(run('classificar("cachorro").classe'), 'substantivo');
  assert.equal(run('classificar("falar").classe'), 'verbo');
  assert.equal(run('classificar("rapidamente").classe'), 'advérbio?');
});

test('base filosófica contém conceitos centrais', () => {
  assert.equal(run('typeof FILOSOFIA["essência"]'), 'string');
  assert.equal(run('typeof FILOSOFIA["quatro discursos"]'), 'string');
  assert.equal(run('typeof TEORIAS["platão e aristóteles"].conceito'), 'string');
});

test('reconhecimento de teoria identifica Platão e Aristóteles', () => {
  assert.deepEqual(Array.from(run('teoriasNaFrase("explique platão e aristóteles")')), ['platão e aristóteles']);
});

test('análise de redação mede frases e palavras sem lançar erro', () => {
  const result = run('analisarRedacao("A educação é importante. Ela permite aprender.")');
  assert.equal(result.frases, 2);
  assert.ok(result.palavras >= 7);
});

test('análise de concordância detecta divergência de número', () => {
  const result = run('checarConcordancia(["os","menino","corre"],[{palavra:"os",classe:"artigo"},{palavra:"menino",classe:"substantivo"},{palavra:"corre",classe:"verbo"}])');
  assert.equal(result.tipo, 'alerta');
});

test('separação de orações retorna estrutura para uma frase composta', () => {
  const result = run('separarOracoes("João comprou pão e Maria preparou café.")');
  assert.ok(Array.isArray(result));
  assert.ok(result.length >= 1);
  assert.ok(result[0].palavras.includes('comprou'));
});

test('carregamento de dicionário não marca uma letra quando a rede falha', async () => {
  const loaded = await run('carregarDic("a")');
  assert.equal(loaded, undefined);
  assert.equal(run('letrasCarregadas.has("a")'), false);
});

test('carregamento bem-sucedido registra a letra e disponibiliza os verbetes', async () => {
  context.fetch = async (url) => ({
    ok: true,
    json: async () => JSON.parse(fs.readFileSync(path.join(root, url), 'utf8'))
  });
  await run('carregarDic("a")');
  assert.equal(run('letrasCarregadas.has("a")'), true);
  assert.equal(run('Array.isArray(DICIONARIO_WIKI["alguém"])'), true);
});

test('falha permite nova tentativa sem estado residual', async () => {
  let calls = 0;
  context.fetch = async (url) => {
    calls++;
    if (calls === 1) return { ok: false, json: async () => ({}) };
    return { ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(root, url), 'utf8')) };
  };
  await run('carregarDic("b")');
  assert.equal(run('letrasCarregadas.has("b")'), false);
  await run('carregarDic("b")');
  assert.equal(run('letrasCarregadas.has("b")'), true);
  assert.equal(calls, 2);
});

test('chamadas simultâneas para a mesma letra compartilham um carregamento', async () => {
  let calls = 0;
  context.fetch = async (url) => {
    calls++;
    await new Promise(resolve => setTimeout(resolve, 5));
    return { ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(root, url), 'utf8')) };
  };
  await run('Promise.all([carregarDic("c"), carregarDic("c"), carregarDic("c")])');
  assert.equal(calls, 1);
  assert.equal(run('letrasCarregadas.has("c")'), true);
});
