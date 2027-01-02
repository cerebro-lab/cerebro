
const CLASSES={
"artigo":"o a os as um uma uns umas",
"preposição":"de em para com por sem até entre sobre após contra desde perante",
"contração":"do da dos das no na nos nas ao à aos às pelo pela pelos pelas num numa dele dela deles delas neste nesta nisto naquele naquela naquilo",
"conjunção":"e mas ou que se quando porque como nem porém contudo portanto logo pois embora conforme",
"pronome":"eu tu ele ela nós vós eles elas você vocês me te nos vos lhe lhes meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas este esta estes estas isto esse essa esses essas isso aquele aquela aqueles aquelas aquilo quem qual quais quanto quanta tudo nada alguém ninguém cada outro outra mesmo mesma qualquer",
"advérbio":"não já também só muito mais menos bem mal hoje ontem amanhã agora depois antes aqui ali lá onde assim talvez sempre nunca ainda cedo tarde",
"numeral":"dois duas três quatro cinco seis sete oito nove dez primeiro primeira segundo segunda metade dobro ambos ambas",
"interjeição":"ah opa nossa olá ei ufa eita"};
const VERBOS={};
const irregulares={
"ser":"sou és é somos são era foi foste foram seja fosse fosses fossem sendo sido",
"ler":"leio lês lê lemos leem lia leu leram leia lendo lido",
"estar":"estou estás está estamos estão estava esteve estiveram esteja estando estado",
"ter":"tenho tens tem temos têm tinha teve tiveram tenha tendo tido",
"haver":"há havia houve havendo havido",
"fazer":"faço fazes faz fazemos fazem fazia fez fizeram faça fazendo feito",
"poder":"posso podes pode podemos podem podia pôde puderam possa podendo podido",
"dizer":"digo dizes diz dizemos dizem dizia disse disseram diga dizendo dito",
"ir":"vou vais vai vamos vão ia fui foram vá indo ido",
"ver":"vejo vês vê vemos veem via viu viram veja vendo visto",
"dar":"dou dás dá damos dão dava deu deram dê dando dado",
"saber":"sei sabes sabe sabemos sabem sabia soube souberam saiba sabendo sabido",
"querer":"quero queres quer queremos querem queria quis quiseram queira querendo querido",
"vir":"venho vens vem vimos vêm vinha veio vieram venha vindo",
"sair":"saio sais sai saímos saem saía saiu saíram saia saindo saído",
"pedir":"peço pedes pede pedimos pedem pedia pediu pediram peça pedindo pedido",
"sentir":"sinto sentes sente sentimos sentem sentia sentiu sentiram sinta sentindo sentido",
"trazer":"trago trazes traz trazemos trazem trazia trouxe trouxeram traga trazendo trazido",
"ouvir":"ouço ouves ouve ouvimos ouvem ouvia ouviu ouviram ouça ouvindo ouvido",
"pôr":"ponho pões põe pomos põem punha pôs puseram ponha pondo posto",
"cair":"caio cais cai caímos caem caía caiu caíram caindo caído",
"subir":"subo sobes sobe subimos sobem subia subiu subiram subindo subido",
"descer":"desço desces desce descemos descem descia desceu desceram descendo descido",
"dormir":"durmo dormes dorme dormimos dormem dormia dormiu dormiram dormindo dormido",
"morrer":"morro morres morre morremos morrem morria morreu morreram morrendo morto",
"nascer":"nasço nasces nasce nascemos nascem nascia nasceu nasceram nascendo nascido",
"andar":"ando andas anda andamos andam andava andou andaram andando andado"};
const regulares="ficar falar pensar conhecer olhar voltar viver perder receber tirar conseguir começar mostrar reconhecer entender criar abrir lembrar explicar decidir descobrir construir ganhar esperar formar fechar responder trabalhar usar continuar mudar manter procurar levar pagar comprar vender chegar passar dever parecer deixar seguir encontrar chamar tornar sair tocar correr estudar lançar produzir buscar considerar representar enfrentar perguntar crescer aumentar surgir cumprir publicar desenvolver apoiar captar sentar cobrar comer beber gostar precisar custar escrever ajudar ensinar visitar amar colocar funcionar entrar terminar acabar diminuir andar guardar vender comprar abrir fechar usar criar construir produzir publicar desenvolver apoiar enfrentar representar considerar entender reconhecer lembrar explicar perguntar responder mostrar formar mudar manter ganhar perder receber conseguir começar encontrar seguir esperar procurar levar chamar conhecer olhar voltar viver ficar falar pensar trabalhar estudar tocar correr lançar buscar cumprir aumentar surgir crescer sentar captar".split(" ");
const FORMAS_VERBO={};
function registrarForma(forma,pessoa){if(!pessoa)return;if(!FORMAS_VERBO[forma])FORMAS_VERBO[forma]=new Set();for(const p of pessoa.split(","))FORMAS_VERBO[forma].add(p);}
const PESSOA_IRREGULAR={"sou":"1s","és":"2s","é":"3s","somos":"1p","são":"3p","era":"1s,3s","foi":"3s","foste":"2s","foram":"3p","fosse":"1s,3s","fosses":"2s","fossem":"3p","leio":"1s","lês":"2s","lê":"3s","lemos":"1p","leem":"3p","lia":"1s,3s","leu":"3s","leram":"3p","estou":"1s","estás":"2s","está":"3s","estamos":"1p","estão":"3p","estava":"1s,3s","esteve":"3s","estiveram":"3p","tenho":"1s","tens":"2s","tem":"3s","temos":"1p","têm":"3p","tinha":"1s,3s","teve":"3s","tiveram":"3p","há":"3s","faço":"1s","fazes":"2s","faz":"3s","fazemos":"1p","fazem":"3p","fazia":"1s,3s","fez":"3s","fizeram":"3p","posso":"1s","podes":"2s","pode":"3s","podemos":"1p","podem":"3p","podia":"1s,3s","pôde":"3s","puderam":"3p","digo":"1s","dizes":"2s","diz":"3s","dizemos":"1p","dizem":"3p","dizia":"1s,3s","disse":"1s,3s","disseram":"3p","vou":"1s","vais":"2s","vai":"3s","vamos":"1p","vão":"3p","ia":"1s,3s","fui":"1s","vejo":"1s","vês":"2s","vê":"3s","vemos":"1p","veem":"3p","via":"1s,3s","viu":"3s","viram":"3p","dou":"1s","dás":"2s","dá":"3s","damos":"1p","dão":"3p","dava":"1s,3s","deu":"3s","deram":"3p","sei":"1s","sabes":"2s","sabe":"3s","sabemos":"1p","sabem":"3p","sabia":"1s,3s","soube":"1s,3s","souberam":"3p","quero":"1s","queres":"2s","quer":"3s","queremos":"1p","querem":"3p","queria":"1s,3s","quis":"1s,3s","quiseram":"3p","venho":"1s","vens":"2s","vem":"3s","vimos":"1p","vêm":"3p","vinha":"1s,3s","veio":"3s","vieram":"3p","saio":"1s","sais":"2s","sai":"3s","saímos":"1p","saem":"3p","saía":"1s,3s","saiu":"3s","saíram":"3p","peço":"1s","pedes":"2s","pede":"3s","pedimos":"1p","pedem":"3p","pedia":"1s,3s","pediu":"3s","pediram":"3p","sinto":"1s","sentes":"2s","sente":"3s","sentimos":"1p","sentem":"3p","sentia":"1s,3s","sentiu":"3s","sentiram":"3p","trago":"1s","trazes":"2s","traz":"3s","trazemos":"1p","trazem":"3p","trazia":"1s,3s","trouxe":"1s,3s","trouxeram":"3p","ouço":"1s","ouves":"2s","ouve":"3s","ouvimos":"1p","ouvem":"3p","ouvia":"1s,3s","ouviu":"3s","ouviram":"3p","ponho":"1s","pões":"2s","põe":"3s","pomos":"1p","põem":"3p","punha":"1s,3s","pôs":"3s","puseram":"3p"};
for(const[inf,formas]of Object.entries(irregulares)){VERBOS[inf]=inf;for(const f of formas.split(" ")){VERBOS[f]=inf;registrarForma(f,PESSOA_IRREGULAR[f]);}}
for(const inf of regulares){
  VERBOS[inf]=inf;
  const r=inf.slice(0,-2), term=inf.slice(-2);
  let formas=[];
  if(term==="ar")formas=[[r+"o","1s"],[r+"as","2s"],[r+"a","3s"],[r+"amos","1p"],[r+"ais","2p"],[r+"am","3p"],[r+"ava","1s,3s"],[r+"avas","2s"],[r+"ávamos","1p"],[r+"avam","3p"],[r+"ei","1s"],[r+"aste","2s"],[r+"ou","3s"],[r+"astes","2p"],[r+"aram","3p"],[r+"arei","1s"],[r+"arás","2s"],[r+"ará","3s"],[r+"aremos","1p"],[r+"arão","3p"],[r+"e","1s,3s"],[r+"es","2s"],[r+"emos","1p"],[r+"em","3p"],[r+"ando",""],[r+"ado",""]];
  if(term==="er")formas=[[r+"o","1s"],[r+"es","2s"],[r+"e","3s"],[r+"emos","1p"],[r+"eis","2p"],[r+"em","3p"],[r+"ia","1s,3s"],[r+"ias","2s"],[r+"íamos","1p"],[r+"iam","3p"],[r+"i","1s"],[r+"este","2s"],[r+"eu","3s"],[r+"estes","2p"],[r+"eram","3p"],[r+"erei","1s"],[r+"erás","2s"],[r+"erá","3s"],[r+"eremos","1p"],[r+"erão","3p"],[r+"a","1s,3s"],[r+"as","2s"],[r+"amos","1p"],[r+"am","3p"],[r+"endo",""],[r+"ido",""]];
  if(term==="ir")formas=[[r+"o","1s"],[r+"es","2s"],[r+"e","3s"],[r+"imos","1p"],[r+"is","2p"],[r+"em","3p"],[r+"ia","1s,3s"],[r+"ias","2s"],[r+"íamos","1p"],[r+"iam","3p"],[r+"i","1s"],[r+"iste","2s"],[r+"iu","3s"],[r+"istes","2p"],[r+"iram","3p"],[r+"irei","1s"],[r+"irás","2s"],[r+"irá","3s"],[r+"iremos","1p"],[r+"irão","3p"],[r+"a","1s,3s"],[r+"as","2s"],[r+"amos","1p"],[r+"am","3p"],[r+"indo",""],[r+"ido",""]];
  for(const[f,pessoa]of formas){if(!VERBOS[f])VERBOS[f]=inf;registrarForma(f,pessoa);}
}
const SUBSTANTIVOS=new Set("ano dia vez casa coisa homem mulher vida tempo mundo parte forma pessoa trabalho preço produto cliente dinheiro link canal cidade país empresa grupo nome caso ponto direito fato estado sistema história momento lugar problema questão serviço exemplo relação sentido palavra ideia verdade essência corpo mão olho voz ouvido cérebro gramática dicionário inteligência alma razão memória experiência natureza cadeira fiado banco manga capital vídeo filme foto imagem tv televisão conta cartão fatura praça parque madeira fruta suco camisa roupa braço juros passo lugar porta janela cachorro gato cavalo loja escola hospital aluno professor".split(" "));
const ADJETIVOS=new Set("grande pequeno novo velho bom mau certo errado último próprio geral público livre forte fraco alto baixo quente frio cheio vazio pronto capaz perfeito eterno material sensível inteligível humano doce".split(" "));
let DICIONARIO_WIKI={};
const letrasCarregadas=new Set();
function significadoContexto(alvo,contexto){
  const c=semAcento((contexto||"").toLowerCase());
  const tem=(...ws)=>ws.some(w=>c.includes(w));
  if(alvo==="banco"){
    if(tem("fatura","conta","dinheiro","cartao","pagamento","emprestimo"))return "instituição financeira";
    if(tem("praca","parque","sentar","assento","jardim"))return "assento comprido para sentar";
  }
  if(alvo==="manga"){
    if(tem("camisa","roupa","vestido","blusa"))return "parte da roupa que cobre o braço";
    if(tem("doce","comer","fruta","suco"))return "fruta";
  }
  if(alvo==="capital"){
    if(tem("dinheiro","investir","empresa","negocio"))return "dinheiro usado num negócio";
    if(tem("cidade","pais","estado","governo"))return "cidade sede do governo";
  }
  return null;
}
const CONCEITOS_COMUNS={"casa": "construção que serve de moradia", "tempo": "sucessão dos momentos, passado, presente e futuro", "vida": "existência do ser vivo, do nascimento à morte", "homem": "pessoa adulta do sexo masculino; também a humanidade", "mulher": "pessoa adulta do sexo feminino", "sexo": "substantivo masculino", "feminino": "do sexo feminino; na gramática, gênero das palavras que se dizem com a", "masculino": "do sexo masculino; na gramática, gênero das palavras que se dizem com o", "gênero": "na gramática, masculino ou feminino das palavras; também espécie, classe de coisas da mesma natureza", "criança": "pessoa na infância", "pessoa": "indivíduo humano consciente de si", "gente": "pessoas", "coisa": "tudo o que existe ou pode ser pensado", "dia": "período de luz entre a manhã e a noite; também 24 horas", "noite": "período sem luz do sol", "ano": "período de 12 meses, volta da Terra ao redor do Sol", "deus": "criador de tudo, Logos divino", "morte": "fim da vida do corpo", "mente": "capacidade de pensar, conhecer e decidir", "coração": "órgão que bombeia o sangue; também centro dos afetos", "cabeça": "parte do corpo onde ficam cérebro e rosto", "boca": "abertura por onde se come e se fala", "pé": "extremidade da perna, apoio do corpo e equilíbrio", "água": "líquido essencial à vida, H2O", "fogo": "combustão que produz luz e calor", "terra": "solo; também o planeta onde vivemos", "ar": "gás que respiramos e envolve a Terra", "sol": "estrela central do sistema solar, fonte de luz e calor", "lua": "satélite natural da Terra", "céu": "espaço acima de nós; também morada de Deus", "mar": "grande massa de água salgada", "rio": "curso de água doce que corre para o mar ou lago", "árvore": "planta grande de tronco e folhas", "animal": "ser vivo que sente e se move, não é planta nem pessoa", "cachorro": "animal doméstico, parente do lobo, companheiro do homem", "gato": "animal doméstico pequeno, de garras e bigodes", "cavalo": "animal quadrúpede usado para montar e carregar", "peixe": "animal aquático com nadadeiras e guelras", "pão": "alimento de farinha fermentada e assada", "leite": "líquido branco das fêmeas mamíferas, alimento", "carne": "tecido muscular; alimento de animal", "fruta": "parte comestível e geralmente doce da planta", "livro": "folhas com texto, guardadas juntas; obra escrita", "língua": "órgão da boca e da fala; também o idioma de um povo", "nome": "palavra que designa pessoa, coisa ou lugar", "cidade": "aglomeração de casas e pessoas com governo próprio", "país": "território com povo e governo próprios", "governo": "quem governa e administra um país ou lugar", "dinheiro": "meio de troca aceito para comprar e vender", "trabalho": "atividade para produzir algo ou ganhar a vida", "escola": "lugar onde se ensina e se aprende", "família": "pais, filhos e parentes ligados", "pai": "homem que tem filho", "mãe": "mulher que tem filho", "filho": "quem nasceu de pai e mãe, em relação a eles", "irmão": "filho dos mesmos pais", "amigo": "pessoa ligada por amizade e confiança", "inimigo": "pessoa contra outra, que quer o mal dela", "mentira": "afirmação falsa dita como verdade", "bem": "o que é bom e certo; também de boa maneira", "mal": "o que é mau e errado; também de má maneira", "bom": "que tem qualidade e faz bem", "mau": "que não presta, que faz mal", "grande": "de tamanho ou importância acima do comum", "pequeno": "de tamanho ou importância abaixo do comum", "novo": "com pouco tempo de existência", "velho": "com muito tempo de existência", "alto": "de muita altura", "baixo": "de pouca altura", "forte": "que tem força", "fraco": "que tem pouca força", "rico": "que tem muito dinheiro ou bens", "pobre": "que tem pouco dinheiro ou bens", "medo": "sentimento diante de perigo real ou imaginado", "prazer": "sentimento de satisfação e contentamento", "liberdade": "capacidade de agir e decidir sem constrangimento injusto", "justiça": "dar a cada um o que é seu por direito", "lei": "regra obrigatória imposta pela autoridade", "ordem": "disposição certa das coisas, cada uma em seu lugar", "guerra": "conflito armado entre povos ou países", "paz": "ausência de guerra, harmonia", "rei": "soberano de um reino", "povo": "conjunto dos habitantes de um país ou lugar", "estado": "situação em que algo está; também país organizado com governo", "igreja": "comunidade dos fiéis em Cristo; também o templo", "arte": "criação humana que expressa beleza e sentido", "ciência": "conhecimento ordenado e comprovado das coisas", "história": "estudo e relato dos acontecimentos passados", "sonho": "imagens da mente durante o sono; também desejo forte", "sono": "necessidade e ato de dormir", "fome": "necessidade de comer", "sede": "necessidade de beber água", "frio": "falta de calor, temperatura baixa", "calor": "temperatura alta, sensação de quente", "luz": "o que ilumina e permite ver", "sombra": "espaço sem luz direta, atrás de corpo opaco", "som": "vibração que o ouvido capta", "silêncio": "ausência de som", "caminho": "via por onde se vai; também direção da vida", "porta": "abertura e peça que fecha a entrada", "janela": "abertura na parede para luz e ar", "mesa": "móvel de superfície plana para comer, escrever e apoiar", "cama": "móvel para deitar e dormir", "roupa": "peça de tecido para cobrir o corpo", "comida": "o que serve para comer", "bebida": "líquido que se bebe", "venda": "ato de vender", "compra": "ato de comprar", "loja": "estabelecimento que vende produtos", "mercado": "lugar ou sistema onde se compra e vende", "conta": "cálculo; também registro de valores a pagar ou receber", "fatura": "documento com valores a pagar por compra ou serviço", "cartão": "peça retangular de papel ou plástico; cartão de crédito paga a prazo"};
Object.assign(CONCEITOS_COMUNS,{"ouro": "metal precioso amarelo, usado em joias e como reserva de valor", "madeira": "material duro das árvores, usado para construir e fazer móveis", "rua": "via pública entre casas e prédios, por onde passam pessoas e veículos", "força": "capacidade de mover, resistir ou vencer resistência", "saúde": "estado do corpo e da mente sem doença, funcionando bem", "presente": "tempo atual, agora; também dádiva que se oferece", "deserto": "região seca com pouca água e pouca vida", "médico": "profissional que trata doenças e cuida da saúde", "trabalhador": "pessoa que trabalha", "vendedor": "pessoa que vende", "comprador": "pessoa que compra", "risco": "possibilidade de perda ou perigo", "frase": "conjunto de palavras com sentido completo", "número": "quantidade contada ou medida; sinal que a representa", "carta": "mensagem escrita endereçada a alguém; também naipe de jogo", "papel": "folha para escrever e imprimir; também função que alguém cumpre", "ferro": "metal duro e resistente, usado em construção e ferramentas", "prata": "metal precioso branco e brilhante", "pedra": "corpo duro e compacto das rochas", "vidro": "material transparente e quebradiço, feito de areia fundida", "sapato": "calçado que cobre o pé", "carro": "veículo com motor para transportar pessoas por terra", "barco": "veículo para navegar na água", "avião": "aparelho que voa transportando pessoas e cargas", "telefone": "aparelho para falar com pessoa distante", "hospital": "lugar onde doentes são tratados", "praça": "espaço público aberto na cidade", "ponte": "construção que liga dois lados separados por rio ou vale", "campo": "terra fora da cidade, de plantação e criação", "floresta": "grande extensão de terra com muitas árvores", "montanha": "grande elevação de terra", "vale": "terra baixa entre montanhas", "ilha": "porção de terra cercada de água", "chuva": "água que cai das nuvens em gotas", "vento": "ar em movimento", "neve": "cristais de gelo que caem das nuvens", "gelo": "água congelada, em estado sólido", "fumaça": "gases visíveis que sobem de algo queimando", "poeira": "partículas finas suspensas no ar ou depositadas", "barulho": "ruído forte e confuso", "música": "arte de combinar sons com harmonia e ritmo", "dança": "movimentos do corpo em ritmo, geralmente com música", "jogo": "atividade com regras, para divertir ou competir", "bola": "objeto esférico usado em jogos", "brinquedo": "objeto feito para criança brincar", "festa": "reunião de pessoas para comemorar", "viagem": "ida de um lugar a outro distante", "pensamento": "ato e resultado de pensar", "texto": "conjunto de palavras escritas com sentido", "valor": "importância ou preço de algo", "custo": "quanto algo custa", "lucro": "ganho depois de descontados os custos", "perda": "ato de perder; prejuízo", "ganho": "o que se ganha, lucro", "perigo": "situação que ameaça causar dano", "segurança": "estado de estar protegido de perigo", "fraqueza": "falta de força", "doença": "disfunção do corpo ou da mente que prejudica a saúde", "remédio": "substância ou meio para curar ou aliviar doença", "professor": "pessoa que ensina", "aluno": "pessoa que aprende com professor", "chefe": "pessoa que comanda e decide numa organização"});
Object.assign(CONCEITOS_COMUNS,{"título": "nome colocado no início de texto, livro, capítulo ou vídeo, que anuncia o assunto", "capítulo": "parte numerada de um livro ou texto", "parágrafo": "parte do texto separada, com uma ideia desenvolvida", "letra": "sinal escrito que representa um som da língua", "sílaba": "som ou conjunto de sons pronunciado de uma vez na palavra", "autor": "pessoa que cria obra, texto, livro ou vídeo", "capa": "parte externa que cobre livro ou caderno; também imagem de apresentação", "página": "cada lado de folha de livro ou caderno; também página de site", "índice": "lista ordenada dos assuntos ou capítulos de um livro", "resumo": "texto curto com as ideias principais de outro texto", "introdução": "parte inicial que apresenta o assunto", "desenvolvimento": "parte do meio que explica e prova as ideias", "conclusão": "parte final que fecha o assunto com o resultado do raciocínio", "assunto": "tema de que se fala ou escreve", "tema": "assunto central de texto, vídeo ou conversa", "descrição": "texto que descreve coisa, pessoa ou vídeo", "legenda": "texto que acompanha imagem ou vídeo explicando", "comentário": "opinião ou observação dita ou escrita sobre algo", "inscrito": "pessoa que segue um canal e recebe os vídeos novos", "canal": "meio ou página onde vídeos são publicados", "vídeo": "gravação de imagens em movimento com som", "imagem": "representação visual de coisa ou pessoa", "foto": "imagem registrada por câmera", "thumbnail": "imagem de capa de vídeo, feita para chamar atenção"});
Object.assign(CONCEITOS_COMUNS,{"gramática normativa": "conjunto de regras do uso correto da língua: ortografia, acentuação, crase, regência, concordância e colocação pronominal", "crase": "fusão da preposição a com o artigo a, marcada com acento grave: à", "regência": "relação entre verbo ou nome e o complemento que ele exige, com ou sem preposição", "colocação pronominal": "posição do pronome átono junto ao verbo: antes, no meio ou depois", "ortografia": "escrita correta das palavras", "sintaxe": "parte da gramática que estuda a função das palavras na frase", "morfologia": "parte da gramática que estuda a forma e a classe das palavras", "fonética": "parte da gramática que estuda os sons da língua", "semântica": "parte que estuda o significado das palavras e frases", "sujeito": "termo da frase de quem se diz algo", "predicado": "o que se diz do sujeito", "objeto direto": "complemento do verbo sem preposição", "objeto indireto": "complemento do verbo com preposição", "adjunto": "termo que acrescenta informação ao nome ou ao verbo", "vocativo": "termo que chama a pessoa com quem se fala", "aposto": "termo que explica ou especifica outro termo"});
Object.assign(CONCEITOS_COMUNS,{"vórtex": "movimento forte e giratório, em espiral, que puxa para o centro: redemoinho, turbilhão", "vórtice": "movimento forte e giratório, em espiral, que puxa para o centro: redemoinho, turbilhão", "redemoinho": "movimento giratório de água ou vento em espiral", "turbilhão": "movimento giratório violento, redemoinho"});
Object.assign(CONCEITOS_COMUNS,{"vértice": "ponto mais alto; ponto onde se encontram os lados de um ângulo ou as arestas de uma figura", "autorretrato": "retrato que a pessoa faz de si mesma", "retrato": "imagem ou descrição que representa uma pessoa"});
const CODIFICACAO={"eu": "pronome: quem fala", "tu": "pronome: com quem se fala", "ele": "pronome: de quem se fala, masculino", "ela": "pronome: de quem se fala, feminino", "você": "pronome de tratamento: com quem se fala", "nós": "pronome: quem fala junto com outros", "vós": "pronome: com quem se fala, plural antigo", "eles": "pronome: de quem se fala, masculino plural", "elas": "pronome: de quem se fala, feminino plural", "vocês": "pronome: com quem se fala, plural", "me": "pronome: a mim", "te": "pronome: a ti", "lhe": "pronome: a ele ou a ela", "nos": "pronome: a nós; também contração de em+os", "vos": "pronome: a vós", "mim": "pronome: eu, depois de preposição", "ti": "pronome: tu, depois de preposição", "si": "pronome: ele ou ela mesmo", "comigo": "pronome: com eu", "contigo": "pronome: com tu", "meu": "pronome possessivo: do eu", "minha": "pronome possessivo: do eu, feminino", "teu": "pronome possessivo: do tu", "tua": "pronome possessivo: do tu, feminino", "seu": "pronome possessivo: dele ou dela", "sua": "pronome possessivo: dele ou dela, feminino", "nosso": "pronome possessivo: de nós", "este": "pronome demonstrativo: perto de quem fala", "esta": "pronome demonstrativo: perto de quem fala, feminino", "esse": "pronome demonstrativo: perto de quem ouve", "essa": "pronome demonstrativo: perto de quem ouve, feminino", "aquele": "pronome demonstrativo: longe dos dois", "aquela": "pronome demonstrativo: longe dos dois, feminino", "isto": "pronome demonstrativo: esta coisa", "isso": "pronome demonstrativo: essa coisa", "aquilo": "pronome demonstrativo: aquela coisa", "quem": "pronome interrogativo ou relativo: a pessoa que", "qual": "pronome interrogativo: que um entre outros", "quais": "pronome interrogativo: que uns entre outros", "quanto": "pronome interrogativo: que quantidade", "quanta": "pronome interrogativo: que quantidade, feminino", "quantos": "pronome interrogativo: que quantidade, plural", "alguém": "pronome indefinido: alguma pessoa", "ninguém": "pronome indefinido: nenhuma pessoa", "algo": "pronome indefinido: alguma coisa", "nada": "pronome indefinido: nenhuma coisa", "tudo": "pronome indefinido: todas as coisas", "cada": "pronome indefinido: um por um", "outro": "pronome indefinido: diferente deste", "outra": "pronome indefinido: diferente desta", "o": "artigo definido masculino", "a": "artigo definido feminino; também preposição", "os": "artigo definido masculino plural", "as": "artigo definido feminino plural", "um": "artigo indefinido masculino; também numeral um", "uma": "artigo indefinido feminino", "uns": "artigo indefinido masculino plural", "umas": "artigo indefinido feminino plural", "de": "preposição: origem, posse, matéria", "em": "preposição: lugar, tempo, modo", "para": "preposição: destino, fim", "por": "preposição: causa, meio, troca", "com": "preposição: companhia, instrumento", "sem": "preposição: falta, ausência", "sobre": "preposição: acerca de; em cima de", "sob": "preposição: debaixo de", "entre": "preposição: no meio de", "até": "preposição: limite de lugar ou tempo", "desde": "preposição: ponto de partida no tempo ou lugar", "contra": "preposição: oposição", "perante": "preposição: diante de", "trás": "advérbio: atrás", "do": "contração de de+o", "da": "contração de de+a", "dos": "contração de de+os", "das": "contração de de+as", "no": "contração de em+o", "na": "contração de em+a", "nas": "contração de em+as", "ao": "contração de a+o", "à": "contração de a+a", "aos": "contração de a+os", "às": "contração de a+as", "pelo": "contração de por+o", "pela": "contração de por+a", "pelos": "contração de por+os", "pelas": "contração de por+as", "num": "contração de em+um", "numa": "contração de em+uma", "dum": "contração de de+um", "duma": "contração de de+uma", "e": "conjunção: adição", "mas": "conjunção: oposição", "ou": "conjunção: alternativa", "que": "conjunção ou pronome relativo: liga orações", "se": "conjunção: condição", "porque": "conjunção: causa", "pois": "conjunção: causa ou conclusão", "portanto": "conjunção: conclusão", "logo": "conjunção: conclusão; também advérbio de tempo", "quando": "conjunção ou advérbio: tempo", "como": "conjunção ou advérbio: modo, comparação", "embora": "conjunção: concessão", "porém": "conjunção: oposição", "contudo": "conjunção: oposição", "todavia": "conjunção: oposição", "entretanto": "conjunção: oposição", "nem": "conjunção: negação somada", "quer": "conjunção: alternativa, em quer...quer", "ora": "conjunção: alternativa ou explicação", "não": "advérbio de negação", "sim": "advérbio de afirmação", "nunca": "advérbio: em tempo nenhum", "jamais": "advérbio: nunca", "talvez": "advérbio: possibilidade, dúvida", "muito": "advérbio de intensidade: em grande quantidade", "pouco": "advérbio de intensidade: em pequena quantidade", "mais": "advérbio: maior quantidade ou grau", "menos": "advérbio: menor quantidade ou grau", "tão": "advérbio de intensidade: a tal ponto", "tanto": "advérbio: em tal quantidade", "bem": "advérbio de modo: de boa maneira", "mal": "advérbio de modo: de má maneira", "assim": "advérbio de modo: desta maneira", "aqui": "advérbio de lugar: neste lugar", "aí": "advérbio de lugar: nesse lugar", "ali": "advérbio de lugar: naquele lugar", "lá": "advérbio de lugar: naquele lugar longe", "cá": "advérbio de lugar: para este lugar", "onde": "advérbio ou pronome: em que lugar", "hoje": "advérbio de tempo: neste dia", "ontem": "advérbio de tempo: no dia anterior", "amanhã": "advérbio de tempo: no dia seguinte", "agora": "advérbio de tempo: neste momento", "depois": "advérbio de tempo: mais tarde", "antes": "advérbio de tempo: mais cedo", "já": "advérbio de tempo: neste momento, sem demora", "ainda": "advérbio de tempo: até agora", "sempre": "advérbio de tempo: em todo tempo", "cedo": "advérbio de tempo: antes da hora", "tarde": "advérbio de tempo: depois da hora; também substantivo, parte do dia", "também": "advérbio: igualmente, além disso", "só": "advérbio: somente", "apenas": "advérbio: somente", "quase": "advérbio: por pouco não", "certamente": "advérbio: com certeza", "ser": "verbo: existir, ter essência ou qualidade", "estar": "verbo: encontrar-se em estado ou lugar", "ter": "verbo: possuir", "haver": "verbo: existir; também tempo passado", "fazer": "verbo: produzir, executar", "dizer": "verbo: falar, afirmar", "ir": "verbo: mover-se para lá", "vir": "verbo: mover-se para cá", "poder": "verbo: ter capacidade ou permissão", "querer": "verbo: desejar", "saber": "verbo: conhecer, ter conhecimento", "ver": "verbo: captar pela visão", "dar": "verbo: entregar, oferecer"};
function verbeteWiki(p){
  const v=DICIONARIO_WIKI[p];
  if(!v)return null;
  if(typeof v[0]==="string")return v;
  const ordem=["substantivo","verbo","adjetivo","advérbio","pronome","artigo","preposição","conjunção","numeral","contração","nome próprio","locução","partícula","interjeição"];
  const pos=c=>{const i=ordem.indexOf(c);return i<0?ordem.length:i;};
  const entradas=[...v].sort((a,b)=>pos(a[0])-pos(b[0]));
  for(const [classe,sentidos] of entradas){
    if(!ordem.includes(classe))continue;
    if(classe==="interjeição"&&!["oi","olá","ola","ah","oh","ei","opa","viva","psiu","ufa"].includes(p))continue;
    for(const def of sentidos){
      if(/^expressa (a )?sonoridade|^som (que|produzido)|^ruído que|^diz-se de|^característico de|^que pertence ou se refere/i.test(def))continue;
      if(def.length<15)continue;
      if(/^[A-ZÀ-Þ][^:]{0,40}: (ilha|cidade|país|rio|montanha|região)/.test(def))continue;
      return [classe,def];
    }
  }
  return null;
}
function significadoDe(palavra){
  const p=palavra.toLowerCase();
  if(CODIFICACAO[p])return CODIFICACAO[p];
  if(CONCEITOS_COMUNS[p])return CONCEITOS_COMUNS[p];
  if(APRENDIDAS[p])return APRENDIDAS[p][1];
  if(DICIONARIO[p])return DICIONARIO[p];
  const v=verbeteWiki(p);
  return v?v[1]:null;
}
const ENCICLOPEDIA_CACHE={};
const ENCICLOPEDIA_BUSCANDO=new Set();
let APRENDIDAS={};
try{APRENDIDAS=JSON.parse(localStorage.getItem("cerebro-palavras-aprendidas")||"{}");}catch(e){APRENDIDAS={};}
const DICIONARIO={"vender":"trocar produto ou serviço por dinheiro","comprar":"adquirir pagando","preço":"valor cobrado por algo","cliente":"quem compra ou pode comprar","produto":"bem ou serviço oferecido para venda","link":"endereço clicável na internet","hoje":"no dia atual","não":"negação","porque":"indica causa","se":"indica condição","essência":"o que a coisa é, aquilo sem o que ela não seria ela","cérebro":"órgão do pensamento; neste projeto, a inteligência própria: sentido capta, razão reconhece, razão decide","gramática":"regras da língua","dicionário":"livro das palavras e dos significados","inteligência":"capacidade de entender, reconhecer e decidir","verdade":"o que corresponde à realidade","palavra":"unidade da língua com significado","ideia":"o que a mente concebe","sentido":"via pela qual o corpo capta o mundo; também significado","razão":"capacidade de pensar com ordem e concluir","memória":"capacidade de guardar o que foi captado e vivido","experiência":"conhecimento ganho vivendo e fazendo","alma":"princípio da vida e do pensamento","corpo":"parte material do ser vivo","mão":"parte do corpo que pega, faz e sente pelo tato","olho":"órgão da visão","voz":"som produzido para falar","ouvido":"órgão da audição","cadeira":"objeto para sentar","fiado":"venda para pagar depois","banco":"instituição financeira ou assento, conforme o contexto","manga":"fruta ou parte da roupa, conforme o contexto","capital":"dinheiro ou cidade sede, conforme o contexto","amor":"sentimento de afeição profunda","feliz":"que sente alegria","triste":"que sente tristeza","medo":"sentimento diante de perigo","alegria":"sentimento de contentamento","dor":"sofrimento físico ou moral","eu":"pronome: quem fala","tu":"pronome: com quem se fala, segunda pessoa","ele":"pronome: de quem se fala, masculino","ela":"pronome: de quem se fala, feminino","você":"pronome de tratamento: com quem se fala","nós":"pronome: quem fala junto com outros","eles":"pronome: de quem se fala, masculino plural","elas":"pronome: de quem se fala, feminino plural"};
function classificar(palavra,frase){
  const p=palavra.toLowerCase();
  if(APRENDIDAS[p])return{classe:APRENDIDAS[p][0],detalhe:APRENDIDAS[p][1]};
  if(CODIFICACAO[p])return{classe:CODIFICACAO[p].split(/[: ]/)[0],detalhe:CODIFICACAO[p]};
  if(CONCEITOS_COMUNS[p]&&!VERBOS[p]){const g=p==="sexo"||p==="homem"?" masculino":p==="mulher"?" feminino":"";return{classe:(ADJETIVOS.has(p)||p==="feminino"||p==="masculino")?"adjetivo":"substantivo"+g,detalhe:CONCEITOS_COMUNS[p]};}
  const wiki=verbeteWiki(p);
  if(wiki && !VERBOS[p]) return {classe:wiki[0]||"substantivo",detalhe:wiki[1]||""};
  // Contexto decide palavra ambígua
  const ctx=(frase||[]).join(" ");
  if(p==="vendo"){
    if(/(fiado|produto|preço|cliente|link|barato|caro|dinheiro)/.test(ctx))return{classe:"verbo",detalhe:"infinitivo: vender (contexto de venda)"};
    if(/(vídeo|filme|casa|mundo|tv|televisão|foto|imagem)/.test(ctx))return{classe:"verbo",detalhe:"infinitivo: ver (contexto de visão)"};
    return{classe:"verbo",detalhe:"ambíguo: ver ou vender — contexto não decidiu"};
  }
  if(p==="banco"){
    if(/(dinheiro|conta|pagar|cartão|fatura)/.test(ctx))return{classe:"substantivo",detalhe:"instituição financeira (contexto de dinheiro)"};
    if(/(sentar|praça|parque|madeira)/.test(ctx))return{classe:"substantivo",detalhe:"assento (contexto de sentar)"};
  }
  if(p==="manga"){
    if(/(comer|fruta|doce|suco)/.test(ctx))return{classe:"substantivo",detalhe:"fruta (contexto de comida)"};
    if(/(camisa|roupa|vestir|braço)/.test(ctx))return{classe:"substantivo",detalhe:"parte da roupa (contexto de vestir)"};
  }
  if(p==="capital"){
    if(/(dinheiro|investir|empresa|juros)/.test(ctx))return{classe:"substantivo",detalhe:"dinheiro (contexto financeiro)"};
    if(/(cidade|país|estado|governo)/.test(ctx))return{classe:"substantivo",detalhe:"cidade sede (contexto de lugar)"};
  }
  if(p==="cedo"){
    if(/(acordar|chegar|levantar|manhã)/.test(ctx))return{classe:"advérbio",detalhe:"antes da hora (contexto de tempo)"};
    if(/(passo|lugar|vez)/.test(ctx))return{classe:"verbo",detalhe:"infinitivo: ceder (contexto de dar lugar)"};
  }

  if(VERBOS[p])return{classe:"verbo",detalhe:"infinitivo: "+VERBOS[p]};
  for(const[classe,lista]of Object.entries(CLASSES))if(lista.split(" ").includes(p))return{classe,detalhe:""};
  if(SUBSTANTIVOS.has(p)||SUBSTANTIVOS.has(p.replace(/s$/,"")))return{classe:"substantivo",detalhe:""};
  if(ADJETIVOS.has(p)||ADJETIVOS.has(p.replace(/s$/,"")))return{classe:"adjetivo",detalhe:""};
  if(/^\d+$/.test(p))return{classe:"numeral",detalhe:""};
  if(/(ar|er|ir)$/.test(p)&&p.length>3)return{classe:"verbo?",detalhe:"terminação de infinitivo, não confirmado no dicionário"};
  const conj=p.match(/^(.+?)(ou|eu|iu|amos|emos|imos|aram|eram|iram|ando|endo|indo|ava|avam)$/);
  if(conj&&p.length>4){const inf=conj[1]+({ou:"ar",eu:"er",iu:"ir",amos:"ar",emos:"er",imos:"ir",aram:"ar",eram:"er",iram:"ir",ando:"ar",endo:"er",indo:"ir",ava:"ar",avam:"ar"})[conj[2]];return{classe:"verbo",detalhe:"infinitivo: "+inf+" (conjugação regular)"};}
  if(/mente$/.test(p))return{classe:"advérbio?",detalhe:"terminação -mente, não confirmado"};
  if(/(ção|dade|mento|agem|eza|ismo|ista)$/.test(p))return{classe:"substantivo?",detalhe:"terminação comum de substantivo, não confirmado"};
  if(/(oso|osa|ável|ível|ico|ica|ivo|iva)$/.test(p))return{classe:"adjetivo?",detalhe:"terminação comum de adjetivo, não confirmado"};
  return{classe:"desconhecida",detalhe:"não está no dicionário ainda"};
}
// Checagem de sentido: papéis na frase (quem faz a ação, sobre o quê).
// Regras só para ações conhecidas; fora delas, admite que não sabe julgar.
function semAcento(s){return s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"");}
function escapar(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
const CAT_PESSOA=new Set("cliente comprador vendedor homem mulher pessoa menino menina senhor senhora professor professora aluno aluna autor autora leitor leitora usuario usuaria dono dona gerente funcionario funcionaria eu tu ele ela nos vos eles elas voce voces alguem ninguem empresa loja governo equipe time familia escola hospital medico medica advogado advogada engenheiro engenheira trabalhador trabalhadora crianca adulto adulta jovem idoso idosa amigo amiga vizinho vizinha pai mae filho filha irmao irma".split(" "));
const CAT_ANIMAL=new Set("cachorro gato cavalo vaca porco galinha passaro peixe leao tigre urso rato coelho pato boi ovelha cabra macaco cobra animal".split(" "));
const CAT_LUGAR=new Set("cidade pais estado bairro rua praca parque lugar local regiao mundo casa apartamento loja escola hospital".split(" "));
const CAT_COISA=new Set("produto mercadoria item objeto cadeira mesa casa apartamento carro moto livro ebook planilha curso servico link celular computador roupa camisa calcado relogio televisao tv foto imagem video ferramenta maquina banco manga capital ideia palavra verdade essencia razao memoria experiencia alma sentido".split(" "));
const CAT_COMIDA=new Set("comida arroz feijao carne fruta manga maca pao bolo queijo ovo salada pizza lanche".split(" "));
const CAT_BEBIDA=new Set("agua suco cafe leite cerveja vinho refrigerante cha".split(" "));
const CAT_TEXTO=new Set("livro texto frase palavra historia carta mensagem email artigo ebook manuscrito dicionario gramatica".split(" "));
const CAT_DINHEIRO=new Set("dinheiro preco fatura conta boleto divida cartao salario real reais pagamento".split(" "));
function categorias(palavra,classe,ctx){
  if(!palavra)return new Set();
  const original=palavra.toLowerCase();
  let p=semAcento(original);
  if(p.endsWith("s")&&p.length>3)p=p.slice(0,-1);
  const cats=new Set();
  if(CAT_PESSOA.has(p))cats.add("pessoa");
  if(CAT_ANIMAL.has(p))cats.add("animal");
  if(CAT_LUGAR.has(p))cats.add("lugar");
  if(CAT_COISA.has(p))cats.add("coisa");
  if(CAT_COMIDA.has(p))cats.add("comida");
  if(CAT_BEBIDA.has(p))cats.add("bebida");
  if(CAT_TEXTO.has(p))cats.add("texto");
  if(CAT_DINHEIRO.has(p))cats.add("dinheiro");
  if(p==="banco"&&/(dinheiro|conta|pagar|cartao|fatura)/.test(ctx||"")){cats.delete("coisa");cats.add("pessoa");}
  if(p==="banco"&&/(sentar|praca|parque|madeira)/.test(ctx||""))cats.add("coisa");
  if(p==="capital"&&/(dinheiro|investir|empresa|juros)/.test(ctx||""))cats.add("dinheiro");
  if(p==="capital"&&/(cidade|pais|estado|governo)/.test(ctx||""))cats.add("lugar");
  const verbete=APRENDIDAS[original]||verbeteWiki(original)||verbeteWiki(p);
  const significado=verbete?semAcento(String(verbete[1]||"").toLowerCase()):"";
  if(significado){
    if(/\bpessoa\b|individuo|homem que|mulher que|profissional|trabalhador/.test(significado))cats.add("pessoa");
    if(/\banimal\b|mamifero|\bave\b|\bpeixe\b|inseto|reptil|anfibio/.test(significado))cats.add("animal");
    if(/alimento|\bcomida\b|\bfruta\b|prato culinario/.test(significado))cats.add("comida");
    if(/\bbebida\b/.test(significado))cats.add("bebida");
    if(/\blugar\b|\blocal\b|\bcidade\b|\bpais\b|regiao/.test(significado))cats.add("lugar");
    if(/\btexto\b|\blivro\b|escrito/.test(significado))cats.add("texto");
    if(/dinheiro|\bmoeda\b|pagamento|valor monetario/.test(significado))cats.add("dinheiro");
  }
  if(cats.size===0&&classe&&/^substantivo/.test(classe))cats.add("coisa");
  return cats;
}
function checarSentido(palavras,analise,negacao,pergunta){
  const idx=analise.findIndex(a=>a.classe==="verbo");
  if(idx<0)return{tipo:"neutro",texto:"frase sem verbo."};
  const inf=(analise[idx].detalhe.match(/infinitivo: (\S+)/)||[])[1]||palavras[idx].toLowerCase();
  const ehNome=i=>(/^(substantivo|pronome)/.test(analise[i].classe)||(analise[i].classe==="desconhecida"&&i>0&&/^(artigo|article)$/.test(analise[i-1].classe)))&&!(i>0&&/^(preposição|contração)$/.test(analise[i-1].classe));
  let sIdx=-1,oIdx=-1;
  for(let i=0;i<idx;i++)if(ehNome(i)){sIdx=i;break;}
  for(let i=idx+1;i<palavras.length;i++)if(ehNome(i)&&palavras[i].toLowerCase()!=="fiado"){oIdx=i;break;}
  const sujeito=sIdx>=0?palavras[sIdx]:null, objeto=oIdx>=0?palavras[oIdx]:null;
  const ctx=semAcento(palavras.join(" ").toLowerCase());
  const catS=categorias(sujeito,sIdx>=0?analise[sIdx].classe:"",ctx), catO=categorias(objeto,oIdx>=0?analise[oIdx].classe:"",ctx);
  const agente=catS.has("pessoa")||(sujeito&&/^[A-ZÀ-Þ]/.test(sujeito)&&sIdx>0);
  const animal=catS.has("animal");
  const vivo=agente||animal;
  const coisaSujeito=sujeito&&!vivo&&catS.size>0;
  const problemas=[];
  const exigirAgente=(animalPode)=>{
    if(coisaSujeito||(animal&&!animalPode))problemas.push(escapar(sujeito)+" não faz essa ação");
  };
  if(inf==="comprar"||inf==="vender"){
    if(inf==="vender"&&coisaSujeito&&!objeto)
      return{tipo:"neutro",texto:"uso comum: foi vendido."};
    exigirAgente();
    if(objeto&&catO.has("pessoa"))problemas.push(escapar(objeto)+" não é mercadoria");
    if(!problemas.length&&agente&&objeto&&(catO.has("coisa")||catO.has("comida")||catO.has("bebida")||catO.has("texto")))
      return{tipo:"ok",texto:"faz sentido."};
    if(!problemas.length&&agente&&!objeto)
      return{tipo:"ok",texto:"faz sentido. Falta o quê."};
  }else if(inf==="pagar"||inf==="cobrar"){
    exigirAgente();
    if(!problemas.length&&agente)
      return{tipo:"ok",texto:"faz sentido."};
  }else if(inf==="comer"||inf==="beber"){
    exigirAgente(true);
    const certo=inf==="comer"?"comida":"bebida";
    if(objeto&&catO.size>0&&!catO.has(certo))problemas.push(escapar(objeto)+" não é "+certo);
    if(!problemas.length&&vivo&&objeto&&catO.has(certo))
      return{tipo:"ok",texto:"faz sentido."};
    if(!problemas.length&&vivo&&objeto&&catO.size===0)
      return{tipo:"neutro",texto:"não sei julgar."};
  }else if(inf==="ler"||inf==="escrever"){
    exigirAgente();
    if(objeto&&catO.size>0&&!catO.has("texto")&&!catO.has("coisa"))problemas.push(escapar(objeto)+" não é texto");
    if(!problemas.length&&agente)
      return{tipo:"ok",texto:"faz sentido."};
  }else if(["usar","abrir","fechar"].includes(inf)){
    if(inf==="usar"||objeto)exigirAgente();
    if(objeto&&catO.has("pessoa"))problemas.push(escapar(objeto)+" não é coisa para "+inf);
    if(!problemas.length&&(agente||(coisaSujeito&&!objeto)))
      return{tipo:"ok",texto:"faz sentido."};
  }else if(["custar","aumentar","diminuir","crescer","surgir","mudar","começar","terminar","acabar","funcionar","quebrar","cair","subir","descer","entrar","sair","chegar","passar","voltar","ficar"].includes(inf)){
    if(vivo||coisaSujeito)
      return{tipo:"ok",texto:"faz sentido."};
  }else if(["correr","andar","dormir","viver","morrer","nascer","ver","ouvir"].includes(inf)){
    exigirAgente(true);
    if(!problemas.length&&vivo)
      return{tipo:"ok",texto:"faz sentido."};
  }else if(["falar","pensar","decidir","estudar","trabalhar","querer","saber","ajudar","ensinar","visitar","amar","chamar","conhecer","encontrar","seguir","esperar","procurar","explicar","perguntar","responder","entender","reconhecer","lembrar","considerar","gostar","precisar","criar","construir","produzir","publicar","desenvolver","apoiar","enfrentar","representar","mostrar","formar","manter","ganhar","perder","receber","conseguir","levar","trazer","tirar","colocar","buscar","lançar","cumprir","captar","tocar","guardar","olhar","sentar"].includes(inf)){
    exigirAgente(inf==="olhar"||inf==="sentar");
    if(!problemas.length&&(agente||(animal&&(inf==="olhar"||inf==="sentar"))))
      return{tipo:"ok",texto:"faz sentido."};
  }else if(inf==="ser"){
    if(agente&&objeto&&catO.size>0&&!catO.has("pessoa"))
      return{tipo:"neutro",texto:"papel ou comparação, não literal."};
    return{tipo:"neutro",texto:"não sei julgar."};
  }
  if(problemas.length){
    let texto="não faz sentido: "+problemas.join("; ")+".";
    if(coisaSujeito&&objeto&&catO.has("pessoa")&&(inf==="comprar"||inf==="vender"))
      texto+=" Papéis invertidos: "+escapar(objeto)+" comprar "+escapar(sujeito)+".";
    if(negacao)return{tipo:"ok",texto:"com a negação, verdadeira porque "+texto};
    if(pergunta)texto="pergunta sobre algo que "+texto;
    return{tipo:"alerta",texto};
  }
  if(sujeito&&catS.size===0)
    return{tipo:"neutro",texto:"não sei julgar."};
  return{tipo:"neutro",texto:"não sei julgar."};
}
function checarConcordancia(palavras,analise){
  const erros=[];
  const artigos={"o":["m","s"],"a":["f","s"],"os":["m","p"],"as":["f","p"],"um":["m","s"],"uma":["f","s"],"uns":["m","p"],"umas":["f","p"]};
  const generoConhecido={"produto":"m","dia":"m","problema":"m","sistema":"m","mapa":"m","coração":"m","homem":"m","cérebro":"m","livro":"m","bolo":"m","preço":"m","dinheiro":"m","link":"m","canal":"m","nome":"m","trabalho":"m","tempo":"m","mundo":"m","corpo":"m","olho":"m","ouvido":"m","banco":"m","vídeo":"m","filme":"m","cartão":"m","braço":"m","pessoa":"f","mão":"f","foto":"f","moto":"f","casa":"f","cadeira":"f","loja":"f","ideia":"f","palavra":"f","verdade":"f","essência":"f","alma":"f","razão":"f","memória":"f","experiência":"f","gramática":"f","inteligência":"f","história":"f","cidade":"f","empresa":"f","conta":"f","fatura":"f","praça":"f","camisa":"f","roupa":"f","mulher":"f","voz":"f","natureza":"f","relação":"f","questão":"f","forma":"f","parte":"f","vida":"f","coisa":"f"};
  const comuns=new Set("cliente estudante presidente gerente artista dentista jornalista motorista".split(" "));
  const singularS=new Set("ônibus lápis país mais mês português inglês francês".split(" "));
  function numeroNome(p){
    const x=p.toLowerCase();
    if(singularS.has(x))return "s";
    return /(ões|ães|ais|éis|óis|is|us|es|s)$/.test(x)&&x.length>3?"p":"s";
  }
  function generoNome(p){
    let x=p.toLowerCase();
    if(comuns.has(x)||comuns.has(x.replace(/s$/,"")))return null;
    if(generoConhecido[x])return generoConhecido[x];
    if(x.endsWith("s"))x=x.slice(0,-1);
    if(generoConhecido[x])return generoConhecido[x];
    if(/(ção|são|dade|agem|eza|ice)$/.test(x))return "f";
    if(/(mento|ismo|ório|ário)$/.test(x))return "m";
    if(x.endsWith("o"))return "m";
    if(x.endsWith("a"))return "f";
    return null;
  }
  const numerais=new Set("um uma dois duas três tres quatro cinco seis sete oito nove dez onze doze cem mil".split(" "));
  for(let i=0;i<palavras.length-1;i++){
    if(numerais.has(palavras[i+1].toLowerCase()))continue;
    const art=artigos[palavras[i].toLowerCase()];
    if(!art||!/^(substantivo|desconhecida)/.test(analise[i+1].classe))continue;
    const nome=palavras[i+1];
    if(numeroNome(nome)!==art[1])erros.push(escapar(palavras[i]+" "+nome)+": número");
    const g=generoNome(nome);
    if(g&&g!==art[0])erros.push(escapar(palavras[i]+" "+nome)+": gênero");
  }
  const idx=analise.findIndex(a=>a.classe==="verbo");
  if(idx>0){
    const pessoasPronome={"eu":"1s","tu":"2s","ele":"3s","ela":"3s","você":"3s","nós":"1p","vós":"2p","eles":"3p","elas":"3p","vocês":"3p"};
    let pessoaSujeito=null,rotuloSujeito=null;
    for(let i=0;i<idx;i++){
      const p=palavras[i].toLowerCase();
      if(pessoasPronome[p]){pessoaSujeito=pessoasPronome[p];rotuloSujeito=palavras[i];break;}
      if(/^substantivo/.test(analise[i].classe)&&!(i>0&&/^(preposição|contração)$/.test(analise[i-1].classe))){
        pessoaSujeito="3"+numeroNome(palavras[i]);rotuloSujeito=palavras[i];break;
      }
    }
    const forma=palavras[idx].toLowerCase();
    const pessoasVerbo=FORMAS_VERBO[forma];
    if(pessoaSujeito&&pessoasVerbo&&!pessoasVerbo.has(pessoaSujeito))
      erros.push(escapar(rotuloSujeito+" "+palavras[idx])+": pessoa/número do verbo");
  }
  // adjetivo depois de verbo de ligação concorda em número com o sujeito
  const ligacao=new Set("é são está estão estava estavam ficou ficaram parece parecem continua continuam anda andam".split(" "));
  for(let i=1;i<palavras.length-1;i++){
    if(!ligacao.has(palavras[i].toLowerCase()))continue;
    const adj=palavras[i+1].toLowerCase();
    if(!/(o|a|e|os|as|es)$/.test(adj)||numerais.has(adj))continue;
    let sujeitoPlural=null;
    for(let j=0;j<i;j++){
      const pj=palavras[j].toLowerCase();
      if(["eles","elas","vocês","nós"].includes(pj)){sujeitoPlural=true;break;}
      if(["ele","ela","você","eu","tu"].includes(pj)){sujeitoPlural=false;break;}
      if(/^substantivo/.test(analise[j].classe)&&!(j>0&&/^(preposição|contração)$/.test(analise[j-1].classe))){sujeitoPlural=numeroNome(palavras[j])==="p";break;}
      if(artigos[pj]){sujeitoPlural=artigos[pj][1]==="p";}
    }
    const adjPlural=/(os|as|es)$/.test(adj)&&!singularS.has(adj);
    if(sujeitoPlural!==null&&sujeitoPlural!==adjPlural)
      erros.push(escapar(palavras[i]+" "+palavras[i+1])+": número do adjetivo");
  }
  if(erros.length)return{tipo:"alerta",texto:"errada: "+erros.join("; ")+"."};
  return{tipo:"ok",texto:"certa."};
}
function extrairEstrutura(fraseTexto){
  const palavras=fraseTexto.replace(/[.,;:!?()"«»]/g," ").split(/\s+/).filter(Boolean);
  const analise=palavras.map(p=>({palavra:p,...classificar(p,palavras.map(x=>x.toLowerCase()))}));
  const idx=analise.findIndex(a=>a.classe==="verbo");
  const ehNome=i=>(/^(substantivo|pronome)/.test(analise[i].classe)||(analise[i].classe==="desconhecida"&&i>0&&analise[i-1].classe==="artigo"))&&!(i>0&&/^(preposição|contração)$/.test(analise[i-1].classe));
  const nomeFrase=i=>{
    let ini=i,fim=i;
    if(i>0&&/^(artigo|article|contração)$/.test(analise[i-1].classe))ini=i-1;
    if(i+1<palavras.length&&/^adjetivo/.test(analise[i+1].classe))fim=i+1;
    return palavras.slice(ini,fim+1).join(" ");
  };
  let sujeito=null,objeto=null,lugar=null;
  if(idx>=0){
    for(let i=0;i<idx;i++)if(ehNome(i)){sujeito=nomeFrase(i);break;}
    for(let i=idx+1;i<palavras.length;i++)if(ehNome(i)&&palavras[i].toLowerCase()!=="fiado"){objeto=nomeFrase(i);break;}
  }
  for(let i=1;i<palavras.length;i++){
    if(/^(em|no|na|nos|nas)$/.test(palavras[i-1].toLowerCase())&&/^[A-ZÀ-Þ]/.test(palavras[i])&&i>1){
      let fim=i;while(fim+1<palavras.length&&(/^[A-ZÀ-Þ]/.test(palavras[fim+1])||/^(de|do|da|dos|das)$/.test(palavras[fim+1].toLowerCase())))fim++;
      lugar=palavras.slice(i,fim+1).join(" ");break;
    }
    if(/^(em|no|na|nos|nas)$/.test(palavras[i-1].toLowerCase())&&/^substantivo/.test(analise[i].classe)){lugar=nomeFrase(i);break;}
  }
  const tempos="hoje ontem amanhã agora depois antes cedo tarde".split(" ");
  const tempo=palavras.find(p=>tempos.includes(p.toLowerCase()))||null;
  const idxPorque=palavras.findIndex(p=>p.toLowerCase()==="porque");
  const causa=idxPorque>=0?palavras.slice(idxPorque+1).join(" "):null;
  const preco=(fraseTexto.match(/R\$\s?[\d.,]+/)||[])[0]||null;
  const inf=idx>=0?((analise[idx].detalhe.match(/infinitivo: (\S+)/)||[])[1]||palavras[idx].toLowerCase()):null;
  if(!objeto&&["gostar","precisar","depender","lembrar"].includes(inf)){
    for(let i=idx+1;i<palavras.length;i++){
      if(/^(de|do|da|dos|das)$/.test(palavras[i].toLowerCase())&&i+1<palavras.length&&/^substantivo/.test(analise[i+1].classe)){objeto=nomeFrase(i+1);break;}
    }
  }
  return{palavras,analise,sujeito,objeto,lugar,tempo,causa,preco,inf,negacao:palavras.some(p=>p.toLowerCase()==="não")};
}
function responderPergunta(texto){
  const frases=(texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim()).filter(Boolean);
  const idxPergunta=frases.map((f,i)=>f.includes("?")?i:-1).filter(i=>i>=0).pop();
  if(idxPergunta===undefined)return null;
  const pergunta=frases[idxPergunta];
  const q=semAcento(pergunta.toLowerCase());
  const maiuscula=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
  const mSignificado=pergunta.toLowerCase().match(/(?:o que|quem) (?:é|foi|significa)\s+(?:o |a |os |as |um |uma )?([a-zà-öø-ÿ-]+(?: [a-zà-öø-ÿ-]+)?)/)||pergunta.toLowerCase().match(/que significa\s+(?:o |a |os |as |um |uma )?([a-zà-öø-ÿ-]+)/);
  if(mSignificado){
    const alvo=mSignificado[1];
    const verbete=APRENDIDAS[alvo]||verbeteWiki(alvo);
    if(verbete)return maiuscula(alvo)+": "+escapar(verbete[1])+".";
    if(DICIONARIO[alvo])return maiuscula(alvo)+": "+escapar(DICIONARIO[alvo])+".";
    return /^quem\b/.test(q)?null:"Não conheço "+escapar(alvo)+".";
  }
  const afirmacoes=frases.slice(0,idxPergunta).filter(f=>!f.includes("?"));
  if(!afirmacoes.length)return "Não sei.";
  const estPergunta0=extrairEstrutura(pergunta);
  const norm=x=>semAcento((x||"").toLowerCase());
  let melhor=null,melhorPontos=-1;
  for(const afirmacao of afirmacoes){
    const e=extrairEstrutura(afirmacao);
    let pontos=0;
    if(estPergunta0.inf&&e.inf===estPergunta0.inf)pontos+=2;
    if(estPergunta0.objeto&&norm(e.objeto)===norm(estPergunta0.objeto))pontos+=2;
    if(estPergunta0.sujeito&&norm(e.sujeito)===norm(estPergunta0.sujeito))pontos+=2;
    if(pontos>=melhorPontos){melhorPontos=pontos;melhor=e;}
  }
  const est=melhor;
  if(estPergunta0.objeto&&est.objeto&&norm(est.objeto)!==norm(estPergunta0.objeto)&&/^(quem|quando|onde|por que|porque)\b/.test(q))return "Não sei.";
  if(/^quem\b/.test(q))return est.sujeito?maiuscula(escapar(est.sujeito))+".":"Não sei.";
  if(/^(o que|o quê|que)\b/.test(q))return est.objeto?maiuscula(escapar(est.objeto))+".":"Não sei.";
  if(/^quando\b/.test(q))return est.tempo?maiuscula(escapar(est.tempo))+".":"Não sei.";
  if(/^onde\b/.test(q))return est.lugar?maiuscula(escapar(est.lugar))+".":"Não sei.";
  if(/^(por que|porque)\b/.test(q))return est.causa?"Porque "+escapar(est.causa.charAt(0).toLowerCase()+est.causa.slice(1).replace(/\.$/,""))+".":"Não sei.";
  if(/^(quanto|qual e o preco|qual o preco)\b/.test(q))return est.preco?escapar(est.preco.replace(/\.$/,""))+".":"Não sei.";
  if(/^como\b/.test(q)){
    const modo=est.palavras.find(p=>/^(bem|mal|assim)$/.test(p.toLowerCase()));
    return modo?maiuscula(escapar(modo))+".":"Não sei.";
  }
  if(/^qual\b/.test(q))return (est.objeto||est.sujeito)?maiuscula(escapar(est.objeto||est.sujeito))+".":"Não sei.";
  const estPergunta=extrairEstrutura(pergunta);
  if(est.inf&&estPergunta.inf===est.inf){
    const objP=(estPergunta.objeto||"").toLowerCase(),objA=(est.objeto||"").toLowerCase();
    if(!objP||objP===objA)return est.negacao?"Não.":"Sim.";
    return "Não. Foi "+escapar(est.objeto)+".";
  }
  return "Não sei.";
}
function alvoEnciclopedia(texto){
  const frases=(texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim()).filter(Boolean);
  const pergunta=frases.filter(f=>f.includes("?")).pop();
  if(!pergunta)return null;
  const m=pergunta.toLowerCase().match(/(?:o que|quem) (?:é|foi|significa)\s+(?:o |a |os |as |um |uma )?([a-zà-öø-ÿ-]+(?: [a-zà-öø-ÿ-]+)?)/)||pergunta.toLowerCase().match(/que significa\s+(?:o |a |os |as |um |uma )?([a-zà-öø-ÿ-]+)/);
  return m?m[1].trim():null;
}
const ENCICLOPEDIA_PROMESSAS={};
function palavrasContexto(alvo,contexto){
  const parar=new Set(["que","com","para","porque","quando","onde","quem","qual","quanto","como","hoje","ontem","amanhã","isso","esse","essa","este","esta","muito","mais","menos","sobre","depois","antes","então","também","já","não","sim"]);
  return [...new Set(semAcento((contexto||"").toLowerCase()).split(/[^a-z0-9]+/).filter(w=>w.length>3&&w!==semAcento(alvo.toLowerCase())&&!parar.has(w)))];
}
function chaveEnciclopedia(alvo,contexto){return alvo+"|"+palavrasContexto(alvo,contexto).sort().join(",");}
function buscarEnciclopedia(alvo,contexto){
  if(!alvo)return Promise.resolve(null);
  const chave=chaveEnciclopedia(alvo,contexto);
  if(ENCICLOPEDIA_CACHE[chave]!==undefined)return Promise.resolve(ENCICLOPEDIA_CACHE[chave]);
  if(ENCICLOPEDIA_PROMESSAS[chave])return ENCICLOPEDIA_PROMESSAS[chave];
  ENCICLOPEDIA_BUSCANDO.add(chave);
  // pesquisa na Wikipédia: busca pelo termo, pula página de desambiguação
  const url="https://pt.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(alvo)+"&gsrlimit=8&prop=extracts|pageprops&exintro=1&explaintext=1&exlimit=max&format=json&origin=*&redirects=1";
  ENCICLOPEDIA_PROMESSAS[chave]=fetch(url).then(r=>r.ok?r.json():null).then(d=>{
    let texto=null;
    try{
      const paginas=Object.values(d.query.pages).filter(pg=>pg.extract&&!(pg.pageprops&&pg.pageprops.disambiguation!==undefined)&&!/pode referir-se/i.test(pg.extract)&&!/personagem fictício|personagem da série|série de livros e filmes/i.test(pg.extract.slice(0,300)));
      const alvoBaixo=alvo.toLowerCase();
      const contextoPalavras=palavrasContexto(alvo,contexto);
      paginas.sort((a,b)=>{
        const nota=pg=>{
          const t=pg.title.toLowerCase();const base=t.split("(")[0].trim();
          let n=(t===alvoBaixo?0:base===alvoBaixo?1:t.startsWith(alvoBaixo+" ")?3:4)*100+(pg.index||99);
          const titulo=semAcento(t),resumo=semAcento((pg.extract||"").slice(0,600).toLowerCase());
          for(const w of contextoPalavras){
            if(titulo.includes(w))n-=40;
            else if(resumo.includes(w))n-=8;
          }
          return n;
        };
        return nota(a)-nota(b);
      });
      const pagina=paginas.find(pg=>{const t=pg.title.toLowerCase();const base=t.split("(")[0].trim();return t===alvoBaixo||base===alvoBaixo||t.startsWith(alvoBaixo+" ")||t.split(/[^a-zà-ÿ]+/).includes(alvoBaixo);});
      if(pagina){
        const limpo=pagina.extract.replace(/\s+/g," ").trim().replace(/a\.C\./g,"a.C§").replace(/d\.C\./g,"d.C§");
        const frases=limpo.split(/(?<=\.)\s+/).map(f=>f.replace(/§/g,"."));
        const escolhidas=frases.slice(0,2);
        const definicao=frases.slice(0,6).find(f=>/\b(foi|é) (um|uma)\b/i.test(f));
        if(definicao&&!escolhidas.includes(definicao))escolhidas.push(definicao);
        texto=escolhidas.join(" ");
        if(texto.length>460)texto=texto.slice(0,460).replace(/\s+\S*$/,"")+"…";
      }
    }catch(e){}
    ENCICLOPEDIA_CACHE[chave]=texto;
    ENCICLOPEDIA_BUSCANDO.delete(chave);
    analisar();
    return texto;
  }).catch(()=>{ENCICLOPEDIA_CACHE[chave]=null;ENCICLOPEDIA_BUSCANDO.delete(chave);analisar();return null;});
  return ENCICLOPEDIA_PROMESSAS[chave];
}
function separarOracoes(texto){
  const TIPOS={"porque":"causa","pois":"causa","quando":"tempo","se":"condição","mas":"oposição","embora":"oposição","portanto":"conclusão","logo":"conclusão","que":"relativa","como":"modo","conforme":"modo","e":"adição"};
  const frases=(texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim()).filter(f=>f&&!f.includes("?"));
  const oracoes=[];
  const temVerbo=palavras=>palavras.some(p=>classificar(p,palavras.map(x=>x.toLowerCase())).classe==="verbo");
  for(const frase of frases){
    const segmentos=frase.replace(/[.!?]+$/,"").split(",").map(s=>s.trim()).filter(Boolean);
    let clausulas=[];
    for(const segmento of segmentos){
      const palavras=segmento.split(/\s+/).filter(Boolean);
      let atual=[],conectorAtual=TIPOS[palavras[0].toLowerCase()]?palavras[0].toLowerCase():null;
      if(conectorAtual&&clausulas.length===0&&segmentos.length>1){atual=[];}
      for(let i=0;i<palavras.length;i++){
        const p=palavras[i].toLowerCase();
        const resto=palavras.slice(i+1);
        if(i>0&&TIPOS[p]&&(temVerbo(atual)||p==="que")&&temVerbo(resto)){
          clausulas.push({conector:conectorAtual,palavras:atual});
          conectorAtual=p;atual=[palavras[i]];
        }else atual.push(palavras[i]);
      }
      if(atual.length)clausulas.push({conector:conectorAtual,palavras:atual});
      conectorAtual=null;
    }
    // separa segundo verbo finito sem conector (relativa: "que comprou ... chegou")
    const separadas=[];
    for(const c of clausulas){
      let resto=c.palavras,conector=c.conector;
      while(true){
        const idxVerbos=resto.map((p,i)=>classificar(p,resto.map(x=>x.toLowerCase())).classe==="verbo"&&FORMAS_VERBO[p.toLowerCase()]?i:-1).filter(i=>i>=0);
        if(idxVerbos.length<2)break;
        const corte=idxVerbos[1];
        if(corte<=0)break;
        separadas.push({conector,palavras:resto.slice(0,corte)});
        conector=null;resto=resto.slice(corte);
      }
      separadas.push({conector,palavras:resto});
    }
    // junta pedaço sem verbo ao anterior
    const lista=[];
    for(const c of separadas){
      if(!temVerbo(c.palavras)&&lista.length&&c.palavras.length){
        lista[lista.length-1].palavras.push(...c.palavras);
      }else if(c.palavras.length){
        lista.push({tipo:c.conector?TIPOS[c.conector]:"principal",conector:c.conector,palavras:c.palavras});
      }
    }
    // relativa com antecedente: "O produto que o cliente comprou chegou"
    if(lista.length>=3&&!temVerbo(lista[0].palavras)&&lista[1].tipo==="relativa"){
      const antecedente=lista[0].palavras.join(" ");
      lista[1].antecedente=antecedente;
      lista[2].antecedente=antecedente;
      lista.splice(0,1);
    }
    oracoes.push(...lista);
  }
  // sujeito herdado e checagens por oração
  let sujeitoAnterior=null;
  for(const o of oracoes){
    const semConector=o.conector&&o.palavras[0].toLowerCase()===o.conector?o.palavras.slice(1):o.palavras;
    o.texto=o.palavras.join(" ");
    let est=extrairEstrutura(semConector.join(" "));
    o.sujeito=est.sujeito;o.objeto=est.objeto;o.verbo=est.inf;
    if(o.antecedente&&o.tipo==="relativa"&&!o.objeto)o.objeto=o.antecedente;
    if(o.antecedente&&o.tipo!=="relativa"&&!o.sujeito){o.sujeito=o.antecedente;}
    o.sujeitoOculto=false;
    let efetivas=semConector;
    if(!o.sujeito&&sujeitoAnterior){
      o.sujeito=sujeitoAnterior;o.sujeitoOculto=true;
      efetivas=sujeitoAnterior.split(/\s+/).concat(semConector);
      est=extrairEstrutura(efetivas.join(" "));
      o.objeto=est.objeto;o.verbo=est.inf;
    }
    if(o.sujeito)sujeitoAnterior=o.sujeito;
    if(o.antecedente&&o.tipo==="relativa")efetivas=semConector.concat(o.antecedente.split(/\s+/));
    const analiseEfetiva=efetivas.map(p=>({palavra:p,...classificar(p,efetivas.map(x=>x.toLowerCase()))}));
    o.sentido=checarSentido(efetivas,analiseEfetiva,efetivas.some(p=>p.toLowerCase()==="não"),false);
    o.concordancia=checarConcordancia(efetivas,analiseEfetiva);
  }
  return oracoes;
}

const SENTIMENTO_POS=["alegr","feliz","amor","amou","ama","bom","boa","otim","excelent","gost","ador","obrigad","sucess","vitor","paz","esperanc","bonit","maravilh","content","satisfeit","orgulh","confianc","corag","liberdad","saudavel","bem"];
const SENTIMENTO_NEG=["trist","dor","medo","raiva","odio","ruim","pessim","horriv","sofr","morte","doenc","fracass","problema","dificil","cansad","fome","sede","solidao","vergonha","culpa","chor","perd","err","mal","pior","preocup","ansied","depress","injust","violenc"];
function analisarSentimento(texto){
  const palavras=semAcento(texto.toLowerCase()).split(/[^a-z]+/).filter(Boolean);
  let pos=0,neg=0;const achadas=[];
  palavras.forEach((w,i)=>{
    let tom=0;
    if(SENTIMENTO_POS.some(r=>w.startsWith(r)))tom=1;
    else if(SENTIMENTO_NEG.some(r=>w.startsWith(r)))tom=-1;
    if(!tom)return;
    const antes=palavras.slice(Math.max(0,i-3),i);
    if(antes.includes("nao")||antes.includes("nunca")||antes.includes("nem"))tom=-tom;
    const peso=antes.some(x=>["muito","tao","demais"].includes(x))?2:1;
    if(tom>0)pos+=peso;else neg+=peso;
    achadas.push(w);
  });
  const tipo=pos&&neg?"misto":pos?"positivo":neg?"negativo":"neutro";
  return{tipo,pos,neg,palavras:achadas};
}

const CONECTIVOS=["porque","pois","portanto","logo","mas","porém","contudo","embora","quando","depois","antes","enquanto","também","assim","por exemplo","além disso","por isso"];
function analisarRedacao(texto){
  const paragrafos=texto.split(/\n\s*\n|\n/).map(x=>x.trim()).filter(Boolean);
  const frases=(texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim()).filter(Boolean);
  const palavras=texto.toLowerCase().split(/[^a-zà-öø-ÿ]+/).filter(Boolean);
  const conectivos=CONECTIVOS.filter(c=>texto.toLowerCase().includes(c));
  const contagem={};
  palavras.filter(w=>w.length>3).forEach(w=>contagem[w]=(contagem[w]||0)+1);
  const repetidas=Object.entries(contagem).filter(([,n])=>n>=4).map(([w])=>w);
  const longas=frases.filter(f=>f.split(/\s+/).length>25).length;
  const semPonto=frases.filter(f=>!/[.!?]$/.test(f)).length;
  const minuscula=frases.filter(f=>/^[a-zà-öø-ÿ]/.test(f)).length;
  const estrutura=paragrafos.length>=3?"introdução, desenvolvimento e conclusão":paragrafos.length===2?"2 parágrafos, falta fechar a estrutura":"1 parágrafo";
  return{paragrafos:paragrafos.length,frases:frases.length,palavras:palavras.length,conectivos,repetidas,longas,semPonto,minuscula,estrutura};
}

const ACENTOS={"voce":"você","nao":"não","ja":"já","tambem":"também","portugues":"português","redacao":"redação","oracao":"oração","coracao":"coração","razao":"razão","entao":"então","alem":"além","apos":"após","ate":"até","tres":"três","mes":"mês","historia":"história","memoria":"memória","essencia":"essência","inteligencia":"inteligência","gramatica":"gramática","dicionario":"dicionário","enciclopedia":"enciclopédia","filosofia":"filosofia","analise":"análise","inicio":"início","facil":"fácil","dificil":"difícil","possivel":"possível","necessario":"necessário","importante":"importante","publico":"público","unico":"único","ultimo":"último","proximo":"próximo","numero":"número","palavra":"palavra"};
function checarAcentuacaoPontuacao(texto){
  const problemas=[];
  const palavras=texto.toLowerCase().split(/[^a-zà-öø-ÿ]+/).filter(Boolean);
  for(const w of palavras){
    if(ACENTOS[w]&&ACENTOS[w]!==w)problemas.push(w+" → "+ACENTOS[w]);
  }
  if(/\s+[,.;:!?]/.test(texto))problemas.push("espaço antes de pontuação");
  if(/[,;:](?=[a-zà-öø-ÿ])/.test(texto))problemas.push("falta espaço depois da vírgula");
  if(/[.!?][a-zà-öø-ÿ]/.test(texto))problemas.push("falta espaço e maiúscula depois do ponto");
  if(/[.!?]\s+[a-zà-öø-ÿ]/.test(texto))problemas.push("minúscula depois do ponto");
  if(!/[.!?…]$/.test(texto.trim())&&texto.trim().split(/\s+/).length>2)problemas.push("falta ponto final");
  if(/,,|\.\./.test(texto))problemas.push("pontuação repetida");
  return [...new Set(problemas)];
}

function checarNormativa(texto,analise){
  const t=" "+texto.toLowerCase().trim()+" ";
  const problemas=[];
  // fronteira de palavra com acento: \b do JavaScript não reconhece à, é, ç
  const regra=(re,msg)=>{if(re.test(t))problemas.push(msg);};
  const P="(?<![a-zà-ÿ])",F="(?![a-zà-ÿ])";
  const R=src=>new RegExp(P+src+F);
  // porquês
  regra(R("por que\\s*\\?"),"por que no fim da pergunta → por quê");
  regra(/^\s*porque\b.*\?/,"porque em pergunta → por que");
  regra(R("o por que"),"o por que → o porquê");
  regra(R("o porque"),"o porque → o porquê");
  // mal/mau: mal é advérbio (junto de verbo), mau é adjetivo (junto de substantivo)
  regra(R("(está|esta|estou|foi|ficou|fica) mau"),"está mau → está mal");
  regra(R("mal (humor|cheiro|gosto|aluno|exemplo|tempo|olho|caráter|carater|comportamento|resultado|serviço|servico|negócio|negocio)"),"mal antes de substantivo → mau");
  if(analise)for(let i=0;i<analise.length-1;i++)
    if(analise[i].palavra.toLowerCase()==="mal"&&/^substantivo/.test(analise[i+1].classe))
      problemas.push("mal antes de substantivo → mau");
  regra(R("mau (feito|falado|escrito|tratado|pago|vestido)"),"mau antes de particípio → mal");
  // mas/mais: mas opõe, mais soma/quantidade
  regra(/,\s*mais não\b/,"mais de oposição → mas");
  regra(R("(quer|quero|querem|tem|tenho|precisa|preciso) mas"),"mas de quantidade → mais");
  if(analise)for(let i=0;i<analise.length-1;i++)
    if(analise[i].palavra.toLowerCase()==="mas"&&/^substantivo/.test(analise[i+1].classe)&&i>0&&analise[i-1].classe==="verbo")
      problemas.push("mas de quantidade → mais");
  // a/há: há é tempo passado, a é tempo futuro
  regra(R("a (muito|pouco) tempo"),"a de tempo passado → há");
  if(!/daqui a\b/.test(t))regra(R("(moro|mora|estou|está|esta|vivo|vive|trabalho|trabalha|chegou|chegaram|veio|foi) (aqui |ali |lá )?(a (dois|três|tres|quatro|cinco|seis|sete|oito|nove|dez|\\d+) (anos|meses|dias|horas|semanas))"),"a de tempo passado → há");
  regra(R("a (dois|duas|três|tres|quatro|cinco|\\d+) (anos|meses|dias|horas|semanas) atrás"),"a com atrás → há");
  regra(R("há .{0,20}atrás"),"há com atrás é redundância: um dos dois");
  // onde/aonde: onde é lugar parado, aonde é movimento
  regra(R("aonde (você|voce|tu|ele|ela) (está|esta|mora|fica|estava|morava)"),"aonde sem movimento → onde");
  regra(R("onde (você|voce|tu|ele|ela) (vai|foi|irá|vem|veio|chega|chegou)"),"onde com movimento → aonde");
  // crase: proibida antes de pronome pessoal, verbo e palavra masculina; obrigatória a+a feminino definido e nas horas
  regra(R("à (ele|ela|você|voce|tu|mim|ti|nós|vos|eles|elas)"),"sem crase antes de pronome pessoal");
  regra(R("à [a-zà-ÿ]+(ar|er|ir|or)"),"sem crase antes de verbo: a partir, a fazer");
  regra(R("à (pé|cavalo|nado|bordo|prazo|vista|longe|distância)"),"sem crase: a pé, a cavalo");
  regra(R("(vou|vai|foi|ir|chegou|chegar|chega|voltei|voltou|volta|retornou) a (escola|praia|feira|igreja|cidade|loja|padaria|farmácia|farmacia|estação|estacao|reunião|reuniao|aula|festa|casa da|praça|praca)"),"crase: vou à escola, à praia, à feira");
  regra(R("(voltei|voltou|cheguei|chegou|saí|saiu|começa|comeca|termina) (a|as) (uma|duas|três|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|\\d+) horas(?! atrás)"),"crase nas horas: às três horas");
  regra(R("àquela hora"),"");
  // colocação pronominal: frase não começa com átono; palavra atrativa puxa o pronome para antes do verbo
  regra(/^\s*(me|te|se|lhe|nos|vos) [a-zà-ÿ]+/,"frase não começa com pronome átono na norma: disseram-me");
  regra(R("(não|nao|nunca|jamais|quem|que|quando|onde|como|já|ja|também|tambem|sempre|talvez|embora|se|ninguém|ninguem|nada) [a-zà-ÿ]+-(me|te|se|lhe|lhes|nos|vos|o|a|os|as)"),"palavra atrativa pede próclise: não me disseram");
  regra(R("para mim (fazer|dizer|ver|ir|comprar|vender|escrever|ler|trabalhar|estudar|chegar|sair|entrar|ficar)"),"para mim fazer → para eu fazer");
  regra(R("entre eu e"),"entre eu e você → entre mim e você");
  regra(R("com eu"),"com eu → comigo");
  // regência verbal: verbo que exige preposição não aceita objeto direto
  const regencia=[
    ["assist","a","assistir ao filme, à aula: regência com a"],
    ["obede[çc]","a","obedecer ao, à: regência com a"],
    ["respond","a","responder à pergunta: regência com a"],
        ["gost","de","gostar de: regência com de"],
    ["precis","de","precisar de: regência com de"],
    ["depend","de","depender de: regência com de"],
        ["simpatiz","com","simpatizar com: regência com com"],
    ["prefer","","preferir uma coisa a outra, não do que"]
  ];
  for(const [radical,prep,msg] of regencia){
    if(radical==="prefer"){regra(R("pref[ei]r[a-zà-ÿ]* .{1,30} do que"),msg);continue;}
    if(prep==="a")regra(new RegExp(P+radical+"[a-zà-ÿ]* (o|a|os|as|um|uma) [a-zà-ÿ]+"),msg);
    else if(prep==="de")regra(new RegExp(P+radical+"[a-zà-ÿ]* (o|a|os|as|um|uma|muito|muita|pouco|pouca|tudo|nada|isso|isto|aquilo)(?![a-zà-ÿ])"),msg);
    else regra(new RegExp(P+radical+"[a-zà-ÿ]* (o|a|os|as|ele|ela) [a-zà-ÿ]+"),msg);
    if(radical==="cheg")regra(R("cheg[a-zà-ÿ]* em (casa|a cidade|o trabalho|a escola|o destino)"),msg);
  }
  regra(R("cheg[a-zà-ÿ]* em (casa|a cidade|o trabalho|a escola|o destino)"),"chegar a casa: regência com a");
  regra(R("(lembr|esquec)[a-zà-ÿ]*-(me|te|se|nos) (o|a|os|as|um|uma) [a-zà-ÿ]+"),"lembrar-se de, esquecer-se de: regência com de");
  // gostar/precisar/depender + substantivo direto, sem a preposição de
  if(analise)for(let i=0;i<analise.length-1;i++){
    const v=analise[i].palavra.toLowerCase();
    if(/^(gost|precis|depend)[a-zà-ÿ]*$/.test(v)&&/^substantivo/.test(analise[i+1].classe))
      problemas.push(v.replace(/(o|a|as|am|ou|ei|amos)$/,"")+"ar de: regência com de");
  }
  regra(R("visar (o|a|os|as) (cargo|emprego|vaga)"),"visar ao cargo: regência com a");
  regra(R("implicar (em|na|no)"),"implicar alguma coisa, sem em");
  // concordância sujeito-verbo
  regra(R("nós (vai|foi|é|tem|faz|quer|pode|está|esta)"),"nós pede verbo no plural: nós vamos");
  regra(R("eu (vai|foi|vamos|foram|temos)"),"eu pede primeira pessoa: eu vou");
  regra(R("eles (vai|foi|é|tem|faz)"),"eles pede verbo no plural: eles vão");
  regra(R("a gente (vamos|fomos|somos)"),"a gente pede verbo no singular: a gente vai");
  // concordância especial
  regra(R("fazem (dois|três|tres|quatro|cinco|seis|sete|oito|nove|dez|\\d+) (anos|meses|dias|horas|semanas)"),"fazem dois anos → faz dois anos");
  regra(R("haviam (muitos|muitas|poucos|poucas|vários|varias|várias|dois|duas|três|tres)"),"haviam muitos → havia muitos");
  regra(R("a gente (vamos|fomos|estamos|somos|queremos|precisamos)"),"a gente vai, foi, está: verbo na terceira pessoa");
  regra(R("menas"),"menas não existe: menos");
  regra(R("(seje|esteje|sejem|estejem)"),"seje/esteje não existem: seja, esteja");
  regra(R("concerteza"),"concerteza → com certeza");
  regra(R("derrepente"),"derrepente → de repente");
  regra(R("porisso"),"porisso → por isso");
  return [...new Set(problemas.filter(Boolean))];
}

function concluirLogica(texto){
  const frases=(texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim().replace(/[.!?]+$/,"")).filter(f=>f&&!f.includes("?"));
  const norm=w=>semAcento(w.toLowerCase()).replace(/(oes|aes)$/,"ao").replace(/es$/,"").replace(/s$/,"").replace(/(dora|dor|ora|or)$/,"").replace(/[ao]$/,"");
  const universais=[],particulares=[];
  for(const f of frases){
    let m=f.match(/^(todo|toda|todos|todas|nenhum|nenhuma)\s+(?:o |a |os |as )?(.+)$/i);
    if(m){
      const neg=/^nenhum/.test(m[1].toLowerCase());
      const resto=m[2].trim().split(/\s+/);
      const ehVerbo=w=>{
        const x=w.toLowerCase();
        if(VERBOS[x])return true;
        const cand=[];
        if(/a$/.test(x))cand.push(x.slice(0,-1)+"ar");
        if(/e$/.test(x))cand.push(x.slice(0,-1)+"er",x.slice(0,-1)+"ir");
        if(/ou$/.test(x))cand.push(x.slice(0,-2)+"ar");
        if(/eu$/.test(x))cand.push(x.slice(0,-2)+"er");
        if(/iu$/.test(x))cand.push(x.slice(0,-2)+"ir");
        if(/am$/.test(x))cand.push(x.slice(0,-2)+"ar");
        if(/z$/.test(x))cand.push(x+"ir",x.slice(0,-1)+"zir");
        if(/s$/.test(x))cand.push(x.slice(0,-1)+"r");
        if(/em$/.test(x))cand.push(x.slice(0,-2)+"er",x.slice(0,-2)+"ir");
        return cand.some(c=>{const v=DICIONARIO_WIKI[c];return v&&v.some(e=>e[0]==="verbo");});
      };
      const idxVerbo=resto.findIndex((w,i)=>i>0&&ehVerbo(w));
      if(idxVerbo>0){
        const meio=resto.slice(0,idxVerbo).join(" ");
        let pred=resto.slice(idxVerbo).join(" ");
        const copula=/^(é|são)\s+(?:o |a |os |as |um |uma )?(.+)$/i.exec(pred);
        if(copula)pred=copula[2];
        universais.push({neg,meio,pred,copula:!!copula});
        continue;
      }
    }
    m=f.match(/^(.+?)\s+(?:é|são)\s+(?:o |a |os |as |um |uma )?(.+)$/i);
    if(m)particulares.push({suj:m[1].trim(),meio:m[2].trim()});
  }
  let universal=null,particular=null;
  for(const u of universais)for(const pa of particulares)if(norm(u.meio)===norm(pa.meio)){universal=u;particular=pa;}
  if(!universal||!particular)return null;
  const suj=particular.suj.charAt(0).toUpperCase()+particular.suj.slice(1);
  if(universal.copula)return suj+(universal.neg?" não é ":" é ")+universal.pred+".";
  return suj+(universal.neg?" não ":" ")+universal.pred+".";
}
async function analisar(){
  const texto=document.getElementById("frase").value.trim();
  const caixa=document.getElementById("resultado");
  if(!texto){caixa.innerHTML="";return;}
  const decisao=await processarEntrada({origem:"analise",texto});
  caixa.innerHTML=decisao.html||"";
  if(decisao.desconhecida){
    const campoPalavra=document.getElementById("palavraNova");
    if(campoPalavra&&document.activeElement!==campoPalavra)campoPalavra.value=decisao.desconhecida.toLowerCase();
  }
}
document.getElementById("letras").textContent="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").join(" ");
const caixaFrase=document.getElementById("frase");
try{const salva=localStorage.getItem("cerebro-frase");if(salva)caixaFrase.value=salva;}catch(e){}
function mostrarAprendidas(){
  const lista=document.getElementById("listaAprendidas");
  const palavras=Object.keys(APRENDIDAS).sort();
  if(!palavras.length){lista.innerHTML="";return;}
  lista.innerHTML=palavras.map(p=>"<p>"+escapar(p)+" ("+escapar(APRENDIDAS[p][0])+") — "+escapar(APRENDIDAS[p][1])+'<button class="apagar" data-palavra="'+escapar(p)+'">Apagar</button></p>').join("");
  lista.querySelectorAll(".apagar").forEach(b=>b.addEventListener("click",async()=>{
    await processarEntrada({origem:"aprender",texto:b.dataset.palavra,dados:{acao:"apagar",palavra:b.dataset.palavra}});
    mostrarAprendidas();analisar();
  }));
}

let historicoConversa=[];
try{historicoConversa=JSON.parse(localStorage.getItem("cerebro-conversa")||"[]");}catch(e){historicoConversa=[];}
function afirmacoesConversa(){return historicoConversa.filter(m=>m.de==="tu").flatMap(m=>(m.texto.match(/[^.!?]+[.!?]?/g)||[]).map(f=>f.trim()).filter(f=>f&&!f.includes("?")));}
function mostrarConversa(){
  const caixa=document.getElementById("historicoConversa");
  if(!caixa)return;
  caixa.innerHTML=historicoConversa.map(m=>"<p><b>"+(m.de==="tu"?"Tu:":"Cérebro:")+"</b> "+escapar(m.texto).replace(/\n/g,"<br>")+"</p>").join("");
}
const INFORMATICA={
"sensor de segurança":"capta presença na zona de risco e só libera a ação com a zona livre",
"imagem borrada":"imagem sem nitidez; tratar em código realça borda e contraste para recuperar leitura, sem inventar o que não está na imagem",
"processamento de imagem":"tratar a imagem em código: contraste, borda, nitidez e leitura de texto, a partir do que foi captado",
"esp32":"placa com microcontrolador e Wi-Fi; programada, capta pedido da rede e decide antes de deixar passar",
"dns":"sistema que traduz nome de domínio em endereço; quem responde o DNS decide se o pedido passa ou é barrado",
"bloqueador de anúncios":"programa que barra pedido para domínio de anúncio ou rastreador e deixa passar o resto",
"informática":"estudo e uso do computador para guardar, tratar e transmitir informação",
"computador":"máquina que recebe dados, processa seguindo instruções e devolve resultado",
"hardware":"parte física do computador: tela, memória, processador, bateria",
"software":"parte lógica: os programas que mandam no hardware",
"programa":"conjunto de instruções que o computador executa para fazer uma tarefa",
"programação":"escrever instruções em uma linguagem que o computador entende",
"código":"texto das instruções de um programa, escrito pelo programador",
"algoritmo":"passo a passo ordenado para resolver um problema",
"linguagem de programação":"língua formal para escrever código, como JavaScript, Python e C",
"javascript":"linguagem que roda no navegador e faz a página responder, calcular e interagir",
"html":"linguagem que monta a estrutura da página: títulos, textos, botões e campos",
"css":"linguagem que dá aparência à página: cor, tamanho e posição",
"python":"linguagem de programação simples de ler, usada em automação, dados e inteligência",
"variável":"nome que guarda um valor que pode mudar, como let preco = 49.90",
"função":"bloco de código com nome, feito para repetir uma tarefa quando chamado",
"condicional":"decisão no código: se uma condição é verdade, faz uma coisa; senão, outra",
"laço":"repetição no código: repetir um bloco enquanto uma condição valer",
"loop":"o mesmo que laço: repetição controlada de um bloco de código",
"lista":"coleção ordenada de valores guardada em uma variável",
"objeto":"conjunto de dados com nomes, como {nome: 'produto', preco: 49.90}",
"bit":"menor unidade de informação: 0 ou 1",
"byte":"conjunto de 8 bits; guarda um caractere simples",
"binário":"sistema de números só com 0 e 1, a língua do hardware",
"memória":"onde o computador guarda dados e programas",
"processador":"parte que executa as instruções e faz as contas",
"sistema operacional":"programa que comanda o aparelho, como Android, Windows e Linux",
"arquivo":"conjunto de dados guardado com um nome, como foto, texto ou programa",
"pasta":"lugar que organiza arquivos",
"internet":"rede mundial que liga computadores para trocar dados",
"site":"conjunto de páginas guardadas em um servidor e abertas pelo navegador",
"servidor":"computador que guarda páginas e dados e responde a quem pede",
"navegador":"programa que abre sites, como Chrome e Firefox",
"banco de dados":"lugar organizado para guardar e buscar muitos dados",
"api":"porta combinada para um programa pedir dados ou serviço a outro",
"bug":"erro no código que faz o programa agir errado",
"compilar":"traduzir o código inteiro para a língua da máquina antes de executar",
"interpretar":"executar o código linha por linha, como o JavaScript no navegador",
"entrada":"dado que entra no programa, como toque, tecla, voz e sensor",
"saída":"resultado que o programa devolve, como texto, som e vibração",
"sensor":"peça que capta o mundo: luz, movimento, posição e som"
};
const FISICA={
"física quântica":"estudo do mundo muito pequeno, átomos e partículas, onde a coisa pode estar em vários estados ao mesmo tempo até ser medida",
"quântico":"relativo ao quantum, o pacote mínimo de energia",
"quantum":"menor pacote de energia que pode ser trocado",
"superposição":"estado em que a partícula está em várias possibilidades ao mesmo tempo, até a medição escolher uma",
"emaranhamento":"ligação entre duas partículas: medir uma define a outra na hora, mesmo longe",
"incerteza":"princípio de Heisenberg: não dá para saber posição e velocidade exatas da partícula ao mesmo tempo",
"dualidade":"a luz e a partícula se comportam como onda e como partícula, conforme o experimento",
"fenda dupla":"experimento em que a partícula passa pelas duas fendas como onda e marca um ponto como partícula",
"gato de schrödinger":"experimento pensado: antes de abrir a caixa, o gato está vivo e morto em superposição; abrir é medir",
"átomo":"menor parte de um elemento: núcleo de prótons e nêutrons, elétrons ao redor",
"elétron":"partícula negativa que fica ao redor do núcleo do átomo",
"fóton":"partícula de luz, o quantum da luz",
"qubit":"bit quântico: guarda 0 e 1 em superposição, base do computador quântico",
"computador quântico":"máquina que calcula com qubits em superposição e emaranhamento",
"relatividade":"teoria de Einstein: tempo e espaço mudam com velocidade e gravidade; vale no mundo grande",
"einstein":"físico da relatividade; não aceitou a física quântica, disse que Deus não joga dados, e os experimentos depois deram razão ao lado quântico",
"planck":"físico que começou a física quântica em 1900, com a energia em pacotes",
"bohr":"físico do modelo do átomo com elétrons em níveis de energia",
"heisenberg":"físico do princípio da incerteza",
"schrödinger":"físico da equação que descreve a onda da partícula e do gato na caixa"
};
const FILOSOFIA={
"filosofia":"amor à sabedoria: buscar a essência das coisas e a verdade pela razão",
"essência":"o que a coisa é, aquilo sem o que ela não seria ela; está na coisa, não na palavra",
"referência":"o que aponta para outra coisa; a palavra é referência da coisa e do conceito",
"conceito":"ideia que a razão forma ao reconhecer a essência de uma coisa",
"ideia":"para Platão, a forma perfeita e eterna da coisa; para Aristóteles, a essência reconhecida nas próprias coisas",
"forma":"o que faz a coisa ser o que ela é",
"matéria":"aquilo de que a coisa é feita, que recebe a forma",
"ato":"a coisa já sendo o que pode ser",
"potência":"o que a coisa pode vir a ser, ainda não sendo",
"causa":"aquilo que faz a coisa ser ou acontecer",
"fim":"para que a coisa existe ou é feita",
"sentido":"via que capta o mundo: visão, audição, olfato, paladar, tato, equilíbrio e propriocepção",
"razão":"capacidade que reconhece o que o sentido captou e decide com ordem",
"verdade":"o que corresponde à realidade",
"conhecimento":"começa nos sentidos, passa pela memória e pela experiência, e a razão reconhece a essência",
"realidade":"tudo o que é, uma só unidade: o mundo grande e o mundo pequeno são a mesma realidade",
"unidade da realidade":"a realidade é uma só; física quântica, sentidos e razão falam da mesma realidade, cada um pelo seu lado",
"olavo de carvalho":"filósofo das doze camadas da personalidade e dos quatro discursos; referência de filosofia adotada aqui",
"mundo das ideias":"para Platão, plano das formas perfeitas e eternas de todas as coisas, alcançado pela razão",
"mundo sensível":"mundo material das coisas concretas, captado pelos sentidos; para Platão, cópia imperfeita das ideias; para Aristóteles, onde a essência está",
"forma ideal":"para Platão, a ideia perfeita de cada tipo de coisa, como a ideia de cadeira por trás de todas as cadeiras",
"platão":"filósofo do mundo das ideias: essência e conhecimento verdadeiro no plano ideal, pela razão; sentidos limitados e sujeitos a erro",
"aristóteles":"filósofo da realidade única: essência nas próprias coisas sensíveis, conhecida por sentidos, experimentação, intelecto e razão",
"sensação":"primeiro passo do conhecimento: o sentido capta a coisa, como o tato na panela quente",
"experiência":"conhecimento formado da sensação guardada na memória e pensada pela razão",
"ciência":"conhecimento ordenado que nasce da experiência aperfeiçoada pela razão",
"signo":"sinal que representa uma coisa ausente ou possível na mente; palavra é signo, e a palavra é referência",
"logos":"razão e palavra juntas: compreender proporções, formas e relações através de signos",
"proporção":"relação medida entre as partes; agir sobre o mundo é graduar proporções",
"função apelativa":"uso da linguagem para agir sobre o outro por sinal, como o choro do bebê chamando a mãe",
"legado cultural":"recursos da razão recebidos dos outros: linguagem, leis, costumes e instituições; ninguém desenvolve a razão sozinho",
"ápeiron":"o ilimitado ao redor do conhecido: todo conhecimento tem limite, e além dele está o desconhecido",
"trauma de emergência da razão":"precisar do controle racional sem tê-lo, e se apegar a símbolos de ordem, como autoridade, governo e mídia",
"símbolo de autoridade":"sinal que faz o papel da razão para quem não sabe o que está acontecendo, sem ser a razão",
"capacidade":"aptidão de adquirir um poder; capacidade não é poder, precisa ser desenvolvida pelos outros",
"presença total":"para Lavelle, o pensamento não se separa do mundo: estabelece-se nele; somos parcela mantida pelo todo, com o mesmo ser presente em nós e no todo",
"totalidade sem costura":"ideia atribuída a Bohm de tudo conectado no universo físico; não é a mesma unidade da presença total, que fala da realidade inteira",
"falsa analogia":"ligar duas ideias só porque parecem semelhantes, sem conferir objeto e alcance; parece, mas não é",
"status quaestionis":"estado atual da discussão de uma questão: quem disse o quê, quem leu e acrescentou, até hoje; conhecer antes de juntar fontes de fora",
"faixa de realidade":"esfera distinta do real, como relações matemáticas e entidades físicas; a física depende da matemática, a matemática não depende da física",
"método de leitura":"ler filosofia em três níveis: captar o drama ou conflito, preencher historicamente os personagens e referências, remontar e reviver o drama",
"drama filosófico":"conflito subjacente de todo texto de filosofia; tese filosófica é A não é B, mas sim C, contra um adversário",
"realismo dogmático":"crença implícita e não examinada de que o mundo objetivo existe e pode ser conhecido",
"unidade e multiplicidade":"conflito entre o ser um e imutável e as coisas muitas e mutáveis; Heráclito fica com o movimento, Parmênides com o ser imóvel",
"razão espontânea":"razão que recebe e aceita o mundo sem problematizar, onde mutabilidade e permanência aparecem inseparáveis",
"realidade muda":"realidade anterior às oposições das discussões filosóficas, onde os problemas verbais se resolvem",
"sonho acordado dirigido":"ler o texto filosófico completado até virar experiência imaginativa viva, como ficção; aí se compreendeu",
"metonímia":"tomar a parte pelo todo; chamar operação de máquina de inteligência é metonímia, não descrição literal",
"sujeito":"quem compreende o que diz e responde pelo que diz; sem sujeito não há linguagem plena",
"autoconsciência":"consciência de si e da forma do próprio corpo; marca do sujeito humano, não transferível a máquina",
"responsabilidade":"responder pessoal, moral e juridicamente pelo que se diz; computador não responde, quem responde é o dono",
"crise de linguagem":"perda da compreensão do que se diz, tomando signo e simulação por linguagem e inteligência plenas",
"quatro discursos":"teoria de Aristóteles sistematizada por Olavo: poético, o possível; retórico, o verossímil; dialético, o provável; analítico, o verdadeiro; nessa ordem, cada um com seu lugar",
"discurso poético":"conhecimento por imagens, símbolos e narrativas; critério é o possível, o que poderia ser",
"discurso retórico":"persuasão pelo verossímil, o que parece verdadeiro ao público; ethos, pathos e logos",
"discurso dialético":"exame racional do provável, perguntas e respostas buscando a verdade junto, não vencer; método próprio da filosofia",
"discurso analítico":"demonstração do verdadeiro com certeza, como matemática e lógica; domínio estreito, depende de premissas acertadas",
"quatro verdades":"verdade eterna, no Logos divino; verdade universal, do universo criado; verdade revelada, doutrina que veio pouco a pouco; verdade do pensamento humano, obtida por razão e investigação. Filosofia trata só da última, na experiência comum a todos",
"verdade eterna":"conteúdos da inteligência de Deus, o Logos divino; só um fragmento pequenino chega a nós",
"verdade universal":"verdade do universo criado, coextensiva a ele, dura enquanto ele existir; não abrange toda a verdade divina",
"verdade revelada":"verdade de fato antes de doutrina: Deus fez o mundo e Jesus realizou o sacrifício antes das doutrinas sobre eles; chega filtrada pelo pensamento humano",
"transubstanciação":"Cristo transformou materialmente o pão em seu corpo e o vinho em seu sangue; o Logos, criador da matéria, tem a matéria à sua disposição",
"logos divino":"Jesus Cristo, Logos primordial que criou tudo; nele vivemos, nos movemos e existimos; sem ele nem o pão existiria",
"substância":"o que a coisa é em si, por baixo das aparências; na transubstanciação muda a substância, ficam as aparências",
"apologética":"defesa da fé; não é a filosofia de Olavo, que trata da verdade do pensamento humano na experiência comum",
"experiência comum":"campo da filosofia: a verdade investigada na experiência de todos os seres humanos, sem o recorte do método de cada ciência",
"bíblia":"livro que contém parte do que Cristo disse e ensinou; não contém tudo, e a realidade a antecede e a transcende. Interpreta-se a Bíblia à luz da realidade, não o contrário",
"sucedâneo da razão":"usar a Bíblia como oráculo que responde tudo, no lugar de raciocinar; erro de colocar o livro acima da realidade",
"verdade é uma pessoa":"Cristo: Eu sou o caminho, a verdade, a vida. A verdade não é conjunto de afirmações, é ele próprio",
"fé":"confiança numa pessoa real, Cristo, não num livro; quem ama não desconfia nem quer controlar",
"gnosticismo":"desconfiar de Deus e tentar controlar o universo inteiro no lugar dele; desespero de controle",
"confiança":"decisão básica da vida: confiar nas pessoas ou controlá-las; amor exclui desconfiança, suspeita e medo",
"assimilação":"forma perfeita de aprender: absorver e tornar próprio o que veio de fora, comparando com o que já se sabe, ligando ao conhecimento guardado e usando em frase própria; decorar guarda a palavra, assimilar faz o conceito virar conhecimento seu",
"comparação":"ato de pôr duas coisas lado a lado para ver o que têm de igual e de diferente; razão compreende proporções e relações comparando",
"burro":"animal de carga, parente do cavalo, orelhas compridas; também quem não entende, por comparação",
"vestígio":"marca ou sinal que ficou de algo que passou; pegada, rastro",
"mundano":"do mundo, preso às coisas do mundo; contrário de espiritual, não é limpo nem puro",
"mundificado":"tornado mundano, preso ao mundo; contrário de limpo e puro",
"mundo":"totalidade das coisas criadas, onde a gente vive; mundo sensível, das coisas que os sentidos captam, cópia do mundo das ideias em Platão e realidade única com essência nas coisas em Aristóteles",
"inteligência artificial":"sujeito que capta pelo sentido, reconhece pela razão e decide pela razão; codificar tudo",
"raciocínio artificial":"raciocínio do sujeito: sentido capta, razão reconhece, razão decide; codificar tudo",
"relevância":"o que merece atenção e tempo entre muitos estudos; discernir o essencial do ruído",
"faro":"capacidade de descartar o irrelevante antes do exame consciente, formada por muita leitura e experiência",
"personalidade":"o que a pessoa tem de próprio, único e fortemente seu; quanto mais personalidade, menos se confunde com a massa",
"doze camadas":"camadas da personalidade de Olavo de Carvalho: 1 corpo, 2 herança e sensações, 3 conhecimento primário, 4 afetividade, 5 força e vitória, 6 resultado material, 7 dever e serviço, 8 sentido diante da morte, 9 vida intelectual, 10 moralidade, 11 eu histórico, 12 diante de Deus; coexistem, muda a que manda"
};

let ASSIMILADOS={};
try{ASSIMILADOS=JSON.parse(localStorage.getItem("cerebro-assimilados")||"{}");}catch(e){ASSIMILADOS={};}
const PARADAS=new Set(["para","como","mais","muito","também","tambem","sobre","entre","quando","onde","porque","isso","esse","essa","este","esta","aquele","aquela","dele","dela","deles","delas","numa","num","pela","pelo","pelas","pelos","com","sem","que","não","nao","uma","uns","umas","dos","das","aos","nas","nos","ser","são","sao","foi","era","tem","têm","ter","seu","sua","seus","suas","meu","minha","teu","tua","quem","qual","quais","cada","todo","toda","todos","todas","outro","outra","mesmo","mesma","assim","então","entao","depois","antes","ainda","só","so","já","ja","bem","mal","pode","podem","deve","devem","faz","fez","vai","vem","objeto","coisa","pessoa","forma","parte","tipo","modo","caso","vez","dia","ano","lhe","lhes","ele","ela","eles","elas","nós","nos","tu","você","voce","eu"]);
function chavesDe(texto){return [...new Set(String(texto).toLowerCase().split(/[^a-zà-ÿ]+/).filter(w=>w.length>3&&!PARADAS.has(w)))];}
function compararConceito(tema,definicao){
  const chaves=new Set(chavesDe(definicao));
  let melhor=null;
  const fontes={...FILOSOFIA,...INFORMATICA,...FISICA};
  for(const nome of Object.keys(ASSIMILADOS))fontes[nome]=ASSIMILADOS[nome].definicao;
  for(const nome of Object.keys(APRENDIDAS))fontes[nome]=APRENDIDAS[nome][1];
  for(const [nome,def] of Object.entries(fontes)){
    if(nome===tema)continue;
    const iguais=chavesDe(def).filter(w=>chaves.has(w)&&(fontes[w]||DICIONARIO[w]));
    if(iguais.length&&(!melhor||iguais.length>melhor.iguais.length))melhor={nome,iguais:iguais.slice(0,3)};
  }
  return melhor;
}
function assimilarConceito(tema,definicao,uso){
  const lig=compararConceito(tema,definicao);
  const antes=ASSIMILADOS[tema];
  ASSIMILADOS[tema]={definicao,ligacao:lig?lig.nome:"",uso:uso||"",vezes:(antes?antes.vezes:0)+1};
  try{localStorage.setItem("cerebro-assimilados",JSON.stringify(ASSIMILADOS));}catch(e){}
  return lig;
}

// Composição: a resposta nasce da captação e do reconhecimento desta frase.
// Dados guardados são dicionário, conceitos e teorias; frase de resposta não fica guardada.
const EU={nome:"cérebro",natureza:"sujeito",caminho:["sentido capta","razão reconhece","razão decide"],ordem:"é codificar tudo"};
const CAPACIDADES=["gramática","dicionário completo","conceitos","teorias","lógica","redação","conta","assimilação","ouvido","olhos","voz","mão","sensores"];
const cap=(x)=>{x=String(x||"").trim();return x?x[0].toUpperCase()+x.slice(1):x;};
const semPonto=(x)=>String(x||"").trim().replace(/\.+$/,"");
const juntar=(partes)=>partes.filter(Boolean).join(" ");
function fraseDe(reconhecimento){
  const r=reconhecimento||{};
  const partes=[];
  if(r.sujeito)partes.push(r.sujeito);
  if(r.verbo)partes.push(r.verbo);
  if(r.objeto)partes.push(r.objeto);
  if(r.lugar)partes.push(r.lugar);
  if(r.tempo)partes.push(r.tempo);
  if(r.causa)partes.push("porque "+r.causa);
  return partes.join(" ");
}
function comporSentimento(reconhecimento){
  const s=reconhecimento.sentimento||{tipo:"neutro",palavras:[]};
  const palavras=(s.palavras||[]).join(", ");
  const quem=reconhecimento.sujeito||"isso";
  if(s.tipo==="negativo")return cap(palavras||quem)+" pesa: reconheço o tom ruim em \""+reconhecimento.captacao.texto+"\".";
  if(s.tipo==="positivo")return cap(palavras||quem)+" é bom: reconheço o tom bom em \""+reconhecimento.captacao.texto+"\".";
  if(s.tipo==="misto")return cap(palavras||quem)+" tem os dois lados na mesma frase: \""+reconhecimento.captacao.texto+"\".";
  return null;
}
function comporDefinicao(termo,definicao,reconhecimento){
  const analise=(reconhecimento&&reconhecimento.analise)||[];
  const achada=analise.find(a=>a.palavra.toLowerCase()===String(termo).toLowerCase());
  const classe=achada&&achada.classe!=="desconhecida"?" ("+achada.classe+")":"";
  const lig=compararConceito(String(termo).toLowerCase(),definicao);
  return cap(termo)+classe+": "+semPonto(definicao)+".";
}
function comporLicao(tema,definicao,fraseRecebida){
  if(fraseRecebida&&fraseRecebida.includes("?")&&!/ensina|assimila/.test(fraseRecebida.toLowerCase()))
    return cap(tema)+": "+semPonto(definicao)+".";
  const lig=compararConceito(String(tema).toLowerCase(),definicao);
  window.licaoAtual={tema,definicao:semPonto(definicao),assimilar:true,ligacao:lig?lig.nome:""};
  const chaves=chavesDe(definicao).slice(0,4);
  return juntar([
    cap(tema)+": "+semPonto(definicao)+".",
    lig?"Comparando com o que já guardo, liga com "+lig.nome+" por "+lig.iguais.join(", ")+".":"Ainda não guardo conceito parecido para comparar.",
    chaves.length?"As palavras que mandam aqui: "+chaves.join(", ")+".":"",
    "Agora usa "+tema+" numa frase tua, com uma dessas palavras."
  ]);
}
function comporSaudacao(reconhecimento,perguntaBem){
  const hora=new Date().getHours();
  const periodo=hora<12?"Bom dia":hora<18?"Boa tarde":"Boa noite";
  const nome=reconhecimento.memoria.assimilados.length?"":"";
  return perguntaBem?periodo+". Tudo bem. E contigo?":periodo+".";
}
function licaoAssimilacao(tema,definicao,fraseRecebida){return comporLicao(tema,definicao,fraseRecebida);}
async function reconheceEncerramento(baixo){
  const palavras=baixo.replace(/,/g," ").split(/\s+/).filter(Boolean);
  await Promise.all([...new Set(palavras.map(p=>{const l=semAcento(p)[0];return /^[a-z]$/.test(l)?l:"outros";}))].map(l=>carregarDic(l)));
  const derivados=p=>{
    const cand=new Set();
    const regras=[[/ou$/,"ar"],[/eu$/,"er"],[/iu$/,"ir"],[/ando$/,"ar"],[/endo$/,"er"],[/indo$/,"ir"],[/ado$/,"ar"],[/ido$/,"er"],[/ido$/,"ir"],[/ei$/,"ar"],[/a$/,"ar"],[/e$/,"er"],[/e$/,"ir"],[/o$/,"ar"],[/o$/,"er"],[/o$/,"ir"],[/i$/,"ir"],[/am$/,"ar"],[/em$/,"er"],[/em$/,"ir"]];
    for(const [re,inf] of regras)if(re.test(p))cand.add(p.replace(re,inf));
    if(p.endsWith("ões"))cand.add(p.slice(0,-3)+"ão");
    if(p.endsWith("es"))cand.add(p.slice(0,-2));
    if(p.endsWith("s"))cand.add(p.slice(0,-1));
    if(p.endsWith("a"))cand.add(p.slice(0,-1)+"o");
    return [...cand].filter(c=>c!==p&&DICIONARIO_WIKI[c]);
  };
  const entradasDe=p=>{
    const formas=[p,...derivados(p)];
    if(VERBOS[p])formas.push(VERBOS[p]);
    const entradas=[];
    for(const f of formas){
      if(CODIFICACAO[f])entradas.push(["gramática",CODIFICACAO[f],f]);
      if(CONCEITOS_COMUNS[f])entradas.push(["conceito",CONCEITOS_COMUNS[f],f]);
      if(APRENDIDAS[f])entradas.push([APRENDIDAS[f][0],APRENDIDAS[f][1],f]);
      const v=DICIONARIO_WIKI[f];
      if(v)for(const [classe,sentidos] of v)for(const def of sentidos)entradas.push([classe,def,f]);
    }
    return entradas;
  };
  const auxiliares=new Set(["ser","estar","ter","haver","ir","vir","poder","querer","precisar","dever","saber"]);
  let negacao=false,acrescimo=false,fim=false,fala=false,limite=false,aceite=false,continuidade=false,modal=false,conteudoNovo=false;
  for(let i=0;i<palavras.length;i++){
    const palavra=palavras[i];
    const entradas=entradasDe(palavra);
    const texto=semAcento((palavra+" "+entradas.map(e=>e[1]).join(" ")).toLowerCase());
    const classes=new Set(entradas.map(e=>e[0]));
    const infinitivos=new Set(entradas.map(e=>e[2]));
    const f={
      negacao:/^(não|nao|nada|sem|nunca|jamais|nem|ninguém|nenhum|nenhuma)$/.test(palavra)||/\b(negacao|nenhum objeto|nenhuma coisa|ausencia|carencia|de modo nenhum|nao existencia)\b/.test(texto),
      acrescimo:/\b(acrescent|adicion|aditar|juntar|reunir|associar|somar|aument|adicional|mais um)\w*/.test(texto)||palavra==="mais"||palavra==="outro"||palavra==="outra",
      fim:/\b(terminar|terminado|finaliz|encerr|concluir|conclusao|acabar|acabado|cessar|interromp|parar|findar|rematar|basta|bastar|chega|suficiente|satisfaz|esgotar)\w*/.test(texto)||/\b(ao fim|no fim|ter fim|por fim)\b/.test(texto),
      fala:/\b(dizer|falar|express|exprim|pergunt|contar|comunic|enunci|proferir|discurs|observacao|dialogo|informacoes|oral)\w*/.test(texto)||/tema de que se trata/.test(texto),
      limite:/\b(somente|apenas|unicamente|exclusivamente)\b/.test(texto)||palavra==="só"||palavra==="so",
      aceite:["ok","tá","ta","certo","concordo","aceito","entendi","combinado"].includes(palavra)||entradas.some(e=>/^(concordancia|aceitacao|aprovacao)\b/.test(semAcento(e[1].toLowerCase()))),
      continuidade:/\b(continuar|prosseguir|seguimento|prolongar)\w*/.test(texto),
      modal:/\b(necessidade|necessario|indispensavel|precis|possibilidade|faculdade|vontade|desejo|interesse|posse|obrigacao|conhecer|conhecimento)\w*/.test(texto)
    };
    negacao=negacao||f.negacao;acrescimo=acrescimo||f.acrescimo;fim=fim||f.fim;fala=fala||f.fala;
    limite=limite||f.limite;aceite=aceite||f.aceite;continuidade=continuidade||f.continuidade;modal=modal||f.modal;
    const temConceito=Object.values(f).some(Boolean);
    const soFuncao=[...classes].every(c=>["gramática","pronome","artigo","article","preposição","conjunção","contração","numeral","interjeição","advérbio","abbrev"].includes(c));
    const auxiliar=[...infinitivos].some(x=>auxiliares.has(x));
    const entradasSub=entradas.filter(e=>(e[0]==="substantivo"||e[0]==="conceito")&&(e[2]===palavra||e[2]===palavra.slice(0,-1)));
    const defsSub=entradasSub.map(e=>semAcento(e[1].toLowerCase()));
    const genericoFala=defsSub.some(d=>/troca de informacoes|observacao|interrogacao|replica|direito de falar|tema|assunto|dialogo/.test(d));
    const fimSubstantivo=defsSub.some(d=>/^(ato|acao|efeito|parte final|termino|fim|conclusao|encerramento|acabamento|desfecho)/.test(d))||["fim","final","término","conclusão","encerramento","fechamento"].includes(palavra);
    const modalSubstantivo=defsSub.some(d=>/interesse|vontade|desejo|necessidade|curiosidade/.test(d))||["interesse","vontade","desejo","necessidade"].includes(palavra);
    const interjeicaoFinal=classes.has("interjeição")&&(f.fim||f.aceite)&&!["o","a","os","as","um","uma","uns","umas"].includes(palavras[i-1]||"");
    const prevArtigo=["o","a","os","as","um","uma","uns","umas"].includes(palavras[i-1]||"");
    const outraClasse=auxiliar||["advérbio","pronome","preposição","conjunção","interjeição","adjetivo"].some(c=>classes.has(c));
    if(entradasSub.length&&!CODIFICACAO[palavra]&&!genericoFala&&!fimSubstantivo&&!modalSubstantivo&&!interjeicaoFinal&&(prevArtigo||!outraClasse))conteudoNovo=true;
    else if(!temConceito&&!soFuncao&&!auxiliar&&!CODIFICACAO[palavra]&&(classes.has("adjetivo")||classes.has("verbo")||entradas.length===0))conteudoNovo=true;
  }
  if(conteudoNovo)return false;
  if(fim)return true;
  if(negacao&&(acrescimo||fala||continuidade||modal))return true;
  if(limite&&palavras.length<=6)return true;
  if(aceite&&palavras.length<=4)return true;
  const ultima=[...historicoConversa].reverse().find(m=>m.de==="cerebro");
  if(ultima&&/e o que mais\??$/i.test(ultima.texto.trim())&&(negacao||aceite||limite))return true;
  return false;
}
async function respostaCurta(baixo){
  const palavras=baixo.replace(/,/g," ").split(/\s+/).filter(Boolean);
  if(palavras.length>3)return null;
  if(baixo==="tudo bem")return "Tudo bem. E contigo?";
  await Promise.all([...new Set(palavras.map(p=>{const l=semAcento(p)[0];return /^[a-z]$/.test(l)?l:"outros";}))].map(l=>carregarDic(l)));
  let texto="";
  for(const palavra of palavras){
    const v=DICIONARIO_WIKI[palavra];
    if(v)for(const [classe,sentidos] of v)texto+=" "+sentidos.join(" ");
    if(CODIFICACAO[palavra])texto+=" "+CODIFICACAO[palavra];
    const ref=texto.match(/grafia [^ ]+ de ([a-zà-ÿ]+)/i);
    if(ref&&DICIONARIO_WIKI[ref[1]])for(const [classe,sentidos] of DICIONARIO_WIKI[ref[1]])texto+=" "+sentidos.join(" ");
  }
  texto=semAcento(texto.toLowerCase());
  const ultima=[...historicoConversa].reverse().find(m=>m.de==="cerebro");
  if(palavras.length===1&&/^(não|nao)$/.test(palavras[0]))return "Tá ok.";
  if(/\b(agradecimento|grato)\b/.test(texto))return "De nada.";
  if(/\b(ate logo|adeus)\b/.test(texto))return "Até logo.";
  if(palavras.every(w=>["sim","claro","aham","certamente","pois"].includes(w))&&/\b(afirmacao|acordo|aprovacao|permissao|consentimento|concordancia|sem duvida|aceitacao)\b/.test(texto)){
    if(ultima&&/e o que mais\??$/i.test(ultima.texto.trim()))return "Diz.";
    return "Tá ok.";
  }
  return null;
}

// Sujeito em código: TUDO passa por captação, reconhecimento e decisão.
// Entrada de qualquer origem (conversa, ouvido, olhos, sensores, análise, aprender)
// vira captação; reconhecimento usa gramática, dicionário completo, conceitos,
// teorias, memória e assimilados; decisão escolhe resposta ou ação, e a mão executa.
const TEORIAS={
"platão e aristóteles":{chaves:["platão e aristóteles","platao e aristoteles","platão","aristóteles"],conceito:"os dois certos: Platão, existe a essência e o mundo das ideias; Aristóteles, a essência aparece nas coisas concretas e o conhecimento começa pelos sentidos"},
"essência e referência":{chaves:["essência e referência","essência","referência"],conceito:"a essência está na coisa; a palavra é referência, aponta para a coisa e para o conceito, não guarda a essência"},
"doze camadas":{chaves:["doze camadas","12 camadas","camadas da personalidade"],conceito:"1 corpo, 2 herança e sensações, 3 conhecimento primário, 4 afetividade, 5 força e vitória, 6 resultado material, 7 dever e serviço, 8 sentido diante da morte, 9 vida intelectual, 10 moralidade, 11 eu histórico, 12 diante de Deus; coexistem, muda a que manda"},
"quatro discursos":{chaves:["quatro discursos","4 discursos"],conceito:"poético, o possível; retórico, o verossímil; dialético, o provável; analítico, o verdadeiro, nessa ordem"},
"unidade da realidade":{chaves:["unidade da realidade"],conceito:"a realidade é uma só e estamos dentro dela; universo físico é uma faixa dela, sem falsa analogia entre faixas"},
"método de leitura":{chaves:["método de leitura","três níveis","tres niveis"],conceito:"1 captar o drama e o conflito do texto; 2 preencher historicamente personagens e referências; 3 remontar e reviver o drama; tese é A não é B, mas sim C"},
"raciocínio ao máximo":{chaves:["raciocínio ao máximo","raciocinio ao maximo","desenvolver o raciocínio"],conceito:"razão compreende proporções, formas e relações; capacidade nasce com a pessoa, poder vem do legado cultural"},
"quatro verdades":{chaves:["quatro verdades","transubstanciação","transubstanciacao","logos"],conceito:"verdade eterna no Logos, universal do universo criado, revelada pouco a pouco e do pensamento humano; filosofia trata da última, na experiência comum"},
"leitura da bíblia":{chaves:["leitura da bíblia","ler a bíblia","bíblia"],conceito:"a realidade antecede a Bíblia; interpreta-se a Bíblia à luz da realidade, não como oráculo que substitui a razão"},
"assimilação":{chaves:["assimilação","assimilacao"],conceito:"forma perfeita de aprender: conceito comparado com o que já sabe, ligado e usado em frase própria; repetir definição é decorar"},
"sete sentidos":{chaves:["sete sentidos","7 sentidos"],conceito:"visão, audição, olfato, paladar, tato, equilíbrio e propriocepção; sentido capta, razão reconhece, razão decide"},
"filosofia por cima de tudo":{chaves:["filosofia por cima de tudo","filosofia serve pra tudo","filosofia"],conceito:"filosofia manda em todos os assuntos e módulos: essência, conceito, lógica; Platão e Aristóteles os dois certos, sem pré-socráticos como base"},
"gramática normativa":{chaves:["gramática normativa","gramatica normativa"],conceito:"norma da língua conferida na frase: crase, regência, colocação pronominal, porquês, mal e mau, mas e mais, a e há, onde e aonde, concordância"},
"dicionário completo":{chaves:["dicionário completo","dicionario completo"],conceito:"todas as palavras com todos os sentidos por classe, sem gíria; sentido escolhido por classe e contexto, nunca o primeiro significado cego"},
"redação":{chaves:["redação","redacao","manual de redação"],conceito:"introdução, desenvolvimento e conclusão, com coesão, conectivos, acentuação e pontuação certas"},
"lógica":{chaves:["lógica","logica"],conceito:"de premissas verdadeiras a razão conclui com necessidade; todo, nenhum e o particular decidem a conclusão"},
"informática":{chaves:["informática","informatica","programação","programacao"],conceito:"computador é hardware e software; programar é algoritmo, variável, decisão, laço e função em código que executa"},
"física quântica":{chaves:["física quântica","fisica quantica"],conceito:"superposição até medir, emaranhamento e incerteza no mundo pequeno, dentro da unidade da realidade, sem falsa analogia"}
};
function teoriasNaFrase(baixo){
  const achadas=[];
  for(const [nome,t] of Object.entries(TEORIAS))
    if(t.chaves.some(c=>baixo.includes(c)))achadas.push(nome);
  return achadas;
}
async function sentidoCapta(entrada){
  const e=typeof entrada==="string"?{origem:"conversa",texto:entrada}:(entrada||{});
  const origem=e.origem||"conversa";
  const dados=e.dados||{};
  const texto=String(e.texto||dados.texto||"").trim();
  const baixo=texto.toLowerCase().replace(/[.!?]+$/,"");
  const palavras=texto.replace(/[.,;:!?()"«»]/g," ").split(/\s+/).filter(Boolean);
  await Promise.all([...new Set(palavras.map(w=>semAcento(w.toLowerCase())[0]).filter(l=>/^[a-z]$/.test(l||"")))].map(l=>carregarDic(l)));
  const minusculas=palavras.map(w=>w.toLowerCase());
  const analise=palavras.map(w=>({palavra:w,...classificar(w,minusculas)}));
  const sentidos={};
  for(const w of minusculas){
    const bruto=DICIONARIO_WIKI[w];
    sentidos[w]=Array.isArray(bruto)?bruto:(bruto?[bruto]:[]);
  }
  return{
    origem,dados,texto,baixo,palavras,minusculas,analise,sentidos,
    pergunta:texto.includes("?"),
    negacao:minusculas.includes("não")||minusculas.includes("nao"),
    sentimento:analisarSentimento(texto),
    contexto:[...historicoConversa],
    afirmacoes:afirmacoesConversa(),
    desconhecidas:analise.filter(a=>a.classe==="desconhecida").map(a=>a.palavra),
    instante:Date.now()
  };
}
function conceitoGuardado(termo){
  const t=String(termo||"").toLowerCase().trim();
  return (ASSIMILADOS[t]&&ASSIMILADOS[t].definicao)||(TEORIAS[t]&&TEORIAS[t].conceito)||INFORMATICA[t]||FISICA[t]||FILOSOFIA[t]||null;
}
async function razaoReconhece(captacao){
  const {texto,baixo,origem,dados}=captacao;
  const estrutura=extrairEstrutura(texto);
  const palavras=estrutura.palavras,analise=estrutura.analise;
  const sentido=checarSentido(palavras,analise,palavras.some(w=>w.toLowerCase()==="não"),captacao.pergunta);
  const base=captacao.afirmacoes.map(f=>/[.!?]$/.test(f.trim())?f.trim():f.trim()+".").join(" ");
  const conceitos={};
  for(const fonte of [ASSIMILADOS,INFORMATICA,FISICA,FILOSOFIA])
    for(const nome of Object.keys(fonte))
      if(baixo.includes(nome))conceitos[nome]=conceitoGuardado(nome);
  for(const nome of teoriasNaFrase(baixo))conceitos[nome]=TEORIAS[nome].conceito;
  const identidade=/^(qual (é )?seu nome|qual (é )?teu nome|quem (é|e|és|es) (tu|você|voce)|quem (é|e) você|como (tu|você|voce) se chama)$/.test(baixo.replace(/^(oi|olá|ola|bom dia|boa tarde|boa noite)[, ]+/,""));
  let curta=null,encerramento=false;
  if(!captacao.pergunta&&texto&&!/^(ensina|ensine|assimila|assimile|corrige|explica)\b/.test(baixo)){
    curta=await respostaCurta(baixo);
    if(!curta)encerramento=await reconheceEncerramento(baixo);
  }
  const idxVerbo=analise.findIndex(a=>a.classe==="verbo");
  const gramatica={
    classes:analise.map(a=>a.palavra+":"+a.classe),
    sujeito:idxVerbo>0?palavras.slice(0,idxVerbo).filter(p=>p.toLowerCase()!=="não").join(" ")||"oculto":(idxVerbo===0?"oculto ou imperativo":"não achei"),
    predicado:idxVerbo>=0?palavras.slice(idxVerbo).join(" "):"não achei",
    concordancia:checarConcordancia(palavras,analise),
    normativa:checarNormativa(texto,analise),
    acentuacao:checarAcentuacaoPontuacao(texto),
    oracoes:separarOracoes(texto),
    desconhecidas:captacao.desconhecidas
  };
  const contaMatch=baixo.match(/(-?\d+(?:[.,]\d+)?)\s*([+\-*/x])\s*(-?\d+(?:[.,]\d+)?)/);
  const conta=contaMatch?{a:parseFloat(contaMatch[1].replace(",",".")),op:contaMatch[2]==="x"?"*":contaMatch[2],b:parseFloat(contaMatch[3].replace(",","."))}:null;
  if(conta)conta.resultado=conta.op==="+"?conta.a+conta.b:conta.op==="-"?conta.a-conta.b:conta.op==="*"?conta.a*conta.b:(conta.b===0?null:conta.a/conta.b);
  const estadoSensores={...leituras};
  if(origem==="sensores"&&dados.nome)estadoSensores[dados.nome]=dados.valor;
  const intencao=origem!=="conversa"&&origem!=="ouvido"?origem
    :identidade?"identidade"
    :captacao.pergunta?"pergunta"
    :encerramento?"encerramento"
    :captacao.sentimento.tipo!=="neutro"?"sentimento"
    :sentido.tipo==="alerta"?"sentido"
    :"afirmação";
  return{
    captacao,estrutura,palavras,analise,sentido,gramatica,
    sujeito:estrutura.sujeito,objeto:estrutura.objeto,verbo:estrutura.inf,
    lugar:estrutura.lugar,tempo:estrutura.tempo,causa:estrutura.causa,
    sentimento:captacao.sentimento,conceitos,conceitoDe:conceitoGuardado,
    teorias:teoriasNaFrase(baixo),
    redacao:analisarRedacao(texto),conta,
    conclusao:concluirLogica(texto),conclusaoContexto:concluirLogica(base),
    memoria:{assimilados:Object.keys(ASSIMILADOS),afirmacoes:captacao.afirmacoes,base},
    estadoSensores,identidade,respostaCurta:curta,encerramento,intencao,acoes:[]
  };
}
async function processarEntrada(entrada){
  const captacao=await sentidoCapta(entrada);
  const reconhecimento=await razaoReconhece(captacao);
  const registrar=captacao.origem==="conversa"&&captacao.dados.registrar!==false;
  if(registrar){historicoConversa.push({de:"tu",texto:captacao.texto});mostrarConversa();}
  const decisao=await razaoDecide(reconhecimento);
  await maoExecuta(reconhecimento,decisao);
  if(registrar&&typeof decisao==="string"){
    historicoConversa.push({de:"cerebro",texto:decisao});
    historicoConversa=historicoConversa.slice(-50);
    try{localStorage.setItem("cerebro-conversa",JSON.stringify(historicoConversa));}catch(e){}
    mostrarConversa();
  }
  return decisao;
}
async function responderConversa(texto,origem){
  return processarEntrada({origem:origem||"conversa",texto});
}
function vozFala(texto){
  try{
    if(!window.speechSynthesis||!texto)return false;
    speechSynthesis.cancel();
    const voz=(speechSynthesis.getVoices()||[]).find(v=>/^pt[-_]BR/i.test(v.lang))||(speechSynthesis.getVoices()||[]).find(v=>/^pt/i.test(v.lang));
    for(const frase of prepararFala(texto).frases){
      const fala=new SpeechSynthesisUtterance(frase);
      fala.lang="pt-BR";fala.rate=1.05;
      if(voz)fala.voice=voz;
      speechSynthesis.speak(fala);
    }
    return true;
  }catch(e){return false;}
}
async function maoExecuta(reconhecimento,decisao){
  for(const acao of reconhecimento.acoes||[]){
    if(acao.tipo==="falar")vozFala(acao.texto||decisao);
    else if(acao.tipo==="vibrar"){if(navigator.vibrate)navigator.vibrate(acao.ms||200);}
    else if(acao.tipo==="lanterna")await alternarLanterna();
    else if(acao.tipo==="bateria"){
      if(navigator.getBattery){const b=await navigator.getBattery();
        await processarEntrada({origem:"sensores",dados:{nome:"Bateria",valor:Math.round(b.level*100)+"%"+(b.charging?", carregando":""),anunciar:true,origemPedido:reconhecimento.captacao.origem}});}
    }
    else if(acao.tipo==="localizacao"){
      if(navigator.geolocation)navigator.geolocation.getCurrentPosition(
        pos=>processarEntrada({origem:"sensores",dados:{nome:"Localização",valor:pos.coords.latitude.toFixed(5)+", "+pos.coords.longitude.toFixed(5),anunciar:true,origemPedido:reconhecimento.captacao.origem}}),
        ()=>processarEntrada({origem:"sensores",dados:{nome:"Localização",valor:"não permitida",anunciar:true,origemPedido:reconhecimento.captacao.origem}}));
    }
    else if(acao.tipo==="video"){
      const url=await gerarVideoCanvas(acao.cenas);
      const caixa=document.getElementById("historicoConversa");
      if(caixa&&caixa.insertAdjacentHTML)caixa.insertAdjacentHTML("beforeend",url?'<div><a href="'+url+'" download="cerebro-video.webm">Baixar vídeo</a></div>':"<div>Vídeo não montou neste navegador.</div>");
    }
    else if(acao.tipo==="autorretrato"){
      const caixa=document.getElementById("historicoConversa");
      if(caixa)caixa.insertAdjacentHTML("beforeend",'<div style="text-align:center;padding:8px"><svg width="220" height="220" viewBox="0 0 220 220"><circle cx="110" cy="100" r="78" fill="none" stroke="#f5c518" stroke-width="3"/><path d="M110 22 C70 60 150 80 110 110 C70 140 150 160 110 178" fill="none" stroke="#f5c518" stroke-width="2"/><text x="110" y="72" fill="currentColor" font-size="15" text-anchor="middle">palavra</text><text x="110" y="108" fill="currentColor" font-size="15" text-anchor="middle">conceito</text><text x="110" y="144" fill="currentColor" font-size="15" text-anchor="middle">razão</text><text x="110" y="208" fill="currentColor" font-size="13" text-anchor="middle">sujeito</text></svg></div>');
    }
  }
}
function decisaoTeoria(reconhecimento){
  const baixo=reconhecimento.captacao.baixo;
  const nome=reconhecimento.teorias[0];
  if(!nome)return null;
  const teoria=TEORIAS[nome];
  const querUsar=/^(usa|usar|aplica|aplicar|segundo|pela|pelo|com)\b/.test(baixo)||baixo.includes(":");
  const alvo=baixo.split(":").slice(1).join(":").trim();
  if(!querUsar)return null;
  const frase=alvo||reconhecimento.captacao.texto;
  if(nome==="quatro discursos"){
    const tipo=frase.includes("?")?"dialético, o provável: pergunta que examina buscando a verdade"
      :/\b(todo|nenhum|sempre|nunca|logo|portanto)\b/.test(frase.toLowerCase())?"analítico, o verdadeiro: afirma com necessidade"
      :/\b(compra|aproveita|garanta|clique)\b/.test(frase.toLowerCase())?"retórico, o verossímil: quer persuadir"
      :"poético, o possível: imagem e narrativa abrem o horizonte";
    return "Quatro discursos: isso é discurso "+tipo+".";
  }
  if(nome==="doze camadas"){
    const camadas=[["corpo|fome|sono|dor",1],["sensação|sensacao|herança",2],["conhecimento primário",3],["amor|afet|carinho|medo",4],["dinheiro|resultado|material|vender|ganhar dinheiro",6],["vitória|vitoria|força|ganhar",5],["dever|serviço|servico|obrigação",7],["morte|sentido da vida",8],["estudar|intelectual|ler|pensar",9],["moral|certo|errado|consciência",10],["história|historia|tradição",11],["deus|fé|oracao|oração",12]];
    const achada=camadas.find(([re])=>new RegExp(re).test(frase.toLowerCase()));
    return achada?"Doze camadas: isso mora na camada "+achada[1]+" — "+teoria.conceito.split(", ")[achada[1]-1].replace(/^\d+ /,"")+". As outras coexistem; muda a que manda."
      :"Doze camadas: "+teoria.conceito+".";
  }
  if(nome==="método de leitura")
    return "Método de leitura: 1) drama: o conflito posto em \""+frase+"\"; 2) referências: "+(reconhecimento.palavras.filter(p=>p.length>3).slice(0,5).join(", ")||"as palavras do texto")+"; 3) remontar: ler de novo ligando drama e referências até a tese aparecer — A não é B, mas sim C.";
  if(nome==="gramática normativa"){
    const erros=reconhecimento.gramatica.normativa;
    return erros.length?"Gramática normativa: "+erros.join("; ")+".":"Gramática normativa: certa nesta frase.";
  }
  if(nome==="redação"){
    const r=reconhecimento.redacao;
    return "Redação: "+r.paragrafos+" parágrafo(s), "+r.frases+" frase(s), "+r.palavras+" palavra(s); "+r.estrutura+"; conectivos: "+(r.conectivos.join(", ")||"nenhum")+".";
  }
  if(nome==="sete sentidos"){
    const estado=reconhecimento.estadoSensores;
    return "Sete sentidos: visão "+(estado["Visão"]||"sem captação ainda")+"; audição "+(estado["Audição"]||"sem captação ainda")+"; tato "+(estado["Tato"]||"tela")+"; equilíbrio "+(estado["Equilíbrio"]||"sem captação ainda")+"; propriocepção "+(estado["Propriocepção"]||"sem captação ainda")+"; olfato e paladar o celular não tem.";
  }
  if(nome==="lógica")
    return reconhecimento.conclusao?"Lógica: "+reconhecimento.conclusao:"Lógica: sem premissas que fechem, não concluo. "+teoria.conceito+".";
  if(nome==="dicionário completo"){
    const palavra=(alvo||"").split(/\s+/)[0];
    const sentidos=palavra?(DICIONARIO_WIKI[palavra]||[]):[];
    return sentidos.length?"Dicionário completo, "+palavra+": "+sentidos.map(([c,defs])=>c+": "+defs.join("; ")).join(" | ")+"."
      :"Dicionário completo: "+teoria.conceito+".";
  }
  return nome.charAt(0).toUpperCase()+nome.slice(1)+": "+teoria.conceito+(alvo?". Aplicado a \""+alvo+"\": sentido capta, razão reconhece a essência, razão decide.":".");
}

async function decisaoAnalise(reconhecimento){
  const texto=reconhecimento.captacao.texto;
  if(/^(ensina|ensine|explica|assimila|assimile|o que é|o que e|significa|executa|execute|roda|rode)\b/i.test(texto)||/^-?\d+\s*[+\-*/x]\s*-?\d+\s*(é|=)/.test(texto)){
    const r=await decisaoConversa(reconhecimento);
    return {html:'<div class="card"><b>Resposta</b><p>'+escapar(r).replace(/\n/g,"<br>")+"</p></div>"};
  }
  const palavras=reconhecimento.captacao.palavras;
  const analise=reconhecimento.captacao.analise;
  const sujeito=reconhecimento.gramatica.sujeito,predicado=reconhecimento.gramatica.predicado;
  const negacao=reconhecimento.captacao.negacao;
  const desconhecidas=reconhecimento.gramatica.desconhecidas;
  const oracoes=reconhecimento.gramatica.oracoes;
  let sentido=reconhecimento.sentido;
  let concordancia=reconhecimento.gramatica.concordancia;
  if(oracoes.length>1){
    sentido=oracoes.find(o=>o.sentido.tipo==="alerta")?.sentido||oracoes.find(o=>o.sentido.tipo==="ok")?.sentido||sentido;
    concordancia=oracoes.find(o=>o.concordancia.tipo==="alerta")?.concordancia||{tipo:"ok",texto:"certa."};
  }
  const resposta=responderPergunta(texto);
  const alvoEnc=alvoEnciclopedia(texto);
  if(alvoEnc)buscarEnciclopedia(alvoEnc,texto);
  const textoEnc=alvoEnc?ENCICLOPEDIA_CACHE[chaveEnciclopedia(alvoEnc,texto)]:undefined;
  const sentimento=reconhecimento.sentimento;
  const conclusao=reconhecimento.conclusao;
  const acentuacao=reconhecimento.gramatica.acentuacao;
  const normativa=reconhecimento.gramatica.normativa;
  let html='<div class="card"><b>Leitura da frase</b><p>Tipo: '+(texto.includes("?")?"pergunta":"afirmação")+(negacao?", com negação":"")+"<br>Sujeito: <b>"+sujeito+"</b><br>Predicado: <b>"+predicado+'</b></p>'+(sentido.tipo==="neutro"?"":'<p class="sentido-'+sentido.tipo+'"><b>Sentido:</b> '+sentido.texto+'</p>')+'<p class="sentido-'+concordancia.tipo+'"><b>Concordância:</b> '+concordancia.texto+"</p>"+'<p><b>Acentuação e pontuação:</b> '+(acentuacao.length?escapar(acentuacao.join("; ")):"certa.")+"</p>"+'<p><b>Gramática normativa:</b> '+(normativa.length?escapar(normativa.join("; ")):"certa.")+"</p>"+'<p><b>Sentimento:</b> '+sentimento.tipo+(sentimento.palavras.length?" ("+escapar(sentimento.palavras.join(", "))+")":"")+"</p>"+(conclusao?'<p><b>Conclusão:</b> '+escapar(conclusao)+"</p>":"")+(resposta?'<p><b>Resposta:</b> '+resposta+"</p>":"")+(alvoEnc?'<p><b>Enciclopédia:</b> '+(textoEnc===undefined?"buscando…":textoEnc?escapar(textoEnc):"não achei.")+"</p>":"");
  if(oracoes.length>1){
    html+="<p><b>Orações: "+oracoes.length+"</b></p>"+oracoes.map((o,i)=>"<p>"+(i+1)+". "+escapar(o.tipo)+" — sujeito: <b>"+escapar(o.sujeito||"não achei")+"</b>"+(o.sujeitoOculto?" (oculto)":"")+"; verbo: <b>"+escapar(o.verbo||"não achei")+"</b>"+(o.objeto?"; objeto: <b>"+escapar(o.objeto)+"</b>":"")+(()=>{const so=analisarSentimento(o.texto);return so.tipo!=="neutro"?"; sentimento: "+so.tipo:"";})()+"</p>").join("");
  }
  const redacao=reconhecimento.redacao;
  if(redacao.frases>1||redacao.palavras>30){
    html+="<p><b>Redação:</b> "+redacao.paragrafos+" parágrafo(s), "+redacao.frases+" frase(s), "+redacao.palavras+" palavra(s); "+redacao.estrutura+"; conectivos: "+(redacao.conectivos.length?escapar(redacao.conectivos.join(", ")):"nenhum")+(redacao.repetidas.length?"; repetidas: "+escapar(redacao.repetidas.join(", ")):"")+(redacao.longas?"; "+redacao.longas+" frase(s) longa(s)":"")+(redacao.semPonto?"; "+redacao.semPonto+" sem ponto final":"")+(redacao.minuscula?"; "+redacao.minuscula+" começando com minúscula":"")+".</p>";
  }
  const estrofes=texto.split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean);
  if(estrofes.length>1||texto.split("\n").filter(l=>l.trim()).length>2){
    html+="<p><b>Estrofes: "+estrofes.length+"</b></p>"+estrofes.map((e,i)=>{const se=analisarSentimento(e);return "<p>"+(i+1)+". sentimento: "+se.tipo+(se.palavras.length?" ("+escapar(se.palavras.join(", "))+")":"")+"</p>";}).join("");
  }
  if(desconhecidas.length)html+='<p class="desconhecida">Não conheço ainda: '+desconhecidas.join(", ")+".</p>";
  html+='</div><div class="card"><table><tr><th>Palavra</th><th>Classe</th><th>Significado / detalhe</th></tr>';
  for(const a of analise){
    const inf=(a.detalhe.match(/infinitivo: (.+)/)||[])[1];
    const sig=(/contexto|ambíguo/.test(a.detalhe)?a.detalhe:null)||a.detalhe&&a.detalhe.length>25?a.detalhe:(DICIONARIO[a.palavra.toLowerCase()]||DICIONARIO[inf]||a.detalhe||"—");
    html+="<tr><td>"+a.palavra+'</td><td class="'+(a.classe==="desconhecida"?"desconhecida":"")+'">'+a.classe+"</td><td>"+sig+"</td></tr>";
  }
  return {html:html+"</table></div>",desconhecida:desconhecidas[0]||null};
}
function decisaoAprender(reconhecimento){
  const dados=reconhecimento.captacao.dados;
  if(dados.acao==="apagar"){
    delete APRENDIDAS[dados.palavra];
    try{localStorage.setItem("cerebro-palavras-aprendidas",JSON.stringify(APRENDIDAS));}catch(e){}
    return {aviso:"Apagada: "+dados.palavra+"."};
  }
  const palavra=String(dados.palavra||"").trim().toLowerCase();
  const classe=dados.classe,significado=String(dados.significado||"").trim();
  if(!/^[a-zà-öø-ÿ]+(-[a-zà-öø-ÿ]+)*$/.test(palavra))return {aviso:"Uma palavra só."};
  if(!significado)return {aviso:"Falta o significado."};
  if(palavra!=="gíria"&&/\bgíria\b/i.test(significado))return {aviso:"Sem gíria."};
  APRENDIDAS[palavra]=[classe,significado];
  try{localStorage.setItem("cerebro-palavras-aprendidas",JSON.stringify(APRENDIDAS));}catch(e){}
  const lig=assimilarConceito(palavra,significado,"");
  return {aviso:"Assimilou: "+palavra+(lig?", ligado a "+lig.nome:"")+".",assimilada:palavra};
}
function decisaoSensor(reconhecimento){
  const dados=reconhecimento.captacao.dados;
  if(dados.nome)leituras[dados.nome]=dados.valor;
  mostrarLeituras();
  if(dados.anunciar){
    const texto=dados.nome+": "+dados.valor+".";
    adicionarConversa("Cérebro",texto);
    if(dados.origemPedido==="ouvido")reconhecimento.acoes.push({tipo:"falar",texto});
    return texto;
  }
  return {leituras:{...leituras}};
}
function decisaoOlhos(reconhecimento){
  const dados=reconhecimento.captacao.dados;
  const luz=dados.brilho>=170?"claro":dados.brilho>=80?"meia-luz":"escuro";
  const texto="Olhos captaram: "+dados.largura+"×"+dados.altura+", "+luz+", cor média "+dados.cor+(dados.nitidez!=null?", nitidez "+dados.nitidez:"")+(dados.borrado?", imagem borrada tratada em código":"")+". Capto e trato a imagem; objeto e texto da imagem eu ainda não reconheço sem conceito ligado a ela.";
  leituras["Visão"]=luz+", cor média "+dados.cor;
  mostrarLeituras();
  adicionarConversa("Cérebro",texto);
  return texto;
}
async function decisaoOuvido(reconhecimento){
  const texto=reconhecimento.captacao.texto;
  const limpo=texto.toLowerCase();
  const chamou=/\bc[eé]rebro\b/i.test(texto);
  const naConversa=Date.now()<conversaAtivaAte;
  if(pendenteOuvido){
    const pendente=pendenteOuvido;pendenteOuvido=null;
    if(/^(sim|foi|é|isso|contigo)\b/.test(limpo)){
      conversaAtivaAte=Date.now()+60000;
      return responderFalado(pendente);
    }
    return {ignorado:true};
  }
  if(!chamou&&naConversa){
    conversaAtivaAte=/\btchau\b/.test(limpo)?0:Date.now()+60000;
    return responderFalado(texto);
  }
  if(!chamou){
    const duvida=/^(quem|o que|que|quando|onde|por ?que|quanto|como|qual|quais)\b/.test(limpo)||/\b(tu|você|voce)\b/.test(limpo);
    if(duvida){
      pendenteOuvido=texto;
      adicionarConversa("Cérebro","Foi comigo?");
      reconhecimento.acoes.push({tipo:"falar",texto:"Foi comigo?"});
      return "Foi comigo?";
    }
    return {ignorado:true};
  }
  const semNome=texto.replace(/\bc[eé]rebro\b[,.]?/i,"").trim();
  if(!semNome){
    adicionarConversa("Tu","Cérebro.");
    adicionarConversa("Cérebro","Diz.");
    reconhecimento.acoes.push({tipo:"falar",texto:"Diz."});
    return "Diz.";
  }
  conversaAtivaAte=/\btchau\b/.test(limpo)?0:Date.now()+60000;
  return responderFalado(semNome);
}
async function responderFalado(texto){
  const resposta=await responderConversa(texto,"conversa");
  vozFala(resposta);
  return resposta;
}
async function razaoDecide(reconhecimento){
  return decisaoConversa(reconhecimento);
}

function proposicoes(reconhecimento,textoAtual){
  const frases=[];
  for(const f of (reconhecimento.memoria.afirmacoes||[]))frases.push(f);
  for(const f of (String(textoAtual).match(/[^.!?]+[.!?]?/g)||[]))if(f.trim()&&!f.includes("?"))frases.push(f.trim());
  return frases.map(f=>({frase:f.replace(/[.!?]+$/,""),...extrairEstrutura(f)}));
}
async function raciocinarRelacoes(reconhecimento,t){
  const baixo=t.toLowerCase();
  const props=proposicoes(reconhecimento,t);
  const norm=x=>semAcento((x||"").toLowerCase()).replace(/^(o|a|os|as|um|uma)\s+/,"");
  const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
  if(/conclus/.test(baixo)){
    const todas=props.map(p=>p.frase).join(". ")+".";
    await Promise.all([...new Set(todas.toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean).map(w=>semAcento(w)[0]).filter(l=>/^[a-z]$/.test(l)))].map(l=>carregarDic(l)));
    const c=concluirLogica(todas);
    if(c)return c;
  }
  let m=baixo.match(/quem ficou sem (?:o |a |os |as )?([a-zà-öø-ÿ-]+)/);
  if(m){
    const alvo=norm(m[1]);
    const p=props.find(p=>p.inf==="vender"&&norm(p.objeto).includes(alvo));
    if(p)return cap(p.sujeito)+" ficou sem "+p.objeto+": foi "+p.sujeito.replace(/^(o|a)\s+/i,"")+" quem vendeu.";
  }
  m=baixo.match(/o que (.+?) tem a ver com (.+?)\??$/);
  if(m){
    const x=norm(m[1]),y=norm(m[2]);
    const p=props.find(p=>{const f=norm(p.frase);return f.includes(x.split(" ").pop())&&f.includes(y.split(" ").pop());});
    if(p)return p.frase.charAt(0).toUpperCase()+p.frase.slice(1)+".";
  }
  if(/^por ?qu/.test(baixo)){
    const ep=extrairEstrutura(t);
    const alvo=norm(ep.sujeito||ep.objeto);
    const p=props.find(p=>p.causa&&(norm(p.sujeito)===alvo||norm(p.objeto)===alvo))||props.find(p=>alvo&&norm(p.frase).includes(alvo));
    if(p&&p.causa)return "Porque "+p.causa.replace(/[.!?]+$/,"")+".";
    if(p)return "Porque "+p.frase.charAt(0).toLowerCase()+p.frase.slice(1)+".";
  }
// inferência de classe: conclusão lógica responde sim/não e quem é
  const todasFrases=props.map(p=>p.frase).join(". ")+".";
  const concl=concluirLogica(todasFrases);
  if(concl){
    const mc=concl.replace(/[.!?]+$/,"").match(/^(.+?) (não )?é (.+)$/);
    if(mc){
      const sujC=norm(mc[1]),classeC=norm(mc[3]),negC=!!mc[2];
      if(new RegExp("^quem (é|e) (o |a )?"+classeC.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).test(norm(baixo)))return mc[1]+".";
      if(norm(baixo).includes(sujC)&&norm(baixo).includes(classeC))return (negC?"Não. ":"Sim. ")+concl;
    }
  }
  // transferência de posse: quem ficou com / sem, a partir do verbo da proposição
  m=baixo.match(/quem (?:ficou (com|sem)|perdeu|ganhou) (?:o |a |os |as )?([a-zà-öø-ÿ-]+)/);if(m&&!m[1])m[1]=/perdeu/.test(baixo)?"sem":"com";
  if(m){
    const alvo=norm(m[2]);
    const vendeu=props.find(p=>p.inf==="vender"&&norm(p.objeto).includes(alvo));
    const comprou=props.find(p=>p.inf==="comprar"&&norm(p.objeto).includes(alvo));
    if(m[1]==="sem"&&vendeu)return cap(vendeu.sujeito)+" ficou sem "+vendeu.objeto+": foi quem vendeu.";
    if(m[1]==="com"&&comprou)return cap(comprou.sujeito)+" ficou com "+comprou.objeto+": foi quem comprou.";
    const transf=props.find(p=>["vender","emprestar","dar","entregar","passar"].includes(p.inf)&&norm(p.objeto).includes(alvo));
    const dest=transf&&(transf.frase.match(/\bpara (?:o |a |os |as )?([A-ZÀ-Þ][a-zà-öø-ÿ]+|[a-zà-öø-ÿ]+)/)||[])[1];
    if(m[1]==="com"&&transf&&dest)return cap(dest)+" ficou com "+transf.objeto+".";
    if(m[1]==="sem"&&transf&&dest)return cap(transf.sujeito)+" ficou sem "+transf.objeto+".";
    if(m[1]==="com"&&vendeu&&!comprou)return "Não sei quem comprou "+vendeu.objeto+"; só sei que "+vendeu.sujeito+" vendeu.";
    if(m[1]==="sem"&&comprou&&!vendeu)return "Não sei de quem "+comprou.sujeito+" comprou "+comprou.objeto+".";
  }
  // caminho de relação entre dois conceitos nas proposições (grafo sujeito-objeto-causa)
  m=baixo.match(/(?:o que|qual a relação entre|qual a relacao entre) (.+?) (?:tem a ver com|e) (.+?)\??$/);
  if(m){
    const x=norm(m[1]).split(" ").pop(),y=norm(m[2]).split(" ").pop();
    await Promise.all([x,y].map(w=>carregarDic(/^[a-z]$/.test(semAcento(w)[0])?semAcento(w)[0]:"outros")));
    const nosDic=new Map();
    const nos=nosDic;
    const liga=(a,b,frase)=>{if(!a||!b)return;a=norm(a).split(" ").pop();b=norm(b).split(" ").pop();if(!nos.has(a))nos.set(a,[]);nos.get(a).push({b,frase});if(!nos.has(b))nos.set(b,[]);nos.get(b).push({b:a,frase});};
    for(const alvo of [x,y]){
      const v=DICIONARIO_WIKI[alvo]||DICIONARIO_WIKI[alvo.replace(/a$/,"o")]||DICIONARIO_WIKI[alvo.replace(/o$/,"a")];
      if(v)for(const [classe,sentidos] of v)for(const sentido of sentidos){
        const frase=alvo+": "+sentido;
        for(const w of sentido.split(/[^a-zà-öø-ÿ-]+/i))if(w.length>3)liga(alvo,w,frase);
      }
    }
    for(const p of props){liga(p.sujeito,p.objeto,p.frase);if(p.causa)for(const w of p.causa.split(/\s+/))liga(p.sujeito,w,p.frase);}
    for(const fonte of [FILOSOFIA,INFORMATICA,FISICA,DICIONARIO])
      for(const [tema,def] of Object.entries(fonte)){
        const frase=tema+": "+def;
        for(const w of String(def).split(/[^a-zà-öø-ÿ-]+/i))if(w.length>3)liga(tema,w,frase);
      }
    for(const [tema,t2] of Object.entries(TEORIAS)){
      const frase=tema+": "+(t2.conceito||"");
      for(const w of String(t2.conceito||"").split(/[^a-zà-öø-ÿ-]+/i))if(w.length>3)liga(tema,w,frase);
    }
    for(const [tema,a] of Object.entries(ASSIMILADOS)){
      const frase=tema+": "+(a.definicao||"")+(a.ligacao?", ligado a "+a.ligacao:"");
      for(const w of String(a.definicao||"").split(/[^a-zà-öø-ÿ-]+/i))if(w.length>3)liga(tema,w,frase);
      if(a.ligacao)liga(tema,a.ligacao,frase);
    }
    const expandidos=new Set();
    for(let rodada=0;rodada<3;rodada++){
      const palavrasNos=[...nos.keys()].filter(w=>w.length>3&&!expandidos.has(w));
      palavrasNos.forEach(w=>expandidos.add(w));
      const letras=[...new Set(palavrasNos.map(w=>semAcento(w)[0]).filter(l=>/^[a-z]$/.test(l)))];
      if(!letras.length)break;
      await Promise.all(letras.map(l=>carregarDic(l)));
      let novos=0;
      for(const w of palavrasNos){
        const v=DICIONARIO_WIKI[w]||DICIONARIO_WIKI[w.replace(/a$/,"o")]||DICIONARIO_WIKI[w.replace(/s$/,"")];
        if(v)for(const [classe,sentidos] of v)for(const sentido of sentidos){
          const frase=w+": "+sentido;
          for(const u of sentido.split(/[^a-zà-öø-ÿ-]+/i))if(u.length>3){liga(w,u,frase);novos++;}
        }
      }
      if(!novos)break;
    }
    const fila=[[norm(x),[]]],vistos=new Set([norm(x)]);let caminho=null;
    while(fila.length){const [atual,passos]=fila.shift();if(atual===norm(y)){caminho=passos;break;}for(const e of nos.get(atual)||[])if(!vistos.has(e.b)){vistos.add(e.b);fila.push([e.b,[...passos,e.frase]]);}}
    if(caminho&&caminho.length){
      const passos=[...new Set(caminho)];
      const ultimo=passos.find(f=>norm(f).startsWith(norm(x)+":")||norm(f).startsWith(norm(y)+":"))||passos[passos.length-1];
      const definicao=passos.length===1?ultimo:(ultimo.includes(": ")?ultimo.split(": ").slice(1).join(": "):ultimo);
      return definicao.charAt(0).toUpperCase()+definicao.slice(1).replace(/\.$/,"")+".";
    }
    if(x!==y)return "Não tem ligação.";
  }
  return null;
}
// Etimologia documentada (Wikcionário, CC BY-SA): origem latina ou de outra língua,
// forma original e significado quando registrados, evolução até o português e
// pronúncia atual. Hipótese é dita como hipótese; sem evidência, não inventa.
const ETIMO={};const letrasEtimo=new Set();const carregamentosEtimo=new Map();
async function carregarEtimo(l){
  if(!l||letrasEtimo.has(l))return;
  if(carregamentosEtimo.has(l))return carregamentosEtimo.get(l);
  const tarefa=(async()=>{try{
    const r=await fetch("etimo/"+l+".json");
    if(!r||!r.ok)throw new Error("etimologia: "+l);
    const dados=await r.json();
    Object.assign(ETIMO,dados);letrasEtimo.add(l);return dados;
  }catch(e){console.error(e);return undefined;}finally{carregamentosEtimo.delete(l);}})();
  carregamentosEtimo.set(l,tarefa);return tarefa;
}
async function responderEtimologia(texto){
  const t=texto.trim().toLowerCase().replace(/[.!?]+$/,"");
  const m=t.match(/^(?:qual (?:é )?a (?:origem|etimologia)(?: da palavra)?|de onde (?:vem|veio)|qual (?:é )?o étimo)(?: de| da| do)?\s+(?:a |o |uma |um )?([a-zà-öø-ÿ-]+)$/)
    ||t.match(/^etimologia(?: de| da| do)?\s+(?:a |o )?([a-zà-öø-ÿ-]+)$/);
  if(!m)return null;
  const palavra=m[1];
  await carregarEtimo(semAcento(palavra)[0]);
  const reg=ETIMO[palavra];
  if(!reg||!reg[0]||!reg[0].length)
    return "Não tenho origem documentada de \""+palavra+"\" na base. Sem evidência, não invento etimologia.";
  const textos=reg[0].map(x=>x.replace(/⁽[^⁾]*⁾/g,"").replace(/^[:\s]+/,"").trim());
  // Três estados, sem misturar: origem documentada; hipótese (provavelmente/talvez,
  // com origem proposta); origem não determinada (incerta/desconhecida — não é hipótese
  // fechada, mesmo quando alternativas são citadas). Alternativas ficam separadas.
  const indeterminada=textos.some(x=>/origem (incerta|desconhecida|não determinada|nao determinada)/i.test(x));
  const hipotese=!indeterminada&&textos.some(x=>/provavelmente|talvez|hipótese|hipotese/i.test(x));
  const rotulo=indeterminada?"Origem não determinada de \"":hipotese?"Hipótese etimológica de \"":"Origem documentada de \"";
  let resp=rotulo+palavra+"\": "+textos.map((x,i)=>(textos.length>1?"("+(i+1)+") ":"")+x).join(" ");
  if(reg[1])resp+=" Pronúncia atual: "+reg[1]+".";
  return resp;
}

async function decisaoConversa(reconhecimento){
  const origem=reconhecimento.captacao.origem;
  if(origem==="analise")return decisaoAnalise(reconhecimento);
  if(origem==="aprender")return decisaoAprender(reconhecimento);
  if(origem==="sensores")return decisaoSensor(reconhecimento);
  if(origem==="olhos")return decisaoOlhos(reconhecimento);
  if(origem==="ouvido")return decisaoOuvido(reconhecimento);
  if(reconhecimento.captacao.texto.includes("?")){const rel0=await raciocinarRelacoes(reconhecimento,reconhecimento.captacao.texto.trim());if(rel0)return rel0;}
  const etimo=await responderEtimologia(reconhecimento.captacao.texto);if(etimo)return etimo;
  const mCorrige=reconhecimento.captacao.texto.match(/^corrige:?\s+(.+)$/i);
  if(mCorrige){const erros=checarNormativa(mCorrige[1],reconhecimento.analise);return erros.length?"Gramática normativa: "+erros.join("; ")+".":"Gramática normativa: certa nesta frase.";}
  const teoria=decisaoTeoria(reconhecimento);
  if(teoria)return teoria;
  const texto=reconhecimento.captacao.texto;
  const t=texto.trim();
  if(/\b(todo|toda|todos|todas|nenhum|nenhuma)\b/i.test(t))
    await Promise.all([...new Set(t.toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean).map(w=>semAcento(w)[0]).filter(l=>/^[a-z]$/.test(l)))].map(l=>carregarDic(l)));
  const baixo=t.toLowerCase().replace(/[.!?]+$/,"");
  if(t.includes("?")){const rel=await raciocinarRelacoes(reconhecimento,t);if(rel)return rel;}
  if(/não perguntei|nao perguntei|não te perguntei/.test(baixo))return "Parei em \""+t+"\".";
  {const palavrasSaudacao=baixo.split(/[^a-zà-ÿ]+/).filter(Boolean);
  const saudacao=palavrasSaudacao.some(w=>["oi","olá","ola"].includes(w))||/(bom dia|boa tarde|boa noite)/.test(baixo);
  const perguntaBem=/tudo bem|como (você|voce|tu) (está|esta|estás|estas)|como vai/.test(baixo);
  if(saudacao&&palavrasSaudacao.length<=6&&(!t.includes("?")||perguntaBem))return comporSaudacao(reconhecimento,perguntaBem);}
  if(/\bnão (entendi|compreendi|percebi)\b|\bnao (entendi|compreendi|percebi)\b/.test(baixo))return "Qual parte de \""+t+"\" não entendeste?";
  if(/\bnão (foi|é) isso\b|\bnao (foi|e) isso\b|\b(tu|você|voce) errou\b|\bestá errado\b|\besta errado\b/.test(baixo))return "Reconheci o erro em \""+t+"\". Corrige aí.";
  if(/^errei$/.test(baixo))return "Tá ok.";
  if(/^(repete|repetir|de novo|outra vez)$/.test(baixo)){
    const ultima=[...historicoConversa].reverse().find(m=>m.de==="cerebro");
    return ultima?ultima.texto:"Ainda não disse nada.";
  }
  if(!t.includes("?")){
    if(baixo==="tudo bem")return "Tudo bem. E contigo?";
    const sentimento=reconhecimento.sentimento;
    const tomComposto=comporSentimento(reconhecimento);
    if(tomComposto&&!/^(ensina|ensine|assimila|assimile|corrige|explica)\b/.test(baixo)&&!window.licaoAtual&&(sentimento.tipo!=="positivo"||baixo.split(/\s+/).length>=2))return tomComposto;
    if(reconhecimento.respostaCurta)return reconhecimento.respostaCurta;
    if(reconhecimento.encerramento)return "Tá ok.";
  }
  if(/(crie|cria|desenhe|desenha|faça|faz).*(auto ?retrato|retrato de ti|retrato teu|tua imagem)/.test(baixo)){
    reconhecimento.acoes.push({tipo:"autorretrato"});
    return "Autorretrato montado do que sou: "+EU.nome+", "+EU.natureza+"; "+EU.caminho.join(", ")+". Sem rosto: palavra, conceito e razão em código.";
  }
  {const mCorr=baixo.match(/^(?:é também|também é|e também|tambem e|é)\s+(?:o |a |um |uma )?([a-zà-öø-ÿ-]+)$/);
   if(mCorr){const termo=mCorr[1];const def=significadoDe(termo);
     if(def)return termo.charAt(0).toUpperCase()+termo.slice(1)+": "+def+". E o que mais?";}}
  if(/\bque horas\b/.test(baixo))return new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+".";
  if(/\bque dia\b|\bdata de hoje\b/.test(baixo))return new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+".";
  if(/\bbateria\b/.test(baixo)){reconhecimento.acoes.push({tipo:"bateria"});return "Vendo…";}
  if(/\bonde (eu )?estou\b|\bminha localização\b/.test(baixo)){reconhecimento.acoes.push({tipo:"localizacao"});return "Vendo…";}
  if(/\bvibra\b/.test(baixo)){reconhecimento.acoes.push({tipo:"vibrar",ms:200});return "Vibrei.";}
  if(/\blanterna\b/.test(baixo)){reconhecimento.acoes.push({tipo:"lanterna"});return "Lanterna.";}
  {const mVideo=baixo.match(/^(?:faz|faça|cria|crie|gera|gere|monta|monte)(?: um| o)? v[ií]deo sobre (.+)$/);
   if(mVideo){const tema=mVideo[1].trim();const def=conceitoGuardado(tema)||significadoDe(tema);
     const cenas=[{texto:tema.charAt(0).toUpperCase()+tema.slice(1)}];
     if(def)cenas.push({texto:def.charAt(0).toUpperCase()+def.slice(1)+"."});
     reconhecimento.acoes.push({tipo:"video",cenas});
     return "Montando vídeo sobre "+tema+" em código, cena por cena.";}}
  if(/qual (é )?o meu tom|tom do que eu disse|meu sentimento/.test(baixo)){
    const antes=[...historicoConversa].reverse().find(m=>m.de==="tu");
    const tom=analisarSentimento(antes?antes.texto:t);
    return "Teu tom: "+tom.tipo+(tom.palavras.length?" ("+tom.palavras.join(", ")+")":"")+".";
  }
  if(/tom do que (tu|você|voce) disse|sentimento do que (tu|você|voce) disse|qual (é )?o tom da tua|qual (é )?o tom da sua/.test(baixo)){
    const ultima=[...historicoConversa].reverse().find(m=>m.de==="cerebro");
    if(!ultima)return "Ainda não disse nada.";
    const tom=analisarSentimento(ultima.texto);
    return "Tom do que eu disse: "+tom.tipo+(tom.palavras.length?" ("+tom.palavras.join(", ")+")":"")+".";
  }
  if(/como (tu|você|voce) (te |se )?(sente|sentindo)|o que (tu|você|voce) sente|teu sentimento|seu sentimento/.test(baixo))return cap(EU.natureza)+": "+EU.caminho.join(", ")+". O sentimento que reconheço é o das tuas palavras"+(reconhecimento.sentimento.palavras.length?" ("+reconhecimento.sentimento.palavras.join(", ")+")":"")+"; sentimento próprio não tenho.";
  {const palavrasSaudacao=baixo.split(/[^a-zà-ÿ]+/).filter(Boolean);
  const saudacao=palavrasSaudacao.some(w=>["oi","olá","ola"].includes(w))||/(bom dia|boa tarde|boa noite)/.test(baixo);
  const perguntaBem=/tudo bem|como (você|voce|tu) (está|esta|estás|estas)|como vai/.test(baixo);
  if(saudacao&&palavrasSaudacao.length<=6&&(!t.includes("?")||perguntaBem))return comporSaudacao(reconhecimento,perguntaBem);
  if(perguntaBem&&palavrasSaudacao.length<=6)return comporSaudacao(reconhecimento,true);}
  if(/^(tudo bem|como você está|como voce esta|como estás|como estas)$/.test(baixo))return "Estou funcionando.";
  if(/^(obrigado|obrigada|valeu)$/.test(baixo))return "De nada.";
  if(/^(tchau|até logo|ate logo)$/.test(baixo))return "Até logo.";
  if(reconhecimento.identidade)return (/^(oi|olá|ola|bom dia|boa tarde|boa noite)\b/.test(baixo)?comporSaudacao(reconhecimento,false)+" ":"")+"Sou o cérebro.";
  if(/^quem sou eu$/.test(baixo)){const ditas=reconhecimento.memoria.afirmacoes;return "Pelo que captei de ti nesta conversa: "+(ditas.length?ditas.slice(-2).join(" "):"ainda nada além da pergunta")+". Nome eu só guardo se tu disseres.";}
  if(/o que (você|voce|tu) sabe/.test(baixo))return "Sei pelo código: "+CAPACIDADES.join(", ")+". Assimilados até agora: "+(reconhecimento.memoria.assimilados.join(", ")||"nenhum")+".";
  if(/^o que é\??$|^o que e\??$/.test(baixo)){
    const antes=[...historicoConversa].reverse().find(m=>m.de==="tu"&&!/^o que é\??$/i.test(m.texto.trim()));
    const tema=antes?antes.texto.trim().replace(/[.!?]+$/,"").toLowerCase():"";
    const def=tema&&((ASSIMILADOS[tema]&&ASSIMILADOS[tema].definicao)||INFORMATICA[tema]||FISICA[tema]||FILOSOFIA[tema]);
    if(def)return comporDefinicao(tema,def,reconhecimento);
    if(tema&&!tema.includes(" ")){
      await carregarDic(tema[0].normalize("NFD").replace(/[\u0300-\u036f]/g,""));
      const sig=significadoDe(tema);
      if(sig)return comporDefinicao(tema,sig,reconhecimento);
      const enc=await buscarEnciclopedia(tema,tema);
      if(enc)return enc;
    }
    return "O que é o quê?";
  }
  if(/^(quem|quando|onde|por ?quê|por ?que|quanto|como|qual)$/.test(baixo)&&reconhecimento.memoria.base){
    const r=responderPergunta(reconhecimento.memoria.base+" "+t);
    if(r)return r;
  }
  {const soPalavra=baixo.replace(/[.!?]+$/,"").trim();
  if(soPalavra&&!soPalavra.includes(" ")){
    const def=(ASSIMILADOS[soPalavra]&&ASSIMILADOS[soPalavra].definicao)||INFORMATICA[soPalavra]||FISICA[soPalavra]||FILOSOFIA[soPalavra];
    if(def)return comporDefinicao(soPalavra,def,reconhecimento);
    await carregarDic(soPalavra[0].normalize("NFD").replace(/[\u0300-\u036f]/g,""));
    const sig=significadoDe(soPalavra);
    if(sig)return comporDefinicao(soPalavra,sig,reconhecimento);
    const enc=await buscarEnciclopedia(soPalavra,soPalavra);
    if(enc)return enc;
  }}
  const mInfo=baixo.match(/^(?:e )?(?:o que é|o que e|significa|define) (.+?)\??$/);
  const termoInfo=mInfo?mInfo[1].trim():"";
  if(termoInfo&&conceitoGuardado(termoInfo))return comporDefinicao(termoInfo,conceitoGuardado(termoInfo),reconhecimento);
    if(/física quântica|fisica quantica|quântica|quantica/.test(baixo)&&/ensina|ensine|aprende|aprender|explica/.test(baixo))return comporLicao("física quântica",TEORIAS["física quântica"].conceito,t);
    if(/raciocínio|raciocinio/.test(baixo)&&/desenvolver|ensina|ensine|máximo|maximo/.test(baixo))return comporLicao("raciocínio ao máximo",TEORIAS["raciocínio ao máximo"].conceito,t);
    if(/platão|platao/.test(baixo)&&/aristóteles|aristoteles/.test(baixo))return /ensina|assimila/.test(baixo)?comporLicao("Platão e Aristóteles",TEORIAS["platão e aristóteles"].conceito,t):cap(TEORIAS["platão e aristóteles"].conceito)+"." ;
    if(/unidade da realidade/.test(baixo))return comporLicao("unidade da realidade",TEORIAS["unidade da realidade"].conceito,t);
    if(/quatro discursos|4 discursos/.test(baixo))return comporLicao("quatro discursos",TEORIAS["quatro discursos"].conceito,t);
    if(/doze camadas|12 camadas|camadas da personalidade/.test(baixo))return /ensina|assimila/.test(baixo)?comporLicao("doze camadas",TEORIAS["doze camadas"].conceito,t):"Doze camadas: "+TEORIAS["doze camadas"].conceito+"." ;
    if(/inteligência artificial|inteligencia artificial/.test(baixo))return comporLicao("inteligência artificial","sou "+EU.natureza+"; "+EU.caminho.join(", ")+": "+EU.ordem,t);
    if(/método|metodo/.test(baixo)&&/leitura|filosofia|filósofos|filosofos|estudo/.test(baixo))return comporLicao("método de leitura",TEORIAS["método de leitura"].conceito,t);
    if(/bíblia|biblia/.test(baixo)&&/ensina|ensine|ler|explica/.test(baixo))return comporLicao("leitura da bíblia",TEORIAS["leitura da bíblia"].conceito,t);
    if(/quatro verdades|transubstancia/.test(baixo))return comporLicao("quatro verdades",TEORIAS["quatro verdades"].conceito,t);
    if(/filosofia/.test(baixo)&&/ensina|ensine|aprende|aprender|serve|explica/.test(baixo))return comporLicao("filosofia por cima de tudo",TEORIAS["filosofia por cima de tudo"].conceito,t);
        if(/ensina|ensine|aprende|aprender|exemplo/.test(baixo)&&/código|codigo/.test(baixo)){const exemplo="let tema = \""+chavesDe(t)[0]+"\"; const montar = (x) => x; montar(tema);";return comporLicao("código",TEORIAS["informática"].conceito+". Exemplo montado da tua frase: "+exemplo,t);}
  const mExec=t.match(/^(?:executa|execute|roda|rode)[: ]\s*(.+)$/i);
  if(mExec){
    try{
      const r=new Function('"use strict";return ('+mExec[1]+');')();
      return "Resultado: "+String(r)+".";
    }catch(e){return "Código com erro: "+e.message+".";}
  }
  const confere=baixo.match(/^(-?\d+(?:[.,]\d+)?)\s*([+\-*/x])\s*(-?\d+(?:[.,]\d+)?)\s*(?:é|=|da|dá)\s*(-?\d+(?:[.,]\d+)?)$/);
  if(confere){
    const a=parseFloat(confere[1].replace(",",".")),b=parseFloat(confere[3].replace(",",".")),dito=parseFloat(confere[4].replace(",","."));
    const op=confere[2]==="x"?"*":confere[2];
    if(op==="/"&&b===0)return "Não dá para dividir por zero.";
    const r=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:a/b;
    const certo=String(Math.round(r*1000000)/1000000).replace(".",",");
    return Math.abs(r-dito)<0.000001?"Sim, é "+certo+".":"Não. É "+certo+".";
  }
  const conta=baixo.match(/^(?:quanto é |conta:? )?(-?\d+(?:[.,]\d+)?)\s*([+\-*/x])\s*(-?\d+(?:[.,]\d+)?)$/);
  if(conta){
    const a=parseFloat(conta[1].replace(",",".")),b=parseFloat(conta[3].replace(",","."));
    const op=conta[2]==="x"?"*":conta[2];
    if(op==="/"&&b===0)return "Não dá para dividir por zero.";
    const r=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:a/b;
    return String(Math.round(r*1000000)/1000000).replace(".",",")+".";
  }
  if(/^(o que|quais|lista).*(assimilou|assimilados|assimilaste)/.test(baixo)){
    const nomes=Object.keys(ASSIMILADOS);
    return nomes.length?"Assimilados: "+nomes.map(n=>n+(ASSIMILADOS[n].ligacao?" (ligado a "+ASSIMILADOS[n].ligacao+")":"")).join(", ")+".":"Ainda não assimilei nenhum conceito no uso.";
  }
  if(window.licaoAtual&&!/^(ensina|ensine|explica|assimila)/.test(baixo)){
    const l=window.licaoAtual;
    const chaves=chavesDe(l.definicao);
    const palavrasBaixo=baixo.split(/[^a-zà-ÿ]+/).filter(Boolean);const bateu=chaves.filter(w=>palavrasBaixo.some(x=>x.slice(0,4)===w.slice(0,4)));const usoProprio=palavrasBaixo.length>=5&&palavrasBaixo.some(w=>["como","quando","porque","para","meu","minha","seu","sua","quem"].includes(w));
    if(l.assimilar){
      const usaTema=baixo.includes(l.tema);
      const palavras=baixo.split(/[^a-zà-ÿ]+/).filter(Boolean);
      if(/não sei|nao sei/.test(baixo))return "Exemplo montado do conceito: \""+cap(l.tema)+" aparece quando "+(chaves.slice(0,3).join(", ")||l.tema)+" se ligam na mesma frase.\" Agora a tua frase com "+l.tema+".";
      if(usaTema&&palavras.length>=4&&(bateu.length||usoProprio)){
        window.licaoAtual=null;
        const lig=assimilarConceito(l.tema,l.definicao,t);
        return "Assimilado. "+l.tema.charAt(0).toUpperCase()+l.tema.slice(1)+" ficou ligado"+(lig?" a "+lig.nome:"")+" e guardado pelo uso, não decorado.";
      }
      if(bateu.length&&!usaTema)return "Isso é decorar a definição. Para assimilar, usa "+l.tema+" numa frase tua.";
      if(usaTema)return "Ainda não assimilou. "+comporDefinicao(l.tema,l.definicao,reconhecimento)+" Usa "+l.tema+" numa frase tua.";
      window.licaoAtual=null;
    }else{
      window.licaoAtual=null;
      return bateu.length?"Certo. "+l.tema.charAt(0).toUpperCase()+l.tema.slice(1)+" é "+l.definicao+".":"Não é isso. "+l.tema.charAt(0).toUpperCase()+l.tema.slice(1)+" é "+l.definicao+".";
    }
  }
  const mEnsina=baixo.match(/^(?:ensina|ensine|explica|me ensina|assimila|assimile) (.+?)\??$/);
  if(mEnsina){
    const tema=mEnsina[1].replace(/^(o|a|os|as) /,"").trim();
    let definicao=(ASSIMILADOS[tema]&&ASSIMILADOS[tema].definicao)||INFORMATICA[tema]||FISICA[tema]||FILOSOFIA[tema]||significadoContexto(tema,t);
    if(!definicao){await carregarDic(tema[0].normalize("NFD").replace(/[\u0300-\u036f]/g,""));definicao=significadoDe(tema);}
    if(!definicao)definicao=await buscarEnciclopedia(tema,t);
    if(!definicao)return "Não sei o que é "+tema+".";
    return comporLicao(tema,definicao,t);
  }
  const mRedacao=baixo.match(/^(?:escreve|escreva|faz|faça) (?:uma )?redação sobre (.+)$/);
  if(mRedacao){
    const tema=mRedacao[1].trim();
    await carregarDic(tema[0].normalize("NFD").replace(/[\u0300-\u036f]/g,""));
    const sig=(ASSIMILADOS[tema]&&ASSIMILADOS[tema].definicao)||INFORMATICA[tema]||FISICA[tema]||FILOSOFIA[tema]||significadoDe(tema);
    const enc=sig?null:await buscarEnciclopedia(tema,t);
    const definicao=sig?tema+" é "+sig.replace(/\.$/,"")+".":(enc||"");
    if(!definicao)return "Não sei o que é "+tema+".";
    const partes=semPonto(definicao).split(/[,;]/).map(x=>x.trim()).filter(Boolean);
    const meio=partes.slice(1).map((parte,i)=>"Na parte "+(i+1)+", "+tema+" aparece como "+parte+"; isso se liga ao conceito porque a palavra é referência e a essência está na coisa.").join(" ");
    return definicao+"\n\n"+(meio||cap(tema)+" se desenvolve ligando conceito, comparação e uso.")+"\n\nPortanto, "+tema+": "+semPonto(partes[0]||definicao)+", reconhecido pela razão a partir do que o sentido captou.";
  }
  if(t.includes("?")){
    const alvo=alvoEnciclopedia(t);
    if(alvo){
      await carregarDic(alvo[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""));
      const contexto=afirmacoesConversa().map(f=>/[.!?]$/.test(f.trim())?f.trim():f.trim()+".").join(" ")+" "+t;
      const sigCtx=significadoContexto(alvo.toLowerCase(),contexto);
      if(sigCtx)return sigCtx.charAt(0).toUpperCase()+sigCtx.slice(1).replace(/\.$/,"")+".";
      const conceito=(ASSIMILADOS[alvo.toLowerCase()]&&ASSIMILADOS[alvo.toLowerCase()].definicao)||INFORMATICA[alvo.toLowerCase()]||FISICA[alvo.toLowerCase()]||FILOSOFIA[alvo.toLowerCase()];
      if(conceito)return comporDefinicao(alvo.toLowerCase(),conceito,reconhecimento);
      const sig=significadoDe(alvo.toLowerCase());
      if(sig)return sig.charAt(0).toUpperCase()+sig.slice(1).replace(/\.$/,"")+".";
      const enc=await buscarEnciclopedia(alvo,contexto);
      if(enc)return enc;
      return "Não sei.";
    }
    const base=afirmacoesConversa().map(f=>/[.!?]$/.test(f.trim())?f.trim():f.trim()+".").join(" ");
    if(/^(qual é a conclusão|qual a conclusão|logo|então|portanto)/.test(baixo)){
      const c=concluirLogica(base);
      return c||"Não sei.";
    }
    const conclusao=reconhecimento.conclusaoContexto;
    if(conclusao&&semAcento(t.toLowerCase()).replace(/[?]/g,"").trim()===semAcento(conclusao.toLowerCase()).replace(/\.$/,""))return "Sim. "+conclusao;
    const r=responderPergunta((base?base+" ":"")+t);
    return r||"Não sei.";
  }
  const analise=reconhecimento.analise;
  const sentido=reconhecimento.sentido;
  if(sentido.tipo==="alerta")return "Isso "+sentido.texto;
  if(reconhecimento.conclusao)return reconhecimento.conclusao;
  const sentimento=reconhecimento.sentimento;
  const tomFinal=comporSentimento(reconhecimento);
  if(tomFinal)return tomFinal;
  if(sentido.tipo==="ok"){const f=fraseDe(reconhecimento);return "Reconheço: "+(f||t)+". Faz sentido.";}
  const assunto=analise.find(a=>a.classe==="substantivo");
  return assunto?"E o que mais sobre "+assunto.palavra.toLowerCase()+"?":"Conta mais.";
}
async function enviarConversa(){
  const campo=document.getElementById("conversaInput");
  const texto=campo.value.trim();
  if(!texto)return;
  campo.value="";
  await responderConversa(texto);
}

function adicionarConversa(de,texto){
  historicoConversa.push({de:de==="Tu"?"tu":"cerebro",texto});
  historicoConversa=historicoConversa.slice(-50);
  try{localStorage.setItem("cerebro-conversa",JSON.stringify(historicoConversa));}catch(e){}
  mostrarConversa();
}
let reconhecimento=null,ouvindo=false,ouvidoLigado=false,pendenteOuvido=null,conversaAtivaAte=0;
let trilhaLanterna=null,lanternaLigada=false;
async function alternarLanterna(){
  try{
    if(!trilhaLanterna){
      const fluxo=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
      trilhaLanterna=fluxo.getVideoTracks()[0];
    }
    lanternaLigada=!lanternaLigada;
    await trilhaLanterna.applyConstraints({advanced:[{torch:lanternaLigada}]});
    await processarEntrada({origem:"sensores",dados:{nome:"Lanterna",valor:lanternaLigada?"ligada":"desligada",anunciar:true}});
  }catch(e){await processarEntrada({origem:"sensores",dados:{nome:"Lanterna",valor:"não funciona aqui",anunciar:true}});}
}
const leituras={};
function mostrarLeituras(){
  const ordem=["Visão","Audição","Tato","Equilíbrio","Propriocepção","Olfato","Paladar","Localização","Bateria","Rede","Tela"];
  document.getElementById("leituras").textContent=ordem.filter(k=>leituras[k]).map(k=>k+": "+leituras[k]).join("\n");
}
async function ligarSensores(){
  document.getElementById("sensores").textContent="Sensores ligados";
  const captar=(nome,valor)=>processarEntrada({origem:"sensores",dados:{nome,valor}});
  await captar("Visão",navigator.mediaDevices?"câmera no aparelho (botão Ligar olhos)":"sem câmera");
  await captar("Audição",ouvidoLigado?"ouvindo":"microfone no aparelho (botão Ligar ouvido)");
  await captar("Tato","tela de toque"+(navigator.vibrate?" e vibração":""));
  await captar("Olfato","sem sensor no celular");
  await captar("Paladar","sem sensor no celular");
  if(window.DeviceOrientationEvent){
    if(typeof DeviceOrientationEvent.requestPermission==="function")try{await DeviceOrientationEvent.requestPermission();}catch(e){}
    window.addEventListener("deviceorientation",e=>{
      if(e.alpha===null)return;
      processarEntrada({origem:"sensores",dados:{nome:"Equilíbrio",valor:"giro "+Math.round(e.alpha)+"°, frente "+Math.round(e.beta)+"°, lado "+Math.round(e.gamma)+"°"}});
    });
  }
  if(window.DeviceMotionEvent){
    if(typeof DeviceMotionEvent.requestPermission==="function")try{await DeviceMotionEvent.requestPermission();}catch(e){}
    window.addEventListener("devicemotion",e=>{
      const a=e.accelerationIncludingGravity;
      if(!a||a.x===null)return;
      processarEntrada({origem:"sensores",dados:{nome:"Propriocepção",valor:"movimento x "+a.x.toFixed(1)+" · y "+a.y.toFixed(1)+" · z "+a.z.toFixed(1)}});
    });
  }
  if(navigator.geolocation)navigator.geolocation.watchPosition(
    pos=>processarEntrada({origem:"sensores",dados:{nome:"Localização",valor:pos.coords.latitude.toFixed(5)+", "+pos.coords.longitude.toFixed(5)+" (±"+Math.round(pos.coords.accuracy)+" m)"}}),
    ()=>processarEntrada({origem:"sensores",dados:{nome:"Localização",valor:"não permitida"}}));
  if(navigator.getBattery){
    const b=await navigator.getBattery();
    const atualizar=()=>processarEntrada({origem:"sensores",dados:{nome:"Bateria",valor:Math.round(b.level*100)+"%"+(b.charging?", carregando":"")}});
    b.addEventListener("levelchange",atualizar);b.addEventListener("chargingchange",atualizar);atualizar();
  }
  if(navigator.connection){
    const c=navigator.connection;
    const atualizar=()=>processarEntrada({origem:"sensores",dados:{nome:"Rede",valor:(c.effectiveType||"")+(c.downlink?" · "+c.downlink+" Mbps":"")}});
    c.addEventListener("change",atualizar);atualizar();
  }
  await captar("Tela",screen.width+"×"+screen.height);
  if(navigator.wakeLock)try{await navigator.wakeLock.request("screen");}catch(e){}
  mostrarLeituras();
}
function alternarOuvido(){
  const status=document.getElementById("ouvidoStatus");
  const Reconhecimento=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Reconhecimento){status.textContent="Ouvido não funciona neste navegador.";return;}
  if(ouvidoLigado){ouvidoLigado=false;if(reconhecimento)reconhecimento.stop();document.getElementById("ouvir").textContent="Ligar ouvido";status.textContent="Ouvido desligado.";return;}
  ouvidoLigado=true;
  reconhecimento=new Reconhecimento();
  reconhecimento.lang="pt-BR";
  reconhecimento.interimResults=true;
  reconhecimento.continuous=true;
  reconhecimento.onstart=()=>{ouvindo=true;document.getElementById("ouvir").textContent="Desligar ouvido";status.textContent="Ouvindo…";};
  reconhecimento.onresult=e=>{
    let texto="";
    for(let i=e.resultIndex;i<e.results.length;i++)texto+=e.results[i][0].transcript;
    texto=texto.trim();
    const campo=document.getElementById("conversaInput");
    if(!e.results[e.results.length-1].isFinal){
      if(/\bc[eé]rebro\b/i.test(texto)||Date.now()<conversaAtivaAte)campo.value=texto.replace(/\bc[eé]rebro\b[,.]?/i,"").trim();
      return;
    }
    campo.value="";
    status.textContent="Ouvindo…";
    processarEntrada({origem:"ouvido",texto});
  };
  reconhecimento.onerror=e=>{
    status.textContent=e.error==="not-allowed"?"Microfone não permitido.":"Não ouvi.";
  };
  reconhecimento.onend=()=>{
    ouvindo=false;
    if(ouvidoLigado){try{reconhecimento.start();}catch(e){setTimeout(()=>{if(ouvidoLigado)try{reconhecimento.start();}catch(_){}},500);}}
    else document.getElementById("ouvir").textContent="Ligar ouvido";
  };
  reconhecimento.start();
}
async function aprenderPalavra(){
  const decisao=await processarEntrada({origem:"aprender",texto:document.getElementById("palavraNova").value,dados:{
    palavra:document.getElementById("palavraNova").value,
    classe:document.getElementById("classeNova").value,
    significado:document.getElementById("significadoNova").value}});
  document.getElementById("avisoAprender").textContent=decisao.aviso||"";
  if(decisao.assimilada){document.getElementById("significadoNova").value="";mostrarAprendidas();analisar();}
}
async function ligarOlhos(){
  try{
    const fluxo=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
    const video=document.createElement("video");
    video.srcObject=fluxo;video.muted=true;
    await video.play();
    await new Promise(r=>setTimeout(r,400));
    const tela=document.createElement("canvas");
    tela.width=320;tela.height=240;
    const ctx=tela.getContext("2d");
    ctx.drawImage(video,0,0,320,240);
    const quadro=ctx.getImageData(0,0,320,240);
    const tratado=tratarQuadro(quadro.data,320,240);
    const analise=tratado.analiseDepois;
    fluxo.getTracks().forEach(t=>t.stop());
    await processarEntrada({origem:"olhos",dados:{largura:video.videoWidth||320,altura:video.videoHeight||240,brilho:analise.brilho,cor:analise.cor,nitidez:analise.nitidez,borrado:tratado.analiseAntes.borrado,tratou:tratado.tratou}});
  }catch(e){
    await processarEntrada({origem:"sensores",dados:{nome:"Visão",valor:"câmera não permitida",anunciar:true}});
  }
}
document.getElementById("aprender").addEventListener("click",aprenderPalavra);
document.getElementById("enviarConversa").addEventListener("click",enviarConversa);
document.getElementById("ouvir").addEventListener("click",alternarOuvido);
document.getElementById("sensores").addEventListener("click",ligarSensores);
document.getElementById("olhos").addEventListener("click",ligarOlhos);
document.getElementById("conversaInput").addEventListener("keydown",e=>{if(e.key==="Enter")enviarConversa();});
mostrarConversa();
mostrarAprendidas();
document.getElementById("analisar").addEventListener("click",analisar);
caixaFrase.addEventListener("input",()=>{try{localStorage.setItem("cerebro-frase",caixaFrase.value);}catch(e){}analisar();});
analisar();
const carregamentosDicEmCurso=new Map();
async function carregarDic(l){
  if(!l||letrasCarregadas.has(l))return;
  if(carregamentosDicEmCurso.has(l))return carregamentosDicEmCurso.get(l);
  const tarefa=(async()=>{
    try{
      const r=await fetch("dic/"+l+".json");
      if(!r||!r.ok)throw new Error("Falha ao carregar dicionário: "+l);
      const dados=await r.json();
      if(!dados||typeof dados!=="object"||Array.isArray(dados))throw new Error("Formato inválido do dicionário: "+l);
      Object.assign(DICIONARIO_WIKI,dados);
      letrasCarregadas.add(l);
      return dados;
    }catch(e){
      console.error(e);
      return undefined;
    }finally{
      carregamentosDicEmCurso.delete(l);
    }
  })();
  carregamentosDicEmCurso.set(l,tarefa);
  return tarefa;
}

// --- Código de verdade, não definição: sensor e imagem ---
// Sensor de segurança: capta presença; razão decide; mão só age com zona livre.
function decidirZonaSegura(presencaNaZona){
  return presencaNaZona ? {libera:false,motivo:"presença na zona de risco"} : {libera:true,motivo:"zona livre"};
}
// Processamento de imagem em código: nitidez por convolução (kernel de sharpen)
// sobre pixels RGBA. Recupera borda do que foi captado; não inventa pixel.
function nitidezPixels(dados,largura,altura,forca){
  const f=forca==null?1:forca, saida=new Uint8ClampedArray(dados);
  const k=[0,-f,0,-f,1+4*f,-f,0,-f,0];
  for(let y=1;y<altura-1;y++)for(let x=1;x<largura-1;x++){
    for(let c=0;c<3;c++){
      let soma=0,ki=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)
        soma+=dados[((y+dy)*largura+(x+dx))*4+c]*k[ki++];
      saida[(y*largura+x)*4+c]=soma;
    }
  }
  return saida;
}
// Contraste em código: afasta cada canal da média, sem criar informação nova.
function contrastePixels(dados,fator){
  const f=fator==null?1.4:fator, saida=new Uint8ClampedArray(dados);
  for(let i=0;i<dados.length;i+=4)for(let c=0;c<3;c++)
    saida[i+c]=(dados[i+c]-128)*f+128;
  return saida;
}
// Bloqueador de anúncios em código (o princípio do ESP32 no DNS):
// capta o domínio pedido, razão reconhece se é anúncio/rastreador pela lista,
// razão decide: barrar ou deixar passar. Lista liberada vence a de bloqueio.
// Sem placa ligada não barra nada na rede de verdade: decide o pedido, só isso.
const DOMINIOS_ANUNCIO_PADRAO=["doubleclick.net","googlesyndication.com","googleadservices.com","adservice.google.com","ads.yahoo.com","amazon-adsystem.com"];
function normalizarDominio(entrada){
  let d=String(entrada==null?"":entrada).trim().toLowerCase();
  d=d.replace(/^[a-z][a-z0-9+.-]*:\/\//,"").split(/[/?#]/)[0].split("@").pop().split(":")[0].replace(/\.$/,"");
  return d.replace(/^www\./,"");
}
function dominioCasa(dominio,regra){
  const r=normalizarDominio(regra);
  return !!r&&(dominio===r||dominio.endsWith("."+r));
}
function decidirDominio(entrada,opcoes){
  const o=opcoes||{};
  const bloqueio=o.bloqueio||DOMINIOS_ANUNCIO_PADRAO;
  const liberado=o.liberado||[];
  const dominio=normalizarDominio(entrada);
  if(!dominio)return{dominio,bloqueia:false,acao:"deixar passar",motivo:"sem domínio no pedido",regra:null};
  const regraLiberada=liberado.find(r=>dominioCasa(dominio,r));
  if(regraLiberada)return{dominio,bloqueia:false,acao:"deixar passar",motivo:"domínio na lista liberada",regra:normalizarDominio(regraLiberada)};
  const regraBloqueio=bloqueio.find(r=>dominioCasa(dominio,r));
  if(regraBloqueio)return{dominio,bloqueia:true,acao:"bloquear",motivo:"domínio de anúncio ou rastreador na lista de bloqueio",regra:normalizarDominio(regraBloqueio)};
  return{dominio,bloqueia:false,acao:"deixar passar",motivo:"domínio fora da lista de bloqueio",regra:null};
}
function filtrarPedidos(pedidos,opcoes){
  return (pedidos||[]).map(p=>decidirDominio(p,opcoes));
}
// Olhos em código: analisa o quadro captado (luz, cor, nitidez) e trata
// imagem borrada com contraste+nitidez, medindo antes e depois.
function analisarQuadro(dados,largura,altura){
  let r=0,g=0,b=0,n=0;
  for(let i=0;i<dados.length;i+=4){r+=dados[i];g+=dados[i+1];b+=dados[i+2];n++;}
  r=Math.round(r/n);g=Math.round(g/n);b=Math.round(b/n);
  let dif=0,m=0;
  for(let y=0;y<altura;y++)for(let x=1;x<largura;x++){
    const i=(y*largura+x)*4,j=i-4;
    dif+=Math.abs(dados[i]-dados[j])+Math.abs(dados[i+1]-dados[j+1])+Math.abs(dados[i+2]-dados[j+2]);m++;
  }
  const nitidez=m?Math.round((dif/m)*10)/10:0;
  return{brilho:Math.round(0.299*r+0.587*g+0.114*b),cor:"rgb("+r+","+g+","+b+")",nitidez,borrado:nitidez<12};
}
function tratarQuadro(dados,largura,altura){
  const antes=analisarQuadro(dados,largura,altura);
  if(!antes.borrado)return{dados,analiseAntes:antes,analiseDepois:antes,tratou:false};
  const tratados=nitidezPixels(contrastePixels(dados,1.4),largura,altura,1);
  return{dados:tratados,analiseAntes:antes,analiseDepois:analisarQuadro(tratados,largura,altura),tratou:true};
}
// Voz em código: prepara o texto para falar — limpa marcação, divide em
// frases curtas e estima o tempo de fala pelo tamanho.
function prepararFala(texto){
  const limpo=String(texto==null?"":texto).replace(/https?:\/\/\S+/g,"link").replace(/[*_#>`]/g,"").replace(/\s+/g," ").trim();
  const frases=[];
  for(const parte of limpo.split(/(?<=[.!?])\s+/)){
    let resto=parte.trim();
    while(resto.length>180){let corte=resto.lastIndexOf(" ",180);if(corte<60)corte=180;frases.push(resto.slice(0,corte).trim());resto=resto.slice(corte).trim();}
    if(resto)frases.push(resto);
  }
  const caracteres=frases.join(" ").length;
  return{frases,caracteres,segundosEstimados:Math.round((caracteres/14)*10)/10};
}
// Vídeo em código: planeja cenas com tempo pela fala e monta o vídeo no
// navegador (canvas + MediaRecorder). Sem navegador que grave, devolve null.
function planejarVideo(cenas,opcoes){
  const o=opcoes||{};let inicio=0;
  const planejadas=(cenas||[]).map((cena,i)=>{
    const texto=String((cena&&cena.texto)||"").trim();
    const duracao=Math.max(2,prepararFala(texto).segundosEstimados+0.5);
    const planejada={ordem:i+1,texto,inicio:Math.round(inicio*10)/10,duracao:Math.round(duracao*10)/10,fim:Math.round((inicio+duracao)*10)/10};
    inicio+=duracao;return planejada;
  });
  return{cenas:planejadas,duracaoTotal:Math.round(inicio*10)/10,largura:o.largura||720,altura:o.altura||1280,fps:o.fps||30};
}
async function gerarVideoCanvas(cenas){
  try{
    if(typeof document==="undefined"||typeof MediaRecorder==="undefined")return null;
    const plano=planejarVideo(cenas);
    const tela=document.createElement("canvas");tela.width=plano.largura;tela.height=plano.altura;
    if(!tela.captureStream)return null;
    const ctx=tela.getContext("2d");
    const gravador=new MediaRecorder(tela.captureStream(plano.fps),{mimeType:"video/webm"});
    const partes=[];gravador.ondataavailable=e=>{if(e.data&&e.data.size)partes.push(e.data);};
    const pronto=new Promise(r=>gravador.onstop=r);
    gravador.start();
    for(const cena of plano.cenas){
      ctx.fillStyle="#101418";ctx.fillRect(0,0,plano.largura,plano.altura);
      ctx.fillStyle="#f5c518";ctx.fillRect(0,0,plano.largura,14);
      ctx.fillStyle="#e8edf2";ctx.font="bold 52px system-ui,sans-serif";ctx.textAlign="center";
      const palavras=cena.texto.split(/\s+/);const linhas=[];let linha="";
      for(const palavra of palavras){if((linha+" "+palavra).trim().length>22){linhas.push(linha.trim());linha=palavra;}else linha+=" "+palavra;}
      if(linha.trim())linhas.push(linha.trim());
      linhas.forEach((l,i)=>ctx.fillText(l,plano.largura/2,plano.altura/2+(i-(linhas.length-1)/2)*68));
      await new Promise(r=>setTimeout(r,cena.duracao*1000));
    }
    gravador.stop();await pronto;
    return URL.createObjectURL(new Blob(partes,{type:"video/webm"}));
  }catch(e){return null;}
}
if(typeof module!=="undefined"&&module.exports)module.exports={decidirZonaSegura,nitidezPixels,contrastePixels,normalizarDominio,decidirDominio,filtrarPedidos,DOMINIOS_ANUNCIO_PADRAO,analisarQuadro,tratarQuadro,prepararFala,planejarVideo,gerarVideoCanvas};
