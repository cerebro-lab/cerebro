const test=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const root=path.resolve(__dirname,'..');const els=new Map();
const fe=id=>({id,value:'',innerHTML:'',textContent:'',style:{},dataset:{},addEventListener(){},querySelectorAll:()=>[],appendChild(){},remove(){},focus(){},play:async()=>{},getContext:()=>({drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(16384)})})});
const store={};const ctx={console,document:{activeElement:null,getElementById:id=>els.get(id)||els.set(id,fe(id)).get(id),createElement:fe},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},window:{addEventListener(){},DeviceMotionEvent:null,DeviceOrientationEvent:null},navigator:{},fetch:async u=>{try{const d=fs.readFileSync(path.join(root,u.replace(/^\//,'')));return{ok:true,json:async()=>JSON.parse(d)}}catch{return{ok:false,json:async()=>({})}}},setTimeout,clearTimeout,Date,Math,JSON,Set,Map,Promise,URL,SpeechSynthesisUtterance:function(){}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'js/cerebro-legado.js'),'utf8'),ctx);
const diz=f=>vm.runInContext(`responderConversa(${JSON.stringify(f)})`,ctx);
test('raciocínio: consequência, relação, causa e conclusão da auditoria',async()=>{
  await diz('A vizinha vendeu a bicicleta azul ontem porque precisava de dinheiro.');
  assert.match(await diz('Se a bicicleta foi vendida, quem ficou sem bicicleta?'),/vizinha ficou sem a bicicleta/i);
  assert.match(await diz('O que a vizinha tem a ver com dinheiro?'),/precisava de dinheiro/i);
  await diz('A chuva molhou o telhado durante a madrugada.');
  assert.match(await diz('Por que o telhado ficou molhado?'),/chuva molhou o telhado/i);
  assert.match(await diz('Todo vendedor é comerciante. A vizinha é vendedora. Qual é a conclusão?'),/vizinha é comerciante/i);
});
test('raciocínio: combinações novas e desconhecimento sem inventar',async()=>{
  assert.match(await diz('A vizinha é comerciante?'),/^Sim\./);
  assert.match(await diz('Quem é comerciante?'),/vizinha/i);
  await diz('O Pedro comprou o carro do vizinho ontem.');
  assert.match(await diz('Quem ficou com o carro?'),/Pedro ficou com o carro/i);
  assert.match(await diz('O que o Pedro tem a ver com o carro?'),/comprou o carro/i);
  assert.match(await diz('O que a vizinha tem a ver com a lua?'),/lua|satélite|pessoa que mora perto|Não tem ligação/i);
});
test('raciocínio com conhecimento assimilado em situação nova',async()=>{
  await diz('ensina título');
  assert.match(await diz('Uso o título no início do meu vídeo para anunciar o assunto.'),/Assimilado/i);
  assert.match(await diz('O que título tem a ver com vídeo?'),/título/i);
  assert.match(await diz('Quem perdeu a bicicleta?'),/vizinha/i);
});
test('raciocínio é a primeira opção e antigos ficam de reserva',async()=>{
  assert.match(await diz('Quem perdeu a bicicleta?'),/vizinha/i);
  assert.match(await diz('O que é título?'),/nome colocado no início/i);
});
test('raciocínio usa o dicionário completo pra ligar conceitos',async()=>{
  assert.match(await diz('O que chuva tem a ver com água?'),/chuva|água/i);
});

test('treino: frases novas de assuntos diferentes',async()=>{
  assert.match(await diz('Bom dia, como vai?'),/Tudo bem/i);
  assert.doesNotMatch(await diz('Boa tarde, tudo bem?'),/sentido capta/i);
  assert.match(await diz('O que a árvore tem a ver com a sombra?'),/luz|corpo/i);
  await diz('A Maria emprestou o livro para a Ana ontem.');
  assert.match(await diz('Quem ficou com o livro?'),/Ana ficou com o livro/i);
  assert.match(await diz('Quem perdeu o livro?'),/Maria ficou sem o livro/i);
  assert.match(await diz('Todo metal conduz calor. O cobre é metal. Qual é a conclusão?'),/cobre conduz calor/i);
  assert.match(await diz('Corrige: nós vai amanhã.'),/nós vamos/i);
  assert.match(await diz('Corrige: ele chegou a duas horas atrás.'),/há/i);
  assert.match(await diz('O que são os quatro discursos?'),/poético/i);
  assert.doesNotMatch(await diz('O que são as doze camadas?'),/Agora usa/i);
  await diz('ensina paciência');
  assert.match(await diz('Paciência é esperar sem perder a calma quando a fila demora.'),/Assimilado/i);
});
test('sexo, feminino, masculino e gênero sem misturar',async()=>{
  assert.match(await diz('O que é sexo?'),/substantivo masculino/i);
  assert.match(await diz('O que é feminino?'),/sexo feminino/i);
  assert.match(await diz('O que é masculino?'),/sexo masculino/i);
  assert.match(await diz('O que é gênero?'),/gramática/i);
});
test('classificação: feminino/masculino adjetivo, homem/mulher/sexo substantivo',async()=>{
  assert.match(await diz('O que é homem?'),/sexo masculino/i);
  assert.match(await diz('O que é mulher?'),/sexo feminino/i);
});
test('etimologia: latim, outra língua, hipótese e sem evidência',async()=>{
  assert.match(await diz('Qual é a origem de excerto?'),/latim excerptu/i);
  assert.match(await diz('De onde vem pelúcia?'),/italiano peluzzo/i);
  assert.match(await diz('Qual é a etimologia de abdominal?'),/^Hipótese etimológica/i);
  assert.match(await diz('Qual é a origem de bode?'),/^Origem não determinada/i);
  assert.match(await diz('Qual é a origem de bacalhau?'),/\(1\).*\(2\)/s);
  assert.match(await diz('Qual é a etimologia de xablauzinho?'),/não invento/i);
});

test('auditoria etimológica: fila por língua, pendente, alternativas separadas', () => {
  const fs = require('node:fs');
  const grego = JSON.parse(fs.readFileSync(new URL('../auditoria/grego.json', `file://${__filename}`).pathname, 'utf8'));
  assert.ok(grego.length > 1000);
  assert.ok(grego.every(x => x.estado === 'pendente' && Array.isArray(x.fontes) && x.alternativa >= 1));
  const latim = JSON.parse(fs.readFileSync(new URL('../auditoria/latim.json', `file://${__filename}`).pathname, 'utf8'));
  assert.ok(latim.length > grego.length);
});

test('código de verdade: sensor decide e imagem é tratada', () => {
  const fs=require('node:fs'),vm=require('node:vm');
  const src=fs.readFileSync(new URL('../js/cerebro-legado.js',`file://${__filename}`).pathname,'utf8');
  const ctx={module:{exports:{}},console};vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('// --- Código de verdade')),ctx);
  const {decidirZonaSegura,nitidezPixels,contrastePixels}=ctx.module.exports;
  assert.equal(decidirZonaSegura(true).libera,false);
  assert.equal(decidirZonaSegura(false).libera,true);
  const px=new Uint8ClampedArray(3*3*4).fill(100);px[(1*3+1)*4]=200;
  const nit=nitidezPixels(px,3,3,1);
  assert.ok(nit[(1*3+1)*4]>200); // centro realçado
  const con=contrastePixels(new Uint8ClampedArray([200,200,200,255]),1.4);
  assert.ok(con[0]>200);
});

test('código de verdade: bloqueador decide domínio de anúncio no DNS', () => {
  const fs=require('node:fs'),vm=require('node:vm');
  const src=fs.readFileSync(new URL('../js/cerebro-legado.js',`file://${__filename}`).pathname,'utf8');
  const ctx={module:{exports:{}},console};vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('// --- Código de verdade')),ctx);
  const {decidirDominio,filtrarPedidos,normalizarDominio}=ctx.module.exports;
  assert.equal(normalizarDominio('https://www.Exemplo.com.br/pagina?x=1'),'exemplo.com.br');
  assert.equal(decidirDominio('ads.doubleclick.net').bloqueia,true); // subdomínio de anúncio barra
  assert.equal(decidirDominio('https://pagead2.googlesyndication.com/pagead/js').acao,'bloquear');
  assert.equal(decidirDominio('youtube.com').bloqueia,false); // domínio normal passa
  assert.equal(decidirDominio('naodoubleclick.net').bloqueia,false); // nome parecido não barra
  assert.equal(decidirDominio('ads.doubleclick.net',{liberado:['doubleclick.net']}).bloqueia,false); // liberado vence
  const lote=filtrarPedidos(['doubleclick.net','exemplo.com.br','ads.yahoo.com']);
  assert.deepEqual(lote.map(x=>x.bloqueia),[true,false,true]);
});

test('código de verdade: olhos tratam, voz prepara, vídeo planeja', async () => {
  const fs=require('node:fs'),vm=require('node:vm');
  const src=fs.readFileSync(new URL('../js/cerebro-legado.js',`file://${__filename}`).pathname,'utf8');
  const ctx={module:{exports:{}},console};vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('// --- Código de verdade')),ctx);
  const {analisarQuadro,tratarQuadro,prepararFala,planejarVideo}=ctx.module.exports;
  const liso=new Uint8ClampedArray(8*8*4).fill(120);
  assert.equal(analisarQuadro(liso,8,8).borrado,true);
  const tabuleiro=new Uint8ClampedArray(8*8*4);
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=(x+y)%2?230:30;const i=(y*8+x)*4;tabuleiro[i]=tabuleiro[i+1]=tabuleiro[i+2]=v;tabuleiro[i+3]=255;}
  assert.equal(analisarQuadro(tabuleiro,8,8).borrado,false);
  assert.equal(tratarQuadro(tabuleiro,8,8).tratou,false);
  const fala=prepararFala('Bom dia. Veja https://exemplo.com agora! Tudo certo?');
  assert.equal(fala.frases.length,3);assert.ok(!fala.frases.join(' ').includes('http'));
  const plano=planejarVideo([{texto:'Título'},{texto:'Nome colocado no início do vídeo para anunciar o assunto.'}]);
  assert.equal(plano.cenas.length,2);assert.ok(plano.duracaoTotal>=4);assert.equal(plano.cenas[1].inicio,plano.cenas[0].fim);
  assert.match(await diz('Faz um vídeo sobre título'),/Montando vídeo sobre título/i);
});
