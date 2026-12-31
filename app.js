
/* ════════ Disciplinas, calendário 2027.1 e conteúdo ════════ */
const IMG=Object.fromEntries(['acenando','apresentando','busto','comemorando','grafico','joinha','lupa','maos','quadro','rosto','tablet'].map(k=>[k,'img/fagner-'+k+'.webp']));IMG.pergunta=IMG.apresentando;
const INSTA='https://www.instagram.com/prof.fagnerdias';
const D={
mu:{nome:'Análise Multivariada',curto:'Multivariada',cod:'IBM3301',dia:'Terças',
 lede:'A técnica é consequência da pergunta, não do software.',
 fio:'Bloco 1 vai do problema aos dados e às técnicas de classificar e agrupar (logística, discriminante, cluster). Bloco 2 mede construtos e testa relações: PCA, AFE, AFC e SEM.',
 aval:[['AP1','40','13/04'],['AP2','40','15/06'],['AC','20','Quizzes de saída 5 · E1 (estrutura do artigo) 5 · E2 (artigo completo e submissão) 10']]},
eco:{nome:'Econometria I',curto:'Econometria',cod:'IBM3309',dia:'Quintas',
 lede:'Primeiro confiar no número; depois perguntar se ele é causal.',
 fio:'As cinco primeiras aulas constroem a confiança no MQO. Depois da AP1, a pergunta muda: quando o coeficiente é efeito causal, e o que fazer quando não é (variáveis instrumentais).',
 aval:[['AP1','40','08/04'],['AP2','40','10/06'],['AC','20','Quizzes de saída 5 · Seminário de VI 15']]},
mp:{nome:'Métodos Preditivos',curto:'Preditivos',cod:'IBM0108',dia:'Sextas',
 lede:'Um modelo é avaliado pelo que prevê fora da amostra, contra um ingênuo.',
 fio:'Uma base só, Inside Airbnb Rio, atravessa o semestre. A partir da Aula 5, todo modelo é testado em treino e teste, contra a previsão ingênua.',
 aval:[['AP1','40','09/04'],['AP2','40','11/06'],['AC','20','Quizzes de saída 5 · E1 (estrutura do artigo) 5 · E2 (artigo completo e submissão) 10']]}
};
const B={
 airbnb:{d:'mp',nm:'airbnb_rio.csv',ds:'Inside Airbnb Rio, set/2026: 48.247 anúncios, 27 colunas.'},
 'airbnb-av':{d:'mp',nm:'airbnb_rio_avaliacoes.csv.gz',ds:'1.461.658 avaliações com data. Séries temporais.'},
 wooldridge:{d:'eco',nm:'Pacote wooldridge (R)',ds:'No R: install.packages("wooldridge"). Não precisa baixar arquivo.'},
 'v-itens':{d:'mu',nm:'vertice_satisfacao_itens.csv',ds:'Itens de satisfação da Vértice (n = 320).'},
 'v-alunos':{d:'mu',nm:'vertice_base_alunos.csv',ds:'1.200 alunos × 12 variáveis.'},
 'v-app':{d:'mu',nm:'vertice_segmentacao.csv',ds:'600 alunos do aplicativo. Cluster.'},
 municipios:{d:'mu',nm:'municipios_indicadores.csv',ds:'80 municípios × 8 indicadores. PCA.'},
 'v-v2':{d:'mu',nm:'vertice_satisfacao_v2.csv',ds:'420 respondentes × 16 itens. AFE.'},
 clima:{d:'mu',nm:'clima_secretaria.csv',ds:'300 respondentes × 10 itens. Exercícios de AFE.'},
 'v-2027':{d:'mu',nm:'vertice_satisfacao_2027_2.csv',ds:'400 respondentes × 14 itens. AFC e SEM.'},
 'v-r3':{d:'mu',nm:'vertice_rodada3.csv',ds:'Novatos × veteranos. SEM II.'}
};
const BASES=B;
const L=[];
const a=(d,n,date,code,title,o={})=>L.push(Object.assign({id:d+String(n).padStart(2,'0'),d,n,date,code,title,kind:'aula',pts:[],nums:[],bases:[]},o));
const ev=(d,date,title,kind)=>L.push({id:d+'-'+kind+'-'+date.slice(5),d,date,title,kind});

a('mu',1,'2027-02-16','N1','Da pergunta à técnica',{q:'Antes de escolher a técnica: qual decisão a pesquisa precisa sustentar?',
 pts:['A Ficha de Decisão Analítica: problema, pergunta e decisão','A cadeia de dez elos, do problema ao relatório','Pesquisa exploratória, descritiva e causal, com orçamento e cronograma','Sistema de Informação de Marketing e inteligência competitiva','Relatório descritivo, informativo e consultivo'],
 fim:'A técnica é consequência da pergunta; a pergunta vem da decisão.',
 quiz:true});
a('mu',2,'2027-02-23','N2','Questionário',{q:'A satisfação está estável em 3,4 e os cancelamentos subiram de 9% para 14%: o que o questionário não está medindo?',
 pts:['Pesquisa qualitativa como origem dos itens, e a ética dela','Escalas comparativas e não comparativas','Defeitos de item: duplo, fora da definição, reverso','Confiabilidade: alfa e ômega, e o “alfa se o item for excluído”'],
 nums:['5 itens: α 0,729 · ω 0,767','ATD5: correlação item-total 0,061; sem ele, α 0,830'],bases:['v-itens']});
a('mu',3,'2027-03-02','N3','Indicadores de gestão',{q:'O indicador mede o fenômeno ou só o registro dele?',
 pts:['Cadeia insumo, processo, produto, resultado e impacto','Eficiência, eficácia e efetividade','Ficha técnica do indicador; contagem e taxa','Registro e fenômeno, quebra de série, lei de Campbell e falácia ecológica'],nums:['Taxa de Taguatinga 12,0% × rede 8,3%']});
a('mu',4,'2027-03-09','N4','Da base ao diagnóstico',{q:'O que a base já mostra antes de qualquer técnica multivariada?',
 pts:['Retrato da base: tipos de variável, ausentes e erros de registro','Média e mediana em variáveis assimétricas','Taxa por grupo e participação no total','Tamanho e representatividade da amostra para cada técnica'],
 nums:['Cancelou 19,6%: Básico 24,0% × Plus 15,9% × Premium 15,3%','Gasto extra: média 59,4 × mediana 40,5'],bases:['v-alunos']});
a('mu',5,'2027-03-16','N5','Logística e Discriminante',{q:'Quem vai cancelar, e para quem ligar quando só há 300 ligações?',
 pts:['Por que a reta não serve para probabilidade: a logística','Razão de chances e intervalo de confiança','AUC, calibração e ponto de corte; o paradoxo da acurácia','O custo de cada erro decide o corte','Discriminante: pressupostos e quando perde para a logística'],
 nums:['Frequência: OR 0,51 [0,45; 0,58]','AUC 0,78; o modelo trivial acerta 80,4%'],bases:['v-alunos']});
a('mu',6,'2027-03-23','N6','Cluster',{q:'Que grupos de alunos existem, e o que fazer com cada um?',
 pts:['Distâncias e padronização em z','Hierárquico (Ward e dendrograma) e k-médias','Dados mistos: Gower e k-medoides','Escolha de k: cotovelo, silhueta e gap','Validação, perfil, nome e ação para cada grupo'],
 fim:'Um grupo só vale se tiver perfil, nome e ação.',
 nums:['600 alunos, k = 4, silhueta 0,53','Esporádicos recentes cancelam 40,7%'],bases:['v-app'],video:'kmeans'});
a('mu',7,'2027-03-30','O1','Oficina do artigo I · entrega E1',{pts:['Pergunta, base e técnica de cada trio','Entrega E1: estrutura do artigo (5 pts)']});
a('mu',8,'2027-04-06','R1','Revisão AP1',{pts:['Formato da prova: objetivas, discursivas de saída e auditoria','As cinco armadilhas da Ficha','Anatomia das saídas: glm e exp(coef), kmeans e silhueta','Estrutura de resposta: número, sentido, decisão e limite']});
ev('mu','2027-04-13','AP1 · Multivariada','prova');
a('mu',9,'2027-04-20','N7','PCA',{q:'Como escolher 20 de 80 municípios para R$ 40 milhões, com 8 indicadores?',
 pts:['Padronizar: sem isso, o primeiro componente vira a renda','KMO, Bartlett e análise paralela','Cargas e pesos implícitos do índice','Índice de 0 a 100 e sensibilidade do ranking','PCA não é AFE'],
 nums:['PC1: autovalor 5,19, 64,9% da variância'],bases:['municipios']});
a('mu',10,'2027-04-27','N8','AFE',{q:'Os 16 itens da pesquisa medem os construtos que achamos que medem?',
 pts:['Reflexivo e formativo: a direção da seta separa AFE de PCA','KMO e análise paralela; minres com oblimin','Item cruzado e comunalidade baixa','Nomear fatores pela leitura dos itens','Ômega lido nas cargas'],
 nums:['n 420; KMO 0,85; 4 fatores'],bases:['v-v2','clima']});
a('mu',11,'2027-05-04','N9','AFC',{q:'A estrutura que a AFE sugeriu se confirma numa amostra nova?',
 pts:['Especificar antes de estimar','CFI, TLI, RMSEA e SRMR','Comparar modelos alternativos','Índice de modificação só com teoria','CR, AVE, HTMT e invariância entre grupos'],
 nums:['CFI 0,980 · TLI 0,974 · RMSEA 0,037 · SRMR 0,036'],bases:['v-2027']});
a('mu',12,'2027-05-11','N10','SEM I',{q:'Qual dimensão do serviço mais move a intenção de permanecer?',
 pts:['Modelo de medida e modelo estrutural','Betas padronizados e R²','Por que a regressão com médias atenua','Mediação no cancelamento','Matriz importância × desempenho; CB-SEM e PLS-SEM'],
 nums:['β do Atendimento 0,36 [0,22; 0,49]'],bases:['v-2027']});
a('mu',13,'2027-05-18','N11','SEM II',{pts:['Mediação, moderação e variável de controle','Novatos e veteranos','Análise multigrupo','Segmentação por modelo estrutural','Desenhar o modelo a partir das hipóteses'],bases:['v-r3']});
a('mu',14,'2027-05-25','O2','Laboratório do artigo II · arguições',{pts:['E2 entregue até 24/05','Arguições dos trios']});
a('mu',15,'2027-06-01','C2','SEM aplicada',{pts:['Invariância e multigrupo','Interação','PLS-SEM no JASP']});
a('mu',16,'2027-06-08','R2','Revisão AP2 + palestra de empreendedorismo',{pts:['Metade revisão no formato da AP2','Metade palestra de empreendedorismo']});
ev('mu','2027-06-15','AP2 · Multivariada','prova');

a('eco',1,'2027-02-18','N1','Regressão linear simples',{q:'Quanto um ano a mais de estudo muda o salário, e quanto podemos confiar no número que uma amostra nos dá?',
 fim:'Um estimador é uma regra: julgamos a regra pelo que ela faz em muitas amostras, não pelo número de uma amostra só.',
 pts:['Revisão de estimadores: viés, eficiência e consistência','O modelo y = β₀ + β₁x + u e a hipótese E(u | x) = 0','MQO: de onde vêm as fórmulas','Pressupostos RLS.1 a RLS.5, um a um; Gauss-Markov','R² e leitura da saída do R'],
 nums:['wage1, n = 526','log(wage) ~ educ: 0,0827, cerca de 8,6% por ano'],bases:['wooldridge'],video:'rls',
 quiz:true});
a('eco',2,'2027-02-25','N2','Inferência na regressão simples',{q:'O retorno de 8,3% por ano de estudo é real ou pode ter sido sorte da amostra?',
 fim:'O p-valor mede a surpresa dos dados sob H₀; o intervalo mostra os valores plausíveis. Nenhum dos dois corrige um viés.',
 pts:['Estatística t e graus de liberdade','p-valor: o que é e o que não é','Erros tipo I e II, poder','Intervalo de confiança e a equivalência com o teste','Significância estatística e econômica'],bases:['wooldridge']});
a('eco',3,'2027-03-04','N3','Regressão múltipla e viés de variável omitida',{q:'Se a habilidade está escondida em u, quanto do retorno de 8% é mesmo efeito do estudo?',
 fim:'Controlar é comparar pessoas parecidas no que foi incluído; o que ficou de fora continua em u.',
 pts:['Leitura “mantendo o resto constante”; Frisch-Waugh','Fórmula do viés e a tabela dos sinais','Proxy: o QI no lugar da habilidade','Controles bons e ruins','Equação de Mincer e R² ajustado'],bases:['wooldridge']});
a('eco',4,'2027-03-11','N4','Inferência na regressão múltipla',{q:'Como testar se um grupo de variáveis importa quando nenhuma delas, sozinha, parece significativa?',
 fim:'Teste t para uma pergunta, teste F para um grupo; nenhum teste substitui o argumento sobre u.',
 pts:['Teste t e IC na múltipla','Reparametrizar para testar β₁ = β₂','Teste F: restrito e irrestrito','O F da última linha da saída','AIC, BIC e o risco de caçar estrelas'],bases:['wooldridge']});
a('eco',5,'2027-03-18','N5','Heterocedasticidade e multicolinearidade',{q:'Quando a dispersão do erro muda com x, o que acontece com as estimativas e os testes?',
 fim:'Heterocedasticidade erra a régua, não o alvo; multicolinearidade embaça a foto, não a desloca.',
 pts:['O que a heterocedasticidade estraga (o erro-padrão) e o que não estraga','Breusch-Pagan e White','Erros-padrão robustos HC1','Log costuma reduzir a heterocedasticidade','VIF e a armadilha das binárias'],bases:['wooldridge']});
ev('eco','2027-03-25','Semana Santa · sem aula','feriado');
a('eco',6,'2027-04-01','C1','Oficina de aplicações + Revisão AP1',{q:'Como sair da pergunta econômica e chegar a um parágrafo de relatório defensável?',
 fim:'Um bom relatório diz o número, a incerteza, o que foi controlado e o que ainda pode estar em u.',
 pts:['Retorno da educação, com QI','Discriminação salarial: Oaxaca-Blinder','Preço hedônico: quanto vale o ar limpo','Metade de revisão no formato da prova'],bases:['wooldridge']});
ev('eco','2027-04-08','AP1 · Econometria I','prova');
a('eco',7,'2027-04-15','N6','Formas funcionais, binárias e interações',{q:'O efeito de x é o mesmo para todos e em todos os níveis?',
 fim:'A forma funcional é uma hipótese sobre o efeito: escolha a que responde à pergunta e teste se ela cabe nos dados.',
 pts:['Nível e log: as quatro combinações','Binárias e grupo de referência','Interação com binária e com contínua','Teste de Chow e RESET'],bases:['wooldridge']});
a('eco',8,'2027-04-22','N7','Validade interna e externa',{q:'Quando podemos ler um coeficiente como efeito causal, e para quem esse efeito vale?',
 fim:'Validade interna pergunta “o número está certo aqui?”; validade externa, “vale lá também?”.',
 pts:['Resultados potenciais e viés de seleção','Cinco ameaças à validade interna','Erro de medida em x: atenuação','Validade da inferência','Validade externa'],bases:['wooldridge']});
a('eco',9,'2027-04-29','N8','Variáveis Instrumentais I',{q:'Como estimar um efeito causal quando o regressor está correlacionado com o erro?',
 fim:'O instrumento perfeito não existe; existe o instrumento bem argumentado.',
 pts:['Fontes de endogeneidade','Relevância e exclusão','Estimador de Wald','Compliers e LATE','Casos clássicos de instrumentos']});
a('eco',10,'2027-05-06','N9','Variáveis Instrumentais II',{q:'Com controles e mais de um instrumento, como estimar e testar o instrumento?',
 fim:'MQ2E não é mágica: é instrumento forte, argumento sólido e diagnóstico honesto.',
 pts:['MQ2E: mesmos controles nos dois estágios','F do primeiro estágio','Wu-Hausman e Sargan','Identificação','Variância assintótica do MQ2E'],bases:['wooldridge']});
a('eco',11,'2027-05-13','C2','Laboratório de VI no R',{q:'Mais escolaridade reduz o número de filhos? Como estimar isso se a escolaridade é endógena?',
 pts:['MQO de referência','Primeiro estágio','ivreg e erros-padrão robustos','Dois instrumentos e Sargan','Relatório de VI'],bases:['wooldridge']});
a('eco',12,'2027-05-20','S','Seminários de VI (AC)',{pts:['Card (1995) e Acemoglu, Johnson e Robinson (2001)','Apresentação e arguição entre grupos']});
ev('eco','2027-05-27','Corpus Christi · sem aula','feriado');
a('eco',13,'2027-06-03','R2','Revisão AP2',{pts:['Ler β em cada forma funcional; interações','Ameaças à validade e a estratégia para cada uma','MQ2E e os três diagnósticos','Roteiro de resposta'],bases:['wooldridge']});
ev('eco','2027-06-10','AP2 · Econometria I','prova');
L.push({id:'eco-prova-06-24',d:'eco',date:'2027-06-24',title:'AS · Econometria I (no lugar da menor AP)',kind:'prova',op:true});

a('mp',1,'2027-02-19','N1','Testes de aderência',{q:'Os dados seguem a distribuição que esperávamos, e o que o teste realmente detecta?',
 pts:['Qui-quadrado de aderência e graus de liberdade','Benford e o efeito do tamanho da amostra (MAD)','O teste detecta a fórmula, não a fraude','Poisson e superdispersão','Normalidade: Shapiro-Wilk, KS e Lilliefors'],
 fim:'Com n grande, o teste rejeita quase tudo; o tamanho do desvio é que diz se ele importa.',bases:['airbnb'],
 quiz:true});
a('mp',2,'2027-02-26','N2','Qui-quadrado de independência',{q:'Ser superhost depende do perfil do anfitrião?',
 pts:['Independência e homogeneidade','Frequências esperadas e regra de Cochran','V de Cramér: força não é significância','Resíduos padronizados'],bases:['airbnb']});
a('mp',3,'2027-03-05','N3','ANOVA',{q:'A diária média difere entre bairros, e quanto essa diferença importa?',
 pts:['F e η²','Levene e Shapiro-Wilk','Welch e Games-Howell; log e Tukey','Kruskal-Wallis e Dunn','Significativo não é o mesmo que relevante'],bases:['airbnb']});
a('mp',4,'2027-03-12','N4','Correlação e regressão simples',{q:'Quanto a diária muda quando x muda, e quando a correlação engana?',
 pts:['Pearson e Spearman','Quarteto de Anscombe: olhar o gráfico','Correlação zero não implica independência','MQO na regressão simples: b₁ e R²'],
 fim:'A reta de MQO é a que deixa a menor soma dos quadrados dos erros.',bases:['airbnb'],video:'rls'});
a('mp',5,'2027-03-19','N5','RLS: inferência e avaliação',{pts:['Erro-padrão e IC de b₁','Propriedades de b₁ e Gauss-Markov','HC3','Intervalo de confiança e intervalo de previsão','MAE fora da amostra contra o ingênuo'],bases:['airbnb']});
ev('mp','2027-03-26','Semana Santa · sem aula','feriado');
a('mp',6,'2027-04-02','C1','Laboratório + projeto do artigo (E1) + Revisão AP1',{pts:['Fluxo: ausentes, recorte, treino e teste 80/20','Relatório em Quarto','Ficha de variáveis e rubrica E1','Metade de revisão no formato da prova'],bases:['airbnb']});
ev('mp','2027-04-09','AP1 · Métodos Preditivos (E1 até 16/04)','prova');
a('mp',7,'2027-04-16','N6','Regressão múltipla e MQO',{q:'Quanto vale um hóspede a mais na diária quando quartos e banheiros entram no modelo?',
 pts:['O coeficiente muda ao controlar','Viés de variável omitida','Frisch-Waugh-Lovell; a forma matricial do MQO','R² e R² ajustado; VIF'],bases:['airbnb']});
a('mp',8,'2027-04-23','N7','Inferência na regressão múltipla',{pts:['Erro-padrão e VIF','F global e F parcial','Breusch-Pagan e HC3','Intervalo da média e intervalo de previsão'],bases:['airbnb']});
a('mp',9,'2027-04-30','N8','Avaliação e transformações',{pts:['Diagnóstico de resíduos e distância de Cook','Log de y: leitura em %','Box-Cox e log-log','Voltar à escala original','Comparar no conjunto de teste'],bases:['airbnb']});
a('mp',10,'2027-05-07','N9','Dummies, ANOVA como regressão e seleção',{pts:['A ANOVA é uma regressão com dummies','Armadilha das dummies','Interação quartos × bairro','R² ajustado, AIC, stepwise','Validação cruzada em 10 partes'],bases:['airbnb']});
a('mp',11,'2027-05-14','N10','Séries temporais I',{q:'Quantas avaliações o Airbnb do Rio terá em fevereiro?',
 pts:['Tendência, sazonalidade e eventos','Aditivo e multiplicativo; médias móveis','Decomposição clássica e STL','Suavização exponencial, Holt e Holt-Winters','Testar nos últimos meses (MAPE)'],bases:['airbnb-av']});
a('mp',12,'2027-05-21','C2','Laboratório de previsão + arguições (E2)',{pts:['Fluxo em 7 passos','Validação cruzada escolhe; o teste confirma ou não','Arguição de 5 min por trio'],bases:['airbnb']});
ev('mp','2027-05-28','Corpus Christi · sem aula','feriado');
a('mp',13,'2027-06-04','N11','Séries II + Revisão AP2',{pts:['Tendência linear, quadrática e exponencial por MQO','Dummies de mês','ACF e Ljung-Box; AR(1)','Teste contra Holt-Winters','Metade de revisão'],bases:['airbnb-av']});
ev('mp','2027-06-11','AP2 · Métodos Preditivos','prova');
L.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:0);
const AI=Object.fromEntries(L.map(x=>[x.id,x]));
const FALAS=['Que bom ver você por aqui. Antes de cada aula, ouça o esquenta: são dois minutos.','Lembre: primeiro a pergunta, depois a técnica.','Quiz de saída no fim da aula. É rápido e conta para a AC.','Baixe a base antes da aula pelo link da aula. Economiza tempo em sala.','Viu o vídeo da aula? Ele mostra o conceito acontecendo.'];

/* ════════ Utilidades ════════ */
const W=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],Ws=['dom','seg','ter','qua','qui','sex','sáb'];
const M=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],Ml=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hoje=()=>iso(new Date());
const dias=s=>Math.round((pd(s)-pd(hoje()))/864e5);
const longo=s=>{const d=pd(s);return W[d.getDay()]+', '+d.getDate()+' de '+Ml[d.getMonth()]};
const quando=s=>{const n=dias(s);return n===0?'hoje':n===1?'amanhã':n===-1?'ontem':n<0?`há ${-n} dias`:`em ${n} dias`};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dot=d=>`<span class="dot" style="background:var(--${d})"></span>`;
const doDisc=d=>L.filter(x=>x.d===d);
const ehUrl=s=>typeof s==='string'&&/^https:\/\//.test(s);
const ehId=s=>typeof s==='string'&&/^[\w.-]{4,200}$/.test(s);
const I={
 som:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
 play:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 pause:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
 lista:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
 casa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
 turma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8 0 5 2.2 5 5"/></svg>',
 livro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h10l4 4v12H5z"/><path d="M8 12h8M8 16h6"/></svg>',
 video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
 quiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.6V15"/><circle cx="12" cy="18.5" r=".6" fill="currentColor"/></svg>',
 pil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="3" width="12" height="18" rx="3"/><path d="M10.5 9v6l4.5-3z" fill="currentColor"/></svg>',
 sino:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
 ok:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>',
 cam:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
};
const pen='<svg class="pen" viewBox="0 0 58 8" aria-hidden="true"><path d="M2 5 C 16 2, 31 7, 56 3" stroke="#167D7F" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const insta=()=>`<a class="insta" href="${INSTA}" target="_blank" rel="noopener">${I.cam}<span>@prof.fagnerdias</span></a>`;
function toast(t){const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.querySelectorAll('.toast').forEach(x=>x.remove());document.body.appendChild(e);setTimeout(()=>e.remove(),Math.max(2600,55*String(t).length))}

/* roteiro do esquenta (lido pela voz do app até o áudio do ElevenLabs ser enviado) */
function esquenta(x){
  const dn=D[x.d].nome,p=[],n=dias(x.date);
  p.push(`${n===1?'Amanhã':'Na '+W[pd(x.date).getDay()]} tem aula de ${dn}: ${x.title}.`);
  if(x.q)p.push(`Vá para a aula com esta pergunta na cabeça: ${x.q}`);
  if(x.pts.length)p.push('O que você vai ver: '+x.pts.slice(0,4).join('; ')+'.');
  if(x.bases.length)p.push('Antes da aula, baixe pelo link da aula no aplicativo: '+x.bases.map(b=>B[b].nm).join(' e ')+'.');
  if(x.video)p.push('Tem um vídeo curto na aula que mostra o conceito acontecendo. Vale assistir antes.');
  p.push(x.quiz?'No fim da aula tem quiz de saída, de três perguntas. Até lá.':'Até lá.');
  return p;
}
const FALA=[[/χ²/g,'qui-quadrado'],[/η²/g,'eta quadrado'],[/R²/g,'R quadrado'],[/β₀/g,'beta zero'],[/β₁/g,'beta um'],[/β₂/g,'beta dois'],[/b₁/g,'b um'],[/H₀/g,'H zero'],[/β/g,'beta'],[/E\(u \| x\)/g,'a esperança de u dado x'],[/×/g,' versus '],[/(\d)%/g,'$1 por cento'],[/R\$ ?/g,'reais ']];
const falar=t=>FALA.reduce((s,[r,v])=>s.replace(r,v),t);
/* ════════ Firebase e armazenamento ════════ */
/* Cole aqui a configuração do projeto Firebase (Console › Configurações do projeto › Seus apps › Web). Vazia = modo demonstração. */
const FIREBASE={"apiKey": "AIzaSyBMfwaUy3rFkJv8cfiYCd-24aQEORF8Rv8", "authDomain": "ibmec-fagner.firebaseapp.com", "projectId": "ibmec-fagner", "storageBucket": "ibmec-fagner.firebasestorage.app", "messagingSenderId": "482199305713", "appId": "1:482199305713:web:dbe10a3a0cdba727ffd850"};
/* Demonstração: o aluno, a disciplina e o dia do semestre escolhidos na barra de teste. Só vale sem Firebase. */
const TESTE=(()=>{const o={papel:'aluno',disc:'eco',dia:'vespera'};if(!FIREBASE.apiKey)try{const g=JSON.parse(localStorage.getItem('ibmec-teste')||'{}');if(['aluno','prof'].includes(g.papel))o.papel=g.papel;if(D[g.disc])o.disc=g.disc;if(['vespera','ap1','ap2','real'].includes(g.dia)||/^\d{4}-\d\d-\d\d$/.test(g.dia))o.dia=g.dia}catch(e){}return o})();
const RELOGIO={des:0,data:'',acerta(){
  if(FIREBASE.apiKey)return;const xs=L.filter(x=>x.d===TESTE.disc),pv=k=>xs.find(x=>x.kind==='prova'&&!x.op&&x.title.startsWith(k)),B0=RELOGIO.B0;let dt='',h='10:00:00';
  if(TESTE.dia==='vespera'){dt=RELOGIO.soma(xs.find(x=>x.n===2).date,-1);h='18:02:00'}else if(TESTE.dia==='ap1')dt=RELOGIO.soma(pv('AP1').date,-5);else if(TESTE.dia==='ap2')dt=RELOGIO.soma(pv('AP2').date,-6);else if(TESTE.dia!=='real')dt=TESTE.dia;
  RELOGIO.data=dt;RELOGIO.des=dt?new B0(dt+'T'+h+'-03:00').getTime()-B0.now():0},
 soma(s,n){const[y,m,d]=s.split('-').map(Number),x=new RELOGIO.B0(Date.UTC(y,m-1,d+n));return x.toISOString().slice(0,10)},B0:Date};
if(!FIREBASE.apiKey){class FD extends RELOGIO.B0{constructor(...a){if(a.length===0)super(RELOGIO.B0.now()+RELOGIO.des);else super(...a)}static now(){return RELOGIO.B0.now()+RELOGIO.des}}window.Date=FD;RELOGIO.acerta()}
const FBV='10.12.2',GS='https://www.gstatic.com/firebasejs/'+FBV+'/';
const REGRAS_V=5;
let falando=false,falaId='';
const PARTE=700*1024,PARTE_AL=600*1024;
const b64=buf=>{let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
const urlCache={};
const ms=v=>v&&typeof v.toMillis==='function'?v.toMillis():(+v||0);
const novoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ehAula=id=>/^(mu|eco|mp)\d\d$/.test(id);
const discDe=id=>String(id).match(/^(mu|eco|mp)/)?.[1]||'';
const HS=[1,2],hLb=h=>h+'º horário';

/* banco: a mesma interface sobre o Firestore ou sobre o aparelho (demonstração) */
function bancoFire(F,db){
  const r=p=>F.doc(db,p),Q=(c,campo,valor)=>campo?F.query(F.collection(db,c),F.where(campo,'==',valor)):F.collection(db,c),junta=s=>{const o={};s.forEach(d=>o[d.id]=d.data());return o};
  const net={
   get:async p=>{const s=await F.getDoc(r(p));return s.exists()?s.data():null},
   set:(p,v,merge)=>F.setDoc(r(p),v,merge?{merge:true}:{}),
   upd:(p,v)=>F.updateDoc(r(p),v),
   del:p=>F.deleteDoc(r(p)),
   tira:(p,campo)=>F.updateDoc(r(p),{[campo]:F.deleteField()}),
   lista:async(c,campo,valor)=>junta(await F.getDocs(Q(c,campo,valor))),
   add:(c,v)=>F.addDoc(F.collection(db,c),v),
   agora:()=>F.serverTimestamp(),
   contar:async(c,campo,valor)=>(await F.getCountFromServer(Q(c,campo,valor))).data().count,
   ouvir:(p,cb)=>F.onSnapshot(r(p),s=>cb(s.exists()?s.data():null),()=>{}),
   ouvirLista:(c,campo,valor,cb)=>F.onSnapshot(Q(c,campo,valor),s=>cb(junta(s)),()=>{}),
   ouvirDesde:(c,desde,cb)=>F.onSnapshot(F.query(F.collection(db,c),F.where('quando','>',F.Timestamp.fromMillis(desde))),s=>cb(junta(s)),()=>{}),
   /* listas que só crescem: lê do servidor o que entrou desde a última vez e completa com a cópia do aparelho; uma vez por dia, lê tudo */
   listaInc:async(c,num)=>{
    const k='ibmec-inc-'+c,ag=Date.now(),col=F.collection(db,c);let m={};try{m=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}
    const guarda=o=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
    if(m.ult&&ag>=m.ult&&ag-m.cheia<20*36e5)try{
     const de=m.ult-6e5;await F.getDocs(F.query(col,F.where('quando','>',num?de:F.Timestamp.fromMillis(de))));
     const o=junta(await F.getDocsFromCache(col)),n=Object.keys(o).length;if(n>=m.n){guarda({ult:ag,cheia:m.cheia,n});return o}}catch(e){}
    const o=junta(await F.getDocs(col));guarda({ult:ag,cheia:ag,n:Object.keys(o).length});return o}
  };
  net.local=Object.assign({},net,{
   get:async p=>{try{const s=await F.getDocFromCache(r(p));return s.exists()?s.data():null}catch(e){return net.get(p)}},
   lista:async(c,campo,valor)=>junta(await F.getDocsFromCache(Q(c,campo,valor)))});
  return net;
}
function bancoDemo(){
  const K='ibmec-demo-v5a-'+(RELOGIO.data||'real');let z=null;
  try{z=JSON.parse(localStorage.getItem(K))}catch(e){}
  if(!z||!z.docs){const n=Date.now(),d={};
   d['users/a1']={nome:'Ana Souza (exemplo)',matricula:'202701001',disciplina:'mu',status:'autorizado',em:n-3e8};
   d['users/a2']={nome:'Bruno Lima (exemplo)',matricula:'202701002',disciplina:'eco',status:'autorizado',em:n-2e8};
   d['users/a3']={nome:'Carla Reis (exemplo)',matricula:'202701003',disciplina:'mp',status:'pendente',em:n-1e8};
   d['mural/eco']={avisos:{'eco-ex1':{titulo:'Bem-vindos à Econometria I',texto:'Tragam o R instalado na primeira aula. O pacote wooldridge também.',quando:n-864e5,fixado:true}},tarefas:{}};
   d['mensagens/m1']={uid:'a2',de:'aluno',texto:'Professor, a lista do Bloco 1 vale nota?',quando:n-36e5};
   d['materiais/eco-ex1']={d:'eco',aula:'eco01',tipo:'lista',titulo:'Lista 1: regressão simples (exemplo)',desc:'Exercícios 1 a 6. Resolva antes da Aula 2.',link:'https://www.example.com/lista-1',quando:n-2e8};
   d['materiais/eco-ex2']={d:'eco',aula:'eco01',tipo:'gabarito',titulo:'Gabarito da Lista 1 (exemplo)',desc:'Confira depois de tentar sozinho.',libera:pd('2027-02-24').getTime()+18*36e5,protegido:true,quando:n-2e8};
   d['materiaisX/eco-ex2']={link:'https://www.example.com/gabarito-1',texto:''};
   d['materiais/eco-ex3']={d:'eco',aula:'eco01',tipo:'prompt',titulo:'Prompt da Aula 1: regressão no R (exemplo)',texto:'Você é meu assistente de R. Use a base wage1 do pacote wooldridge.\n1. Rode lm(log(wage) ~ educ, data = wage1) e mostre a saída.\n2. Explique o coeficiente de educ em porcentagem.\n3. Diga o que pode estar escondido no erro u.',quando:n-2e8};
   d['materiais/eco-ex4']={d:'eco',aula:'',tipo:'formulario',titulo:'Formulário da AP1 (exemplo)',desc:'O mesmo que vem no fim da prova.',link:'https://www.example.com/formulario',quando:n-1e8};
   d['duvidas/eco-ex1']={uid:'a2',d:'eco',aula:'eco01',texto:'Por que usamos o log do salário, e não o salário direto?',quando:n-5e7,mesmo:[]};
   d['minuto/a2_eco01']={uid:'a2',aula:'eco01',d:'eco',nota:4,ritmo:'bom',confuso:'A diferença entre erro e resíduo.',quando:n-6e7};
   d['notas/a2']={uid:'a2',d:'eco',AP1:7.5,Q:4,publicadoEm:n-1e7};
   d['mural/eco'].questionarios={inicial:{aberto:true,em:n-1e8}};
   d['mural/eco'].tarefas={'eco-tx1':{titulo:'Escolha o artigo do seminário',texto:'Mande o título e o link do artigo do grupo. (tarefa de exemplo)',prazo:iso(new Date(n+2*864e5)),encerrada:false,quando:n-2*864e5}};
   d['mural/eco'].limiteFaltas=4;
   d['professor/agendados']={itens:{ex1:{ds:['eco'],titulo:'Tragam calculadora na AP1 (exemplo)',texto:'Celular não vale como calculadora na prova.',para:n+5*864e5,push:true}}};
   d['questionarios/a2_inicial']={uid:'a2',d:'eco',tipo:'inicial',r:{P1:1,P2:1,P3:1,P4:0,CLA1:7,CLA2:6,CLA3:6,APL1:7,APL2:6,APL3:7,APO1:6,APO2:5,APO3:6,AVA1:6,AVA2:7,AVA3:5,AUT1:3,AUT2:4,AUT3:3,AUT4:2,AUT5:2,APP1:6,APP2:6,APP3:5},ab:{A1:'Usar o R sem travar.'},consente:null,quando:n-9e7,versao:1};
   /* na versão pública a demonstração não traz quizzes */
   const QZ={};
   for(const id in QZ){d['quizzes/'+id]={perguntas:QZ[id].map(p=>({q:p.q,o:p.o})),em:n};QZ[id].forEach((p,i)=>d['gabaritos/'+id+'/q/'+i]={c:p.c,e:p.e||''})}
   semeia(d,n);z={docs:d}}
  const salva=()=>{try{localStorage.setItem(K,JSON.stringify(z))}catch(e){}};
  const cp=v=>v==null?null:JSON.parse(JSON.stringify(v));
  const funde=(a,b)=>{for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object')funde(a[k],b[k]);else a[k]=cp(b[k])}return a};
  return{
   get:async p=>cp(z.docs[p]),
   set:async(p,v,merge)=>{z.docs[p]=merge&&z.docs[p]?funde(z.docs[p],v):cp(v);salva()},
   upd:async(p,v)=>{if(!z.docs[p])throw new Error('sem documento');for(const k in v){const ps=k.split('.');let o=z.docs[p];ps.slice(0,-1).forEach(s=>o=o[s]=o[s]||{});o[ps.at(-1)]=cp(v[k])}salva()},
   del:async p=>{delete z.docs[p];salva()},
   tira:async(p,campo)=>{const ps=campo.split('.');let o=z.docs[p];ps.slice(0,-1).forEach(s=>o=o&&o[s]);if(o)delete o[ps.at(-1)];salva()},
   lista:async(c,campo,valor)=>{const o={},n=c.split('/').length+1;for(const k in z.docs)if(k.startsWith(c+'/')&&k.split('/').length===n&&(!campo||z.docs[k][campo]===valor))o[k.split('/').pop()]=cp(z.docs[k]);return o},
   add:async(c,v)=>{z.docs[c+'/'+novoId()]=cp(v);salva()},
   agora:()=>Date.now(),
   zerar:()=>{try{localStorage.removeItem(K)}catch(e){}}
  };
}
function loja(B,real){
  const sinal=(d,k)=>{if(!D[d]||S.papel!=='prof')return;B.set('mural/'+d,{v:k},true).catch(()=>{})},inc=(c,num)=>B.listaInc?B.listaInc(c,num):B.lista(c);
  const L={
   real,
   inscricao:id=>B.get('users/'+id),
   inscrever:async(id,v)=>{const cur=await B.get('users/'+id).catch(()=>null);if(cur)await B.upd('users/'+id,{nome:v.nome,matricula:v.matricula,disciplina:v.disciplina,em:v.em});else await B.set('users/'+id,Object.assign({},v,{status:'pendente',email:S.email||''}))},
   acesso:async id=>{const u=await B.get('users/'+id);return u&&u.status!=='pendente'?{status:u.status,disciplina:u.disciplina}:null},
   setAcesso:(id,v)=>{const p={status:v.status,decididoEm:Date.now()};if(v.disciplina)p.disciplina=v.disciplina;return B.upd('users/'+id,p)},
   tocar:id=>B.upd('users/'+id,{ultimoAcesso:Date.now()}).catch(()=>{}),
   usuarios:()=>B.lista('users'),
   aulasCfg:d=>d?B.lista('aulas','d',d):B.lista('aulas'),umaAula:id=>B.get('aulas/'+id),
   setAula:async(id,p)=>{await B.set('aulas/'+id,Object.assign({d:discDe(id)},p),true);sinal(discDe(id),{a:{[id]:Date.now()}})},
   bases:()=>B.lista('bases'),setBase:async(id,link)=>{await B.set('bases/'+id,{link});sinal((BASES[id]||{}).d,{base:Date.now()})},
   /* quiz: perguntas sem gabarito; o gabarito de cada pergunta fica em outro lugar */
   quiz:id=>B.get('quizzes/'+id).then(v=>v&&Array.isArray(v.perguntas)?v.perguntas:null),
   quizzesProf:async()=>{let dia=0;try{dia=+localStorage.getItem('ibmec-dia-quizzes')||0}catch(e){}const N=B.local&&Date.now()-dia<20*36e5&&Date.now()>=dia?B.local:B;let o=await N.lista('quizzes');if(!Object.keys(o).length)o=await B.lista('quizzes');if(N===B&&B.local)try{localStorage.setItem('ibmec-dia-quizzes',Date.now())}catch(e){}const r={};await Promise.all(Object.keys(o).map(async k=>{const ps=o[k].perguntas;if(!Array.isArray(ps))return;let g=await N.lista('gabaritos/'+k+'/q');if(Object.keys(g).length<ps.length)g=await B.lista('gabaritos/'+k+'/q');r[k]=ps.map((p,i)=>Object.assign({q:p.q,o:p.o},g[i]||{}))}));return r},
   salvarQuiz:async(id,ps)=>{await B.set('quizzes/'+id,{perguntas:ps.map(p=>({q:p.q,o:p.o})),em:Date.now()});await Promise.all(ps.map((p,i)=>B.set('gabaritos/'+id+'/q/'+i,{c:p.c,e:p.e||''})))},
   gabarito:(id,i)=>B.get('gabaritos/'+id+'/q/'+i),
   tentar:(uid,aula,i,r)=>B.set('tentativas/'+uid+'_'+aula+'_'+i,{uid,aula,i,r,quando:B.agora()}),
   minhasTentativas:async(uid,aula,n)=>{const o=[];for(let i=0;i<n;i++){const v=await B.get('tentativas/'+uid+'_'+aula+'_'+i).catch(()=>null);if(!v)break;o.push(v.r)}return o},
   todasTentativas:()=>inc('tentativas'),
   respostas:async id=>{const o=await B.lista('respostas','uid',id),r={};for(const k in o)r[o[k].aula]=o[k];return r},
   responder:(id,aula,v)=>B.set('respostas/'+id+'_'+aula,Object.assign({uid:id,aula},v)),
   todasRespostas:async()=>{const o=await inc('respostas',true),r={};for(const k in o){const v=o[k];if(!v.uid)continue;(r[v.uid]=r[v.uid]||{})[v.aula]=v}return r},
   /* arquivos grandes em partes de até 700 KB; "midiaProf" só o professor lê */
   upload:real?async(chave,f,prog,col='midia')=>{
    const buf=await f.arrayBuffer(),n=Math.ceil(buf.byteLength/PARTE),antigo=await B.get(col+'/'+chave).catch(()=>null);
    for(let i=0;i<n;i++){await B.set(col+'/'+chave+'/partes/'+i,{b64:b64(buf.slice(i*PARTE,(i+1)*PARTE))});prog&&prog(i+1,n)}
    await B.set(col+'/'+chave,{partes:n,mime:f.type||'application/octet-stream',nome:f.name.slice(0,120),bytes:buf.byteLength,em:Date.now()});
    if(antigo&&antigo.partes>n)for(let i=n;i<antigo.partes;i++)await B.del(col+'/'+chave+'/partes/'+i).catch(()=>{});
    delete urlCache[col+chave];return chave}:null,
   midiaUrl:async(chave,col='midia')=>{
    if(urlCache[col+chave])return urlCache[col+chave];
    const m=await B.get(col+'/'+chave);if(!m)return null;
    const ps=await Promise.all(Array.from({length:m.partes},(x,i)=>B.get(col+'/'+chave+'/partes/'+i)));
    return urlCache[col+chave]=URL.createObjectURL(new Blob(ps.map(p=>Uint8Array.from(atob(p.b64),c=>c.charCodeAt(0))),{type:m.mime}))},
   /* mural da disciplina: avisos e tarefas */
   mural:d=>B.get('mural/'+d).then(v=>v||{}),
   muralItem:(d,tipo,id,v)=>B.set('mural/'+d,{[tipo]:{[id]:v}},true),
   muralTira:(d,tipo,id)=>B.tira('mural/'+d,tipo+'.'+id),
   leitura:uid=>B.get('leituras/'+uid).then(v=>v||{}).catch(()=>({})),
   marcaLido:(uid,campo,v)=>B.set('leituras/'+uid,{[campo]:v||Date.now()},true),
   leituras:()=>B.lista('leituras'),
   conversa:uid=>B.lista('mensagens','uid',uid),
   mensagens:()=>inc('mensagens'),
   mandar:(uid,de,texto)=>B.add('mensagens',{uid,de,texto,quando:B.agora()}),
   minhasEntregas:uid=>B.lista('entregas','uid',uid),
   entregas:()=>inc('entregas'),
   entregar:(uid,t,v)=>{const o={uid,tarefa:t,texto:v.texto,link:v.link,quando:B.agora()};if(v.arquivo)o.arquivo=v.arquivo;return B.set('entregas/'+uid+'_'+t,o)},
   fecharEntrega:(id,sim)=>B.upd('entregas/'+id,{fechada:!!sim}),
   subirArquivo:async(id,f,prog)=>{const buf=await f.arrayBuffer(),n=Math.ceil(buf.byteLength/PARTE_AL);for(let i=0;i<n;i++){await B.set('arquivos/'+id+'/partes/'+i,{b64:b64(buf.slice(i*PARTE_AL,(i+1)*PARTE_AL))});prog&&prog(i+1,n)}return{nome:f.name.slice(0,120),mime:f.type||'application/octet-stream',bytes:buf.byteLength,partes:n}},
   arquivoUrl:async(id,a)=>{const ps=await Promise.all(Array.from({length:a.partes},(x,i)=>B.get('arquivos/'+id+'/partes/'+i)));return URL.createObjectURL(new Blob(ps.map(p=>Uint8Array.from(atob(p.b64),c=>c.charCodeAt(0))),{type:a.mime}))},
   /* chamada por código, um por horário */
   abrirChamada:async(aula,h,codigo,ate)=>{await B.set('professor/chamada-'+aula+'h'+h,{codigo,ate,ant:''});await L.setAula(aula,{chamada:{h,ate},chamadas:{['h'+h]:true}})},
   fecharChamada:async(aula,h)=>{await B.set('professor/chamada-'+aula+'h'+h,{ate:0},true);await L.setAula(aula,{chamada:{h,ate:0}})},
   codigoChamada:(aula,h)=>B.get('professor/chamada-'+aula+'h'+h),
   presenca:(uid,ah,codigo)=>B.set('presencas/'+uid+'_'+ah,{uid,aula:ah,codigo,quando:B.agora()}),
   minhasPresencas:uid=>B.lista('presencas','uid',uid),
   presencas:()=>inc('presencas'),
   marcar:(uid,ah,sim)=>sim?B.set('presencas/'+uid+'_'+ah,{uid,aula:ah,codigo:'prof',quando:B.agora()}):B.del('presencas/'+uid+'_'+ah),
   /* notificações e uso */
   registrarAparelho:(id,v)=>B.set('aparelhos/'+id,v),
   tirarAparelho:id=>B.del('aparelhos/'+id),
   aparelhos:()=>B.lista('aparelhos'),
   evento:(uid,tipo,id)=>B.add('eventos',{uid,tipo,id,quando:Date.now()}),
   eventos:()=>inc('eventos',true),
   config:()=>B.get('professor/config').then(v=>v||{}),
   setConfig:p=>B.set('professor/config',p,true),
   ouvir:B.ouvir,ouvirLista:B.ouvirLista,ouvirDesde:B.ouvirDesde,
   sair:()=>S.F?S.F.signOut(S.F.auth):null
  };
  if(!real)L.zerar=B.zerar;
  Object.assign(L,lojaMais(B,real,sinal,inc),lojaV4(B,inc));
  if(B.local){const G=B.local;G.local=null;L.local=loja(G,real)}
  return L;
}

/* ════════ Regras de segurança (o app publica com a conta do professor) ════════ */
const REGRAS=`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function logado() { return request.auth != null; }
    // O app troca PROFESSOR_UID pelo código da conta do professor na hora de publicar estas regras.
    function professor() { return logado() && request.auth.uid == 'PROFESSOR_UID'; }
    function eu() { return get(/databases/$(database)/documents/users/$(request.auth.uid)).data; }
    function autorizado() { return logado() && eu().status == 'autorizado'; }
    // Cada aluno só alcança o que é da disciplina dele: aulas "eco03", chamadas "eco03h1", tarefas "eco-…".
    function daMinha(id) { return autorizado() && id.matches(eu().disciplina + '[0-9-].*'); }
    function quizAberto(n) { return get(/databases/$(database)/documents/aulas/$(n)).data.get('quizAberto', false) == true; }
    function revisaoLiberada(n) { return get(/databases/$(database)/documents/aulas/$(n)).data.get('revisao', false) == true; }
    function respondeu(n) { return exists(/databases/$(database)/documents/respostas/$(request.auth.uid + '_' + n)); }
    function meuId(id) { return logado() && id.matches(request.auth.uid + '_.*'); }
    function novo() { return request.resource.data; }
    function assinado() { return novo().uid == request.auth.uid && novo().quando == request.time; }
    function disciplina() { return novo().disciplina in ['mu', 'eco', 'mp']; }

    // Cadastro: cada pessoa cria o seu como "pendente". Só o professor muda o status.
    match /users/{uid} {
      allow read: if professor() || (logado() && request.auth.uid == uid);
      allow create: if professor() || (logado() && request.auth.uid == uid && novo().status == 'pendente' && disciplina()
        && novo().keys().hasOnly(['nome', 'matricula', 'disciplina', 'em', 'status', 'email']));
      allow update: if professor()
        || (logado() && request.auth.uid == uid && resource.data.status == 'pendente' && novo().status == 'pendente' && disciplina()
            && novo().diff(resource.data).affectedKeys().hasOnly(['nome', 'matricula', 'disciplina', 'em', 'email']))
        || (logado() && request.auth.uid == uid && novo().diff(resource.data).affectedKeys().hasOnly(['ultimoAcesso']));
      allow delete: if professor();
    }

    // Conteúdo: o aluno lê só o da própria disciplina. Só o professor escreve.
    match /aulas/{n} {
      allow get: if professor() || daMinha(n);
      allow list: if professor() || (autorizado() && resource.data.d == eu().disciplina);
      allow write: if professor();
    }
    match /bases/{id} { allow read: if professor() || autorizado(); allow write: if professor(); }
    match /mural/{d} { allow read: if professor() || (autorizado() && eu().disciplina == d); allow write: if professor(); }
    match /midia/{k} {
      allow read: if professor() || daMinha(k); allow write: if professor();
      match /partes/{i} { allow read: if professor() || daMinha(k); allow write: if professor(); }
    }

    // Só o professor: códigos da chamada, configuração e áudios de revisão.
    match /professor/{id} { allow read, write: if professor(); }
    match /midiaProf/{k} {
      allow read, write: if professor();
      match /partes/{i} { allow read, write: if professor(); }
    }

    // Quiz: as perguntas abrem quando o professor libera; o gabarito de cada uma, só depois da resposta gravada.
    // Depois de responder (ou quando o professor libera a revisão), o aluno pode rever as perguntas.
    match /quizzes/{n} { allow read: if professor() || (daMinha(n) && (quizAberto(n) || revisaoLiberada(n) || respondeu(n))); allow write: if professor(); }
    match /gabaritos/{n}/q/{i} {
      allow read: if professor() || (daMinha(n) && (
        exists(/databases/$(database)/documents/tentativas/$(request.auth.uid + '_' + n + '_' + i))
        || respondeu(n) || revisaoLiberada(n)));
      allow write: if professor();
    }
    match /tentativas/{id} {
      allow read: if professor() || meuId(id);
      allow create: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'aula', 'i', 'r', 'quando'])
        && novo().aula is string && novo().i is int && novo().i >= 0 && novo().r is int
        && id == request.auth.uid + '_' + novo().aula + '_' + string(novo().i)
        && daMinha(novo().aula) && quizAberto(novo().aula) && !revisaoLiberada(novo().aula)
        && !exists(/databases/$(database)/documents/respostas/$(request.auth.uid + '_' + novo().aula))
        && (novo().i == 0 || exists(/databases/$(database)/documents/tentativas/$(request.auth.uid + '_' + novo().aula + '_' + string(novo().i - 1))));
      allow update, delete: if professor();
    }
    match /respostas/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create: if autorizado() && novo().uid == request.auth.uid && novo().aula is string
        && id == request.auth.uid + '_' + novo().aula
        && daMinha(novo().aula) && quizAberto(novo().aula)
        && novo().total == get(/databases/$(database)/documents/quizzes/$(novo().aula)).data.perguntas.size()
        && exists(/databases/$(database)/documents/tentativas/$(request.auth.uid + '_' + novo().aula + '_' + string(novo().total - 1)));
      allow update, delete: if professor();
    }

    // Conversa particular: cada aluno só vê a própria.
    match /mensagens/{id} {
      allow read: if professor() || (autorizado() && resource.data.uid == request.auth.uid);
      allow create: if professor() || (autorizado() && assinado() && novo().de == 'aluno'
        && novo().keys().hasOnly(['uid', 'de', 'texto', 'quando'])
        && novo().texto is string && novo().texto.size() > 0 && novo().texto.size() <= 3000);
      allow update, delete: if professor();
    }
    match /leituras/{uid} {
      allow read: if professor() || (logado() && request.auth.uid == uid);
      allow write: if professor() || (autorizado() && request.auth.uid == uid && novo().keys().hasOnly(['avisos', 'conversa', 'duvidas', 'central']));
    }

    // Entregas: o aluno grava e corrige a própria até o professor encerrar. O horário é o do servidor.
    function tarefaAberta(t) {
      return autorizado() && t.split('-')[0] == eu().disciplina
        && get(/databases/$(database)/documents/mural/$(t.split('-')[0])).data.tarefas[t].encerrada == false;
    }
    function entregaOk() {
      return autorizado() && assinado() && novo().tarefa is string && tarefaAberta(novo().tarefa)
        && novo().texto is string && novo().texto.size() <= 6000
        && novo().link is string && novo().link.size() <= 600;
    }
    match /entregas/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create: if entregaOk() && id == request.auth.uid + '_' + novo().tarefa
        && novo().keys().hasOnly(['uid', 'tarefa', 'texto', 'link', 'arquivo', 'quando']);
      allow update: if professor() || (entregaOk() && resource.data.uid == request.auth.uid
        && resource.data.get('fechada', false) != true
        && novo().diff(resource.data).affectedKeys().hasOnly(['texto', 'link', 'arquivo', 'quando']));
      allow delete: if professor();
    }
    match /arquivos/{id}/partes/{i} {
      allow read: if professor() || meuId(id);
      allow create, update: if autorizado() && meuId(id) && i.matches('[0-9]')
        && novo().keys().hasOnly(['b64']) && novo().b64 is string && novo().b64.size() <= 900000
        && tarefaAberta(id.split('_')[1])
        && (!exists(/databases/$(database)/documents/entregas/$(id))
            || get(/databases/$(database)/documents/entregas/$(id)).data.get('fechada', false) != true);
      allow delete: if professor();
    }

    // Chamada: só vale com o código do momento, dentro do prazo, na aula da própria disciplina.
    // Na chamada projetada o código muda a cada 20 segundos; o anterior ainda vale, para quem estava digitando.
    function codigoVale(c, ch) { return c is string && c.size() == 4 && (c == ch.codigo || c == ch.get('ant', '')); }
    match /presencas/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create: if professor() || (autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'aula', 'codigo', 'quando'])
        && novo().aula is string && daMinha(novo().aula)
        && id == request.auth.uid + '_' + novo().aula
        && codigoVale(novo().codigo, get(/databases/$(database)/documents/professor/$('chamada-' + novo().aula)).data)
        && request.time.toMillis() < get(/databases/$(database)/documents/professor/$('chamada-' + novo().aula)).data.ate);
      allow update, delete: if professor();
    }

    // Aparelhos que pediram notificação.
    match /aparelhos/{id} {
      allow read: if professor() || (logado() && resource.data.uid == request.auth.uid);
      allow create, update: if (professor() || autorizado()) && novo().uid == request.auth.uid
        && novo().keys().hasOnly(['uid', 'token', 'quando', 'sistema']) && novo().token.size() < 600;
      allow delete: if professor() || (logado() && resource.data.uid == request.auth.uid);
    }

    // Registro de uso (pílulas vistas): o aluno grava os próprios eventos; só o professor lê.
    match /eventos/{id} {
      allow create: if autorizado() && novo().uid == request.auth.uid && novo().keys().hasOnly(['uid', 'tipo', 'id', 'quando']);
      allow read, delete: if professor();
    }

    // ── Versão 3 ──
    // Materiais: o aluno lê os da própria disciplina. Com data de liberação, o link e o texto ficam em materiaisX e só abrem na data.
    match /materiais/{id} {
      allow read: if professor() || (autorizado() && resource.data.d == eu().disciplina);
      allow write: if professor();
    }
    match /materiaisX/{id} {
      allow read: if professor() || (daMinha(id)
        && get(/databases/$(database)/documents/materiais/$(id)).data.get('libera', 0) <= request.time.toMillis());
      allow write: if professor();
    }
    // Quem abriu cada material (e quem marcou "feito"): o aluno grava o próprio registro; o professor lê todos.
    match /aberturas/{id} {
      allow read: if professor() || (logado() && resource.data.uid == request.auth.uid);
      allow create, update: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'mat', 'd', 'aula', 'quando', 'feito'])
        && novo().mat is string && id == request.auth.uid + '_' + novo().mat
        && daMinha(novo().mat) && novo().d == eu().disciplina
        && novo().aula is string && novo().aula.size() <= 8
        && (!('feito' in novo()) || novo().feito is bool);
      allow delete: if professor();
    }
    // O que cada aluno quer receber no celular.
    match /prefs/{uid} {
      allow read: if professor() || (logado() && request.auth.uid == uid);
      allow write: if professor() || (autorizado() && request.auth.uid == uid && novo().uid == uid
        && novo().keys().hasOnly(['uid', 'tipos', 'quando', 'email', 'hora']) && novo().tipos is map
        && novo().get('email', false) is bool && novo().get('hora', 19) is int && novo().get('hora', 19) >= 7 && novo().get('hora', 19) <= 21);
    }
    // Avaliação de 1 minuto: uma por aluno e aula.
    match /minuto/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create, update: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'aula', 'd', 'nota', 'ritmo', 'confuso', 'quando'])
        && novo().aula is string && id == request.auth.uid + '_' + novo().aula
        && daMinha(novo().aula) && novo().d == eu().disciplina
        && novo().nota is int && novo().nota >= 1 && novo().nota <= 5
        && novo().ritmo in ['lento', 'bom', 'rapido']
        && novo().confuso is string && novo().confuso.size() <= 600;
      allow delete: if professor();
    }
    // Pergunta ao vivo: a resposta certa só entra no documento quando o professor revela.
    match /aovivo/{d} {
      allow read: if professor() || (autorizado() && eu().disciplina == d);
      allow write: if professor();
    }
    function vivo(d) { return get(/databases/$(database)/documents/aovivo/$(d)).data; }
    match /votos/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'd', 'pid', 'rodada', 'v', 'quando'])
        && novo().d == eu().disciplina && novo().pid is string && novo().rodada is int
        && id == request.auth.uid + '_' + novo().pid + '_' + string(novo().rodada)
        && vivo(novo().d).id == novo().pid && vivo(novo().d).rodada == novo().rodada && vivo(novo().d).aberta == true
        && novo().v is int && novo().v >= 0 && novo().v < vivo(novo().d).o.size();
      allow update: if false;
      allow delete: if professor();
    }
    // Dúvidas da turma: todos da disciplina leem; o aluno só cria a própria e só mexe no "também tenho".
    match /duvidas/{id} {
      allow read: if professor() || (autorizado() && resource.data.d == eu().disciplina);
      allow create: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'd', 'aula', 'texto', 'quando', 'mesmo'])
        && novo().d == eu().disciplina && id.matches(eu().disciplina + '-[a-z0-9]+')
        && novo().aula is string && novo().aula.size() <= 8
        && novo().texto is string && novo().texto.size() >= 5 && novo().texto.size() <= 1000
        && novo().mesmo == [];
      allow update: if professor() || (autorizado() && resource.data.d == eu().disciplina
        && novo().diff(resource.data).affectedKeys().hasOnly(['mesmo']) && novo().mesmo is list
        && ((novo().mesmo.size() == resource.data.mesmo.size() + 1 && novo().mesmo.hasAll(resource.data.mesmo)
             && request.auth.uid in novo().mesmo && !(request.auth.uid in resource.data.mesmo))
         || (novo().mesmo.size() == resource.data.mesmo.size() - 1 && resource.data.mesmo.hasAll(novo().mesmo)
             && request.auth.uid in resource.data.mesmo && !(request.auth.uid in novo().mesmo))));
      allow delete: if professor() || (logado() && resource.data.uid == request.auth.uid && resource.data.get('resposta', '') == '');
    }
    // Notas e grupo: cada aluno lê só o próprio documento; só o professor escreve.
    match /notas/{uid} { allow read: if professor() || (logado() && request.auth.uid == uid); allow write: if professor(); }
    match /meugrupo/{uid} { allow read: if professor() || (logado() && request.auth.uid == uid); allow write: if professor(); }
    // Questionários: o aluno responde e corrige enquanto o professor deixar aberto.
    function qAberto(d, t) { return get(/databases/$(database)/documents/mural/$(d)).data.get('questionarios', {}).get(t, {}).get('aberto', false) == true; }
    match /questionarios/{id} {
      allow read: if professor() || meuId(id) || (logado() && resource.data.uid == request.auth.uid);
      allow create, update: if autorizado() && assinado()
        && novo().keys().hasOnly(['uid', 'd', 'tipo', 'r', 'ab', 'consente', 'quando', 'versao'])
        && novo().tipo in ['inicial', 'meio', 'final'] && id == request.auth.uid + '_' + novo().tipo
        && novo().d == eu().disciplina && qAberto(novo().d, novo().tipo)
        && novo().r is map && novo().r.size() <= 80 && novo().ab is map && novo().ab.size() <= 10;
      allow delete: if professor();
    }
    // Revisão do dia e simulados: cada aluno guarda o próprio progresso.
    match /revisoes/{uid} {
      allow read: if professor() || (logado() && request.auth.uid == uid);
      allow create, update: if autorizado() && request.auth.uid == uid && assinado()
        && novo().keys().hasOnly(['uid', 'caixas', 'dias', 'simulados', 'quando']);
      allow delete: if professor();
    }
    // Banco extra do simulado por bloco ("eco-b1", "mu-b2").
    match /simulados/{id} { allow read: if professor() || daMinha(id); allow write: if professor(); }

    // ── Versão 4 ──
    // Caderno do aluno (anotações, estrelas, cartões, autoavaliação): só ele lê. O professor pode apagar no fim do semestre.
    match /caderno/{uid} {
      allow read: if logado() && request.auth.uid == uid;
      allow create, update: if autorizado() && request.auth.uid == uid && assinado()
        && novo().keys().hasOnly(['uid', 'notas', 'favs', 'vistas', 'cartas', 'nivel', 'quando'])
        && novo().get('notas', {}) is map && novo().get('notas', {}).size() <= 60;
      allow delete: if professor() || (logado() && request.auth.uid == uid);
    }
    // Foto e apelido de cada pessoa: só ela e o professor veem.
    match /perfis/{uid} {
      allow read: if professor() || (logado() && request.auth.uid == uid);
      allow create, update: if (professor() || autorizado()) && request.auth.uid == uid && assinado()
        && novo().keys().hasOnly(['uid', 'foto', 'apelido', 'modo', 'quando'])
        && novo().modo in ['', 'foto', 'letra'] && novo().apelido is string && novo().apelido.size() <= 40
        && novo().foto is string && novo().foto.size() <= 60000;
      allow delete: if professor() || (logado() && request.auth.uid == uid);
    }
    // Falhas do app e problemas relatados: o aluno só cria; o professor lê e apaga.
    match /erros/{id} {
      allow create: if logado() && assinado()
        && novo().keys().hasOnly(['uid', 'd', 'tipo', 'texto', 'onde', 'aparelho', 'versao', 'quando'])
        && novo().tipo in ['erro', 'relato'] && novo().texto is string && novo().texto.size() > 0 && novo().texto.size() <= 1300
        && novo().onde is string && novo().onde.size() <= 100 && novo().d is string && novo().d.size() <= 4;
      allow read, delete: if professor();
    }
  }
}
`;
const ESC_MSG='https://www.googleapis.com/auth/firebase.messaging',ESC_ADM='https://www.googleapis.com/auth/firebase';
let passe={token:null,ate:0,adm:false};
const temPasse=()=>!!passe.token&&passe.ate>Date.now();
async function pedirPasse(adm){
  if(temPasse()&&(!adm||passe.adm))return passe.token;
  const F=S.F,p=new F.GoogleAuthProvider();p.addScope(ESC_MSG);if(adm)p.addScope(ESC_ADM);
  p.setCustomParameters({login_hint:F.auth.currentUser.email||''});
  const r=await F.reauthenticateWithPopup(F.auth.currentUser,p);
  passe={token:F.GoogleAuthProvider.credentialFromResult(r).accessToken,ate:Date.now()+50*6e4,adm:!!adm};return passe.token;
}
async function api(url,metodo,corpo){
  const r=await fetch(url,{method:metodo,headers:{Authorization:'Bearer '+passe.token,'Content-Type':'application/json'},body:JSON.stringify(corpo)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error(j.error&&j.error.message||'HTTP '+r.status);e.status=r.status;e.detalhe=JSON.stringify(j.error||{});throw e}
  return j;
}
async function publicarRegras(){
  const uid=S.F.auth.currentUser&&S.F.auth.currentUser.uid;if(!/^\w{10,128}$/.test(uid||''))throw new Error('Conta sem código válido.');
  await pedirPasse(true);
  const base='https://firebaserules.googleapis.com/v1/projects/'+FIREBASE.projectId;
  const rs=await api(base+'/rulesets','POST',{source:{files:[{name:'firestore.rules',content:REGRAS.replace("'PROFESSOR_UID'","'"+uid+"'")}]}});
  await api(base+'/releases/cloud.firestore','PATCH',{release:{name:'projects/'+FIREBASE.projectId+'/releases/cloud.firestore',rulesetName:rs.name}});
}

/* ════════ Notificações no celular ════════ */
const sistema=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'iPhone':/android/i.test(navigator.userAgent)?'Android':'Computador';
const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let swReg=null,meuToken=null;
async function registrarSW(){if('serviceWorker'in navigator&&!swReg)try{swReg=await navigator.serviceWorker.register('sw.js')}catch(e){console.warn(e)}return swReg}
async function estadoNotif(){
  if(S.demo||!FIREBASE.apiKey)return 'sem';
  if(!('Notification'in window)||!('PushManager'in window)||!('serviceWorker'in navigator))return sistema()==='iPhone'&&!instalado()?'instalar':'sem';
  return Notification.permission==='granted'?'ligado':Notification.permission==='denied'?'negado':'desligado';
}
const hash16=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
async function idAparelho(){let i='';try{i=localStorage.getItem('ibmec-ap')||'';if(!/^[a-f0-9]{32}$/.test(i)){i=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('ibmec-ap',i)}}catch(e){i=''}return i||hash16(meuToken||'')}
async function ligarNotif(pedir){
  if(pedir&&await Notification.requestPermission()!=='granted')return false;
  if(Notification.permission!=='granted')return false;
  await registrarSW();const reg=await navigator.serviceWorker.ready;
  const Mg=await import(GS+'firebase-messaging.js');if(!(await Mg.isSupported().catch(()=>false)))return false;
  const m=Mg.getMessaging(S.F.app);meuToken=await Mg.getToken(m,{serviceWorkerRegistration:reg});
  if(!meuToken)return false;
  await S.loja.registrarAparelho(await idAparelho(),{uid:S.uid,token:meuToken,sistema:sistema(),quando:Date.now()});
  return true;
}
/* o professor envia pela API do Firebase com a própria conta (sem servidor) */
async function enviarPush(uids,msg){
  const ap=await S.loja.aparelhos(),alvo=Object.entries(ap).filter(([,a])=>uids.includes(a.uid)).map(([id,a])=>({id,token:a.token}));
  const vistos=new Set();for(let i=alvo.length-1;i>=0;i--){if(vistos.has(alvo[i].token))alvo.splice(i,1);else vistos.add(alvo[i].token)}
  if(!alvo.length)return{ok:0,total:0,pessoas:0};
  await pedirPasse(false);
  const url='https://fcm.googleapis.com/v1/projects/'+FIREBASE.projectId+'/messages:send';let ok=0,erro=null;const fila=alvo.slice();
  const vai=async()=>{for(let a=fila.shift();a;a=fila.shift())try{await api(url,'POST',{message:{token:a.token,data:{titulo:msg.titulo,corpo:msg.corpo||'',ir:msg.ir||'avisos',tag:msg.tag||'ibmec'},webpush:{headers:{Urgency:'high',TTL:'172800'}}}});ok++}
   catch(e){if(e.status===404||/UNREGISTERED/.test(e.detalhe||''))S.loja.tirarAparelho(a.id).catch(()=>{});else erro=e}};
  await Promise.all([vai(),vai(),vai(),vai(),vai()]);
  if(erro&&(erro.status===401||erro.status===403))passe={token:null,ate:0,adm:false};
  return{ok,total:alvo.length,pessoas:new Set(Object.values(ap).filter(a=>uids.includes(a.uid)).map(a=>a.uid)).size,erro:erro&&(erro.status===401?'o Google pediu a sua conta de novo; toque outra vez':erro.status===403?'o Google não deixou esta conta enviar':erro.message)};
}
async function notificar(uids,msg){
  if(S.demo){toast('Na demonstração as notificações ficam desligadas.');return}
  if(!uids.length)return toast('Ninguém para notificar.');
  try{const f=await filtraEnvio(uids,msg);
   if(!f.lista.length)return toast(f.foraCota?'Esses alunos já receberam um lembrete hoje.':'Esses alunos desligaram este tipo de notificação.');
   toast('Enviando…');const r=await enviarPush(f.lista,msg);
   if(f.cat==='lembretes'&&r.ok){const t=hoje(),p={};f.lista.forEach(u=>p[u]=t);S.loja.setLembretes(p).catch(()=>{})}
   const fora=[f.foraPref?f.foraPref+' desligaram este tipo':'',f.foraCota?f.foraCota+' já receberam um lembrete hoje':''].filter(Boolean).join('; ');
   if(!r.total)toast('Nenhum desses alunos ligou as notificações ainda.'+(fora?' Fora do envio: '+fora+'.':''));
   else toast((r.erro?'Enviado a '+r.ok+' de '+r.total+' aparelhos: '+r.erro+'.':'Notificação enviada a '+r.pessoas+' aluno'+(r.pessoas>1?'s':'')+'.')+(fora?' Fora do envio: '+fora+'.':''));
   return r}
  catch(e){toast(/popup|cancel/i.test(e.code||e.message||'')?'Envio cancelado.':'Não foi possível enviar: '+(e.message||'erro'))}
}
const linkApp=ir=>location.origin+location.pathname+(ir?'#'+ir:'');
const zap=(titulo,texto,ir)=>'https://wa.me/?text='+encodeURIComponent('*'+titulo+'*'+(texto?'\n\n'+texto:'')+'\n\n'+linkApp(ir));
const MODELO={
 vespera:x=>({titulo:(dias(x.date)<=0?'Hoje':'Amanhã')+' tem aula de '+D[x.d].curto,corpo:'Aula '+x.n+': '+x.title+'. O esquenta está no app.',ir:'aula-'+x.id,tag:'vespera-'+x.d}),
 esquenta:x=>({titulo:'Esquenta da Aula '+x.n+' no ar',corpo:D[x.d].curto+': '+x.title+'. Dois minutos para chegar pronto.',ir:'aula-'+x.id,tag:'esquenta-'+x.d}),
 pilula:x=>({titulo:'Pílula da Aula '+x.n+' no ar',corpo:'O essencial de '+x.title+' em 2 a 3 minutos.',ir:'pilula-'+x.id,tag:'pilula-'+x.d}),
 quiz:x=>({titulo:'Quiz da Aula '+x.n+' aberto',corpo:'Três perguntas. Cada resposta fica gravada na hora.',ir:'aula-'+x.id,tag:'quiz-'+x.d}),
 chamada:x=>({titulo:'Chamada aberta',corpo:'Aula '+x.n+' de '+D[x.d].curto+': digite o código que está no quadro.',ir:'aula-'+x.id,tag:'chamada-'+x.d}),
 aviso:(d,a)=>({titulo:a.titulo,corpo:a.texto.slice(0,140),ir:'avisos',tag:'aviso-'+d}),
 tarefa:(d,t)=>({titulo:'Tarefa: '+t.titulo,corpo:t.prazo?'Prazo: '+longo(t.prazo)+'.':'Veja no app.',ir:'tarefa-'+t.id,tag:'tarefa-'+d}),
 conversa:()=>({titulo:'Resposta do professor',corpo:'Abra o app para ler.',ir:'conversa',tag:'conversa'})
};

/* ════════ Estado ════════ */
const S={loja:null,papel:null,uid:null,disc:null,previa:false,tela:'inicio',aula:null,cal:null,fala:0,
 cfg:{},bases:{},minhas:{},insc:{},aces:{},resp:{},quizzes:{},filtro:'todas',turma:'pendentes',q:{},
 mural:{},muralP:{},leit:{},conv:[],minhasEnt:{},minhasPres:{},sub:'avisos',dm:'todas',f:{},
 msgs:{},leituras:{},entregas:{},pres:{},aparelhos:{},eventos:{},tent:null,conf:{},notif:'sem',codigos:{}};
const app=document.getElementById('app');
let animAtual=null;
const L_=L;

async function carregaComum(){
  try{S.cfg=(await S.loja.aulasCfg(S.papel==='aluno'&&!S.previa?S.disc:null))||{}}catch(e){S.cfg={}}
  try{S.bases=(await S.loja.bases())||{}}catch(e){S.bases={}}
}
async function carregaAluno(){
  const u=S.uid,d=S.disc;
  const[mu,le,cv,en,pr]=await Promise.all([S.loja.mural(d).catch(()=>({})),S.loja.leitura(u),S.loja.conversa(u).catch(()=>({})),S.loja.minhasEntregas(u).catch(()=>({})),S.loja.minhasPresencas(u).catch(()=>({}))]);
  S.mural=mu||{};S.leit=le||{};S.conv=Object.values(cv||{}).sort((a,b)=>ms(a.quando)-ms(b.quando));
  S.minhasEnt={};for(const k in en)S.minhasEnt[en[k].tarefa]=en[k];
  S.minhasPres={};for(const k in pr)S.minhasPres[pr[k].aula]=pr[k];
  await Promise.all([carregaAlunoMais(),carregaAlunoV4()]);
}
async function carregaTurma(){
  try{
   const[u,r,q,mu,le,ms_,en,pr,ap,ev,cf]=await Promise.all([S.loja.usuarios(),S.loja.todasRespostas(),S.loja.quizzesProf(),
    Promise.all(Object.keys(D).map(d=>S.loja.mural(d).catch(()=>({})))),S.loja.leituras().catch(()=>({})),S.loja.mensagens().catch(()=>({})),
    S.loja.entregas().catch(()=>({})),S.loja.presencas().catch(()=>({})),S.loja.aparelhos().catch(()=>({})),S.loja.eventos().catch(()=>({})),S.loja.config().catch(()=>({}))]);
   S.insc={};S.aces={};
   for(const id in u||{}){const v=u[id];S.insc[id]={nome:v.nome,matricula:v.matricula,disciplina:v.disciplina,em:v.em,email:v.email,ultimoAcesso:v.ultimoAcesso};if(v.status&&v.status!=='pendente')S.aces[id]={status:v.status,disciplina:v.disciplina}}
   S.resp=r||{};S.quizzes=q||{};
   S.muralP={};Object.keys(D).forEach((d,i)=>S.muralP[d]=mu[i]||{});
   S.leituras=le||{};S.msgs=ms_||{};S.entregas=en||{};S.pres={};for(const k in pr||{})S.pres[k]=pr[k];
   S.aparelhos=ap||{};S.eventos=ev||{};S.conf=cf||{};
   await carregaTurmaMais();await carregaTurmaV4();
  }catch(e){console.warn(e);toast('Não foi possível ler a turma agora.')}
}
async function quizDe(id){
  if(S.quizzes[id])return S.quizzes[id];
  try{const q=await S.loja.quiz(id);if(q)S.quizzes[id]=q;return q}catch(e){return null}
}
const alunosDe=d=>Object.keys(S.aces).filter(id=>S.aces[id].status==='autorizado'&&S.aces[id].disciplina===d);
const nomeDe=id=>(S.insc[id]||{}).nome||'Aluno';
const porNome=(a,b)=>String(nomeDe(a)).localeCompare(String(nomeDe(b)),'pt');

/* ════════ Início ════════ */
async function boot(){
  registrarSW();
  if(!FIREBASE.apiKey){await entraDemo();return irPara(lerHash())}
  let F;
  try{
   const[A,Au,Fs]=await Promise.all([import(GS+'firebase-app.js'),import(GS+'firebase-auth.js'),import(GS+'firebase-firestore.js')]);
   const fa=A.initializeApp(FIREBASE),auth=Au.getAuth(fa);let db;
   try{db=Fs.initializeFirestore(fa,{localCache:Fs.persistentLocalCache({tabManager:Fs.persistentMultipleTabManager(),cacheSizeBytes:150*1024*1024})})}catch(e){db=Fs.getFirestore(fa)}
   F=Object.assign({},Au,Fs,{auth,db,app:fa});
  }catch(e){app.innerHTML=moldura('<div class="capa"><h1>Sem conexão</h1><p class="sub">Não foi possível carregar o aplicativo. Confira a internet e abra de novo.</p></div>','',true);return}
  S.F=F;
  F.getRedirectResult(F.auth).catch(()=>{});
  F.onAuthStateChanged(F.auth,async u=>{
   if(S.trocando)return;
   if(!u){S.papel='login';S.uid=null;return render()}
   S.uid=u.uid;S.email=u.email||'';S.nomeG=u.displayName||'';S.fotoG=/^https:\/\/[\w.-]+\.googleusercontent\.com\//.test(u.photoURL||'')?u.photoURL:'';S.perfil=perfilLocal();trocouConta(u.uid);
   S.loja=loja(bancoFire(F,F.db),true);
   if(await ehProfessor(u)){S.papel='prof';S.tela='inicio';await Promise.all([carregaComum(),carregaTurma()]);render();return irPara(lerHash())}
   S.papel='aluno';await entradaAluno();irPara(lerHash());
  });
}
async function ehProfessor(u){
  const k='ibmec-prof-'+u.uid;let ant=false;try{ant=localStorage.getItem(k)==='1'}catch(e){}
  if(navigator.onLine===false)return ant;
  const r=await Promise.race([S.F.getDoc(S.F.doc(S.F.db,'professor','acesso')).then(()=>true,e=>e&&e.code==='permission-denied'?false:null),new Promise(s=>setTimeout(()=>s(null),8000))]);
  if(r===null)return ant;try{localStorage.setItem(k,r?'1':'0')}catch(e){}return r;
}
async function entrarGoogle(){
  const F=S.F;if(!F)return;const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  try{await F.signInWithPopup(F.auth,p)}
  catch(e){const c=e&&e.code||'';if(/popup-blocked|operation-not-supported|cancelled-popup/.test(c)){try{await F.signInWithRedirect(F.auth,p)}catch(er){toast('Não foi possível entrar agora.')}}else if(!/popup-closed/.test(c))toast('Não foi possível entrar com o Google.')}
}
async function entradaAluno(){
  let ins=null,ac=null;
  try{[ins,ac]=await Promise.all([S.loja.inscricao(S.uid),S.loja.acesso(S.uid)])}catch(e){}
  S.minhaInsc=ins;S.meuAcesso=ac;
  if(ac&&ac.status==='autorizado'&&D[ac.disciplina]){
   S.disc=ac.disciplina;await sincronizaAluno();
   S.notif=await estadoNotif();
   if(S.notif==='ligado')ligarNotif(false).catch(()=>{});
   S.loja.tocar&&S.loja.tocar(S.uid);if(!['tarefa','aula'].includes(S.tela))S.tela='inicio'}
  else{S.tela=ins?'espera':'entrada';paraEscutas()}
  render();if(S.tela==='espera')esperaAcesso();else if(S.disc&&S.tela!=='entrada')ligaEscutas();
}
const lerHash=()=>{const h=decodeURIComponent(location.hash.slice(1));if(h)history.replaceState(null,'',location.pathname+location.search);return h};
async function irPara(r){
  if(!r||!/^[a-z]+(-[\w-]+)?$/.test(r))return;
  if(r==='uso')return on.uso();
  const[a,b]=[r.split('-')[0],r.slice(r.indexOf('-')+1)];
  if(a==='entrar'){if(S.papel==='aluno'&&S.tela==='entrada'&&D[b]){S.escolha=b;render()}return}
  if(S.papel==='aluno'&&S.tela!=='entrada'&&S.tela!=='espera'){
   if(['avisos','tarefas','conversa'].includes(r)){S.tela='msg';S.sub=r==='conversa'?'prof':r}
   else if(a==='tarefa'&&b){S.tela='tarefa';S.tarefa=b}
   else if(a==='aula'&&AI[b]&&AI[b].d===S.disc){S.tela='aula';S.aula=b}
   else if(a==='pilula'&&AI[b]&&AI[b].d===S.disc){S.tela='aula';S.aula=b;render();return setTimeout(()=>on.pilula({a:b}),300)}
   else if(r==='pilulas'||r==='estudar')S.tela='estudar';
   else if(r==='inicio')S.tela='inicio';
   else if(r==='duvidas'){S.tela='msg';S.sub='duvidas'}
   else if(r==='notas')S.tela='notas';
   else if(r==='alertas'){return on.alertas()}
   else if(r==='prova'){const pv=L.find(x=>x.d===S.disc&&x.kind==='prova'&&!x.op&&x.date>=hoje());S.mapaB=pv&&/AP2/.test(pv.title)?'b2':'b1';S.tela='mapa'}
   else if(r==='revisao'){return on.revisao()}
   else if(['ajustes','glossario','caderno','instalar'].includes(r)){if(r==='ajustes'){S.notif=await estadoNotif();S.ajSec=''}S.tela=r}
   else if(a==='presenca'){return presencaPorLink(b)}
   else if(a==='questionario'&&QT[b]){S.tela='questionario';S.qtipo=b}
   else return;
   await atualizaAluno();render();scrollTo(0,0);
  }else if(S.papel==='prof'){
   if(a==='conversa'&&b&&S.insc[b]){S.tela='conversa';S.conversa=b}
   else if(a==='aula'&&AI[b]){S.tela='aula';S.aula=b;await aoAbrirAulaProf(b)}
   else if(['avisos','tarefas','duvidas'].includes(r)){S.tela='msg';S.sub=r}
   else if(r==='alertas'){return on.alertas()}else if(r==='turmas'||r==='convite')S.tela=r
   else if(a==='projetor'&&AI[b]){return on.projchamada({a:b})}else return;
   render();scrollTo(0,0);
  }
}
window.addEventListener('hashchange',()=>{if(S.papel&&S.papel!=='login')irPara(lerHash())});
if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.ir)irPara(e.data.ir)});
/* com as escutas ligadas, o que o professor muda chega sozinho; sem elas (sem internet, navegador antigo), relê o mural */
let ultLeve=0;
async function atualizaAluno(){if(S.previa||S.papel!=='aluno')return;if(escutando)return;if(S.demo)return carregaAluno().catch(()=>{});if(Date.now()-ultLeve<2e4)return;ultLeve=Date.now();try{S.mural=await S.loja.mural(S.disc)||{};await segueSinais()}catch(e){}ligaEscutas()}

/* ════════ Render ════════ */
function render(){
  if(animAtual){animAtual.parar();animAtual=null}
  pararFala();pararTimers();
  let h='';try{
  if(S.papel==='login')h=vLogin();
  else if(S.papel==='config')h=vConfigurar();
  else if(S.papel==='aluno'){
    if(S.tela==='entrada')h=vEntrada();
    else if(S.tela==='espera')h=vEspera();
    else h=vAluno();
  }else h=vProf();
  }catch(e){console.error(e);registraErro('tela '+S.papel+'/'+S.tela,e);h=vQuebrou()}
  app.innerHTML=h;
  montar();
}
/* marca d'água: sempre no canto, sem toque, para não atrapalhar o menu */
const marca=()=>`<span class="marca">${I.cam}@prof.fagnerdias</span>`;
function moldura(corpo,nav,semnav,t){return `<div class="app${semnav?' semnav':''}${t?' t-'+t:''}">${corpo}${nav||(corpo.includes('class="insta"')?'':marca())}</div>`}
function navBar(itens,atual){return `<nav class="nav n${itens.length}">${itens.map(([k,lb,ic,bd])=>`<button data-act="tab" data-t="${k}" class="${atual===k?'on':''}">${modelo()==='video'?icg(k,25):ic}<span class="nl">${lb}</span>${bd?`<span class="badge">${bd}</span>`:''}</button>`).join('')}${marca()}</nav>`}
const capaMarca=()=>`<h1 class="marca5">Prof. Fagner Dias</h1><div style="font-weight:600;font-size:16px;margin-top:-6px">Aulas no IBMEC</div><span class="selo">da pergunta à decisão</span>`;

/* ─── entrada com a conta Google ─── */
function vLogin(){
  return moldura(`<div class="capa">
   <img src="${IMG.acenando}" alt="Prof. Fagner Dias acenando">
   ${capaMarca()}
   <p class="sub">Aulas, pílulas, esquenta, avisos e quiz de saída de Análise Multivariada, Econometria I e Métodos Preditivos.</p>
   <button class="btn esc" style="width:100%;max-width:340px" data-act="google"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Entrar com a conta Google</button>
   <p class="mut peq" style="max-width:320px">Use o Gmail que você vai usar no semestre. O professor autoriza o acesso depois do seu pedido.</p>${cartaoUso()}
  </div>${insta()}`,'',true);
}
function sairBtn(){return `<button class="lk" style="align-self:center;color:var(--mute);font-size:14px" data-act="sair">Sair da conta${S.email?' ('+esc(S.email)+')':''}</button>`}
function vConfigurar(){
  return moldura(`<div class="capa">
   <img src="${IMG.tablet}" alt="Prof. Fagner Dias com um tablet" style="width:110px">
   <h1>Configurar o app</h1>
   <p class="sub">Só a conta dona do projeto Firebase consegue fazer isto. O app publica as regras de segurança e passa a reconhecer esta conta como a do professor.</p>
   <div class="card" style="text-align:left;width:100%"><p class="peq">O Google vai pedir esta conta de novo e mostrar um aviso de permissão. Isso é esperado: a permissão serve para publicar as regras e, depois, para enviar notificações à turma.</p></div>
   <button class="btn pri" style="width:100%" data-act="publicar">Publicar as regras com esta conta</button>
   <button class="lk" data-act="voltaraluno">Voltar</button>${sairBtn()}</div>`,'',true);
}

/* ─── aluno: entrada e espera ─── */
function vEntrada(){
  const sel=S.escolha||'';
  return moldura(`<div class="capa">
   <img src="${IMG.maos}" alt="Prof. Fagner Dias sorrindo">
   ${capaMarca()}
   <p class="sub">Escolha a sua disciplina. O professor autoriza o acesso e você passa a ver as aulas dela.</p>
   <div class="esc3">${Object.entries(D).map(([k,d])=>`<button class="dsc${sel===k?' on':''}" data-act="escolher" data-d="${k}">${dot(k)}<span><b>${d.nome}</b><small>${d.cod} · ${d.dia}</small></span></button>`).join('')}</div>
   <div class="campo"><label for="nm">Nome completo</label><input type="text" id="nm" autocomplete="name" value="${esc(S.rasc?.nome||S.nomeG||'')}"></div>
   <div class="campo"><label for="mt">Matrícula</label><input type="text" id="mt" inputmode="numeric" value="${esc(S.rasc?.matricula||'')}"></div>
   <button class="btn pri" style="width:100%" data-act="pedir">Pedir acesso</button>
   <button class="lk" style="align-self:center;font-size:13px" data-act="privacidade">Como seus dados são usados</button>
   ${S.previa?'<button class="lk" data-act="sairprevia">Voltar à central</button>':S.demo?'':sairBtn()+'<button class="lk" style="align-self:center;font-size:13px;color:var(--mute)" data-act="souprof">É o professor? Configurar o app</button>'}
  </div>${insta()}`,'',true);
}
function vEspera(){
  const ins=S.minhaInsc||{},ac=S.meuAcesso;
  const rec=ac&&ac.status==='recusado',enc=ac&&ac.status==='encerrado';
  const t=rec?['Acesso não autorizado','O professor não confirmou esta inscrição. Se for engano, fale com ele na aula.']:enc?['Acesso encerrado','O semestre desta turma foi encerrado.']:['Pedido enviado','Assim que o professor autorizar, você verá as aulas de '+(D[ins.disciplina]?.nome||'sua disciplina')+'.'];
  return moldura(`<div class="capa"><img src="${rec||enc?IMG.maos:IMG.joinha}" alt="Prof. Fagner Dias"><h1>${t[0]}</h1><p class="sub">${esc(t[1])}</p>
   <div class="card" style="width:100%;text-align:left"><div class="chip">${dot(ins.disciplina||'mu')}${esc(D[ins.disciplina]?.nome||'')}</div><div style="font-weight:600;margin-top:4px">${esc(ins.nome||'')}</div><div class="mut peq">Matrícula ${esc(ins.matricula||'')}</div></div>
   ${rec||enc?'':'<button class="btn esc" style="width:100%" data-act="verificar">Verificar de novo</button>'+cartaoUso()}
   <button class="lk" data-act="refazer">Corrigir os dados ou trocar de disciplina</button>${S.demo||S.previa?'':sairBtn()}</div>${insta()}`,'',true);
}

/* ─── aluno: app da disciplina ─── */
const avisosDe=mu=>Object.entries(mu.avisos||{}).map(([id,v])=>Object.assign({id},v)).sort((a,b)=>(b.fixado?1:0)-(a.fixado?1:0)||ms(b.quando)-ms(a.quando));
const tarefasDe=mu=>Object.entries(mu.tarefas||{}).map(([id,v])=>Object.assign({id},v)).sort((a,b)=>String(a.prazo||'9').localeCompare(String(b.prazo||'9'))||ms(b.quando)-ms(a.quando));
function novosAluno(){
  const av=avisosDe(S.mural).filter(a=>ms(a.quando)>(+S.leit.avisos||0)).length;
  const cv=S.conv.filter(m=>m.de==='prof'&&ms(m.quando)>(+S.leit.conversa||0)).length;
  const tf=tarefasDe(S.mural).filter(t=>!t.encerrada&&!S.minhasEnt[t.id]).length;
  const dv=duvNovas();
  return{av,cv,tf,dv,tot:av+cv+dv};
}
function vAluno(){
  const t=S.tela;let c='';
  if(t==='privacidade'&&!D[S.disc])return moldura(vPrivacidade(),'',true);
  if(t==='aulas')c=vListaAulas(S.disc,true);
  else if(t==='cal')c=vCal(S.disc)+vAgendaMais();
  else if(t==='pilulas'||t==='estudar')c=vEstudar();
  else if(t==='aula')c=vAulaAluno(AI[S.aula]);
  else if(t==='msg')c=vMsgAluno();
  else if(t==='tarefa')c=vTarefaAluno();
  else if(t==='revisao')c=vRevisao();
  else if(t==='simulado')c=vSimulado();
  else if(t==='notas')c=vNotas();
  else if(t==='privacidade')c=vPrivacidade();
  else if(t==='questionario')c=vQuestionario(S.qtipo);
  else if(t==='alertas')c=vAlertasAluno();
  else if(t==='ajustes')c=vAjustes();
  else if(t==='instalar')c=vInstalar();
  else if(t==='relatar')c=vRelatar();
  else if(t==='busca')c=vBusca();
  else if(t==='mapa')c=vMapa(S.mapaB);
  else if(t==='cartoes')c=vCartoes();
  else if(t==='glossario')c=vGlossario();
  else if(t==='caderno')c=vCaderno();
  else c=vInicioAluno();
  const n=novosAluno();
  const sec={aula:'aulas',tarefa:'msg',pilulas:'estudar',revisao:'estudar',simulado:'estudar',mapa:'estudar',cartoes:'estudar',glossario:'estudar',caderno:'estudar',notas:'inicio',questionario:'inicio',alertas:'',ajustes:'',instalar:'',relatar:'',busca:'',privacidade:''}[t]??t;
  const nav=navBar([['inicio',MODELOS[modelo()].aba,I.casa],['aulas','Aulas',I.lista],['estudar','Estudar',I.estudo],['msg','Mural',I.mural,n.tot||''],['cal','Agenda',I.cal]],sec);
  return moldura((S.previa?faixaPrevia():'')+cabAluno()+c,nav,false,t);
}
function banda(extra){return cab5(`${S.papel==='prof'?'':`<span class="av"><img src="${IMG.rosto}" alt=""></span>`}<span class="cabm"><b>Prof. Fagner Dias</b><small>${S.papel==='prof'?S.demo?'central do professor, demonstração':'central do professor':D[S.disc]?D[S.disc].curto:''}</small></span>`,`<span class="cabi">${extra||''}</span>`)}
function cabAluno(){return ['inicio','aula'].includes(S.tela)?'':cab5(`<span class="cabm"><b>${D[S.disc].nome}</b></span>`,`<span class="cabi">${iconesAluno()}</span>`)}
function proxAula(d){const t=hoje();return L.find(x=>x.d===d&&x.kind==='aula'&&x.date>=t)}
const chamadaAberta=id=>{const c=(S.cfg[id]||{}).chamada;return c&&c.ate>Date.now()?c.h:0};
function boasVindas(){return `Oi${chamado()?', '+chamado():''}! Aqui é a disciplina ${D[S.disc].nome}. Eu sou o professor Fagner. Aqui você encontra as aulas, o esquenta da véspera, as pílulas e o quiz de saída. ${D[S.disc].lede}`}
function vMeuSemestre(){
  const d=S.disc,t=hoje(),f=faltasAluno(),lim=+S.mural.limiteFaltas||0;
  const qz=L.filter(x=>x.d===d&&x.quiz),feitos=qz.filter(x=>S.minhas[x.id]).length;
  const tf=tarefasDe(S.mural),ent=tf.filter(x=>S.minhasEnt[x.id]).length;
  if(!f.hor&&!feitos&&!tf.length&&!S.nota)return '';
  const sia=Math.floor(f.faltas/2);
  return `<div class="card"><div class="chip">Seu semestre</div><div class="tres"><div><b>${f.hor?f.pres+'/'+f.hor:'–'}</b><small>presenças</small></div><div><b>${feitos}/${qz.filter(x=>x.date<=t).length||qz.length}</b><small>quizzes</small></div><div><b>${tf.length?ent+'/'+tf.length:'–'}</b><small>entregas</small></div></div>
  ${f.hor&&(f.faltas||lim)?`<p class="peq mut" style="margin-top:10px">${f.faltas?`${f.faltas} falta${f.faltas>1?'s':''} em horários, o que dá ${sia} no SIA`:'Nenhuma falta até aqui'}${lim?`, de ${lim} permitidas`:''}. ${f.faltas?'Cada 2 horários contam 1. ':''}O número oficial é o do SIA.</p>${lim?`<div class="barra" style="margin-top:6px"><i style="width:${Math.min(100,100*sia/lim)}%;background:${sia/lim>=.75?'var(--err)':'var(--teal)'}"></i></div>`:''}`:''}
  ${S.nota?'<button class="btn lin" style="margin-top:10px;width:100%" data-act="notas">Ver minhas notas</button>':''}</div>`;
}
function linha(x,comDisc){
  const dd=pd(x.date),cls=x.kind==='aula'?(x.date<hoje()?'passou':''):x.kind;
  const cf=S.cfg[x.id]||{};
  const ics=x.kind==='aula'?(visivel(x.id)?I.pil:'')+((x.video||ehId(cf.video))?I.video:'')+(x.quiz?I.quiz:''):'';
  const prox=S.papel==='aluno'&&S.disc===x.d?(proxAula(x.d)||{}).id:'';
  const sub=x.kind==='aula'?(comDisc?D[x.d].curto+' · ':'')+'Aula '+x.n:(comDisc?D[x.d].curto:'');
  return `<button class="row aul ${cls}${x.date===hoje()?' dehoje':''}${prox===x.id?' prox1':''}" ${x.kind==='aula'?`data-act="abrir" data-a="${x.id}"`:'disabled'}><div class="dt"><b>${dd.getDate()}</b> ${M[dd.getMonth()]}<small>${Ws[dd.getDay()]}</small></div>${!comDisc&&x.kind==='aula'&&CAPAS[x.id]?`<div class="gl" aria-hidden="true">${esc(CAPAS[x.id].g)}</div>`:''}<div><div class="tt">${esc(x.title)}</div><div class="sb chip">${comDisc?dot(x.d):''}${esc(sub)}</div></div><div class="ic">${ics}</div></button>`;
}
function vListaAulas(d,aluno){
  const xs=L.filter(x=>(d==='todas'||x.d===d));let mes=-1,h='';
  xs.forEach(x=>{const m=pd(x.date).getMonth();if(m!==mes){h+=`<div class="mes"><span>${cap1(Ml[m])}</span></div>`;mes=m}h+=linha(x,d==='todas')});
  const mini=s=>s.replace('<svg','<svg width="14" height="14" style="vertical-align:-2px"');
  return `<div><h1>${aluno?'Aulas':'Agenda 2027.1'}</h1><p class="mut peq" style="margin-top:4px">Toque numa aula para abrir. <span class="legic"><span>${mini(I.pil)} pílula</span> <span>${mini(I.video)} vídeo</span> <span>${mini(I.quiz)} quiz</span></span></p>
  ${aluno?'':segDisc('filtro',S.filtro)}
  ${aluno&&!usoVisto()?cartaoUso():''}<div class="lista">${h}</div></div>`;
}
const segDisc=(act,atual,semTodas)=>`<div class="seg" style="margin-top:10px">${[...(semTodas?[]:[['todas','Todas']]),...Object.entries(D).map(([k,d])=>[k,d.curto])].map(([k,v])=>`<button data-act="${act}" data-f="${k}" class="${atual===k?'on':''}">${v}</button>`).join('')}</div>`;
function vCal(d){
  const xs=L.filter(x=>d==='todas'||x.d===d);
  if(!S.cal){const p=xs.find(x=>x.date>=hoje())||xs[0];const dt=pd(p.date);S.cal={y:dt.getFullYear(),m:dt.getMonth(),sel:p.date}}
  const{y,m,sel}=S.cal,ini=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),t=hoje();
  const por={};xs.forEach(x=>(por[x.date]=por[x.date]||[]).push(x));
  let g='';for(let i=0;i<ini;i++)g+='<span></span>';
  for(let i=1;i<=n;i++){const s=iso(new Date(y,m,i)),ev=por[s];const cor=ev?(ev[0].kind==='prova'?'var(--ocre)':`var(--${ev[0].d})`):'transparent';
   g+=`<button class="cel${ev?' tem':''}${s===t?' hoje':''}${s===sel?' sel':''}" ${ev?`data-act="dia" data-s="${s}"`:'disabled'} aria-label="${i} de ${Ml[m]}${ev?': '+esc(ev.map(e=>e.title).join(', ')):''}">${i}<u style="background:${cor}"></u></button>`}
  const doDia=(por[sel]||[]);
  return `<div><div class="calh"><button data-act="mes" data-d="-1" aria-label="Mês anterior">‹</button><h2 style="margin:0;text-transform:capitalize">${Ml[m]} 2027</h2><button data-act="mes" data-d="1" aria-label="Próximo mês">›</button></div>
  <div class="sem">${Ws.map(w=>`<span>${w}</span>`).join('')}</div><div class="grade">${g}</div>
  <div style="margin-top:10px">${doDia.length?doDia.map(x=>linha(x,d==='todas')).join(''):'<p class="mut peq">Toque num dia marcado para ver a aula.</p>'}</div></div>`;
}
function blocoVideo(x){
  const cf=S.cfg[x.id]||{};
  if(ehId(cf.video))return `<div class="vid"><video controls playsinline preload="none" data-midia="${esc(cf.video)}"></video><div class="cap">${esc(cf.videoTitulo||'Vídeo ilustrativo da aula')}</div></div>`;
  if(x.video&&ANIM[x.video])return `<div class="vid" data-anim="${x.video}"><div class="tela"><canvas aria-label="${esc(ANIM[x.video].nome)}"></canvas></div><div class="cap" aria-live="off">${esc(ANIM[x.video].nome)}. Toque em play.</div><div class="bar"><button data-act="vplay" aria-label="Tocar">${I.play}</button><div class="prog" data-act="vseek"><i></i></div><span class="tm">0:00 / ${fmt(ANIM[x.video].dur)}</span></div></div>`;
  return '';
}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function blocoAudio(x){
  const cf=S.cfg[x.id]||{},vb=`<button class="velb" data-act="vel" aria-label="Velocidade do áudio">${dec(ajuste().vel,2).replace(/,?0+$/,'')}×</button>`;
  if(ehId(cf.audio))return `<div class="aud"><div style="flex:1"><div style="font-weight:700;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center">Esquenta da aula${vb}</div><audio controls preload="none" data-midia="${esc(cf.audio)}" data-tit="Esquenta da Aula ${x.n}"></audio></div></div>`;
  return `<div class="aud"><button class="play" data-act="esquenta" data-a="${x.id}" data-lbl="" aria-label="Ouvir o esquenta">${I.som}</button><div style="flex:1"><div style="font-weight:700">Esquenta da aula</div><div style="font-size:13px;opacity:.8" id="st-${x.id}">Cerca de 1 minuto. Ouça na véspera.</div></div>${vb}</div>`;
}
function blocoBases(x){
  if(!x.bases.length)return '';
  return `<div class="sec"><h2>Bases e materiais</h2>${x.bases.map(b=>{const l=S.bases[b]?.link;return `<div class="card base"><div class="nm">${esc(B[b].nm)}</div><div class="mut peq">${esc(B[b].ds)}</div>${ehUrl(l)?`<div class="btns"><a class="btn" href="${esc(l)}" target="_blank" rel="noopener">Baixar</a><button class="btn lin" data-act="qr" data-b="${b}">QR code</button></div><div class="qr" id="qr-${b}"></div>`:`<div class="mut peq">${b==='wooldridge'?'':'O link aparece aqui quando o professor publicar a base.'}</div>`}</div>`}).join('')}</div>`;
}
function blocoChamadaAluno(x){
  const h=chamadaAberta(x.id);if(!h)return '';
  if(S.minhasPres[x.id+'h'+h])return `<div class="card ok">${I.ok}<b>Presença registrada no ${hLb(h)}.</b></div>`;
  return `<div class="card chamada"><div style="font-weight:700">Chamada do ${hLb(h)} aberta</div><div class="peq mut">Digite o código que o professor está mostrando.</div><div style="display:flex;gap:8px;margin-top:8px"><input type="text" id="codigo" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="0000" aria-label="Código da chamada" style="font:700 24px var(--ft);letter-spacing:.3em;text-align:center"><button class="btn pri" data-act="presenca" data-a="${x.id}" data-h="${h}">Confirmar</button></div></div>`;
}
/* quiz: cada resposta é gravada antes de o gabarito da pergunta abrir; não dá para trocar */
function vQuiz(x){
  const cf=S.cfg[x.id]||{},feito=S.minhas[x.id],Q=S.quizzes[x.id];let st=S.q[x.id];
  if(feito&&!st)return `<div class="card"><div class="mut peq">Você já respondeu este quiz.</div><div class="nota">${+feito.acertos||0} de ${+feito.total||0}</div><p class="mut peq">Conta para a AC (5 pts no semestre).</p></div>`;
  if(cf.revisao&&!st)return `<div class="card"><p class="peq">Este quiz foi liberado para revisão. As perguntas e as explicações estão na Revisão do dia e no Simulado.</p><button class="btn" style="margin-top:8px" data-act="revisao">Revisar agora</button></div>`;
  if(!cf.quizAberto&&!st)return `<div class="card"><p class="peq">O quiz abre no fim da aula, quando o professor liberar. Volte aqui na hora.</p></div>`;
  if(!Q||!st)return `<div class="card"><p class="peq" data-carregaquiz="${x.id}">Carregando o quiz…</p></div>`;
  const prox=st.resp.length;
  const qs=Q.map((q,i)=>{const r=st.resp[i],g=st.gab[i],at=i===prox&&!st.env;
   if(i>prox)return `<div class="qz bloq"><div class="q">${i+1}. ${esc(q.q)}</div><p class="mut peq">Responda a anterior primeiro.</p></div>`;
   return `<div class="qz"><div class="q">${i+1}. ${esc(q.q)}</div>${q.o.map((o,j)=>{const cl=r==null||!g?'':j===g.c?'ok':j===r?'er':'';return `<button class="op ${cl}" ${at?`data-act="resp" data-a="${x.id}" data-i="${i}" data-j="${j}"`:'disabled'}><i>${'abcd'[j]}</i><span>${esc(o)}</span></button>`}).join('')}${r!=null&&g?`<p class="ex"><b>${r===g.c?'Isso.':'Não foi essa.'}</b> ${esc(g.e||'')}</p>`:r!=null?'<p class="ex">Resposta gravada.</p>':''}</div>`}).join('');
  const fim=Q.length&&st.resp.length===Q.length&&st.gab.length===Q.length&&st.gab.every(Boolean);
  const ac=fim?st.resp.filter((v,i)=>v===st.gab[i].c).length:0;
  return `${prox===0?'<p class="mut peq">Cada resposta é gravada na hora e não dá para trocar. Responda com calma.</p>':''}`+qs+(fim?`<div class="card fimquiz">${ac===Q.length?`<img src="${IMG.comemorando}" alt="Prof. Fagner comemorando">`:''}<div><div class="nota">${ac} de ${Q.length}</div><p class="mut peq">${S.previa?'Prévia: nada foi gravado.':st.erro?'A resposta final não foi gravada. Fale com o professor.':'Resposta registrada.'}</p></div></div>`:'');
}

/* pílulas: cada arquivo pilulas/<id da aula>.js cadastra uma em PIL.lista */
const PL=window.PIL?PIL.lista:{};if(window.PIL)PIL.capiSrc=IMG.pergunta;
const visivel=id=>PL[id]&&!(S.papel==='aluno'&&(S.cfg[id]||{}).pilulaOculta);
function pilulasDe(d){return L.filter(x=>x.d===d&&visivel(x.id)).map(x=>x.id)}
const usoVisto=()=>{try{return !!localStorage.getItem('ibmec-uso')}catch(e){return false}};
const cartaoUso=()=>PL.uso?`<button class="card usoc" data-act="uso"><img src="icone-192.png" alt=""><span><b>Como usar o app</b><small>${PIL.tempo('uso').replace(/ s$/,'')}, com a voz do professor</small></span>${I.play}</button>`:'';
const capaP=id=>`<button class="pcapa" data-act="pilula" data-a="${id}" aria-label="Assistir à pílula: ${esc(PL[id].chamada)}"><canvas data-capa="${id}"></canvas><span>${I.play.replace('width="20" height="20"','width="15" height="15"')}${PIL.tempo(id)}</span></button>`;
function vPilulas(d){return `<div><h1>Pílulas</h1><p class="mut peq" style="margin-top:4px">O essencial de cada aula em 2 a 3 minutos, com a voz do professor. Deslize para passar à próxima.</p></div><div class="pgrade">${pilulasDe(d).map(id=>`<div>${capaP(id)}<div style="font-weight:600;font-size:15px;line-height:1.3;margin-top:6px">${AI[id].n}. ${esc(AI[id].title)}</div></div>`).join('')}</div><div style="height:16px"></div>`}
function blocoPilula(x){if(!visivel(x.id))return '';return `<div class="card pcard">${capaP(x.id)}<div><div class="chip" style="color:var(--teal)">Pílula da aula</div><h3 style="margin:4px 0 6px">${esc(PL[x.id].chamada)}</h3><p class="mut peq">${PIL.tempo(x.id)}, com a voz do professor. No meio, você mexe nos gráficos.</p><button class="btn pri" style="margin-top:10px" data-act="pilula" data-a="${x.id}">${I.play}Assistir</button></div></div>`}

/* ─── aluno: mural (avisos, tarefas e conversa com o professor) ─── */
function cartaoAviso(a,novo,extra){return `<div class="card aviso2${a.fixado?' fix':''}"><div class="chip">${a.fixado?'Fixado · ':''}${novo?'<b style="color:var(--ocre)">Novo</b> · ':''}${new Date(ms(a.quando)).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})}</div><h3 style="margin:4px 0 6px">${esc(a.titulo)}</h3><p class="peq" style="white-space:pre-line;overflow-wrap:anywhere">${linkar(a.texto)}</p>${extra||''}</div>`}
const linkar=t=>esc(t||'').replace(/https:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
function bolhas(lista,eu){return lista.length?`<div class="fio">${lista.map(m=>`<div class="bal${m.de===eu?' eu':''}"><div style="white-space:pre-line;overflow-wrap:anywhere">${linkar(m.texto)}</div><small>${m.quando?new Date(ms(m.quando)).toLocaleString('pt-BR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'enviando…'}</small></div>`).join('')}</div>`:''}
function vMsgAluno(){
  const n=novosAluno(),sub=S.sub;
  let h=`<div><h1>Mural</h1><div class="seg quatro" style="margin-top:10px">${[['avisos','Avisos',n.av],['tarefas','Tarefas',n.tf],['duvidas','Dúvidas',n.dv],['prof','Professor',n.cv]].map(([k,v,b])=>`<button data-act="sub" data-f="${k}" class="${sub===k?'on':''}">${v}${b?` <b class="bd">${b}</b>`:''}</button>`).join('')}</div></div>`;
  if(sub==='duvidas')h+=vDuvidasAluno();
  else if(sub==='tarefas'){const ts=tarefasDe(S.mural);
   h+=ts.length?ts.map(t=>{const e=S.minhasEnt[t.id];return `<button class="row" data-act="tarefa" data-t="${t.id}"><div class="dt" style="font-size:16px">${t.prazo?pd(t.prazo).getDate()+' '+M[pd(t.prazo).getMonth()]:'—'}<small>prazo</small></div><div><div class="tt">${esc(t.titulo)}</div><div class="sb">${e?'<span style="color:var(--teal);font-weight:600">Entregue ✓</span>':t.encerrada?'Encerrada':'Por entregar'}</div></div><div class="ic">›</div></button>`}).join(''):vazio('Nenhuma tarefa ainda','As tarefas da disciplina aparecem aqui, com prazo e entrega pelo app.');
  }else if(sub==='prof'){
   h+=`<p class="mut peq">Conversa particular: só você e o professor veem.</p>`+bolhas(S.conv,'aluno')+(S.previa?'':`<div class="campo"><label for="msg">Mensagem ao professor</label><textarea id="msg" rows="3" maxlength="3000">${esc(S.f.msg||'')}</textarea></div><button class="btn pri" data-act="mandar">Enviar</button>`);
  }else{const av=avisosDe(S.mural),lido=+S.leit.avisos||0;
   h+=av.length?av.map(a=>cartaoAviso(a,ms(a.quando)>lido)).join(''):vazio('Nenhum aviso ainda','Mudança de aula, prova e recado do professor aparecem aqui.');
  }
  return h+'<div style="height:16px"></div>';
}
const vazio=(t,s)=>`<div class="vazio"><img src="${IMG.lupa}" alt=""><div><b>${t}</b><p class="mut peq">${s}</p></div></div>`;
function vTarefaAluno(){
  const t=tarefasDe(S.mural).find(x=>x.id===S.tarefa);
  if(!t)return `<button class="lk voltar" data-act="sub" data-f="tarefas">← Tarefas</button>`+vazio('Tarefa não encontrada','Ela pode ter sido removida pelo professor.');
  const e=S.minhasEnt[t.id],fech=t.encerrada||(e&&e.fechada),f=S.f;
  return `<button class="lk voltar" data-act="sub" data-f="tarefas">← Tarefas</button>
  <div><div class="chip">${t.prazo?'Prazo: '+longo(t.prazo):'Sem prazo marcado'}${t.encerrada?' · encerrada':''}</div><h1 style="margin-top:6px">${esc(t.titulo)}</h1></div>
  ${t.texto?`<p style="white-space:pre-line">${linkar(t.texto)}</p>`:''}
  ${e?`<div class="card ok">${I.ok}<div><b>Entregue</b><div class="mut peq">${e.quando?new Date(ms(e.quando)).toLocaleString('pt-BR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''}${e.arquivo?' · '+esc(e.arquivo.nome):''}${e.fechada?' · conferida pelo professor':''}</div></div></div>`:''}
  ${fech?(e?'':'<p class="mut">Esta tarefa já foi encerrada.</p>'):S.previa?'<p class="mut peq">Na prévia, a entrega fica desligada.</p>':`<div class="sec"><h2>${e?'Corrigir a entrega':'Sua entrega'}</h2>
   <div class="campo"><label for="etx">Texto</label><textarea id="etx" rows="5" maxlength="6000">${esc(f.etx??e?.texto??'')}</textarea></div>
   <div class="campo"><label for="elk">Link (Drive, GitHub…)</label><input type="url" id="elk" inputmode="url" placeholder="https://…" value="${esc(f.elk??e?.link??'')}"></div>
   <div class="campo"><label>Arquivo (até 5 MB)</label><label class="btn file">${e?.arquivo?'Trocar o arquivo':'Escolher arquivo'}<input type="file" id="earq"></label><span class="mut peq" id="earqn"></span></div>
   <button class="btn pri" data-act="entregar" data-t="${t.id}">${e?'Atualizar a entrega':'Entregar'}</button></div>`}
  <div style="height:16px"></div>`;
}

/* ─── professor: central ─── */
function pendentes(){return Object.keys(S.insc).filter(id=>!S.aces[id])}
const doProf=()=>Object.values(S.msgs).length;
function convNovas(){const lidas=S.conf.lidas||{},o={};for(const m of Object.values(S.msgs)){if(m.de==='aluno'&&ms(m.quando)>(+lidas[m.uid]||0))o[m.uid]=(o[m.uid]||0)+1}return o}
function vProf(){
  const t=S.tela,np=pendentes().length,nc=Object.keys(convNovas()).length;let c='';
  if(t==='projetor')return vProjetor();
  if(t==='agenda')c=vListaAulas(S.filtro,false);
  else if(t==='turmas')c=vTurmas();
  else if(t==='discs')c=vDiscs();
  else if(t==='disc')c=vDisc(S.discP);
  else if(t==='aula')c=vAulaProf(AI[S.aula]);
  else if(t==='msg')c=vMsgProf();
  else if(t==='novoaviso')c=vNovoAviso();
  else if(t==='novatarefa')c=vNovaTarefa();
  else if(t==='conversa')c=vConversaProf();
  else if(t==='vertarefa')c=vVerTarefa();
  else if(t==='qresult')c=vQResult(S.qd,S.qt);
  else if(t==='privacidade')c=vPrivacidade();
  else if(t==='alertas')c=vAlertasProf();
  else if(t==='convite')c=vConvite();
  else if(t==='relatos')c=vRelatos();
  else if(t==='busca')c=vBusca();
  else if(t==='ajustes')c=vAjustes();
  else c=vHojeProf();
  const sec={aula:'discs',disc:'discs',novoaviso:'msg',novatarefa:'msg',conversa:'msg',vertarefa:'msg',qresult:'discs',privacidade:'discs',alertas:'',convite:'turmas',relatos:'discs',busca:'',ajustes:''}[t]??t;
  return moldura(banda(iconesProf())+c,
   navBar([['inicio','Hoje',I.casa],['agenda','Agenda',I.cal],['msg','Mural',I.mural,nc||''],['turmas','Turmas',I.turma,np||''],['discs','Disciplinas',I.livro]],sec),false,'prof');
}
const avisado=(x,k)=>!!(S.cfg[x.id]||{})[k];
function vHojeProf(){
  const t=hoje(),fut=L.filter(x=>x.kind==='aula'&&x.date>=t);
  let h=S.demo?`<p class="aviso">Modo demonstração: o Firebase ainda não foi configurado. Os alunos e as respostas são de exemplo e ficam só neste aparelho.</p>`:'';
  if(!S.demo&&(+S.conf.regras||0)<REGRAS_V)h+=`<div class="card" style="border-color:var(--ocre)"><div class="chip" style="color:var(--ocre)">Funções novas</div><h3 style="margin:4px 0 6px">Atualizar as regras de segurança</h3><p class="peq mut">A foto e o apelido de cada pessoa precisam das regras novas para aparecer em todos os aparelhos. O Google pede a sua conta uma vez.</p><button class="btn pri" style="margin-top:10px" data-act="publicar">Atualizar agora</button></div>`;
  const hj=L.filter(x=>x.kind==='aula'&&x.date===t);
  hj.forEach(x=>{h+=`<div class="card alerta"><div class="chip">${dot(x.d)}Hoje · ${D[x.d].nome}</div><h3 style="margin:2px 0 10px">Aula ${x.n}: ${esc(x.title)}</h3><div class="btns"><button class="btn pri" data-act="abrir" data-a="${x.id}">Abrir a aula</button><button class="btn" data-act="projchamada" data-a="${x.id}">Projetar a chamada</button></div></div>`});
  h+=vEsperando();
  h+=vCardAvisar();
  h+=vHojeMais();
  h+=`<div class="duas"><button class="btn" data-act="novoaviso">${I.sino}Novo aviso</button><button class="btn" data-act="novatarefa">${I.livro}Nova tarefa</button></div>`;
  h+=`<h2>Uma por disciplina</h2>`+Object.keys(D).map(k=>{const p=fut.find(x=>x.d===k),na=alunosDe(k).length,nn=comAlerta(k).length;return `<button class="card" style="text-align:left;width:100%;margin-bottom:10px" data-act="disc" data-d="${k}"><div class="chip">${dot(k)}${D[k].nome} · ${na} aluno${na===1?'':'s'}${na?' · '+nn+' com alerta':''}</div>${p?`<h3 style="margin-top:4px">${p.n}. ${esc(p.title)}</h3><div class="mut peq">${longo(p.date)} · ${quando(p.date)}</div>`:'<div class="mut peq">Sem aulas futuras</div>'}</button>`}).join('');
  h+=`<div class="btns" style="margin-bottom:16px"><button class="btn" data-act="previa">Ver como aluno</button>${S.demo?'<button class="btn lin" data-act="zerar">Recomeçar a demonstração</button>':''}</div>${S.demo?'':sairBtn()}`;
  return h;
}

/* ─── professor: mural ─── */
function vMsgProf(){
  const sub=S.sub==='prof'?'conversas':S.sub,dm=S.dm,nc=convNovas(),nd=Object.values(S.duvP).filter(x=>!x.resposta&&(dm==='todas'||x.d===dm)).length;
  let h=`<div><h1>Mural</h1>${segDisc('dm',dm)}<div class="seg" style="margin-top:8px">${[['avisos','Avisos'],['tarefas','Tarefas'],['duvidas','Dúvidas'+(nd?' ('+nd+')':'')],['conversas','Conversas'+(Object.keys(nc).length?' ('+Object.keys(nc).length+')':'')]].map(([k,v])=>`<button data-act="sub" data-f="${k}" class="${sub===k?'on':''}">${v}</button>`).join('')}</div></div>`;
  const ds=dm==='todas'?Object.keys(D):[dm];
  if(sub==='duvidas')h+=vDuvidasProf(ds);
  else if(sub==='avisos'){
   h+=`<button class="btn pri" data-act="novoaviso">Novo aviso</button>`;
   const av=ds.flatMap(d=>avisosDe(S.muralP[d]||{}).map(a=>Object.assign({d},a))).sort((a,b)=>ms(b.quando)-ms(a.quando));
   h+=av.length?av.map(a=>{const al=alunosDe(a.d),lid=al.filter(u=>(+(S.leituras[u]||{}).avisos||0)>=ms(a.quando)),falta=al.filter(u=>!lid.includes(u));
    return cartaoAviso(a,false,`<div class="chip" style="margin-top:8px">${dot(a.d)}${D[a.d].curto} · lido por ${lid.length} de ${al.length}</div><div class="btns" style="margin-top:8px"><a class="btn" href="${esc(zap(a.titulo,a.texto,'avisos'))}" target="_blank" rel="noopener">WhatsApp</a>${falta.length?`<button class="btn" data-act="cobraraviso" data-d="${a.d}" data-id="${a.id}">Notificar quem não leu (${falta.length})</button>`:''}<button class="btn lin" data-act="editaraviso" data-d="${a.d}" data-id="${a.id}">Editar</button><button class="btn err" data-act="apagaraviso" data-d="${a.d}" data-id="${a.id}">${S.f.apaga===a.id?'Toque de novo':'Apagar'}</button></div>`)}).join(''):vazio('Nenhum aviso','Use “Novo aviso” para falar com uma turma ou com todas de uma vez.');
  }else if(sub==='tarefas'){
   h+=`<button class="btn pri" data-act="novatarefa">Nova tarefa</button>`;
   const tf=ds.flatMap(d=>tarefasDe(S.muralP[d]||{}).map(t=>Object.assign({d},t)));
   h+=tf.length?tf.map(t=>{const al=alunosDe(t.d),ent=al.filter(u=>S.entregas[u+'_'+t.id]);return `<button class="card" style="text-align:left;width:100%" data-act="vertarefa" data-d="${t.d}" data-id="${t.id}"><div class="chip">${dot(t.d)}${D[t.d].curto}${t.prazo?' · prazo '+pd(t.prazo).getDate()+' '+M[pd(t.prazo).getMonth()]:''}${t.encerrada?' · encerrada':''}</div><h3 style="margin:4px 0 2px">${esc(t.titulo)}</h3><div class="mut peq">${ent.length} de ${al.length} entregaram</div></button>`}).join(''):vazio('Nenhuma tarefa','Crie uma tarefa com prazo; o aluno entrega texto, link ou arquivo pelo app.');
  }else{
   const us=[...new Set(Object.values(S.msgs).map(m=>m.uid))].filter(u=>S.insc[u]&&(dm==='todas'||(S.aces[u]||{}).disciplina===dm));
   const ult=u=>Math.max(...Object.values(S.msgs).filter(m=>m.uid===u).map(m=>ms(m.quando)||Date.now()));
   us.sort((a,b)=>ult(b)-ult(a));
   h+=`<div style="display:flex;gap:8px"><select id="para" aria-label="Aluno"><option value="">Escrever para…</option>${Object.keys(S.aces).filter(u=>S.aces[u].status==='autorizado'&&(dm==='todas'||S.aces[u].disciplina===dm)).sort(porNome).map(u=>`<option value="${esc(u)}">${esc(nomeDe(u))} · ${D[S.aces[u].disciplina]?.curto||''}</option>`).join('')}</select><button class="btn" data-act="abrirconversa">Abrir</button></div>`;
   h+=us.length?us.map(u=>{const m=Object.values(S.msgs).filter(x=>x.uid===u).sort((a,b)=>ms(b.quando)-ms(a.quando))[0];return `<button class="row" data-act="conversa" data-u="${esc(u)}"><div class="dt" style="font-size:13px">${dot((S.aces[u]||{}).disciplina||'mu')}</div><div><div class="tt">${esc(nomeDe(u))}${nc[u]?` <b class="bd">${nc[u]}</b>`:''}</div><div class="sb" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.de==='prof'?'Você: ':''}${esc(m.texto)}</div></div><div class="ic">›</div></button>`}).join(''):vazio('Nenhuma conversa','Quando um aluno escrever, a conversa aparece aqui.');
  }
  return h+'<div style="height:16px"></div>';
}
const chkDiscs=(sel,uma)=>`<div class="seg">${Object.entries(D).map(([k,d])=>`<label class="opc"><input type="${uma?'radio':'checkbox'}" name="ds" value="${k}" ${sel.includes(k)?'checked':''}>${dot(k)}${d.curto}</label>`).join('')}</div>`;
function vNovoAviso(){
  const e=S.edita,f=S.f,prog=e&&e.prog,q=foraDeHora();
  const sel=prog?(f.ds||e.ds):e?[e.d]:f.ds||(S.dm==='todas'?Object.keys(D):[S.dm]);
  return `<button class="lk voltar" data-act="tab" data-t="msg">← Mural</button><h1>${prog?'Aviso programado':e?'Editar aviso':'Novo aviso'}</h1>
  <div class="campo"><label>Para</label>${e&&!prog?`<div class="chip">${dot(e.d)}${D[e.d].nome}</div>`:chkDiscs(sel)}</div>
  <div class="campo"><label for="at">Título</label><input type="text" id="at" maxlength="90" value="${esc(f.at??e?.titulo??'')}"></div>
  <div class="campo"><label for="ax">Texto</label><textarea id="ax" rows="6" maxlength="3000">${esc(f.ax??e?.texto??'')}</textarea></div>
  <label class="opc"><input type="checkbox" id="af" ${(f.af??e?.fixado)?'checked':''}>Fixar no alto do mural</label>
  ${e&&!prog?'':`<div class="campo"><label for="ap">Publicar em (deixe em branco para publicar agora)</label><input type="datetime-local" id="ap" value="${esc(f.ap??(prog?localDT(e.para):''))}"></div>
  <label class="opc"><input type="checkbox" id="an" ${(f.an??(prog?e.push!==false:!q))?'checked':''}>Notificar no celular</label>
  <p class="peq mut">${q?'Agora está fora do horário dos alertas (7h às 21h). Se for urgente, marque a opção acima; se não, programe para amanhã. ':''}Um aviso programado sai na hora marcada quando o robô de avisos está ligado. Sem o robô, ele sai quando você abrir o app depois do horário.</p>`}
  <div class="btns"><button class="btn pri" data-act="salvaraviso">${prog?'Salvar':e?'Salvar':'Publicar'}</button>${prog?`<button class="btn err" data-act="cancelaprog" data-id="${esc(e.id)}">Cancelar o aviso</button>`:''}</div><div style="height:16px"></div>`;
}
function vNovaTarefa(){
  const e=S.edita,f=S.f,sel=e?[e.d]:[f.ds?.[0]||(S.dm==='todas'?'eco':S.dm)];
  return `<button class="lk voltar" data-act="tab" data-t="msg">← Mural</button><h1>${e?'Editar tarefa':'Nova tarefa'}</h1>
  <div class="campo"><label>Disciplina</label>${e?`<div class="chip">${dot(e.d)}${D[e.d].nome}</div>`:chkDiscs(sel,true)}</div>
  <div class="campo"><label for="tt">Título</label><input type="text" id="tt" maxlength="90" value="${esc(f.tt??e?.titulo??'')}"></div>
  <div class="campo"><label for="tx">O que entregar</label><textarea id="tx" rows="6" maxlength="3000">${esc(f.tx??e?.texto??'')}</textarea></div>
  <div class="campo"><label for="tp">Prazo</label><input type="date" id="tp" value="${esc(f.tp??e?.prazo??'')}"></div>
  ${e?'':`<label class="opc"><input type="checkbox" id="tn" checked>Notificar no celular</label>`}
  <button class="btn pri" data-act="salvartarefa">${e?'Salvar':'Publicar'}</button><div style="height:16px"></div>`;
}
function vVerTarefa(){
  const{d,id}=S.vt||{},t=((S.muralP[d]||{}).tarefas||{})[id];
  if(!t)return `<button class="lk voltar" data-act="tab" data-t="msg">← Mural</button>`+vazio('Tarefa não encontrada','');
  const al=alunosDe(d).sort(porNome),ent=al.filter(u=>S.entregas[u+'_'+id]),falta=al.filter(u=>!ent.includes(u));
  return `<button class="lk voltar" data-act="tab" data-t="msg">← Mural</button>
  <div><div class="chip">${dot(d)}${D[d].nome}${t.prazo?' · prazo '+longo(t.prazo):''}</div><h1 style="margin-top:6px">${esc(t.titulo)}</h1></div>
  ${t.texto?`<p class="peq" style="white-space:pre-line">${linkar(t.texto)}</p>`:''}
  <div class="btns">${!t.encerrada&&falta.length?`<button class="btn pri" data-act="cobrartarefa">Notificar quem falta (${falta.length})</button>`:''}<a class="btn" href="${esc(zap('Tarefa: '+t.titulo,(t.prazo?'Prazo: '+longo(t.prazo)+'.\n':'')+(t.texto||''),'tarefa-'+id))}" target="_blank" rel="noopener">WhatsApp</a><button class="btn" data-act="encerrartarefa">${t.encerrada?'Reabrir':'Encerrar'}</button><button class="btn lin" data-act="editartarefa">Editar</button><button class="btn err" data-act="apagartarefa">${S.f.apaga===id?'Toque de novo':'Apagar'}</button></div>
  <h2>Entregas · ${ent.length} de ${al.length}</h2>
  ${al.map(u=>{const e=S.entregas[u+'_'+id];return `<div class="pedido"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(nomeDe(u))}</b><span class="peq ${e?'':'mut'}">${e?new Date(ms(e.quando)).toLocaleString('pt-BR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'não entregou'}</span></div>${e?`${e.texto?`<p class="peq" style="white-space:pre-line;overflow-wrap:anywhere">${linkar(e.texto)}</p>`:''}${ehUrl(e.link)?`<a class="peq" href="${esc(e.link)}" target="_blank" rel="noopener">${esc(e.link)}</a>`:''}<div class="btns">${e.arquivo?`<button class="btn" data-act="baixarentrega" data-id="${esc(u+'_'+id)}">Baixar ${esc(e.arquivo.nome)}</button>`:''}<button class="btn lin" data-act="fecharentrega" data-id="${esc(u+'_'+id)}" data-v="${e.fechada?'':'1'}">${e.fechada?'Reabrir para o aluno':'Marcar como conferida'}</button></div>`:''}</div>`}).join('')}
  <div style="height:16px"></div>`;
}
function vConversaProf(){
  const u=S.conversa,ms_=Object.values(S.msgs).filter(m=>m.uid===u).sort((a,b)=>ms(a.quando)-ms(b.quando)),ac=S.aces[u]||{};
  return `<button class="lk voltar" data-act="tab" data-t="msg" data-s="conversas">← Conversas</button>
  <div><div class="chip">${dot(ac.disciplina||'mu')}${D[ac.disciplina]?.nome||''}${apelidoDe(u)?' · como chamar: '+esc(apelidoDe(u)):''}</div><h1 style="margin-top:4px">${esc(nomeDe(u))}</h1></div>
  ${bolhas(ms_,'prof')||'<p class="mut peq">Nenhuma mensagem ainda.</p>'}
  <div class="campo"><label for="msg">Responder</label><textarea id="msg" rows="3" maxlength="3000">${esc(S.f.msg||'')}</textarea></div>
  <label class="opc"><input type="checkbox" id="mn" checked>Notificar o aluno no celular</label>
  <button class="btn pri" data-act="mandar" data-u="${esc(u)}">Enviar</button><div style="height:16px"></div>`;
}

/* ─── professor: turmas e boletim ─── */
function horariosFeitos(d){const o=[];L.filter(x=>x.d===d&&x.kind==='aula').forEach(x=>{const c=(S.cfg[x.id]||{}).chamadas||{};HS.forEach(h=>{if(c['h'+h])o.push(x.id+'h'+h)})});return o}
function notaQuiz(u,d){
  const qz=L.filter(x=>x.d===d&&x.quiz&&S.quizzes[x.id]).map(x=>x.id);let ac=0,to=0,n=0;
  qz.forEach(a=>{const Q=S.quizzes[a];if(S.tent){const rs=Q.map((q,i)=>(S.tent[u+'_'+a+'_'+i]||{}).r);if(rs[0]!=null){n++;to+=Q.length;rs.forEach((r,i)=>{if(r!=null&&r===Q[i].c)ac++})}}
   else{const r=(S.resp[u]||{})[a];if(r){n++;to+=Q.length;ac+=+r.acertos||0}}});
  return{n,ac,to,feitos:qz.length};
}
function linhaBoletim(u,d){
  const q=notaQuiz(u,d),hs=horariosFeitos(d),p=hs.filter(ah=>S.pres[u+'_'+ah]).length,tf=tarefasDe(S.muralP[d]||{}),en=tf.filter(t=>S.entregas[u+'_'+t.id]).length;
  return{q,p,hs:hs.length,en,tf:tf.length};
}
function vTurmas(){
  const pend=pendentes();
  const seg=[['pendentes','Pedidos'+(pend.length?' ('+pend.length+')':'')],...Object.entries(D).map(([k,d])=>[k,d.curto])];
  let h=`<div><div class="ln" style="display:flex;justify-content:space-between;align-items:center"><h1>Turmas</h1><button class="btn" style="min-height:40px" data-act="convite">Convidar a turma</button></div><div class="seg" style="margin-top:10px">${seg.map(([k,v])=>`<button data-act="turma" data-t="${k}" class="${S.turma===k?'on':''}">${esc(v)}</button>`).join('')}</div></div>`;
  if(S.turma==='pendentes'){
    h+=pend.length?pend.map(id=>{const v=S.insc[id]||{},dc=D[v.disciplina]?v.disciplina:'mu';return `<div class="pedido"><div class="chip">${dot(dc)}Pediu ${esc(D[dc].nome)}</div><div style="font-weight:600">${esc(v.nome)}</div><div class="mut peq">Matrícula ${esc(v.matricula)}${v.em?' · '+new Date(v.em).toLocaleDateString('pt-BR'):''}</div><div class="btns"><button class="btn pri" data-act="autorizar" data-u="${esc(id)}" data-d="${dc}">Autorizar</button><button class="btn err" data-act="recusar" data-u="${esc(id)}">Recusar</button></div></div>`}).join(''):'<p class="mut">Nenhum pedido aguardando.</p>';
  }else{
    const k=S.turma,al=alunosDe(k).sort(porNome),hs=horariosFeitos(k).length;
    h+=al.length?`<p class="mut peq">${al.length} aluno${al.length>1?'s':''}. Quiz: acertos sobre as perguntas respondidas${S.tent?', recalculados a partir de cada resposta gravada':''}. Presença: horários com chamada (${hs}). A regra que converte acertos nos 5 pts da AC ainda está em aberto.</p>
    <div class="btns">${S.tent?'':'<button class="btn lin" data-act="recalcular">Recalcular o quiz pelas respostas gravadas</button>'}<button class="btn" data-act="csv" data-d="${k}">Baixar o boletim</button><button class="btn" data-act="freq" data-d="${k}">Baixar a frequência</button><button class="btn" data-act="painel" data-d="${k}">Painel da turma</button>${S.demo?'':'<button class="btn lin" data-act="atualizaturma">Atualizar</button>'}</div>
    <div class="rolagem"><table class="bol"><thead><tr><th>Aluno</th><th class="n">Quiz</th><th class="n">Presença</th><th class="n">Entregas</th><th></th></tr></thead><tbody>${al.map(id=>{const b=linhaBoletim(id,k);return `<tr><td><div class="alun">${avatarDe(id,32)}<div>${esc(nomeDe(id))}<div class="mut" style="font-size:12px">${esc(S.insc[id].matricula)}</div></div></div></td><td class="n">${b.q.to?Math.round(100*b.q.ac/b.q.to)+'%':'–'}<div class="mut" style="font-size:12px">${b.q.n}/${b.q.feitos}</div></td><td class="n">${b.hs?b.p+'/'+b.hs:'–'}${b.hs-b.p?`<div class="mut" style="font-size:12px">${Math.floor((b.hs-b.p)/2)} no SIA</div>`:''}</td><td class="n">${b.tf?b.en+'/'+b.tf:'–'}</td><td class="n"><button class="lk" style="min-height:36px;font-size:13px;color:var(--err)" data-act="encerrar" data-u="${esc(id)}">Remover</button></td></tr>`}).join('')}</tbody></table></div>`:'<p class="mut">Nenhum aluno autorizado nesta disciplina ainda.</p>';
  }
  return h;
}
function baixar(blob,nome){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
const csvCel=v=>{v=String(v??'');return /[;"\n\r]/.test(v)||/^[=+\-@]/.test(v)?'"'+(/^[=+\-@]/.test(v)?"'":'')+v.replace(/"/g,'""')+'"':v};
const csv=linhas=>'\ufeff'+linhas.map(l=>l.map(csvCel).join(';')).join('\r\n');
function csvBoletim(d){
  const al=alunosDe(d).sort(porNome);
  return csv([['Matrícula','Nome','Quizzes respondidos','Quizzes no banco','Acertos','Perguntas respondidas','% de acertos','Presenças (horários)','Horários com chamada','Entregas','Tarefas'],...al.map(u=>{const b=linhaBoletim(u,d);return[S.insc[u].matricula,nomeDe(u),b.q.n,b.q.feitos,b.q.ac,b.q.to,b.q.to?String(Math.round(1000*b.q.ac/b.q.to)/10).replace('.',','):'',b.p,b.hs,b.en,b.tf]})]);
}
/* frequência no formato da planilha Controle de Frequência: uma coluna por horário de cada aula */
function csvFreq(d){
  const al=alunosDe(d).sort(porNome),aulas=L.filter(x=>x.d===d&&x.kind==='aula');
  const cab=['Matrícula','Nome'];aulas.forEach(x=>HS.forEach(h=>cab.push(pd(x.date).toLocaleDateString('pt-BR')+' '+hLb(h))));cab.push('Total P (horários)','Total F (horários)','Faltas no SIA');
  return csv([cab,...al.map(u=>{let p=0,f=0;const l=[S.insc[u].matricula,nomeDe(u)];aulas.forEach(x=>{const c=(S.cfg[x.id]||{}).chamadas||{};HS.forEach(h=>{if(!c['h'+h])return l.push('');if(S.pres[u+'_'+x.id+'h'+h]){p++;l.push('P')}else{f++;l.push('F')}})});return l.concat([p,f,Math.floor(f/2)])})]);
}
function vDiscs(){
  const nq=Object.keys(S.quizzes).length,tq=L.filter(x=>x.quiz).length;
  return `<div><h1>Disciplinas</h1><p class="mut peq" style="margin-top:4px">Cada aluno vê só a disciplina em que foi autorizado.</p></div>
  <div class="card ctl"><div class="ln"><div><b>Quizzes no banco</b><div class="mut peq">${nq} de ${tq} carregados. O gabarito fica guardado à parte e só abre para o aluno depois que ele grava a resposta. O mesmo arquivo pode trazer simulados e materiais.</div></div><label class="btn file">Carregar arquivo<input type="file" accept="application/json,.json" data-act="importar"></label></div>
  <div class="ln"><div><b>Esquentas em lote</b><div class="mut peq">Escolha vários áudios de uma vez. O nome de cada arquivo diz a aula: eco03.mp3, mu-05.m4a, mp1…</div></div>${S.loja.upload?`<label class="btn file">Enviar áudios<input type="file" multiple accept="audio/*" data-act="lote"></label>`:'<span class="mut peq">Desligado na demonstração</span>'}</div>
  ${S.demo?'':`<div class="ln"><div><b>Regras de segurança</b><div class="mut peq">Versão ${+S.conf.regras||0} publicada; a do app é ${REGRAS_V}.</div></div><button class="btn lin" data-act="publicar">Publicar de novo</button></div>`}</div>`+Object.entries(D).map(([k,d])=>`<button class="card" style="text-align:left;width:100%" data-act="disc" data-d="${k}"><div class="chip">${dot(k)}${d.cod} · ${d.dia}</div><h3 style="margin-top:4px">${d.nome}</h3><p class="mut peq">${esc(d.lede)}</p><p class="mut peq">${doDisc(k).filter(x=>x.kind==='aula').length} encontros até a AP2 · ${doDisc(k).filter(x=>PL[x.id]).length} pílulas · ${doDisc(k).filter(x=>x.video).length} com vídeo pronto</p></button>`).join('')+`<button class="lk" data-act="relatos">Problemas no app${Object.values(S.erros||{}).filter(x=>x.tipo==='relato').length?' ('+Object.values(S.erros).filter(x=>x.tipo==='relato').length+' relatos)':''}</button><button class="lk" data-act="ajustes">Tamanho do texto e aparência</button><button class="lk" data-act="privacidade">Ver o aviso de privacidade que o aluno lê</button><div style="height:16px"></div>`;
}
function vDiscVisao(k){
  const d=D[k];
  return `<p class="lede">${esc(d.lede)}</p><p class="peq">${esc(d.fio)}</p>
  <table><tbody>${d.aval.map(([a,b,c])=>`<tr><td><b>${a}</b></td><td class="n">${b} pts</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table>
  <div class="btns"><button class="btn" data-act="previa" data-d="${k}">Ver como aluno desta disciplina</button></div>
  <div class="card ctl"><div><b>Limite de faltas no SIA</b><div class="mut peq">Com o número, o aluno vê “2 faltas de ${+(S.muralP[k]||{}).limiteFaltas||8} permitidas”. Em branco, ele vê só a contagem.</div></div><div style="display:flex;gap:8px"><input type="number" id="lim-${k}" min="0" max="60" inputmode="numeric" style="max-width:110px" value="${+(S.muralP[k]||{}).limiteFaltas||''}" aria-label="Limite de faltas"><button class="btn" data-act="salvarlimite" data-d="${k}">Salvar</button></div></div>
  ${pilulasDe(k).length?`<div class="sec"><h2>Pílulas prontas</h2><div class="pgrade">${pilulasDe(k).map(id=>`<div>${capaP(id)}<div class="peq mut" style="margin-top:4px">Aula ${AI[id].n} · ${vistas(id)} aluno${vistas(id)===1?' viu':'s viram'}</div></div>`).join('')}</div></div>`:''}
  <div class="sec"><h2>Aulas</h2>${doDisc(k).map(x=>linha(x,false)).join('')}</div>
  <div class="sec"><h2>Bases da disciplina</h2><p class="mut peq">Cole o link de compartilhamento uma vez; ele aparece nas aulas do aluno, com QR code.</p>${Object.entries(B).filter(([,b])=>b.d===k&&!/wooldridge/.test(b.nm)).map(([id,b])=>`<div class="card base"><div class="nm">${esc(b.nm)}</div><div class="mut peq">${esc(b.ds)}</div><div style="display:flex;gap:8px"><input type="url" inputmode="url" placeholder="https://…" data-link="${id}" value="${esc(S.bases[id]?.link||'')}" aria-label="Link de ${esc(b.nm)}"><button class="btn" data-act="base" data-b="${id}">Salvar</button></div></div>`).join('')||'<p class="mut peq">Esta disciplina usa o pacote wooldridge do R.</p>'}</div><div style="height:16px"></div>`;
}
const vistas=id=>new Set(Object.values(S.eventos).filter(e=>e.tipo==='pilula'&&e.id===id).map(e=>e.uid)).size;
function blocoChamadaProf(x){
  const cf=S.cfg[x.id]||{},al=alunosDe(x.d).sort(porNome),aberta=chamadaAberta(x.id),cod=S.codigos[x.id+'h'+aberta];
  const pres=h=>al.filter(u=>S.pres[u+'_'+x.id+'h'+h]).length;
  let h=`<div class="ln" style="align-items:flex-start"><div><b>Chamada</b><div class="mut peq">${HS.map(h=>`${hLb(h)}: ${(cf.chamadas||{})['h'+h]?pres(h)+' de '+al.length+' presentes':'não aberta'}`).join(' · ')}</div></div></div>`;
  if(aberta)h+=`<div class="codigo"><div class="peq">Código do ${hLb(aberta)}</div><div class="num" id="cod-prof">${cod?esc(cod):'····'}</div><div class="peq mut">Fecha às ${new Date(cf.chamada.ate).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})} · ${pres(aberta)} de ${al.length} já marcaram</div><div class="btns" style="justify-content:center;margin-top:8px"><button class="btn" data-act="projchamada" data-a="${x.id}" data-h="${aberta}">Projetar</button><button class="btn" data-act="atualizarchamada" data-a="${x.id}">Atualizar</button><button class="btn" data-act="avisar" data-k="chamada" data-a="${x.id}">Notificar a turma</button><button class="btn err" data-act="fecharchamada" data-a="${x.id}" data-h="${aberta}">Encerrar</button></div></div>`;
  else h+=`<div class="dois">${HS.map(h=>`<button class="btn pri" data-act="projchamada" data-a="${x.id}" data-h="${h}">Projetar ${hLb(h)}</button>`).join('')}${HS.map(h=>`<button class="btn lin" data-act="abrirchamada" data-a="${x.id}" data-h="${h}">Só o código</button>`).join('')}</div><div class="mut peq">Projetada, a chamada mostra um código que muda a cada 20 segundos e um QR code: a foto do quadro mandada para quem não veio perde a validade logo. A chamada fecha sozinha em 10 minutos.</div>`;
  if(al.length)h+=`<details><summary>Marcar presença à mão</summary><table><tbody>${al.map(u=>`<tr><td>${esc(nomeDe(u))}</td>${HS.map(hh=>{const p=!!S.pres[u+'_'+x.id+'h'+hh];return `<td class="n"><button class="btn${p?' pri':''}" style="min-height:36px;padding:0 10px;font-size:13px" data-act="marcar" data-u="${esc(u)}" data-a="${x.id}" data-h="${hh}" data-v="${p?'':'1'}">${hh}º ${p?'P':'–'}</button></td>`}).join('')}</tr>`).join('')}</tbody></table></details>`;
  return `<div class="card ctl">${h}</div>`;
}
function vAulaProf(x){
  if(!x)return vHojeProf();
  const cf=S.cfg[x.id]||{},up=!!S.loja.upload;
  const alunos=alunosDe(x.d);
  const res=alunos.map(id=>(S.resp[id]||{})[x.id]).filter(Boolean);
  const Q=S.quizzes[x.id],media=res.length?(res.reduce((s,r)=>s+(+r.acertos||0),0)/res.length).toFixed(1).replace('.',','):'';
  const midia=(rot,campo,acc,dica,col)=>`<div class="ln"><div><b>${rot}</b><div class="mut peq">${ehId(cf[campo])?'Arquivo enviado':dica}</div></div><div class="btns">${up?`<label class="btn file">${ehId(cf[campo])?'Trocar':'Enviar'}<input type="file" accept="${acc}" data-up="${campo}" data-a="${x.id}"${col?` data-col="${col}"`:''}></label>`:''}${ehId(cf[campo])?`<button class="btn err" data-act="tirar" data-c="${campo}" data-a="${x.id}">Tirar</button>`:''}</div></div>`;
  return `<button class="lk voltar" data-act="disc" data-d="${x.d}">← ${D[x.d].nome}</button>
  <div><div class="chip">${dot(x.d)}Aula ${x.n} · ${x.code} · ${longo(x.date)}</div><h1 style="margin-top:6px">${esc(x.title)}</h1></div>
  ${x.q?`<p class="lede">${esc(x.q)}</p>`:''}
  ${blocoChamadaProf(x)}
  ${vVivoProf(x)}
  <div class="card ctl">
   ${x.quiz?`<div class="ln"><div><b>Quiz de saída</b><div class="mut peq">${cf.quizAberto?'Liberado para a turma':'Fechado'} · ${res.length} de ${alunos.length} responderam${media&&Q?' · média '+media+' de '+Q.length:''}${Q?'':' · <b>quiz ainda não carregado no banco</b>'}</div></div><label class="sw"><input type="checkbox" data-act="quiz" data-a="${x.id}" ${cf.quizAberto?'checked':''} aria-label="Liberar quiz"><span></span></label></div>${cf.quizAberto?`<button class="btn" data-act="avisar" data-k="quiz" data-a="${x.id}">Notificar a turma que o quiz abriu</button>`:''}${Q?`<div class="ln"><div><b>Revisão</b><div class="mut peq">${cf.revisao?'Perguntas e respostas abertas para a turma estudar; o quiz não aceita mais respostas valendo':'Quem respondeu já revisa estas perguntas; liberar abre para todos e fecha o quiz valendo nota'}</div></div><label class="sw"><input type="checkbox" data-act="revq" data-a="${x.id}" ${cf.revisao?'checked':''} aria-label="Liberar o quiz para revisão"><span></span></label></div>${res.length?vAnalise(x):''}`:''}`:'<div class="mut peq">Quiz a preparar para esta aula.</div>'}
   ${PL[x.id]?`<div class="ln"><div><b>Pílula</b><div class="mut peq">${cf.pilulaOculta?'Escondida da turma':'Visível para a turma'} · ${vistas(x.id)} aluno${vistas(x.id)===1?' viu':'s viram'}${cf.pilulaAvisada?' · turma avisada':''}</div></div><label class="sw"><input type="checkbox" data-act="pilvis" data-a="${x.id}" ${cf.pilulaOculta?'':'checked'} aria-label="Mostrar a pílula para a turma"><span></span></label></div>${cf.pilulaOculta?'':`<div class="btns"><button class="btn" data-act="pilula" data-a="${x.id}">${I.play}Assistir</button><button class="btn" data-act="avisar" data-k="pilula" data-a="${x.id}">Avisar a turma</button></div>`}`:''}
   ${midia('Vídeo ilustrativo','video','video/mp4,video/webm',x.video?'Animação embutida pronta; um MP4 enviado a substitui':'Nenhum vídeo. MP4 de 30 s a 1 min, até 20 MB')}
   ${midia('Áudio do esquenta','audio','audio/mpeg,audio/mp4,audio/wav,audio/x-m4a','Sem arquivo: a voz do app lê o roteiro abaixo')}
   ${ehId(cf.audio)?`<button class="btn" data-act="avisar" data-k="esquenta" data-a="${x.id}">Avisar a turma do esquenta${cf.esquentaAvisado?' de novo':''}</button>`:''}
   ${midia('Áudio de revisão (só você ouve)','revisao','audio/*','Grave a sua revisão da aula; os alunos não veem','midiaProf')}
   ${ehId(cf.revisao)?`<audio controls preload="none" data-midia="${esc(cf.revisao)}" data-col="midiaProf" style="width:100%"></audio>`:''}
   <div><b>Slides</b><div style="display:flex;gap:8px;margin-top:6px"><input type="url" inputmode="url" placeholder="Link da apresentação (https://…)" id="sl" value="${esc(cf.slides||'')}"><button class="btn" data-act="slides" data-a="${x.id}">Salvar</button></div></div>
   ${up?'':`<div class="mut peq">${S.demo?'Na demonstração o envio de arquivos fica desligado.':'Envio de arquivos indisponível nesta visualização.'}</div>`}
  </div>
  ${vMateriaisProf(x.d,x.id)}
  ${vMinutoProf(x)}
  ${(x.video||ehId(cf.video))?`<div class="sec"><h2>Vídeo que o aluno vê</h2>${blocoVideo(x)}</div>`:''}
  <div class="sec"><h2>Pontos a tratar</h2><ol class="pts">${x.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ol></div>
  ${x.nums.length?`<div class="sec"><h2>Números para lembrar</h2><ul class="pts">${x.nums.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`:''}
  ${Q?`<div class="sec"><h2>Gabarito do quiz</h2>${Q.map((q,i)=>`<div class="card"><b>${i+1}. ${esc(q.q)}</b><ol type="a" class="pts" style="margin-top:6px">${q.o.map((o,j)=>`<li style="${j===q.c?'color:var(--teal);font-weight:600':''}">${esc(o)}</li>`).join('')}</ol><p class="ex" style="margin-top:6px">${esc(q.e||'')}</p></div>`).join('')}</div>`:''}
  <details><summary>Roteiro do esquenta (para gravar no ElevenLabs)</summary><div class="roteiro">${esquenta(x).map(t=>`<p>${esc(t)}</p>`).join('')}</div></details>
  <div class="btns" style="margin:6px 0 18px"><button class="btn" data-act="previa" data-d="${x.d}" data-a="${x.id}">Ver esta aula como aluno</button></div>`;
}

/* ════════ Sem internet ════════ */
const guardadas=()=>{try{return JSON.parse(localStorage.getItem('ibmec-guardadas')||'{}')}catch(e){return{}}};
async function guardarAula(x){
  const cf=S.cfg[x.id]||{},urls=[];
  if(PL[x.id])urls.push('pilulas/voz/'+x.id+'.mp3');
  if('caches'in window&&urls.length){const c=await caches.open('ibmec-midia');await Promise.all(urls.map(u=>c.match(u).then(m=>m||c.add(u))))}
  for(const k of[cf.audio,cf.video])if(ehId(k))await S.loja.midiaUrl(k);
  const g=guardadas();g[x.id]=Date.now();try{localStorage.setItem('ibmec-guardadas',JSON.stringify(g))}catch(e){}
}

/* ════════ Voz ════════ */
function marcaFala(){document.querySelectorAll('[data-act=esquenta]').forEach(b=>{const on=falando&&b.dataset.a===falaId;const sp=b.querySelector('span');if(sp&&b.dataset.lbl)sp.textContent=on?'Parar':b.dataset.lbl})}
function pararFala(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}falando=false}
function dizer(linhas,id){
  falaId=id;
  if('speechSynthesis' in window){try{speechSynthesis.cancel();linhas.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(falar(t));u.lang='pt-BR';if(i===linhas.length-1)u.onend=()=>{falando=false;marcaFala()};speechSynthesis.speak(u)});falando=true;marcaFala()}catch(e){toast('Áudio indisponível neste aparelho.')}}
  else toast('Este navegador não lê o texto em voz alta.');
}

/* ════════ Vídeos ilustrativos (animações desenhadas no app) ════════ */
const C={bg:'#FCFCF9',ink:'#263746',teal:'#167D7F',ocre:'#B28D43',cinza:'#7B8490',linha:'#E4E6E2',g:['#167D7F','#B28D43','#3E5C76']};
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function gauss(r){let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const ease=t=>t<0?0:t>1?1:t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const seg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
function eixos(c,P,xl,yl,xr,yr){
  c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.moveTo(P.l,P.t);c.lineTo(P.l,P.b);c.lineTo(P.r,P.b);c.stroke();
  c.fillStyle=C.cinza;c.font=`500 ${P.f}px Inter,sans-serif`;c.textAlign='center';
  c.fillText(xl,(P.l+P.r)/2,P.b+P.f*2.1);
  c.save();c.translate(P.l-P.f*1.6,(P.t+P.b)/2);c.rotate(-Math.PI/2);c.fillText(yl,0,0);c.restore();
  c.textAlign='left';c.font=`600 ${P.f*.85}px Inter,sans-serif`;c.fillText('Dados ilustrativos',P.r-P.f*7.2,P.t+P.f*.2);
}
function pill(c,tx,x,y,cor,f,al){c.font=`700 ${f}px Inter,sans-serif`;const w=c.measureText(tx).width,p=f*.35,x0=al==='center'?x-w/2:x;c.fillStyle='rgba(252,252,249,.92)';c.fillRect(x0-p,y-f*.95,w+2*p,f*1.3);c.fillStyle=cor;c.textAlign='left';c.fillText(tx,x0,y)}
const ANIM={
 rls:{nome:'Regressão linear: o MQO encontrando a reta',dur:42,
  prep(){const r=rnd(7),pts=[];for(let i=0;i<22;i++){const x=8+r()*12;pts.push([x,4+0.9*x+gauss(r)*2.2])}
   const n=pts.length,mx=pts.reduce((s,p)=>s+p[0],0)/n,my=pts.reduce((s,p)=>s+p[1],0)/n;
   let sxy=0,sxx=0;pts.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2});const b1=sxy/sxx;return{pts,mx,my,b1,b0:my-b1*mx,s0:-0.55}},
  cap:[[0,'Cada ponto é uma pessoa: anos de estudo (x) e salário por hora (y).'],[7,'Uma reta qualquer deixa erros: as distâncias verticais até os pontos.'],[13,'Cada erro vira um quadrado. Somamos as áreas: é a soma dos quadrados dos erros.'],[18,'O MQO gira a reta até essa soma ficar a menor possível.'],[30,'Essa é a reta de MQO. A inclinação b₁ diz quanto ŷ muda, em média, a cada ano a mais de estudo.'],[37,'Para revisar: o MQO escolhe b₀ e b₁ que minimizam Σ(yᵢ − ŷᵢ)².']],
  draw(c,w,h,t,s){
   const f=Math.max(11,w/52),P={l:f*4.2,r:w-f*1.2,t:f*1.6,b:h-f*3.4,f};
   const X=x=>P.l+(x-6)/16*(P.r-P.l),Y=y=>P.b-(y-4)/(26-4)*(P.b-P.t);
   eixos(c,P,'Anos de estudo (x)','Salário por hora (y)');
   const k=ease(seg(t,18,29)),sl=s.s0+(s.b1-s.s0)*k,ic=s.my-sl*s.mx,yh=x=>ic+sl*x;
   const vis=Math.round(s.pts.length*seg(t,.5,6.5));
   const aR=seg(t,7,9)*(1-seg(t,30,32)),aQ=seg(t,13,15)*(1-seg(t,30,32));
   let sq=0;
   s.pts.forEach(([x,y],i)=>{if(i>=vis)return;const px=X(x),py=Y(y),ph=Y(yh(x)),d=py-ph;sq+=(y-yh(x))**2;
    if(aQ>0){c.globalAlpha=.16*aQ;c.fillStyle=C.ocre;const sd=Math.abs(d);c.fillRect(px,Math.min(py,ph),sd,sd);c.globalAlpha=1}
    if(aR>0){c.globalAlpha=aR;c.strokeStyle=C.ocre;c.lineWidth=1.5;c.setLineDash([4,3]);c.beginPath();c.moveTo(px,py);c.lineTo(px,ph);c.stroke();c.setLineDash([]);c.globalAlpha=1}});
   s.pts.forEach(([x,y],i)=>{if(i>=vis)return;c.fillStyle=C.ink;c.beginPath();c.arc(X(x),Y(y),f*.32,0,7);c.fill()});
   const aL=seg(t,7,8.5);if(aL>0){const fin=seg(t,29,31);c.globalAlpha=aL;c.strokeStyle=fin>0?C.teal:C.cinza;c.lineWidth=2+fin*1.5;c.beginPath();c.moveTo(X(6.5),Y(yh(6.5)));c.lineTo(X(21.5),Y(yh(21.5)));c.stroke();c.globalAlpha=1}
   if(aQ>0&&t<32){c.globalAlpha=aQ;c.fillStyle=C.ink;c.font=`600 ${f}px Inter,sans-serif`;c.textAlign='left';c.fillText('Σ erros² = '+Math.round(sq).toLocaleString('pt-BR'),P.l+f*.8,P.t+f*.6);c.globalAlpha=1}
   const aE=seg(t,31,33);
   if(aE>0){c.globalAlpha=aE;const x1=10,x2=12,ya=Y(yh(x1)),yb=Y(yh(x2));c.strokeStyle=C.ocre;c.lineWidth=2.2;c.beginPath();c.moveTo(X(x1),ya);c.lineTo(X(x2),ya);c.lineTo(X(x2),yb);c.stroke();
    pill(c,'+2 anos',(X(x1)+X(x2))/2,ya+f*1.5,C.ocre,f*.9,'center');pill(c,'+2·b₁ = '+(2*s.b1).toFixed(2).replace('.',','),X(x2)+f*.5,(ya+yb)/2+f*.35,C.ocre,f*.9);
    c.fillStyle=C.ink;c.font=`italic 500 ${f*1.25}px "STIX Two Math",Cambria,Georgia,serif`;c.fillText('ŷ = '+s.b0.toFixed(1).replace('.',',')+' + '+s.b1.toFixed(2).replace('.',',')+'x',P.l+f*.8,P.t+f*.9);c.globalAlpha=1}
  }},
 kmeans:{nome:'Cluster: o k-médias formando os grupos',dur:46,
  prep(){const r=rnd(11),cen=[[2.2,7],[6.6,2.6],[7.4,7.6]],pts=[];cen.forEach(([a,b])=>{for(let i=0;i<16;i++)pts.push([a+gauss(r)*.85,b+gauss(r)*.85])});
   let c=[[4.2,4.8],[5.2,5.4],[3.6,8.6]];const passos=[];
   for(let it=0;it<5;it++){const g=pts.map(p=>{let m=0,dm=1e9;c.forEach((q,j)=>{const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<dm){dm=d;m=j}});return m});
    const nc=c.map((q,j)=>{const ms=pts.filter((p,i)=>g[i]===j);return ms.length?[ms.reduce((s,p)=>s+p[0],0)/ms.length,ms.reduce((s,p)=>s+p[1],0)/ms.length]:q});
    passos.push({de:c,g,para:nc});c=nc}
   return{pts,passos}},
  cap:[[0,'Cada ponto é um aluno: frequência no app (x) e gasto extra (y), já em escala z.'],[5,'Escolhemos k = 3 e soltamos três centros em lugares quaisquer.'],[9,'Passo 1: cada aluno vai para o centro mais próximo.'],[14,'Passo 2: cada centro vai para a média dos seus alunos.'],[19,'Repetimos os dois passos. Os grupos mudam cada vez menos.'],[38,'Quando nada muda, o k-médias parou. Agora cada grupo precisa de perfil, nome e ação.']],
  draw(c,w,h,t,s){
   const f=Math.max(11,w/52),P={l:f*4.2,r:w-f*1.2,t:f*1.6,b:h-f*3.4,f};
   const X=x=>P.l+x/10*(P.r-P.l),Y=y=>P.b-y/10*(P.b-P.t);
   eixos(c,P,'Frequência no app (z)','Gasto extra (z)');
   const vis=Math.round(s.pts.length*seg(t,.3,4.5));
   const T0=9,DT=5.5,np=s.passos.length;
   let g=null,cen=null;const aC=seg(t,5,6.5);
   if(t<T0){cen=s.passos[0].de}else{const k=Math.min(np-1,Math.floor((t-T0)/DT)),u=(t-T0-k*DT)/DT,p=s.passos[k];g=p.g;
    const mv=ease(seg(u,.5,.95));cen=p.de.map((q,j)=>[q[0]+(p.para[j][0]-q[0])*mv,q[1]+(p.para[j][1]-q[1])*mv]);
    if(u<.5){const al=seg(u,0,.3)*(1-seg(u,.4,.5));c.globalAlpha=.35*al;s.pts.forEach((pt,i)=>{c.strokeStyle=C.g[g[i]];c.lineWidth=1;c.beginPath();c.moveTo(X(pt[0]),Y(pt[1]));c.lineTo(X(cen[g[i]][0]),Y(cen[g[i]][1]));c.stroke()});c.globalAlpha=1}}
   s.pts.forEach((p,i)=>{if(i>=vis)return;c.fillStyle=g?C.g[g[i]]:C.cinza;c.beginPath();c.arc(X(p[0]),Y(p[1]),f*.32,0,7);c.fill()});
   if(aC>0){c.globalAlpha=aC;cen.forEach((q,j)=>{const x=X(q[0]),y=Y(q[1]),r=f*.75;c.fillStyle=C.bg;c.strokeStyle=C.g[j];c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x+r*.55,y);c.moveTo(x,y-r*.55);c.lineTo(x,y+r*.55);c.stroke()});c.globalAlpha=1}
   if(t>=T0){const k=Math.min(np,Math.floor((t-T0)/DT)+1);c.fillStyle=C.ink;c.font=`600 ${f}px Inter,sans-serif`;c.textAlign='left';c.fillText('Iteração '+k,P.l+f*.8,P.t+f*.6)}
   const aN=seg(t,39,41);
   if(aN>0){c.globalAlpha=aN;const fin=s.passos[np-1].para;
    fin.forEach((q,j)=>{const nm=q[0]<5?'Esporádicos':q[1]<5?'Assíduos, pouco gasto':'Assíduos, alto gasto';const ac=q[1]>7.5;pill(c,nm,X(q[0]),Y(q[1])+(ac?f*2.4:-f*1.4),C.g[j],f*.95,'center')});c.globalAlpha=1}
  }}
};
function montarAnim(el){
  const def=ANIM[el.dataset.anim],cv=el.querySelector('canvas'),cap=el.querySelector('.cap'),bar=el.querySelector('.prog i'),tm=el.querySelector('.tm'),bt=el.querySelector('[data-act=vplay]');
  const st=def.prep();let t=0,rod=false,ult=0,raf=0,capAtual='';
  const desenha=()=>{const r=cv.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1);if(!r.width)return;
   if(cv.width!==Math.round(r.width*dp)){cv.width=Math.round(r.width*dp);cv.height=Math.round(r.height*dp)}
   const c=cv.getContext('2d');if(window.PIL&&PIL.veste)PIL.veste(c);c.setTransform(dp,0,0,dp,0,0);c.fillStyle=C.bg;c.fillRect(0,0,r.width,r.height);def.draw(c,r.width,r.height,t,st);
   let tx=def.cap[0][1];def.cap.forEach(([s,v])=>{if(t>=s)tx=v});if(t>0&&tx!==capAtual){cap.textContent=tx;capAtual=tx}
   bar.style.width=(100*t/def.dur)+'%';tm.textContent=fmt(t)+' / '+fmt(def.dur)};
  const passo=ts=>{if(!rod)return;t=Math.min(def.dur,t+(ts-ult)/1000);ult=ts;desenha();if(t>=def.dur){rod=false;bt.innerHTML=I.play;bt.setAttribute('aria-label','Tocar de novo');return}raf=requestAnimationFrame(passo)};
  const ctl={tocar(){if(t>=def.dur)t=0;rod=true;ult=performance.now();bt.innerHTML=I.pause;bt.setAttribute('aria-label','Pausar');raf=requestAnimationFrame(passo)},
   pausa(){rod=false;cancelAnimationFrame(raf);bt.innerHTML=I.play;bt.setAttribute('aria-label','Tocar')},
   alterna(){rod?ctl.pausa():ctl.tocar()},ir(p){t=Math.max(0,Math.min(def.dur,p*def.dur));desenha()},parar(){rod=false;cancelAnimationFrame(raf);ro.disconnect()}};
  const ro=new ResizeObserver(desenha);ro.observe(cv);
  t=matchMedia('(prefers-reduced-motion: reduce)').matches?def.dur:0;desenha();if(t)cap.textContent=def.cap[def.cap.length-1][1];
  el._ctl=ctl;return ctl;
}

/* ════════ Montagem e eventos ════════ */
function montar(){
  const v=app.querySelector('.vid[data-anim]');if(v)animAtual=montarAnim(v);
  app.querySelectorAll('[data-midia]').forEach(async el=>{const k=el.dataset.midia;try{const u=await S.loja.midiaUrl(k,el.dataset.col||'midia');if(u&&el.isConnected){el.src=u}else if(el.isConnected)el.insertAdjacentHTML('afterend','<p class="mut peq">Arquivo indisponível agora.</p>')}catch(e){}});
  const qz=app.querySelector('[data-carregaquiz]');
  if(qz){const id=qz.dataset.carregaquiz;prepararQuiz(id).then(ok=>{if(ok&&S.aula===id){const y=scrollY;render();scrollTo(0,y)}else if(qz.isConnected)qz.textContent='Não foi possível abrir o quiz. Toque em Aulas e abra a aula de novo.'})}
  if(window.PIL&&app.querySelector('canvas[data-capa]'))PIL.capas(app);
  const fa=app.querySelector('#earq');if(fa)fa.addEventListener('change',()=>{const n=app.querySelector('#earqn');if(n)n.textContent=fa.files[0]?fa.files[0].name:''});
  /* lidos: abrir o mural marca os avisos; abrir a conversa marca as respostas */
  if(S.papel==='aluno'&&!S.previa&&S.tela==='msg'){const c=S.sub==='prof'?'conversa':S.sub==='avisos'?'avisos':'';if(c){const ant=+S.leit[c]||0,tem=c==='avisos'?avisosDe(S.mural).some(a=>ms(a.quando)>ant):S.conv.some(m=>m.de==='prof'&&ms(m.quando)>ant);if(tem){const ate=Math.max(Date.now(),...(c==='avisos'?avisosDe(S.mural):S.conv).map(x=>ms(x.quando)));S.leit[c]=ate;S.loja.marcaLido(S.uid,c,ate).catch(()=>{});setTimeout(()=>{const nb=app.querySelector('.nav .on .badge');const n=novosAluno().tot;if(nb){if(n)nb.textContent=n;else nb.remove()}},1500)}}}
  if(S.papel==='prof'&&S.tela==='conversa'&&S.conversa){const u=S.conversa,lidas=S.conf.lidas||{},ult=Math.max(0,...Object.values(S.msgs).filter(m=>m.uid===u&&m.de==='aluno').map(m=>ms(m.quando)));if(ult>(+lidas[u]||0)){S.conf.lidas=Object.assign({},lidas,{[u]:Date.now()});S.loja.setConfig({lidas:{[u]:Date.now()}}).catch(()=>{})}}
  montarMais();montarV4();montarV5();
}
async function prepararQuiz(id){
  const Q=await quizDe(id);if(!Q)return false;
  if(!S.q[id]){
   const st={resp:[],gab:[]};
   if(!S.previa&&S.papel==='aluno'){st.resp=await S.loja.minhasTentativas(S.uid,id,Q.length).catch(()=>[]);st.gab=await Promise.all(st.resp.map((r,i)=>S.loja.gabarito(id,i).catch(()=>null)))}
   S.q[id]=st;
   if(st.resp.length===Q.length&&!S.minhas[id]&&!S.previa)await fecharQuiz(id);
  }
  return true;
}
async function fecharQuiz(id){
  const Q=S.quizzes[id],st=S.q[id];if(!Q||!st||st.resp.length<Q.length||!st.gab.every(Boolean))return;
  const v={acertos:st.resp.filter((r,i)=>r===st.gab[i].c).length,total:Q.length,resp:st.resp,quando:Date.now()};
  if(S.previa)return;
  try{await S.loja.responder(S.uid,id,v);S.minhas[id]=v}catch(e){st.erro=true;toast('Não foi possível registrar o resultado. Fale com o professor.')}
}
const lerF=()=>{app.querySelectorAll('input[id],textarea[id]').forEach(i=>{if(i.type==='checkbox')S.f[i.id]=i.checked;else if(i.type!=='file')S.f[i.id]=i.value});const ds=[...app.querySelectorAll('input[name=ds]:checked')].map(i=>i.value);if(app.querySelector('input[name=ds]'))S.f.ds=ds};
const val=id=>{const e=document.getElementById(id);return e?(e.type==='checkbox'?e.checked:e.value.trim()):''};
let ultProf=0;
async function recarregaProf(calma){if(calma===true&&!S.demo&&Date.now()-ultProf<9e4)return;await Promise.all([carregaComum(),carregaTurma()]);ultProf=Date.now();ligaEscutasProf()}
const ir=(tela,extra)=>{Object.assign(S,extra||{});S.tela=tela;S.f={};render();scrollTo(0,0)};
const on={
 google(){entrarGoogle()},
 async sair(){pararFala();paraEscutas();tiraFaixa();selo(0);if(meuToken)await soltaAparelho();try{await S.loja.sair()}catch(e){}S.papel='login';S.uid=null;S.disc=null;S.tela='inicio';render();await limpaAparelho()},
 async tab(d){S.tela=d.t;S.f={};S.edita=null;if(d.s)S.sub=d.s;if(d.t==='cal')S.cal=null;
  if(S.papel==='prof'&&['turmas','msg','inicio'].includes(d.t))await recarregaProf(true);
  if(S.papel==='aluno'&&!S.previa&&['inicio','msg','estudar'].includes(d.t))await atualizaAluno();
  render();scrollTo(0,0)},
 async abrir(d){S.aula=d.a;S.tela='aula';if(S.papel==='aluno'&&!S.previa)await atualizaAluno();if(S.papel==='prof'&&chamadaAberta(d.a))await lerCodigo(d.a);if(S.papel==='prof')await aoAbrirAulaProf(d.a);render();scrollTo(0,0)},
 disc(d){ir('disc',{discP:d.d,discSec:'visao'})},
 filtro(d){S.filtro=d.f;render()},
 dm(d){S.dm=d.f;render()},
 sub(d){S.sub=d.f;if(S.papel==='aluno')S.tela='msg';else S.tela='msg';S.f={};render();scrollTo(0,0)},
 turma(d){S.turma=d.t;render()},
 dia(d){S.cal.sel=d.s;render()},
 mes(d){const n=new Date(S.cal.y,S.cal.m+Number(d.d),1);S.cal={y:n.getFullYear(),m:n.getMonth(),sel:S.cal.sel};render()},
 fala(){S.fala=(S.fala+1)%FALAS.length;render();dizer([FALAS[S.fala]],'fala')},
 ouvirbv(){dizer([boasVindas()],'bv')},
 okbv(){try{localStorage.setItem('ibmec-bv-'+S.uid+S.disc,'1')}catch(e){}pararFala();render()},
 esquenta(d){if(falando&&falaId===d.a){pararFala();marcaFala();return}dizer(esquenta(AI[d.a]),d.a)},
 vplay(d,b){const v=b.closest('.vid');v&&v._ctl&&v._ctl.alterna()},
 uso(){pararFala();if(PL.uso)PIL.abrir(['uso'],'uso')},
 pilula(d){if(d.a==='uso')return on.uso();const x=AI[d.a];pararFala();if(!window.PIL||!PL[d.a])return;PIL.abrir(S.papel==='prof'&&!S.previa?[d.a]:pilulasDe(x.d),d.a)},
 escolher(d){S.rasc={nome:document.getElementById('nm').value,matricula:document.getElementById('mt').value};S.escolha=d.d;render()},
 async pedir(){
  const nome=val('nm'),mat=val('mt');
  if(!S.escolha)return toast('Escolha a sua disciplina.');if(nome.length<5)return toast('Escreva o nome completo.');if(!/^\d{5,14}$/.test(mat))return toast('A matrícula tem só números.');
  const v={nome:nome.slice(0,90),matricula:mat,disciplina:S.escolha,em:Date.now()};
  try{await S.loja.inscrever(S.uid,v);S.minhaInsc=v;S.meuAcesso=null;S.tela='espera';render()}catch(e){toast('Não foi possível enviar agora. Tente de novo.')}
 },
 async verificar(){await entradaAluno();if(S.tela==='espera')toast('Ainda aguardando a autorização do professor.')},
 refazer(){S.rasc=S.minhaInsc||null;S.escolha=S.minhaInsc?.disciplina;S.tela='entrada';render()},
 souprof(){S.papel='config';render()},
 voltaraluno(){S.papel='aluno';entradaAluno()},
 async publicar(d,b){
  b.disabled=true;
  try{await publicarRegras();
   toast('Regras publicadas.');S.loja.setConfig({regras:REGRAS_V,em:Date.now()}).catch(()=>{});S.conf.regras=REGRAS_V;
   if(S.papel!=='prof'){try{localStorage.removeItem('ibmec-prof-'+S.uid)}catch(e){}await new Promise(r=>setTimeout(r,2500));if(await ehProfessor(S.F.auth.currentUser)){S.papel='prof';S.tela='inicio';await recarregaProf();await S.loja.setConfig({regras:REGRAS_V,em:Date.now()}).catch(()=>{});S.conf.regras=REGRAS_V}else toast('As regras saíram, mas o app ainda não reconheceu a conta. Feche e abra de novo.')}
   render()}
  catch(e){b.disabled=false;const m=e.status===403?'Esta conta não é dona do projeto Firebase.':/popup|cancel/i.test(e.code||e.message||'')?'Cancelado.':'Não foi possível publicar: '+(e.message||'erro');toast(m)}
 },
 async notif(d,b){b.disabled=true;try{const ok=await ligarNotif(true);S.notif=await estadoNotif();toast(ok?'Alertas ligados neste aparelho.':S.notif==='negado'?'O celular bloqueou. Veja o passo a passo na tela.':'Este navegador não recebe alertas.');render()}catch(e){b.disabled=false;toast('Não foi possível ligar os alertas.')}},
 /* quiz: grava a resposta e só então lê o gabarito daquela pergunta */
 async resp(d){
  const id=d.a,i=+d.i,j=+d.j,Q=S.quizzes[id],st=S.q[id];if(!Q||!st||st.env||st.resp.length!==i)return;
  st.env=true;const y=scrollY;render();scrollTo(0,y);
  try{if(!S.previa)await S.loja.tentar(S.uid,id,i,j);st.resp[i]=j;
   st.gab[i]=S.previa||S.demo?{c:Q[i].c,e:Q[i].e}:await S.loja.gabarito(id,i);
   if(st.resp.length===Q.length)await fecharQuiz(id)}
  catch(e){toast(/permission/i.test(e.code||e.message||'')?'O quiz foi fechado pelo professor.':'Não foi possível gravar. Confira a internet e toque de novo.')}
  st.env=false;render();scrollTo(0,y);
 },
 async presenca(d){
  const cod=val('codigo');if(!/^\d{4}$/.test(cod))return toast('O código tem 4 números.');
  const ah=d.a+'h'+d.h;
  try{await S.loja.presenca(S.uid,ah,cod);S.minhasPres[ah]={aula:ah};toast('Presença registrada.');render()}
  catch(e){toast(/permission/i.test(e.code||e.message||'')?'Código errado ou chamada encerrada. Confira no quadro.':'Não foi possível registrar. Confira a internet.')}
 },
 async guardar(d,b){b.disabled=true;b.textContent='Guardando…';try{await guardarAula(AI[d.a]);toast('Aula guardada no celular.')}catch(e){toast('Não deu para guardar tudo agora.')}render()},
 tarefa(d){ir('tarefa',{tarefa:d.t})},
 async entregar(d,b){
  const t=d.t,texto=val('etx'),link=val('elk'),fi=document.getElementById('earq'),f=fi&&fi.files[0];lerF();
  if(link&&!ehUrl(link))return toast('O link precisa começar com https://');
  if(!texto&&!link&&!f&&!(S.minhasEnt[t]||{}).arquivo)return toast('Escreva algo, cole um link ou escolha um arquivo.');
  if(f&&f.size>5*1024*1024)return toast('O arquivo passa de 5 MB.');
  b.disabled=true;
  try{let arquivo=(S.minhasEnt[t]||{}).arquivo||null;
   if(f)arquivo=await S.loja.subirArquivo(S.uid+'_'+t,f,(i,n)=>{b.textContent='Enviando '+i+' de '+n+'…'});
   await S.loja.entregar(S.uid,t,{texto,link,arquivo});
   S.minhasEnt[t]={tarefa:t,texto,link,arquivo,quando:Date.now()};S.f={};toast('Entrega registrada.');render()}
  catch(e){b.disabled=false;b.textContent='Entregar';toast(/permission/i.test(e.code||e.message||'')?'A tarefa foi encerrada ou a entrega já foi conferida.':'Não foi possível entregar. Confira a internet.')}
 },
 async mandar(d,b){
  const texto=val('msg');if(!texto)return;const u=d.u||S.uid,de=S.papel==='prof'?'prof':'aluno',avisa=de==='prof'&&val('mn');
  b.disabled=true;
  try{await S.loja.mandar(u,de,texto.slice(0,3000));S.f={};
   const m={uid:u,de,texto,quando:Date.now()};
   if(de==='aluno')S.conv.push(m);else{S.msgs['novo'+Date.now()]=m}
   render();if(avisa)notificar([u],MODELO.conversa())}
  catch(e){b.disabled=false;toast('Não foi possível enviar. Confira a internet.')}
 },
 qr(d){const box=document.getElementById('qr-'+d.b);if(!box)return;box.innerHTML='';const l=S.bases[d.b]?.link;if(!ehUrl(l))return;if(window.QRCode)new QRCode(box,{text:l,width:180,height:180,correctLevel:QRCode.CorrectLevel.M});else box.textContent='O gerador de QR não carregou.'},
 async autorizar(d){try{await S.loja.setAcesso(d.u,{status:'autorizado',disciplina:d.d,em:Date.now()});S.aces[d.u]={status:'autorizado',disciplina:d.d};toast('Acesso autorizado.');render()}catch(e){toast('Não foi possível salvar.')}},
 async recusar(d){try{await S.loja.setAcesso(d.u,{status:'recusado',em:Date.now()});S.aces[d.u]={status:'recusado'};render()}catch(e){toast('Não foi possível salvar.')}},
 async encerrar(d){try{await S.loja.setAcesso(d.u,{status:'encerrado',em:Date.now()});S.aces[d.u]={status:'encerrado'};render()}catch(e){toast('Não foi possível salvar.')}},
 async base(d){const i=document.querySelector(`[data-link="${d.b}"]`),v=i.value.trim();if(v&&!ehUrl(v))return toast('Use um link que comece com https://');try{await S.loja.setBase(d.b,v);S.bases[d.b]={link:v};toast('Link salvo.')}catch(e){toast('Não foi possível salvar.')}},
 async slides(d){const v=val('sl');if(v&&!ehUrl(v))return toast('Use um link que comece com https://');await salvaAula(d.a,{slides:v});toast('Link dos slides salvo.')},
 async tirar(d){await salvaAula(d.a,{[d.c]:''});render()},
 /* chamada */
 async abrirchamada(d){const cod=String(Math.floor(1000+Math.random()*9000)),ate=Date.now()+10*6e4;
  try{await S.loja.abrirChamada(d.a,+d.h,cod,ate);S.cfg[d.a]=Object.assign(S.cfg[d.a]||{},{chamada:{h:+d.h,ate}});S.cfg[d.a].chamadas=Object.assign({},S.cfg[d.a].chamadas,{['h'+d.h]:true});S.codigos[d.a+'h'+d.h]=cod;render()}catch(e){toast('Não foi possível abrir a chamada.')}},
 async fecharchamada(d){try{await S.loja.fecharChamada(d.a,+d.h);S.cfg[d.a].chamada={h:+d.h,ate:0};await recarregaProf();render()}catch(e){toast('Não foi possível encerrar.')}},
 async atualizarchamada(d){await recarregaProf();await lerCodigo(d.a);render()},
 async marcar(d){const ah=d.a+'h'+d.h;try{await S.loja.marcar(d.u,ah,!!d.v);if(d.v)S.pres[d.u+'_'+ah]={uid:d.u,aula:ah};else delete S.pres[d.u+'_'+ah];
  if(!((S.cfg[d.a]||{}).chamadas||{})['h'+d.h])await salvaAula(d.a,{chamadas:{['h'+d.h]:true}});const y=scrollY;render();scrollTo(0,y)}catch(e){toast('Não foi possível salvar.')}},
 /* notificações do professor */
 async avisar(d){
  const x=AI[d.a],k=d.k,al=alunosDe(x.d);const r=await notificar(al,MODELO[k](x));
  const campo={vespera:'vesperaAvisada',pilula:'pilulaAvisada',esquenta:'esquentaAvisado'}[k];
  if(campo&&r!==undefined&&!S.demo){await salvaAula(x.id,{[campo]:Date.now()})}else if(campo&&S.demo)await salvaAula(x.id,{[campo]:Date.now()});
  render();
 },
 novoaviso(){ir('novoaviso',{edita:null})},
 novatarefa(){ir('novatarefa',{edita:null})},
 editaraviso(d){const a=((S.muralP[d.d]||{}).avisos||{})[d.id];if(a)ir('novoaviso',{edita:Object.assign({d:d.d,id:d.id},a)})},
 async salvaraviso(d,b){
  lerF();const e=S.edita,prog=e&&e.prog,ds=e&&!prog?[e.d]:S.f.ds||[],titulo=val('at'),texto=val('ax'),fixado=!!val('af'),avisa=!(e&&!prog)&&!!val('an'),em=val('ap'),para=em?new Date(em).getTime():0;
  if(!ds.length)return toast('Escolha ao menos uma disciplina.');if(titulo.length<3)return toast('Escreva um título.');if(!texto)return toast('Escreva o texto.');
  if(em&&!isFinite(para))return toast('Data inválida.');
  b.disabled=true;
  try{
   if(para>Date.now()+6e4){const id=prog?e.id:novoId(),v={ds,titulo,texto,fixado,para,push:avisa};await S.loja.setAgendado(id,v);S.agend[id]=v;S.edita=null;S.alSec='programar';ir('alertas');return toast('Aviso programado para '+dataHora(para)+'.')}
   if(prog){await S.loja.tirarAgendado(e.id);delete S.agend[e.id]}
   const uids=[];
   for(const dd of ds){const id=e&&!prog?e.id:dd+'-'+novoId(),v={titulo,texto,fixado,quando:e&&!prog?e.quando:Date.now()};if(e&&!prog)v.editado=Date.now();
    await S.loja.muralItem(dd,'avisos',id,v);uids.push(...alunosDe(dd))}
   await recarregaProf();S.sub='avisos';S.edita=null;ir('msg');toast(e&&!prog?'Aviso salvo.':'Aviso publicado.');
   if(avisa)notificar(uids,MODELO.aviso(ds[0],{titulo,texto}))}
  catch(er){b.disabled=false;toast('Não foi possível publicar.')}
 },
 async apagaraviso(d){if(S.f.apaga!==d.id){S.f.apaga=d.id;return render()}try{await S.loja.muralTira(d.d,'avisos',d.id);await recarregaProf();S.f={};render()}catch(e){toast('Não foi possível apagar.')}},
 async cobraraviso(d){const a=((S.muralP[d.d]||{}).avisos||{})[d.id];if(!a)return;const falta=alunosDe(d.d).filter(u=>(+(S.leituras[u]||{}).avisos||0)<ms(a.quando));notificar(falta,MODELO.aviso(d.d,a))},
 vertarefa(d){ir('vertarefa',{vt:{d:d.d,id:d.id}})},
 editartarefa(){const{d,id}=S.vt,t=S.muralP[d].tarefas[id];ir('novatarefa',{edita:Object.assign({d,id},t)})},
 async salvartarefa(d,b){
  lerF();const e=S.edita,dd=e?e.d:(S.f.ds||[])[0],titulo=val('tt'),texto=val('tx'),prazo=val('tp'),avisa=!e&&val('tn');
  if(!dd)return toast('Escolha a disciplina.');if(titulo.length<3)return toast('Escreva um título.');
  b.disabled=true;
  try{const id=e?e.id:dd+'-'+novoId(),v={titulo,texto,prazo,encerrada:e?!!e.encerrada:false,quando:e?e.quando:Date.now()};
   await S.loja.muralItem(dd,'tarefas',id,v);await recarregaProf();ir('vertarefa',{vt:{d:dd,id},edita:null});toast(e?'Tarefa salva.':'Tarefa publicada.');
   if(avisa)notificar(alunosDe(dd),MODELO.tarefa(dd,Object.assign({id},v)))}
  catch(er){b.disabled=false;toast('Não foi possível publicar.')}
 },
 async encerrartarefa(){const{d,id}=S.vt,t=S.muralP[d].tarefas[id];try{await S.loja.muralItem(d,'tarefas',id,Object.assign({},t,{encerrada:!t.encerrada}));await recarregaProf();render()}catch(e){toast('Não foi possível salvar.')}},
 async apagartarefa(){const{d,id}=S.vt;if(S.f.apaga!==id){S.f.apaga=id;return render()}try{await S.loja.muralTira(d,'tarefas',id);await recarregaProf();S.sub='tarefas';ir('msg')}catch(e){toast('Não foi possível apagar.')}},
 async cobrartarefa(){const{d,id}=S.vt,t=S.muralP[d].tarefas[id];notificar(alunosDe(d).filter(u=>!S.entregas[u+'_'+id]),MODELO.tarefa(d,Object.assign({id},t)))},
 async baixarentrega(d){const e=S.entregas[d.id];if(!e||!e.arquivo)return;try{toast('Baixando…');baixar(await fetch(await S.loja.arquivoUrl(d.id,e.arquivo)).then(r=>r.blob()),e.arquivo.nome)}catch(er){toast('Não foi possível baixar.')}},
 async fecharentrega(d){try{await S.loja.fecharEntrega(d.id,!!d.v);S.entregas[d.id].fechada=!!d.v;render()}catch(e){toast('Não foi possível salvar.')}},
 conversa(d){ir('conversa',{conversa:d.u})},
 abrirconversa(){const u=val('para');if(!u)return toast('Escolha o aluno.');ir('conversa',{conversa:u})},
 async recalcular(d,b){b.disabled=true;b.textContent='Lendo as respostas…';try{S.tent=await S.loja.todasTentativas()}catch(e){toast('Não foi possível ler as respostas.')}render()},
 csv(d){baixar(new Blob([csvBoletim(d.d)],{type:'text/csv;charset=utf-8'}),'Boletim '+D[d.d].curto+' '+hoje()+'.csv')},
 freq(d){baixar(new Blob([csvFreq(d.d)],{type:'text/csv;charset=utf-8'}),'Frequencia '+D[d.d].curto+' '+hoje()+'.csv')},
 async previa(d){
  const disc=d.d||'mu',lr=S.loja;
  S.salvo={perfil:S.perfil,loja:lr,papel:S.papel,tela:S.tela,aula:S.aula,sub:S.sub};
  const nada=async()=>{};
  S.loja=Object.assign({},lr,{inscrever:nada,responder:nada,tentar:nada,marcaLido:nada,mandar:nada,entregar:nada,presenca:nada,evento:nada,tocar:nada,abrirMaterial:nada,salvarPrefs:nada,salvarPrefs2:nada,salvarCaderno:nada,salvarPerfil:nada,relatar:nada,avaliar:nada,votar:nada,novaDuvida:nada,setDuvida:nada,apagarDuvida:nada,salvarRevisao:nada,responderQ:nada});
  S.papel='aluno';S.previa=true;S.uid='previa';S.perfil={};S.disc=disc;S.minhas={};S.q={};S.cal=null;S.sub='avisos';
  S.mural=S.muralP[disc]||{};S.leit={avisos:Date.now(),conversa:Date.now(),duvidas:Date.now(),central:Date.now()-2*864e5};S.cad=S.demo?exemploCad(disc):{};S.cart=null;S.volta=null;S.conv=[];S.minhasEnt={};S.minhasPres={};S.notif='sem';
  S.mats=Object.fromEntries(Object.entries(S.matP).filter(([,m])=>m.d===disc));S.aber={};S.prefs=null;S.minhasAv={};S.duv=Object.fromEntries(Object.entries(S.duvP).filter(([,v])=>v.d===disc));S.nota=null;S.grupo=null;S.meusQ={};S.rev=null;S.vivo=S.vivoP[disc]||null;S.meuVoto={};S.qrsp={};S.min={};S.revAtual=null;S.simul=null;S.simBanco={};
  if(d.a){S.aula=d.a;S.tela='aula'}else S.tela='inicio';
  render();scrollTo(0,0);
 },
 sairprevia(){const s=S.salvo;S.cad={};S.perfil=s.perfil||{};S.loja=s.loja;S.papel=s.papel;S.tela=s.tela;S.aula=s.aula;S.sub=s.sub;S.previa=false;S.q={};S.cal=null;S.uid=S.F&&S.F.auth.currentUser?S.F.auth.currentUser.uid:null;render()},
 async zerar(){await mudaTeste('zera')}
};
async function lerCodigo(id){const h=chamadaAberta(id);if(!h)return;try{const c=await S.loja.codigoChamada(id,h);if(c&&c.codigo)S.codigos[id+'h'+h]=c.codigo}catch(e){}}
async function salvaAula(id,p){try{await S.loja.setAula(id,p);const c=S.cfg[id]=S.cfg[id]||{};for(const k in p){if(p[k]&&typeof p[k]==='object'&&!Array.isArray(p[k]))c[k]=Object.assign({},c[k],p[k]);else c[k]=p[k]}}catch(e){toast('Não foi possível salvar.')}}
app.addEventListener('click',e=>{
  const pr=e.target.closest('.prog[data-act=vseek]');if(pr){const v=pr.closest('.vid'),r=pr.getBoundingClientRect();v._ctl&&v._ctl.ir((e.clientX-r.left)/r.width);return}
  const b=e.target.closest('[data-act]');if(!b||b.tagName==='INPUT'||b.tagName==='LABEL'&&!b.dataset.act)return;const f=on[b.dataset.act];if(f){e.preventDefault();f(b.dataset,b)}
});
app.addEventListener('change',async e=>{
  const c=e.target;
  if(c.dataset.act==='quiz'){await salvaAula(c.dataset.a,{quizAberto:c.checked});toast(c.checked?'Quiz liberado para a turma.':'Quiz fechado.');render()}
  if(c.dataset.act==='pilvis'){await salvaAula(c.dataset.a,{pilulaOculta:!c.checked});toast(c.checked?'Pílula visível para a turma.':'Pílula escondida da turma.');render()}
  if(c.dataset.up&&c.files&&c.files[0]){
   const f=c.files[0];if(f.size>20*1024*1024)return toast('O arquivo passa de 20 MB. Exporte o vídeo em 720p.');
   if(!S.loja.upload)return;const chave=c.dataset.a+'-'+c.dataset.up;
   try{await S.loja.upload(chave,f,(i,n)=>toast('Enviando '+i+' de '+n+'…'),c.dataset.col||'midia');const p={[c.dataset.up]:chave};if(c.dataset.up==='video')p.videoTitulo=f.name.replace(/\.[^.]+$/,'').slice(0,80);await salvaAula(c.dataset.a,p);toast('Arquivo enviado.');render()}
   catch(er){toast('Não foi possível enviar o arquivo.')}
  }
  if(c.dataset.act==='lote'&&c.files&&c.files.length){
   const fs=[...c.files],ok=[],nao=[];
   for(const f of fs){const m=f.name.toLowerCase().match(/(mu|eco|mp)[\s_-]*0?(\d{1,2})(?!\d)/);const id=m?m[1]+String(+m[2]).padStart(2,'0'):'';
    if(!AI[id]||AI[id].kind!=='aula'){nao.push(f.name);continue}
    if(f.size>20*1024*1024){nao.push(f.name+' (passa de 20 MB)');continue}
    try{toast('Enviando '+f.name+'…');await S.loja.upload(id+'-audio',f);await salvaAula(id,{audio:id+'-audio'});ok.push(id)}catch(er){nao.push(f.name)}}
   toast(ok.length+' esquenta'+(ok.length===1?'':'s')+' enviado'+(ok.length===1?'':'s')+(nao.length?'. Sem aula reconhecida: '+nao.slice(0,3).join(', '):'.'));render();
  }
  if(c.dataset.act==='importar'&&c.files&&c.files[0]){
   try{const o=JSON.parse(await c.files[0].text()),qs=o&&o.quizzes||{};let n=0;
    for(const id in qs){if(!AI[id]||!Array.isArray(qs[id]))continue;const ok=qs[id].every(q=>typeof q.q==='string'&&Array.isArray(q.o)&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.o.length);if(!ok)continue;await S.loja.salvarQuiz(id,qs[id]);S.quizzes[id]=qs[id];n++}
    let ns=0,nm=0;const sim=o&&o.simulados||{};
    for(const id in sim){if(!/^(mu|eco|mp)-b[12]$/.test(id)||!Array.isArray(sim[id]))continue;const ps=sim[id].filter(q=>q&&typeof q.q==='string'&&Array.isArray(q.o)&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.o.length);if(!ps.length)continue;await S.loja.salvarSimulado(id,{perguntas:ps,em:Date.now()});ns++}
    for(const m of Array.isArray(o&&o.materiais)?o.materiais:[]){if(!m||!D[m.d]||typeof m.titulo!=='string'||!TMAT[m.tipo]||(m.aula&&!(AI[m.aula]&&AI[m.aula].d===m.d)))continue;const link=ehUrl(m.link)?m.link:'',texto=typeof m.texto==='string'?m.texto.slice(0,20000):'';if(!link&&!texto)continue;
     const lib=m.libera?Date.parse(m.libera):0,prot=lib>Date.now(),id=m.d+'-'+novoId(),v={d:m.d,aula:m.aula||'',tipo:m.tipo,titulo:m.titulo.slice(0,120),desc:typeof m.desc==='string'?m.desc.slice(0,600):'',quando:Date.now()};if(lib)v.libera=lib;if(prot)v.protegido=true;else{if(link)v.link=link;if(texto)v.texto=texto}
     await S.loja.salvarMaterial(id,v,prot?{link,texto}:null);S.matP[id]=v;nm++}
    const it=[n?n+(n>1?' quizzes':' quiz'):'',ns?ns+(ns>1?' simulados':' simulado'):'',nm?nm+(nm>1?' materiais':' material'):''].filter(Boolean);
    toast(it.length?'Carregado: '+it.join(', ')+'.':'Nada válido no arquivo.');render()}
   catch(er){toast('Arquivo inválido.')}
  }
});
document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='k')&&animAtual&&e.target===document.body){e.preventDefault();const v=app.querySelector('.vid[data-anim]');v&&v._ctl.alterna()}});
window.addEventListener('online',()=>{if(S.papel==='aluno'&&!S.previa&&!S.demo&&S.tela==='inicio')atualizaAluno().then(render)});

/* ════════ Versão 3: materiais, semana, avaliação da aula, revisão, simulado, pergunta ao vivo, dúvidas, notas, grupos, painel e questionários ════════ */
I.estudo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5.6c3-1.1 6-.9 9 1.2 3-2.1 6-2.3 9-1.2V19c-3-1.1-6-.9-9 1.2-3-2.1-6-2.3-9-1.2z"/><path d="M12 6.8v13.4"/></svg>';
const TMAT={lista:'Lista de exercícios',gabarito:'Gabarito',prompt:'Prompt',prova:'Prova anterior',formulario:'Formulário',rubrica:'Rubrica',leitura:'Leitura',video:'Vídeo',outro:'Material'};
const FAZ=['lista','prova','leitura'];
const CATS=[['provas','Provas e prazos','7, 3 e 1 dia antes da prova; prazo só se você ainda não entregou'],['lembretes','Véspera, esquenta e pílulas','No máximo um lembrete por dia'],['materiais','Materiais e listas novos',''],['aula','Na hora da aula','Chamada, quiz, pergunta ao vivo e avaliação da aula'],['mural','Avisos, tarefas, notas e questionários',''],['respostas','Respostas do professor','Na conversa e nas suas dúvidas']];
const CAT_DE={prova:'provas',prazo:'provas',semana:'lembretes',resumo:'mural',vespera:'lembretes',esquenta:'lembretes',pilula:'lembretes',material:'materiais',quiz:'aula',chamada:'aula',aovivo:'aula',minuto:'aula',aviso:'mural',tarefa:'mural',questionario:'mural',notas:'mural',conversa:'respostas',duvida:'respostas'};
const catDe=m=>CAT_DE[String(m.tag||'').split('-')[0]]||'mural';
const TIMERS=[];const pararTimers=()=>{while(TIMERS.length)clearInterval(TIMERS.pop())};
const dataHora=v=>new Date(ms(v)).toLocaleString('pt-BR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const dec=(v,c=1)=>v==null||v===''||!isFinite(v)?'–':(+v).toFixed(c).replace('.',',');
const lerDec=s=>{s=String(s??'').trim().replace(',','.');if(!s)return null;const v=Number(s);return isFinite(v)?v:NaN};
const embaralha=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const somaDias=(s,n)=>iso(new Date(pd(s).getTime()+n*864e5+36e5));
const media=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:NaN;
const vari=a=>{if(a.length<2)return 0;const m=media(a);return a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1)};
const letra=j=>'abcde'[j]||'?';
const pseud=uid=>hash16('ibmec-2027.1-'+uid).then(h=>h.slice(0,10));

/* questionários: início, meio e fim do semestre, com itens que se correspondem */
const QT={inicial:{nome:'Questionário inicial',tempo:'cerca de 5 minutos',quando:'Na primeira semana',chamada:'Conte o que você espera da disciplina'},
 meio:{nome:'Consulta do meio do semestre',tempo:'cerca de 2 minutos',quando:'Por volta da 5ª semana',chamada:'Como está a disciplina até aqui?'},
 final:{nome:'Questionário final',tempo:'cerca de 8 minutos',quando:'Antes da AP2',chamada:'Avalie a disciplina e o app'}};
const ESC7=['Discordo totalmente','Concordo totalmente'],CONF7=['Nada confiante','Totalmente confiante'],USO5=['Ajudou nada','Ajudou muito'];
const AUT=[['AUT1','escolher a técnica adequada para uma pergunta de pesquisa?'],['AUT2','executar a análise no software da disciplina, com a ajuda de um roteiro ou de um prompt?'],['AUT3','interpretar a saída de um modelo estatístico?'],['AUT4','explicar um resultado estatístico para alguém de fora da área?'],['AUT5','perceber quando um pressuposto do modelo não se sustenta?']];
const SUS=[['S1','Acho que eu gostaria de usar este app com frequência.'],['S2','Achei o app mais complicado do que precisava ser.'],['S3','Achei o app fácil de usar.'],['S4','Acho que eu precisaria da ajuda de alguém para conseguir usar o app.'],['S5','Achei que as várias funções do app estão bem integradas.'],['S6','Achei que o app tem muita coisa inconsistente.'],['S7','Imagino que a maioria das pessoas aprenderia a usar o app rapidamente.'],['S8','Achei o app muito trabalhoso de usar.'],['S9','Eu me senti confiante usando o app.'],['S10','Precisei aprender muita coisa antes de conseguir usar o app.']];
const QDEF={
 inicial:[
  {tipo:'escolha',titulo:'Sobre você',itens:[['P1','Antes desta, quantas disciplinas de estatística ou econometria você já cursou?',['Nenhuma','Uma','Duas ou mais']],['P2','Como você descreve o seu uso de software de análise de dados (R, JASP, planilhas) hoje?',['Nunca usei','Usei pouco','Uso às vezes','Uso com frequência']],['P3','Quantas horas por semana você consegue estudar esta disciplina fora da sala?',['Menos de 1','1 a 2','3 a 4','5 ou mais']],['P4','Você trabalha ou faz estágio?',['Não','Sim, até 20 horas por semana','Sim, mais de 20 horas por semana']]]},
  {tipo:'lik7',titulo:'O que você espera da disciplina',intro:'Espero que, nesta disciplina,',anc:ESC7,itens:[['CLA1','as explicações sejam claras.'],['APL1','eu aprenda a aplicar as técnicas a problemas reais.'],['APO1','eu consiga tirar minhas dúvidas quando precisar.'],['AVA1','as avaliações cubram o que for trabalhado em aula.'],['CLA2','os exemplos me ajudem a entender a matéria.'],['APL2','eu saiba escolher a técnica adequada para cada pergunta.'],['APO2','eu receba retorno sobre o meu desempenho ao longo do semestre.'],['AVA2','os critérios de avaliação fiquem claros desde o início.'],['CLA3','eu consiga acompanhar o raciocínio das aulas.'],['APL3','o que eu aprender seja útil na minha vida profissional.'],['APO3','os materiais me ajudem a estudar fora da sala.'],['AVA3','as notas reflitam o que eu aprendi.']]},
  {tipo:'lik7',titulo:'Sua confiança hoje',intro:'Hoje, quão confiante você está de que consegue',anc:CONF7,itens:AUT},
  {tipo:'lik7',titulo:'O que você espera do app',intro:'Espero que o app',anc:ESC7,itens:[['APP1','me ajude a acompanhar a disciplina.'],['APP2','me ajude a estudar para as provas.'],['APP3','facilite tirar dúvidas com o professor.']]},
  {tipo:'texto',titulo:'Em poucas palavras',itens:[['A1','O que você mais quer aprender nesta disciplina?'],['A2','O que mais preocupa você nela?']]}],
 meio:[
  {tipo:'lik7',titulo:'Até aqui',intro:'Até aqui,',anc:ESC7,itens:[['M1','as aulas estão me ajudando a aprender.'],['M2','o app está me ajudando a acompanhar a disciplina.']]},
  {tipo:'escolha',titulo:'Ritmo',itens:[['M3','O ritmo das aulas está:',['Lento','Adequado','Rápido']]]},
  {tipo:'texto',titulo:'Para as próximas semanas',itens:[['C1','O que o professor deve continuar fazendo?'],['C2','O que deve parar de fazer?'],['C3','O que deve começar a fazer?']]}],
 final:[
  {tipo:'lik7',titulo:'Como foi a disciplina',intro:'Nesta disciplina,',anc:ESC7,itens:[['CLA1','as explicações foram claras.'],['APL1','aprendi a aplicar as técnicas a problemas reais.'],['APO1','consegui tirar minhas dúvidas quando precisei.'],['AVA1','as avaliações cobriram o que foi trabalhado em aula.'],['CLA2','os exemplos me ajudaram a entender a matéria.'],['APL2','aprendi a escolher a técnica adequada para cada pergunta.'],['APO2','recebi retorno sobre o meu desempenho ao longo do semestre.'],['AVA2','os critérios de avaliação ficaram claros desde o início.'],['CLA3','consegui acompanhar o raciocínio das aulas.'],['APL3','o que aprendi vai ser útil na minha vida profissional.'],['APO3','os materiais me ajudaram a estudar fora da sala.'],['AVA3','as notas até aqui refletiram o que eu aprendi.']]},
  {tipo:'lik7',titulo:'Sua confiança hoje',intro:'Hoje, quão confiante você está de que consegue',anc:CONF7,itens:AUT},
  {tipo:'lik7',titulo:'O app',intro:'O app',anc:ESC7,itens:[['APP1','me ajudou a acompanhar a disciplina.'],['APP2','me ajudou a estudar para as provas.'],['APP3','facilitou tirar dúvidas com o professor.']]},
  {tipo:'lik5',titulo:'Facilidade de uso do app',intro:'Marque o quanto você concorda com cada frase',anc:ESC7,itens:SUS},
  {tipo:'uso',titulo:'Quanto cada parte ajudou você',intro:'Se não usou, toque em “Não usei”',anc:USO5,itens:[['F_PIL','Pílulas'],['F_ESQ','Esquenta da véspera'],['F_QUIZ','Quiz de saída'],['F_REV','Revisão do dia'],['F_SIM','Simulado'],['F_MAT','Materiais e listas'],['F_PROMPT','Prompts'],['F_VIVO','Pergunta ao vivo'],['F_DUV','Dúvidas da turma'],['F_MIN','Avaliação de 1 minuto'],['F_NOT','Notificações no celular'],['F_NOTAS','Minhas notas']]},
  {tipo:'lik7',titulo:'No geral',anc:ESC7,itens:[['G1','De modo geral, estou satisfeito com a disciplina.'],['CONT1','Eu gostaria de usar um app assim em outras disciplinas.']]},
  {tipo:'escolha',titulo:'Carga de estudo',itens:[['G2','A carga de estudo da disciplina foi:',['Muito leve','Leve','Adequada','Pesada','Muito pesada']]]},
  {tipo:'texto',titulo:'Para o próximo semestre',itens:[['C1','O que o professor deve continuar fazendo?'],['C2','O que deve parar de fazer?'],['C3','O que deve começar a fazer?'],['C4','Algum comentário sobre o app?']]}]
};
const ESCALAS=[['CLA','Clareza',['CLA1','CLA2','CLA3']],['APL','Aplicação',['APL1','APL2','APL3']],['APO','Apoio ao estudo',['APO1','APO2','APO3']],['AVA','Avaliação',['AVA1','AVA2','AVA3']],['AUT','Autoeficácia em análise de dados',['AUT1','AUT2','AUT3','AUT4','AUT5']],['APP','Utilidade do app',['APP1','APP2','APP3']]];
const itemTexto=(t,id)=>{for(const s of QDEF[t]||[])for(const it of s.itens)if(it[0]===id)return(s.intro?s.intro+' ':'')+it[1];return id};
const itemCurto=(t,id)=>{for(const s of QDEF[t]||[])for(const it of s.itens)if(it[0]===id){const x=it[1];return x.charAt(0).toUpperCase()+x.slice(1)}return id};
const temItem=(t,id)=>(QDEF[t]||[]).some(s=>s.itens.some(x=>x[0]===id));
function susEscore(r){if(!r)return null;let s=0;for(let i=1;i<=10;i++){const v=r['S'+i];if(!(v>=1&&v<=5))return null;s+=i%2?v-1:5-v}return s*2.5}
const susItens=r=>{const o=[];for(let i=1;i<=10;i++){const v=r&&r['S'+i];if(!(v>=1&&v<=5))return null;o.push(i%2?v:6-v)}return o};

/* confiabilidade: alfa de Cronbach e ômega de McDonald (um fator, eixos principais) */
function alfa(X){const k=X[0].length;if(k<2||X.length<3)return null;const vs=[...Array(k).keys()].map(j=>vari(X.map(r=>r[j]))),tot=vari(X.map(r=>r.reduce((s,v)=>s+v,0)));return tot>0?k/(k-1)*(1-vs.reduce((s,v)=>s+v,0)/tot):null}
function correl(X){const n=X.length,k=X[0].length,m=[...Array(k).keys()].map(j=>media(X.map(r=>r[j]))),sd=[...Array(k).keys()].map(j=>Math.sqrt(vari(X.map(r=>r[j])))),R=[];
  for(let a=0;a<k;a++){R.push([]);for(let b=0;b<k;b++){let s=0;for(const r of X)s+=(r[a]-m[a])*(r[b]-m[b]);R[a].push(a===b?1:sd[a]&&sd[b]?s/(n-1)/(sd[a]*sd[b]):0)}}return R}
function inversa(A){const n=A.length,Mx=A.map((r,i)=>r.concat([...Array(n)].map((_,j)=>i===j?1:0)));
  for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(Mx[r][c])>Math.abs(Mx[p][c]))p=r;if(Math.abs(Mx[p][c])<1e-10)return null;[Mx[c],Mx[p]]=[Mx[p],Mx[c]];const dv=Mx[c][c];for(let j=0;j<2*n;j++)Mx[c][j]/=dv;
   for(let r=0;r<n;r++)if(r!==c){const f=Mx[r][c];if(f)for(let j=0;j<2*n;j++)Mx[r][j]-=f*Mx[c][j]}}return Mx.map(r=>r.slice(n))}
function omega(X){
  const k=X[0].length;if(k<3||X.length<5)return null;
  const R=correl(X),inv=inversa(R);
  let h=R.map((r,i)=>inv?Math.max(.05,Math.min(.995,1-1/inv[i][i])):Math.max(.05,...r.filter((v,j)=>j!==i).map(Math.abs))),lam=null;
  for(let it=0;it<500;it++){
   const A=R.map((r,i)=>r.map((v,j)=>i===j?h[i]:v));let v=Array(k).fill(1/Math.sqrt(k)),e=0;
   for(let p=0;p<500;p++){const w=A.map(r=>r.reduce((s,x,j)=>s+x*v[j],0)),nw=Math.sqrt(w.reduce((s,x)=>s+x*x,0));if(!nw)break;const nv=w.map(x=>x/nw),dd=Math.max(...nv.map((x,j)=>Math.abs(x-v[j])));v=nv;e=nw;if(dd<1e-12)break}
   lam=v.map(x=>x*Math.sqrt(Math.max(e,0)));const nh=lam.map(l=>Math.min(.995,l*l)),dif=Math.max(...nh.map((x,i)=>Math.abs(x-h[i])));h=nh;if(dif<1e-9)break}
  if(lam.reduce((s,x)=>s+x,0)<0)lam=lam.map(x=>-x);
  const sl=lam.reduce((s,x)=>s+x,0),su=lam.reduce((s,x)=>s+1-x*x,0);
  return{omega:sl*sl/(sl*sl+su),cargas:lam};
}

/* armazenamento das funções novas */
function lojaMais(B,real,sinal,inc){
  return{
   materiais:d=>B.lista('materiais','d',d),todosMateriais:()=>B.lista('materiais'),
   salvarMaterial:async(id,v,x)=>{await B.set('materiais/'+id,v);if(x)await B.set('materiaisX/'+id,x);else await B.del('materiaisX/'+id).catch(()=>{});sinal(discDe(id),{mat:Date.now()})},
   marcarMaterial:async(id,p)=>{await B.set('materiais/'+id,p,true)},
   apagarMaterial:async id=>{await B.del('materiais/'+id);await B.del('materiaisX/'+id).catch(()=>{});sinal(discDe(id),{mat:Date.now()})},
   conteudo:id=>B.get('materiaisX/'+id),
   abrirMaterial:(uid,id,m,feito)=>{const v={uid,mat:id,d:m.d,aula:m.aula||'',quando:B.agora()};if(feito!=null)v.feito=!!feito;return B.set('aberturas/'+uid+'_'+id,v,true)},
   aberturasDe:(campo,valor)=>B.lista('aberturas',campo,valor),
   prefs:uid=>B.get('prefs/'+uid),todasPrefs:()=>B.lista('prefs'),
   salvarPrefs:(uid,tipos)=>B.set('prefs/'+uid,{uid,tipos,quando:B.agora()}),
   avaliar:(uid,aula,v)=>B.set('minuto/'+uid+'_'+aula,{uid,aula,d:discDe(aula),nota:v.nota,ritmo:v.ritmo,confuso:v.confuso||'',quando:B.agora()}),
   avaliacoesDe:(campo,valor)=>B.lista('minuto',campo,valor),
   vivo:d=>B.get('aovivo/'+d),setVivo:(d,v)=>B.set('aovivo/'+d,v),tirarVivo:d=>B.del('aovivo/'+d),
   vivoCerta:d=>B.get('professor/vivo-'+d),setVivoCerta:(d,v)=>B.set('professor/vivo-'+d,v),
   votar:(uid,d,pid,rodada,v)=>B.set('votos/'+uid+'_'+pid+'_'+rodada,{uid,d,pid,rodada,v,quando:B.agora()}),
   meuVoto:(uid,pid,rodada)=>B.get('votos/'+uid+'_'+pid+'_'+rodada),
   votos:pid=>B.lista('votos','pid',pid),
   duvidas:d=>B.lista('duvidas','d',d),todasDuvidas:()=>B.lista('duvidas'),
   novaDuvida:(id,v)=>B.set('duvidas/'+id,Object.assign({},v,{quando:B.agora()})),
   setDuvida:async(id,p)=>{await B.upd('duvidas/'+id,p);sinal(discDe(id),{duv:Date.now()})},apagarDuvida:async id=>{await B.del('duvidas/'+id);sinal(discDe(id),{duv:Date.now()})},
   nota:uid=>B.get('notas/'+uid),notas:()=>B.lista('notas'),setNota:(uid,v)=>B.set('notas/'+uid,v),
   meuGrupo:uid=>B.get('meugrupo/'+uid),setMeuGrupo:(uid,v)=>v?B.set('meugrupo/'+uid,v):B.del('meugrupo/'+uid),
   gruposProf:d=>B.get('professor/grupos-'+d),setGruposProf:(d,v)=>B.set('professor/grupos-'+d,v),
   meusQuestionarios:uid=>B.lista('questionarios','uid',uid),questionarios:()=>inc('questionarios'),
   responderQ:(uid,tipo,v)=>B.set('questionarios/'+uid+'_'+tipo,Object.assign({},v,{uid,tipo,quando:B.agora()})),
   setQuestionario:(d,tipo,v)=>B.set('mural/'+d,{questionarios:{[tipo]:v}},true),
   setPesquisa:(d,v)=>B.set('mural/'+d,{pesquisa:v},true),
   revisao:uid=>B.get('revisoes/'+uid),revisoes:()=>B.lista('revisoes'),
   salvarRevisao:(uid,v)=>B.set('revisoes/'+uid,{uid,caixas:v.caixas||{},dias:v.dias||{},simulados:v.simulados||[],quando:B.agora()}),
   simulado:id=>B.get('simulados/'+id),salvarSimulado:async(id,v)=>{await B.set('simulados/'+id,v);sinal(discDe(id),{sim:Date.now()})},
   lembretes:()=>B.get('professor/lembretes').then(v=>v||{}),setLembretes:p=>B.set('professor/lembretes',p,true),
   apagar:p=>B.del(p),listaTudo:(c,campo,valor)=>B.lista(c,campo,valor)
  };
}

/* estado novo */
Object.assign(S,{mats:{},aber:{},prefs:null,minhasAv:{},duv:{},nota:null,grupo:null,meusQ:{},rev:null,vivo:null,meuVoto:{},conteudos:{},gabs:{},simBanco:{},
 matP:{},abP:{},avP:{},duvP:{},notasP:{},gruposP:{},qP:{},revP:null,prefsP:{},vivoP:{},vivoCerta:{},votosP:{},discSec:'visao',fmat:'todos',
 min:{},qrsp:{},simul:null,revAtual:null,notasEd:{},gruposEd:{}});
Object.assign(MODELO,{
 material:(d,m)=>({titulo:(TMAT[m.tipo]||'Material')+' no app',corpo:m.titulo+(m.aula&&AI[m.aula]?' · Aula '+AI[m.aula].n:''),ir:m.aula?'aula-'+m.aula:'estudar',tag:'material-'+d}),
 aovivo:d=>({titulo:'Pergunta ao vivo',corpo:D[d].curto+': responda pelo app agora.',ir:'inicio',tag:'aovivo-'+d}),
 minuto:x=>({titulo:'Como foi a aula?',corpo:'Avalie a Aula '+x.n+' de '+D[x.d].curto+' em 1 minuto.',ir:'aula-'+x.id,tag:'minuto-'+x.d}),
 duvida:(d,q)=>({titulo:'O professor respondeu uma dúvida',corpo:String(q.texto||'').slice(0,110),ir:'duvidas',tag:'duvida-'+d}),
 questionario:(d,t)=>({titulo:QT[t].nome+' aberto',corpo:D[d].curto+': '+QT[t].tempo+'. Não vale nota.',ir:'questionario-'+t,tag:'questionario-'+d}),
 notas:d=>({titulo:'Notas atualizadas',corpo:D[d].curto+': veja em Minhas notas.',ir:'notas',tag:'notas-'+d})
});

/* carregamento */
async function carregaAlunoMais(){
  const u=S.uid,d=S.disc,Lj=S.loja,c=p=>p.then(v=>v,()=>null);
  const[ma,ab,pf,av,du,nt,gr,qs,rv,vv,s1,s2]=await Promise.all([c(Lj.materiais(d)),c(Lj.aberturasDe('uid',u)),c(Lj.prefs(u)),c(Lj.avaliacoesDe('uid',u)),c(Lj.duvidas(d)),c(Lj.nota(u)),c(Lj.meuGrupo(u)),c(Lj.meusQuestionarios(u)),c(Lj.revisao(u)),c(Lj.vivo(d)),c(Lj.simulado(d+'-b1')),c(Lj.simulado(d+'-b2')),c(Lj.perfil(u)).then(recebePerfil)]);
  S.mats=ma||{};S.aber={};for(const k in ab||{})S.aber[ab[k].mat]=ab[k];
  S.prefs=pf;S.minhasAv={};for(const k in av||{})S.minhasAv[av[k].aula]=av[k];
  S.duv=du||{};S.nota=nt;S.grupo=gr;S.meusQ={};for(const k in qs||{})S.meusQ[qs[k].tipo]=qs[k];S.rev=rv;
  S.simBanco={};if(s1&&Array.isArray(s1.perguntas))S.simBanco[d+'-b1']=s1.perguntas;if(s2&&Array.isArray(s2.perguntas))S.simBanco[d+'-b2']=s2.perguntas;
  await recebeVivo(vv);
}
async function recebeVivo(v){
  S.vivo=v||null;if(!v||!v.id||S.papel!=='aluno'||S.previa)return;
  for(const r of v.rodada===2?[1,2]:[1]){const k=v.id+'_'+r;if(S.meuVoto[k]==null){try{const x=await S.loja.meuVoto(S.uid,v.id,r);if(x)S.meuVoto[k]=x.v}catch(e){}}}
}
const ultimasAulas=()=>Object.keys(D).map(d=>L.filter(x=>x.d===d&&x.kind==='aula'&&x.date<=hoje()&&dias(x.date)>=-7).at(-1)).filter(Boolean);
async function carregaTurmaMais(){
  const Lj=S.loja,c=p=>p.then(v=>v||{},()=>({}));
  const[pe,ma,du,nt,qs,pf,gr]=await Promise.all([c(Lj.perfis()),c(Lj.todosMateriais()),c(Lj.todasDuvidas()),c(Lj.notas()),c(Lj.questionarios()),c(Lj.todasPrefs()),Promise.all(Object.keys(D).map(d=>Lj.gruposProf(d).catch(()=>null)))]);
  S.perfisP=pe;if(S.papel==='prof')recebePerfil(pe[S.uid]);S.matP=ma;S.duvP=du;S.notasP=nt;S.qP=qs;S.prefsP=pf;Object.keys(D).forEach((d,i)=>S.gruposP[d]=gr[i]);
  await Promise.all([...Object.keys(D).map(lerVivo),...ultimasAulas().map(x=>lerAvaliacoes(x.d,x.id))]);
}
async function lerAvaliacoes(d,aula){try{const o=aula?await S.loja.avaliacoesDe('aula',aula):await S.loja.avaliacoesDe('d',d);L.filter(x=>x.kind==='aula'&&(aula?x.id===aula:x.d===d)).forEach(x=>S.avP[x.id]={});for(const k in o){const v=o[k];(S.avP[v.aula]=S.avP[v.aula]||{})[v.uid]=v}}catch(e){}}
async function lerAberturas(d,aula){try{const o=aula!=null?await S.loja.aberturasDe('aula',aula):await S.loja.aberturasDe('d',d);Object.entries(S.matP).filter(([,m])=>m.d===d&&(aula==null||(m.aula||'')===aula)).forEach(([id])=>S.abP[id]={});for(const k in o){const v=o[k];(S.abP[v.mat]=S.abP[v.mat]||{})[v.uid]=v}}catch(e){}}
async function lerVivo(d){
  try{S.vivoP[d]=await S.loja.vivo(d)}catch(e){}
  const v=S.vivoP[d];if(!v||!v.id)return;
  try{const c=await S.loja.vivoCerta(d);S.vivoCerta[d]=c&&c.pid===v.id?c.correta:null}catch(e){}
  await lerVotos(d);
}
async function lerVotos(d){const v=S.vivoP[d];if(!v||!v.id)return;try{const o=await S.loja.votos(v.id),r={1:{},2:{}};for(const k in o){const x=o[k];(r[x.rodada]=r[x.rodada]||{})[x.uid]=x.v}S.votosP[v.id]=r}catch(e){}}
async function aoAbrirAulaProf(id){const x=AI[id];if(!x||S.previa)return;await Promise.all([lerAberturas(x.d,id),lerAvaliacoes(x.d,id),lerVivo(x.d),S.demo?0:S.loja.todasRespostas().then(r=>S.resp=r||{},()=>{}),S.demo?0:S.loja.presencas().then(p=>{S.pres=p||{}},()=>{})])}
async function precisaDisc(k,sec){
  if(sec==='materiais')await lerAberturas(k,null);
  if(sec==='avaliar'){await lerAvaliacoes(k);try{S.qP=await S.loja.questionarios()||{}}catch(e){}}
  if(sec==='painel'){if(!S.demo)await recarregaProf();await Promise.all([lerAberturas(k,null),lerAvaliacoes(k),S.loja.revisoes().then(v=>S.revP=v||{},()=>{S.revP={}})])}
}

/* notificações: respeitam a escolha do aluno e o limite de um lembrete por dia */
async function filtraEnvio(uids,msg){
  const cat=catDe(msg);let pf=S.prefsP||{};
  try{pf=await S.loja.todasPrefs()||{};S.prefsP=pf}catch(e){}
  let lista=uids.filter(u=>!(pf[u]&&pf[u].tipos&&pf[u].tipos[cat]===false));const foraPref=uids.length-lista.length;let foraCota=0;
  if(cat==='lembretes'){const lem=await S.loja.lembretes().catch(()=>({})),t=hoje(),ok=lista.filter(u=>lem[u]!==t);foraCota=lista.length-ok.length;lista=ok}
  return{lista,foraPref,foraCota,cat};
}

/* ─── aluno: início ─── */
function vCardVivo(soAula){
  const v=S.vivo;if(!v||!v.id||Date.now()-ms(v.quando)>3*36e5)return '';if(soAula&&v.aula!==soAula)return '';
  const meu=S.meuVoto[v.id+'_'+v.rodada];
  let h=`<div class="card vivo alerta" id="vivo"><div class="chip" style="color:var(--teal)">Pergunta ao vivo${v.rodada===2?' · 2ª rodada':''}</div><h3 style="margin:4px 0 8px">${esc(v.q)}</h3>`;
  if(v.mostrar&&Number.isInteger(v.correta)){const m1=S.meuVoto[v.id+'_1'],m2=S.meuVoto[v.id+'_2'],fim=m2!=null?m2:m1;
   h+=v.o.map((o,j)=>`<div class="op ${j===v.correta?'ok':j===fim?'er':''}"><i>${letra(j)}</i><span>${esc(o)}</span></div>`).join('')+`<p class="ex" style="margin-top:6px"><b>Resposta: ${letra(v.correta)}.</b>${m1!=null?' Você votou '+letra(m1)+(m2!=null&&m2!==m1?' e depois '+letra(m2):'')+'.':''}</p>`}
  else if(v.aberta&&meu==null)h+=(S.previa?'<p class="ex">Na prévia, o voto fica desligado.</p>':'')+v.o.map((o,j)=>`<button class="op" ${S.previa?'disabled':`data-act="votar" data-v="${j}"`}><i>${letra(j)}</i><span>${esc(o)}</span></button>`).join('')+(v.rodada===2?'<p class="ex">Discuta com o colega ao lado e vote de novo.</p>':'');
  else if(v.aberta)h+=`<p class="peq">Voto registrado: <b>${letra(meu)}</b>. Aguarde o professor.</p>`;
  else h+='<p class="peq mut">Votação encerrada. Aguarde o professor.</p>';
  return h+'</div>';
}
function vEstaSemana(soAula,soProva){
  const d=S.disc,t=hoje(),fim=somaDias(t,7),ag=[];
  L.filter(x=>x.d===d&&x.date>=t&&x.date<=fim&&x.kind!=='feriado'&&x.id!==soAula&&x.id!==soProva).forEach(x=>ag.push({dt:x.date,tx:x.kind==='prova'?esc(x.title):'Aula '+x.n+': '+esc(x.title),act:x.kind==='aula'?`data-act="abrir" data-a="${x.id}"`:'',oc:x.kind==='prova'}));
  tarefasDe(S.mural).filter(x=>!x.encerrada&&x.prazo&&x.prazo>=t&&x.prazo<=fim).forEach(x=>ag.push({dt:x.prazo,tx:'Prazo: '+esc(x.titulo)+(S.minhasEnt[x.id]?' · entregue ✓':''),act:`data-act="tarefa" data-t="${x.id}"`}));
  Object.values(S.mats).forEach(m=>{if(m.libera>Date.now()){const dl=iso(new Date(m.libera));if(dl<=fim)ag.push({dt:dl,tx:'Libera: '+esc(m.titulo),act:'data-act="tab" data-t="estudar"'})}});
  ag.sort((a,b)=>a.dt.localeCompare(b.dt));
  const fz=[],nm=Object.entries(S.mats).filter(([id,m])=>!S.aber[id]&&!(m.libera>Date.now())&&Date.now()-ms(m.quando)<10*864e5).length;
  const lin=(act,ic,tt,sb)=>`<button class="row" ${act}><div class="dt" style="color:var(--teal)">${ic.replace('<svg','<svg width="24" height="24"')}</div><div><div class="tt">${tt}</div><div class="sb">${sb}</div></div><div class="ic">›</div></button>`;
  if(nm)fz.push(lin('data-act="tab" data-t="estudar"',I.livro,nm+(nm>1?' materiais novos':' material novo'),'Listas, prompts e leituras'));
  const qz=L.find(x=>x.d===d&&x.quiz&&(S.cfg[x.id]||{}).quizAberto&&!S.minhas[x.id]);
  if(qz)fz.push(lin(`data-act="abrir" data-a="${qz.id}"`,I.quiz,'Quiz da Aula '+qz.n+' aberto','Três perguntas'));
  if(!ag.length&&!fz.length)return '';
  return `<div class="card"><div class="chip">Também esta semana</div>${ag.map(a=>{const dd=pd(a.dt);return `<button class="row" ${a.act||'disabled'}><div class="dt" style="font-size:17px${a.oc?';color:var(--ocre)':''}">${dd.getDate()} ${M[dd.getMonth()]}<small>${Ws[dd.getDay()]}</small></div><div><div class="tt"${a.oc?' style="color:var(--ocre)"':''}>${a.tx}</div><div class="sb">${quando(a.dt)}</div></div><div class="ic">${a.act?'›':''}</div></button>`}).join('')}${fz.join('')}</div>`;
}
const aulaParaAvaliar=()=>{const t=hoje();return L.filter(x=>x.d===S.disc&&x.kind==='aula'&&x.date<=t&&dias(x.date)>=-3&&!(S.cfg[x.id]||{}).minutoOff&&!S.minhasAv[x.id]).at(-1)};
function vCardsAluno(){
  let h='';const qs=(S.mural.questionarios||{});
  Object.keys(QT).forEach(t=>{if(qs[t]&&qs[t].aberto&&!S.meusQ[t])h+=`<button class="card alerta" data-act="questionario" data-t="${t}"><div class="chip" style="color:var(--teal)">${QT[t].nome}</div><h3>${QT[t].chamada}</h3><div class="mut peq">${QT[t].tempo} · não vale nota · o professor vê as respostas sem o seu nome</div></button>`});
  const x=aulaParaAvaliar();if(x&&!S.previa)h+=`<button class="card" style="text-align:left;width:100%" data-act="avaliaraula" data-a="${x.id}"><div class="chip" style="color:var(--teal)">Avaliação de 1 minuto</div><h3 style="margin-top:2px">Como foi a Aula ${x.n}?</h3><div class="mut peq">${esc(x.title)} · três toques</div></button>`;
  h+=vCardRevisao(false);
  const g=S.grupo;if(g&&g.nome)h+=`<div class="card"><div class="chip">Seu grupo</div><h3 style="margin:2px 0 4px">${esc(g.nome)}${g.tema?' · '+esc(g.tema):''}</h3><p class="peq">${(g.membros||[]).map(esc).join(', ')}</p></div>`;
  return h;
}
const revDisponivel=()=>L.some(x=>x.d===S.disc&&x.quiz&&x.date<=hoje()&&(S.minhas[x.id]||(S.cfg[x.id]||{}).revisao||S.previa&&S.quizzes[x.id]));
function vCardRevisao(grande){
  if(!revDisponivel())return grande?`<div class="card"><div class="chip" style="color:var(--teal)">Revisão do dia</div><p class="peq mut" style="margin-top:4px">Aparece depois do primeiro quiz de saída: todo dia, três perguntas das aulas anteriores, com a explicação.</p></div>`:'';
  const ds=(S.rev&&S.rev.dias)||{},feita=ds[hoje()],sem=Object.keys(ds).filter(k=>k>=somaDias(hoje(),-6)).length;
  if(feita&&!grande)return '';
  return `<div class="card"><div class="chip" style="color:var(--teal)">Revisão do dia</div>${feita?`<h3 style="margin:2px 0 4px">Feita hoje ✓</h3><p class="mut peq">Amanhã tem mais três.${sem>1?' Você revisou em '+sem+' dos últimos 7 dias.':''}</p><button class="btn lin" style="margin-top:8px" data-act="revisao">Fazer mais três</button>`:`<h3 style="margin:2px 0 4px">Três perguntas das aulas anteriores</h3><p class="mut peq">Cerca de 2 minutos. Responder de memória fixa mais do que reler.${sem?' Você revisou em '+sem+' dos últimos 7 dias.':''}</p><button class="btn pri" style="margin-top:8px" data-act="revisao">Começar</button>`}</div>`;
}

/* ─── aluno: estudar ─── */
const ap1De=d=>(L.find(x=>x.d===d&&x.kind==='prova'&&/AP1/.test(x.title))||{}).date||'9999';
const blocoDe=x=>x.date<ap1De(x.d)?'b1':'b2';
const BLOCOS={b1:'Bloco 1 · até a AP1',b2:'Bloco 2 · até a AP2'};
function vEstudar(){
  const d=S.disc,pv=L.find(x=>x.d===d&&x.kind==='prova'&&!x.op&&x.date>=hoje());
  let h=`<div><h1>Estudar</h1></div>`;
  if(pv)h+=vCardProva(pv,true);
  h+=vCardRevisao(true)+vCardsSimulado()+vCardCartoes();
  h+=`<div class="duas"><button class="btn" data-act="glossario">${I.livro}Glossário</button><button class="btn" data-act="caderno">${I.lapis}Meu caderno</button></div>`;
  h+=vBiblioteca();
  if(pilulasDe(d).length)h+=`<div class="sec"><h2>Pílulas</h2><p class="mut peq">O essencial de cada aula em 2 a 3 minutos, com a voz do professor. Deslize para passar à próxima.</p><div class="pgrade">${pilulasDe(d).map(id=>`<div>${capaP(id)}<div style="font-weight:600;font-size:15px;line-height:1.3;margin-top:6px">${AI[id].n}. ${esc(AI[id].title)}</div></div>`).join('')}</div></div>`;
  return h+'<div style="height:16px"></div>';
}
function vCardsSimulado(){
  const d=S.disc,t=hoje();
  return Object.keys(BLOCOS).map(b=>{
   const aulas=L.filter(x=>x.d===d&&x.quiz&&blocoDe(x)===b&&x.date<=t&&(S.minhas[x.id]||(S.cfg[x.id]||{}).revisao||S.previa&&S.quizzes[x.id]));
   const extra=(S.simBanco[d+'-'+b]||[]).length;if(!aulas.length&&!extra)return '';
   const ult=((S.rev&&S.rev.simulados)||[]).filter(s=>s.b===b).at(-1);
   return `<div class="card"><div class="chip" style="color:var(--teal)">Simulado · ${BLOCOS[b]}</div><p class="peq" style="margin:4px 0 8px">Até 10 questões das aulas do bloco, em ordem aleatória. A correção sai no fim, com a explicação de cada uma.${ult?' Último: '+ult.ac+' de '+ult.n+'.':''}</p><button class="btn pri" data-act="simulado" data-b="${b}">Fazer o simulado</button></div>`}).join('');
}
function vBiblioteca(){
  const its=Object.entries(S.mats).map(([id,m])=>Object.assign({id},m));
  if(!its.length)return `<div class="sec"><h2>Materiais</h2>${vazio('Nenhum material ainda','Listas, gabaritos, prompts e leituras aparecem aqui quando o professor publicar.')}</div>`;
  const tipos=[...new Set(its.map(m=>m.tipo))],f=tipos.includes(S.fmat)?S.fmat:'todos';
  const ord=(a,b)=>((a.aula&&AI[a.aula]?AI[a.aula].date:'0')).localeCompare(b.aula&&AI[b.aula]?AI[b.aula].date:'0')||ms(a.quando)-ms(b.quando);
  return `<div class="sec" id="materiais"><h2>Materiais</h2>${tipos.length>1?`<div class="seg">${[['todos','Todos'],...tipos.map(t=>[t,TMAT[t]||t])].map(([k,v])=>`<button data-act="fmat" data-f="${k}" class="${f===k?'on':''}">${esc(v)}</button>`).join('')}</div>`:''}${its.filter(m=>f==='todos'||m.tipo===f).sort(ord).map(m=>cartaoMaterial(m.id,m,true)).join('')}</div>`;
}
function cartaoMaterial(id,m,comAula){
  const ab=S.aber[id],bloq=m.libera>Date.now(),novo=!ab&&!bloq&&Date.now()-ms(m.quando)<10*864e5,a=m.aula&&AI[m.aula],cx=m.protegido?S.conteudos[id]:m,nome=m.tipo==='prompt'?'o prompt':'o texto';
  let ac='';
  if(bloq)ac=`<div class="mut peq">Libera ${dataHora(m.libera)}.</div>`;
  else if(m.protegido&&!cx)ac=`<span class="mut peq" data-conteudo="${id}">Abrindo…</span>`;
  else{if(ehUrl(cx.link))ac+=`<a class="btn pri" href="${esc(cx.link)}" target="_blank" rel="noopener" data-abre="${id}">Abrir</a>`;
   if(cx.texto)ac+=`<button class="btn${ehUrl(cx.link)?'':' pri'}" data-act="copiar" data-id="${id}">Copiar ${nome}</button>`;
   if(!ehUrl(cx.link)&&!cx.texto)ac+='<span class="mut peq">Material sem conteúdo disponível.</span>'}
  if(!bloq&&FAZ.includes(m.tipo)&&!S.previa)ac+=`<button class="btn lin" data-act="jafiz" data-id="${id}" data-v="${ab&&ab.feito?'':'1'}">${ab&&ab.feito?'Feito ✓':'Marcar como feito'}</button>`;
  return `<div class="card mat"><div class="chip"><span class="tag${['gabarito','prova'].includes(m.tipo)?' oc':''}">${esc(TMAT[m.tipo]||'Material')}</span>${novo?'<b style="color:var(--ocre)">Novo</b>':''}${comAula&&a?'<span>Aula '+a.n+'</span>':''}</div><h3>${esc(m.titulo)}</h3>${m.desc?`<p class="peq mut" style="white-space:pre-line;overflow-wrap:anywhere">${linkar(m.desc)}</p>`:''}${!bloq&&cx&&cx.texto?`<details data-abre="${id}"><summary>Ver ${nome}</summary><pre class="prompt">${esc(cx.texto)}</pre></details>`:''}<div class="btns">${ac}</div></div>`;
}
function vMateriaisAula(x){const its=Object.entries(S.mats).filter(([,m])=>m.aula===x.id).sort((a,b)=>ms(a[1].quando)-ms(b[1].quando));return its.length?`<div class="sec"><h2>Materiais da aula</h2>${its.map(([id,m])=>cartaoMaterial(id,m,false)).join('')}</div>`:''}
function transcricao(id){if(!visivel(id)||!Array.isArray(PL[id].cenas))return '';return `<details><summary>Ler a transcrição da pílula</summary><div class="roteiro">${PL[id].cenas.map(c=>`<p>${c.tit?`<b>${esc(c.tit)}</b><br>`:''}${esc(c.fala||'')}</p>`).join('')}</div></details>`}
function vMinutoAluno(x){
  if(x.date>hoje()||(S.cfg[x.id]||{}).minutoOff)return '';
  const feito=S.minhasAv[x.id],v=S.min[x.id];
  if(feito&&!v)return `<div class="sec" id="minuto"><h2>Avaliação de 1 minuto</h2><div class="card ok">${I.ok}<div><b>Obrigado pela avaliação.</b><div class="mut peq">O professor vê as respostas sem o seu nome.</div></div></div><button class="lk" data-act="mudarmin" data-a="${x.id}">Mudar a resposta</button></div>`;
  const st=v||{};
  return `<div class="sec" id="minuto"><h2>Avaliação de 1 minuto</h2><div class="card"><p class="peq mut">Três toques. O professor vê as respostas sem o seu nome e usa para ajustar a próxima aula.</p>
   <div class="qit" data-qit="m-nota"><div class="t">Quanto você entendeu desta aula?</div><div class="lik c5">${[1,2,3,4,5].map(n=>`<button data-act="minv" data-a="${x.id}" data-k="nota" data-v="${n}" class="${st.nota===n?'on':''}" aria-label="${n} de 5">${n}</button>`).join('')}</div><div class="ancora"><span>Quase nada</span><span>Tudo</span></div></div>
   <div class="qit" data-qit="m-ritmo"><div class="t">O ritmo foi:</div><div class="seg" style="margin-top:6px">${[['lento','Lento'],['bom','Bom'],['rapido','Rápido']].map(([k,lb])=>`<button data-act="minv" data-a="${x.id}" data-k="ritmo" data-v="${k}" class="${st.ritmo===k?'on':''}">${lb}</button>`).join('')}</div></div>
   <div class="campo" style="margin-top:10px"><label for="mc-${x.id}">O que ainda ficou confuso? (opcional)</label><textarea id="mc-${x.id}" rows="2" maxlength="600">${esc(st.confuso||'')}</textarea></div>
   ${S.previa?'<p class="mut peq" style="margin-top:8px">Na prévia, o envio fica desligado.</p>':`<button class="btn pri" style="margin-top:10px" data-act="enviarmin" data-a="${x.id}">Enviar</button>`}</div></div>`;
}

/* ─── aluno: dúvidas da turma ─── */
function vDuvidasAluno(){
  const ds=Object.entries(S.duv).map(([id,v])=>Object.assign({id},v)),eu=S.uid;
  const ab=ds.filter(x=>!x.resposta).sort((a,b)=>(b.mesmo||[]).length-(a.mesmo||[]).length||ms(b.quando)-ms(a.quando));
  const rs=ds.filter(x=>x.resposta).sort((a,b)=>(b.fixada?1:0)-(a.fixada?1:0)||ms(b.respondidaEm)-ms(a.respondidaEm));
  const aulas=L.filter(x=>x.d===S.disc&&x.kind==='aula'&&x.date<=somaDias(hoje(),7));
  let h=`<p class="mut peq">Pergunte aqui o que pode ajudar a turma toda. Os colegas veem a dúvida sem o seu nome; o professor vê quem perguntou. Assunto pessoal vai na aba Professor.</p>`;
  if(!S.previa)h+=`<div class="campo"><label for="dq">Sua dúvida</label><textarea id="dq" rows="3" maxlength="1000">${esc(S.f.dq||'')}</textarea></div><div class="campo"><label for="da">Sobre</label><select id="da"><option value="">A disciplina em geral</option>${aulas.map(x=>`<option value="${x.id}" ${S.f.da===x.id?'selected':''}>Aula ${x.n}: ${esc(x.title)}</option>`).join('')}</select></div><button class="btn pri" data-act="enviarduvida">Enviar a dúvida</button>`;
  const cart=x=>{const meu=x.uid===eu,n=(x.mesmo||[]).length,tb=(x.mesmo||[]).includes(eu),a=x.aula&&AI[x.aula];
   return `<div class="card duv"><div class="chip">${a?'Aula '+a.n+' · ':''}${x.quando?new Date(ms(x.quando)).toLocaleDateString('pt-BR',{day:'numeric',month:'short'}):'agora'}${meu?' · <b style="color:var(--teal)">sua</b>':''}${x.fixada?' · fixada':''}</div><p style="white-space:pre-line;overflow-wrap:anywhere">${esc(x.texto)}</p>${x.resposta?`<div class="resp"><div class="chip" style="color:var(--teal)">Resposta do professor</div><p class="peq" style="white-space:pre-line;overflow-wrap:anywhere">${linkar(x.resposta)}</p></div>`:''}<div class="btns" style="align-items:center">${n?`<span class="peq mut">${n} colega${n>1?'s têm':' tem'} a mesma dúvida</span>`:''}${!meu&&!x.resposta&&!S.previa?`<button class="btn${tb?' pri':''}" style="min-height:38px;font-size:14px" data-act="mesmo" data-id="${x.id}">${tb?'Também tenho ✓':'Também tenho essa dúvida'}</button>`:''}${meu&&!x.resposta?`<button class="btn err" style="min-height:38px;font-size:14px" data-act="apagarduvida" data-id="${x.id}">${S.f.apaga===x.id?'Toque de novo':'Apagar'}</button>`:''}</div></div>`};
  if(ab.length)h+=`<h2>Sem resposta ainda</h2>${ab.map(cart).join('')}`;
  if(rs.length)h+=`<h2>Respondidas</h2>${rs.map(cart).join('')}`;
  if(!ds.length)h+=vazio('Nenhuma dúvida ainda','Quem perguntar primeiro ajuda a turma toda.');
  return h;
}
const duvNovas=()=>Object.values(S.duv).filter(x=>x.uid===S.uid&&x.resposta&&ms(x.respondidaEm)>(+S.leit.duvidas||0)).length;

/* ─── aluno: agenda, notificações e privacidade ─── */
function vAgendaMais(){
  return `<div class="card"><h3>No calendário do celular</h3><p class="peq mut" style="margin:4px 0 10px">Aulas, provas e prazos, com lembrete na véspera às 18h. Baixe de novo quando o professor criar tarefas.</p><button class="btn" data-act="ics">${I.cal.replace('<svg','<svg width="20" height="20"')}Baixar o calendário</button></div>
  <button class="row" data-act="ajustes"><div class="dt" style="color:var(--teal)">${I.ajuste.replace('<svg','<svg width="24" height="24"')}</div><div><div class="tt">Conta e ajustes</div><div class="sb">Conta, foto, aparência, alertas e privacidade</div></div><div class="ic">›</div></button>`;
}
function icsDe(d){
  const ex=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
  const enc=new TextEncoder(),dobra=l=>{const ps=[];let cur='',n=0,lim=75;for(const ch of l){const b=enc.encode(ch).length;if(n+b>lim){ps.push(cur);cur='';n=0;lim=74}cur+=ch;n+=b}ps.push(cur);return ps.join('\r\n ')};
  const st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  /* o dia inteiro começa à meia-noite: 6 horas antes são 18h da véspera; 6 dias e 6 horas antes, 18h de uma semana antes */
  const al=(tit,gat)=>gat.flatMap(g=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+ex(tit),'TRIGGER:'+g,'END:VALARM']);
  const ev=(uid,data,tit,desc,gat)=>['BEGIN:VEVENT','UID:'+uid+'@ibmec-fagner','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+data.replace(/-/g,''),'DTEND;VALUE=DATE:'+somaDias(data,1).replace(/-/g,''),'SUMMARY:'+ex(tit),...(desc?['DESCRIPTION:'+ex(desc)]:[]),'TRANSP:TRANSPARENT',...al(tit,gat),'END:VEVENT'];
  const ls=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//IBMEC Prof. Fagner Dias//App//PT','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+ex(D[d].nome+' · IBMEC 2027.1')];
  L.filter(x=>x.d===d&&x.kind!=='feriado').forEach(x=>ls.push(...ev(x.id,x.date,x.kind==='aula'?D[d].curto+' · Aula '+x.n+': '+x.title:x.title,x.kind==='aula'&&x.q?x.q:'',x.kind==='prova'?['-P6DT6H','-PT6H']:['-PT6H'])));
  tarefasDe(S.mural||{}).filter(t=>t.prazo&&!t.encerrada).forEach(t=>ls.push(...ev('t-'+t.id,t.prazo,'Prazo · '+t.titulo,D[d].curto,['-P2DT6H','-PT6H'])));
  ls.push('END:VCALENDAR');return ls.map(dobra).join('\r\n')+'\r\n';
}
function vPrivacidade(){
  const sec=(t,p)=>`<div class="sec"><h2>${t}</h2><p class="peq">${p}</p></div>`;
  return `<button class="lk voltar" data-act="voltapriv">← Voltar</button><div><h1>Como seus dados são usados</h1><p class="mut peq" style="margin-top:4px">App das disciplinas do Prof. Fagner Dias no IBMEC-DF, semestre 2027.1.</p></div>`+
  sec('Quem cuida','O professor Fagner Dias, responsável pelas disciplinas Análise Multivariada, Econometria I e Métodos Preditivos.')+
  sec('O que o app guarda','Nome, matrícula, e-mail da conta Google e disciplina; presenças; respostas dos quizzes, da revisão do dia e dos simulados; entregas e arquivos; mensagens e dúvidas; avaliações das aulas e respostas aos questionários; o que você abriu no app (pílulas e materiais); o seu caderno (anotações, estrelas, cartões e como você avalia o próprio estudo); os problemas que você relatar e as falhas do app no seu aparelho; o aparelho, se você ligar os alertas; e as notas que o professor publicar. A foto e o apelido só entram se você colocar.')+
  sec('Para quê','Organizar a disciplina, fazer a chamada, calcular a parte da AC que vem dos quizzes, falar com você e melhorar as aulas. Os lembretes automáticos usam a agenda, os prazos e a última vez que você abriu o app. O e-mail só entra se você marcar essa opção em Ajustes.')+
  sec('Quem vê','Só o professor. Isso vale também para a foto e o apelido. O caderno é a exceção: o app não mostra as suas anotações a ele. Os colegas não veem os seus dados. Nas dúvidas da turma, eles leem a pergunta sem o seu nome. Se o professor formar grupos pelo app, cada aluno vê o nome dos colegas do próprio grupo. Nas avaliações das aulas e nos questionários, o professor vê as respostas sem o seu nome.')+
  sec('Onde fica','No Firebase, um serviço do Google, com regras de acesso que só deixam cada aluno ler o que é dele e o que é da própria turma.')+
  sec('Por quanto tempo','Até o fim do semestre, depois do prazo de revisão das notas. Depois disso, o professor apaga os dados do app. O registro oficial de notas e faltas é o do SIA.')+
  sec('Seus direitos','Você baixa uma cópia dos seus dados em Conta › Dados e privacidade, e ali também pede a correção ou a exclusão. Se preferir, escreva ao professor na conversa do app ou fale com ele na aula.')+
  sec('Pesquisa','As avaliações das aulas e os questionários não valem nota. As respostas só entram em pesquisa acadêmica com a sua autorização, pedida no próprio questionário, e com o projeto aprovado por um comitê de ética em pesquisa.')+'<div style="height:16px"></div>';
}

/* ─── aluno: revisão do dia e simulado ─── */
const INTERV=[0,1,3,7,14,30];
async function poolDe(d,b){
  const t=hoje(),aulas=L.filter(x=>x.d===d&&x.quiz&&x.date<=t&&(!b||blocoDe(x)===b)&&(S.minhas[x.id]||(S.cfg[x.id]||{}).revisao||S.previa&&S.quizzes[x.id])),out=[];
  await Promise.all(aulas.map(async x=>{const Q=await quizDe(x.id);if(!Q)return;
   const gs=await Promise.all(Q.map((q,i)=>{const k=x.id+'_'+i;if(S.gabs[k])return S.gabs[k];if(Number.isInteger(q.c))return S.gabs[k]={c:q.c,e:q.e||''};return S.loja.gabarito(x.id,i).then(g=>g?S.gabs[k]=g:null,()=>null)}));
   Q.forEach((q,i)=>{if(gs[i]&&Number.isInteger(gs[i].c))out.push({k:x.id+'_'+i,aula:x.id,i,q:q.q,o:q.o,c:gs[i].c,e:gs[i].e||''})})}));
  if(b)(S.simBanco[d+'-'+b]||[]).forEach((q,i)=>{if(Number.isInteger(q.c)&&Array.isArray(q.o))out.push({k:d+'-'+b+'_'+i,aula:'',i,q:q.q,o:q.o,c:q.c,e:q.e||''})});
  return out.sort((a,b2)=>a.k.localeCompare(b2.k));
}
function escolheRevisao(pool,rev){
  const t=hoje(),cx=(rev&&rev.caixas)||{},errou=p=>{const r=(S.minhas[p.aula]||{}).resp;return Array.isArray(r)&&r[p.i]!=null&&r[p.i]!==p.c};
  const it=pool.map(p=>Object.assign({},p,{cx:cx[p.k]||null}));
  const devidas=it.filter(p=>p.cx&&p.cx.p<=t).sort((a,b)=>a.cx.c-b.cx.c||a.cx.p.localeCompare(b.cx.p));
  const novas=embaralha(it.filter(p=>!p.cx)).sort((a,b)=>(errou(b)?1:0)-(errou(a)?1:0));
  const resto=it.filter(p=>p.cx&&p.cx.p>t).sort((a,b)=>a.cx.p.localeCompare(b.cx.p));
  return[...devidas,...novas,...resto].slice(0,3);
}
function vRevisao(){
  const R=S.revAtual,volta=`<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button>`;
  if(!R)return volta+'<p class="mut">Separando as perguntas…</p>';
  if(!R.itens.length)return volta+vazio('Nada para revisar agora','A revisão usa as perguntas dos quizzes que você já fez. Volte depois do próximo quiz.');
  const i=R.pos;
  if(i>=R.itens.length){const ac=R.resp.filter((r,j)=>r===R.itens[j].c).length;return volta+`<div class="card fimquiz">${ac===R.itens.length?`<img src="${IMG.comemorando}" alt="Prof. Fagner comemorando">`:''}<div><div class="nota">${ac} de ${R.itens.length}</div><p class="mut peq">Revisão feita. As que você errou voltam amanhã; as que acertou voltam daqui a alguns dias.</p></div></div><button class="btn" data-act="tab" data-t="estudar">Voltar</button>`}
  const it=R.itens[i],r=R.resp[i],a=AI[it.aula];
  return volta+`<div><h1>Revisão do dia</h1><p class="mut peq">${i+1} de ${R.itens.length}${a?` · Aula ${a.n}: ${esc(a.title)}`:''}</p></div>
  <div class="qz"><div class="q">${esc(it.q)}</div>${it.o.map((o,j)=>{const cl=r==null?'':j===it.c?'ok':j===r?'er':'';return `<button class="op ${cl}" ${r==null?`data-act="rresp" data-j="${j}"`:'disabled'}><i>${letra(j)}</i><span>${esc(o)}</span></button>`}).join('')}${r!=null?`<p class="ex"><b>${r===it.c?'Isso.':'Não foi essa.'}</b> ${esc(it.e)}</p>`:''}</div>
  ${r!=null?`<button class="btn pri" data-act="rprox">${i+1<R.itens.length?'Próxima':'Terminar'}</button>`:''}`;
}
function vSimulado(){
  const s=S.simul,volta=`<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button>`;
  if(!s)return volta+'<p class="mut">Montando o simulado…</p>';
  if(!s.itens.length)return volta+vazio('Sem questões ainda','O simulado usa as perguntas dos quizzes que você já fez neste bloco.');
  if(s.fim){const ac=s.itens.filter((it,i)=>s.resp[i]===it.c).length;
   return volta+`<div><div class="chip">Simulado · ${BLOCOS[s.b]}</div><h1 style="margin-top:4px">${ac} de ${s.itens.length}</h1><p class="mut peq">Veja cada questão com a resposta e a explicação.</p></div>`+s.itens.map((it,i)=>{const r=s.resp[i],a=AI[it.aula];return `<div class="qz"><div class="chip">${a?'Aula '+a.n:'Banco do simulado'}</div><div class="q">${i+1}. ${esc(it.q)}</div>${it.o.map((o,j)=>`<div class="op ${j===it.c?'ok':j===r?'er':''}"><i>${letra(j)}</i><span>${esc(o)}</span></div>`).join('')}<p class="ex"><b>${r===it.c?'Acertou.':r==null?'Sem resposta.':'Errou.'}</b> ${esc(it.e)}</p></div>`}).join('')+`<button class="btn" data-act="tab" data-t="estudar">Voltar</button><div style="height:16px"></div>`}
  const i=s.pos,it=s.itens[i],r=s.resp[i],a=AI[it.aula];
  return volta+`<div><h1>Simulado</h1><p class="mut peq">${i+1} de ${s.itens.length}${a?` · Aula ${a.n}: ${esc(a.title)}`:''}</p></div><div class="qz"><div class="q">${esc(it.q)}</div>${it.o.map((o,j)=>`<button class="op${r===j?' sel':''}" data-act="sresp" data-j="${j}"><i>${letra(j)}</i><span>${esc(o)}</span></button>`).join('')}</div><button class="btn pri" data-act="sprox" ${r==null?'disabled':''}>${i+1<s.itens.length?'Próxima':'Ver o resultado'}</button>`;
}

/* ─── aluno: minhas notas ─── */
const AC_DE=d=>d==='eco'?[['Q','Quizzes de saída',5],['SEM','Seminário de VI',15]]:[['Q','Quizzes de saída',5],['E1','E1 · estrutura do artigo',5],['E2','E2 · artigo e submissão',10]];
const MAX_NOTA={AP1:10,AP2:10,AS:10,Q:5,E1:5,E2:10,SEM:15,final:100};
function calcFinal(n,d){const it=AC_DE(d),temAC=it.some(([k])=>n[k]!=null),ac=it.reduce((s,[k])=>s+(+n[k]||0),0);let a1=n.AP1,a2=n.AP2;const as_=n.AS;
  if(as_!=null&&a1!=null&&a2!=null){if(a1<=a2){if(as_>a1)a1=as_}else if(as_>a2)a2=as_}
  return{ac,temAC,a1,a2,final:a1!=null&&a2!=null?ac+4*a1+4*a2:null}}
function textoSim(ac,a1){const pr=(70-ac-4*a1)/4;return pr<=0?'Com esses valores, você chega a 70 com qualquer nota na AP2.':pr>10?`Precisaria de ${dec(pr)} na AP2, mais que 10. A AS pode entrar no lugar da menor AP.`:`Você precisa de <b>${dec(pr)}</b> na AP2 para chegar a 70.`}
function vNotas(){
  const d=S.disc,n=S.nota||{},c=calcFinal(n,d),volta=`<button class="lk voltar" data-act="tab" data-t="inicio">← Início</button>`;
  if(!S.nota)return volta+vazio('Nenhuma nota publicada ainda','As notas aparecem aqui quando o professor publicar.');
  const lin=(nome,v,max,ob)=>`<tr><td>${nome}${ob?`<div class="mut" style="font-size:12px">${ob}</div>`:''}</td><td class="n"><b>${v==null?'–':dec(v)}</b> <span class="mut">/ ${max}</span></td></tr>`;
  let h=volta+`<div><h1>Minhas notas</h1><p class="mut peq" style="margin-top:4px">${esc(D[d].nome)}. Só você e o professor veem. A nota oficial é a do SIA.</p></div>
  <table><tbody>${lin('AP1',n.AP1,10,'peso 4 · até 40 pontos')}${lin('AP2',n.AP2,10,'peso 4 · até 40 pontos')}${AC_DE(d).map(([k,nm,mx])=>lin(nm,n[k],mx,'AC')).join('')}${n.AS!=null?lin('AS',n.AS,10,'entra no lugar da menor AP, se for maior'):''}</tbody></table>
  <div class="card"><div class="chip">AC até agora</div><div class="nota">${dec(c.ac)} <span class="mut" style="font-size:18px">de 20</span></div></div>`;
  if(n.final!=null)h+=`<div class="card"><div class="chip">Nota final lançada</div><div class="nota">${dec(n.final)}</div><p class="mut peq">De 0 a 100. Aprovação a partir de 70.</p></div>`;
  else if(c.final!=null)h+=`<div class="card"><div class="chip">Nota final pelas notas acima</div><div class="nota">${dec(c.final)}</div><p class="mut peq">AC + 4 × AP1 + 4 × AP2, de 0 a 100. Aprovação a partir de 70.</p></div>`;
  else{const ac=c.temAC?c.ac:14,a1=n.AP1!=null?n.AP1:7;
   h+=`<div class="card sim"><div class="chip" style="color:var(--teal)">Simulação</div><p class="peq mut" style="margin:4px 0 8px">Mexa nos valores para ver quanto falta para 70. É só uma conta: vale a nota lançada.</p>
   <div class="campo"><label>AC esperada: <b data-simv="ac">${dec(ac)}</b> de 20</label><input type="range" min="0" max="20" step="0.5" value="${ac}" data-sim="ac"></div>
   ${n.AP1==null?`<div class="campo"><label>AP1 esperada: <b data-simv="a1">${dec(a1)}</b> de 10</label><input type="range" min="0" max="10" step="0.1" value="${a1}" data-sim="a1"></div>`:`<input type="hidden" data-sim="a1" value="${n.AP1}">`}
   <p class="peq" style="margin-top:8px" data-simres>${textoSim(ac,a1)}</p></div>`}
  return h+'<div style="height:16px"></div>';
}

/* ─── aluno: questionário ─── */
const rascunhoQ=t=>{const m=S.meusQ[t];return{r:Object.assign({},m&&m.r),ab:Object.assign({},m&&m.ab),consente:m&&typeof m.consente==='boolean'?m.consente:null}};
function vQuestionario(t){
  const def=QDEF[t],volta=`<button class="lk voltar" data-act="tab" data-t="inicio">← Início</button>`;if(!def)return volta;
  const st=S.qrsp[t]||(S.qrsp[t]=rascunhoQ(t)),aberto=((S.mural.questionarios||{})[t]||{}).aberto,pq=S.mural.pesquisa;
  let h=volta+`<div><div class="chip">${QT[t].tempo} · não vale nota</div><h1 style="margin-top:4px">${QT[t].nome}</h1><p class="mut peq" style="margin-top:6px">Responda pensando em ${esc(D[S.disc].nome)}. Não há resposta certa. O professor vê as respostas sem o seu nome e usa para melhorar as aulas.${S.meusQ[t]?' Você já respondeu; dá para corrigir enquanto o questionário estiver aberto.':''}</p></div>`;
  if(!aberto&&!S.previa)return h+'<p class="mut">Este questionário está fechado.</p>';
  def.forEach(s=>{h+=`<div class="sec"><h2>${esc(s.titulo)}</h2>${s.intro?`<p class="peq mut">${esc(s.intro)}…</p>`:''}`;
   s.itens.forEach(([id,tx,ops])=>{const v=st.r[id],falta=st.tentou&&v==null&&s.tipo!=='texto';
    if(s.tipo==='texto')h+=`<div class="campo qit"><label for="qa-${id}">${esc(tx)}</label><textarea id="qa-${id}" rows="2" maxlength="1500" data-qa="${id}" data-qt="${t}">${esc(st.ab[id]||'')}</textarea></div>`;
    else if(s.tipo==='escolha')h+=`<div class="qit${falta?' falta':''}" data-qit="${id}"><div class="t">${esc(tx)}</div><div class="escq">${ops.map((o,j)=>`<button data-act="qv" data-t="${t}" data-i="${id}" data-v="${j}" class="${v===j?'on':''}">${esc(o)}</button>`).join('')}</div></div>`;
    else{const n=s.tipo==='lik7'?7:5;h+=`<div class="qit${falta?' falta':''}" data-qit="${id}"><div class="t">${esc(tx)}</div><div class="lik${n===5?' c5':''}">${[...Array(n)].map((_,j)=>`<button data-act="qv" data-t="${t}" data-i="${id}" data-v="${j+1}" class="${v===j+1?'on':''}" aria-label="${j+1}">${j+1}</button>`).join('')}</div><div class="ancora"><span>${s.anc[0]}</span><span>${s.anc[1]}</span></div>${s.tipo==='uso'?`<div class="escq" style="margin-top:4px"><button data-act="qv" data-t="${t}" data-i="${id}" data-v="0" class="${v===0?'on':''}" style="min-height:38px">Não usei</button></div>`:''}</div>`}});
   h+='</div>'});
  if(pq&&pq.ativo)h+=`<div class="sec"><h2>Pesquisa</h2><div class="card"><p class="peq">${esc(pq.titulo||'Pesquisa sobre o ensino nesta disciplina')}. Projeto aprovado pelo Comitê de Ética em Pesquisa${pq.caae?' (CAAE '+esc(pq.caae)+')':''}. Participar é voluntário e não muda a sua nota.${ehUrl(pq.link)?` <a href="${esc(pq.link)}" target="_blank" rel="noopener">Leia o termo de consentimento</a>.`:''}</p><div class="qit${st.tentou&&st.consente==null?' falta':''}" data-qit="__c"><div class="t">Você autoriza que as suas respostas, sem identificação, sejam usadas nesta pesquisa?</div><div class="escq"><button data-act="qc" data-t="${t}" data-v="1" class="${st.consente===true?'on':''}">Sim, autorizo</button><button data-act="qc" data-t="${t}" data-v="0" class="${st.consente===false?'on':''}">Não autorizo</button></div></div></div></div>`;
  return h+(S.previa?'<p class="mut peq">Na prévia, o envio fica desligado.</p>':`<button class="btn pri" data-act="enviarq" data-t="${t}">${S.meusQ[t]?'Atualizar as respostas':'Enviar'}</button>`)+'<div style="height:16px"></div>';
}

/* ─── professor: hoje ─── */
const ritmoTx=av=>{const c={lento:0,bom:0,rapido:0};av.forEach(a=>c[a.ritmo]=(c[a.ritmo]||0)+1);return `${c.bom} bom · ${c.rapido} rápido · ${c.lento} lento`};
function vHojeMais(){
  let h='';
  Object.keys(D).forEach(d=>{const qs=(S.muralP[d]||{}).questionarios||{};Object.keys(QT).forEach(t=>{if(!(qs[t]||{}).aberto)return;const al=alunosDe(d),r=al.filter(u=>S.qP[u+'_'+t]).length;
   h+=`<div class="card"><div class="chip">${dot(d)}${QT[t].nome} · ${D[d].curto}</div><h3 style="margin:2px 0 8px">${r} de ${al.length} ${r===1?'respondeu':'responderam'}</h3><div class="btns">${r<al.length?`<button class="btn" data-act="cobrarq" data-d="${d}" data-t="${t}">Notificar quem falta</button>`:''}${r?`<button class="btn lin" data-act="qresult" data-d="${d}" data-t="${t}">Ver resultados</button>`:''}</div></div>`})});
  ultimasAulas().forEach(x=>{const av=Object.values(S.avP[x.id]||{});if(!av.length)return;const cf=av.filter(a=>a.confuso).length;
   h+=`<button class="card" style="text-align:left;width:100%" data-act="abrir" data-a="${x.id}"><div class="chip">${dot(x.d)}Avaliação de 1 minuto · ${D[x.d].curto}</div><h3 style="margin-top:2px">Aula ${x.n}: entendimento ${dec(media(av.map(a=>a.nota)))} de 5</h3><div class="mut peq">${av.length} resposta${av.length>1?'s':''}${cf?' · '+cf+' com ponto confuso':''} · ritmo: ${ritmoTx(av)}</div></button>`});
  return h;
}

/* ─── professor: dúvidas no mural ─── */
function vDuvidasProf(ds){
  const its=Object.entries(S.duvP).map(([id,v])=>Object.assign({id},v)).filter(x=>ds.includes(x.d));
  const sem=its.filter(x=>!x.resposta).sort((a,b)=>(b.mesmo||[]).length-(a.mesmo||[]).length||ms(a.quando)-ms(b.quando)),com=its.filter(x=>x.resposta).sort((a,b)=>ms(b.respondidaEm)-ms(a.respondidaEm));
  const cart=x=>{const a=x.aula&&AI[x.aula],n=(x.mesmo||[]).length,ed=S.f.editaDuv===x.id||!x.resposta;
   return `<div class="card duv"><div class="chip">${dot(x.d)}${D[x.d].curto}${a?' · Aula '+a.n:''} · ${esc(nomeDe(x.uid))}${x.quando?' · '+dataHora(x.quando):''}${x.fixada?' · fixada':''}</div><p style="white-space:pre-line;overflow-wrap:anywhere">${esc(x.texto)}</p>${n?`<div class="peq mut">${n} colega${n>1?'s têm':' tem'} a mesma dúvida</div>`:''}${x.resposta&&!ed?`<div class="resp"><div class="chip" style="color:var(--teal)">Sua resposta</div><p class="peq" style="white-space:pre-line;overflow-wrap:anywhere">${linkar(x.resposta)}</p></div>`:''}${ed?`<div class="campo"><label for="r-${x.id}">${x.resposta?'Editar a resposta':'Responder'}</label><textarea id="r-${x.id}" rows="3" maxlength="3000">${esc(x.resposta||'')}</textarea></div>`:''}<div class="btns">${ed?`<button class="btn pri" data-act="responderduvida" data-id="${x.id}">${x.resposta?'Salvar':'Responder e avisar'}</button>`:`<button class="btn lin" data-act="editaduv" data-id="${x.id}">Editar a resposta</button>`}<button class="btn lin" data-act="fixarduvida" data-id="${x.id}">${x.fixada?'Desafixar':'Fixar'}</button><button class="btn err" data-act="apagarduvidap" data-id="${x.id}">${S.f.apaga===x.id?'Toque de novo':'Apagar'}</button></div></div>`};
  return `<p class="mut peq">A turma vê as dúvidas sem o nome de quem perguntou. Ao responder, o app avisa quem perguntou e quem marcou “também tenho”.</p>`+(sem.length?`<h2>Sem resposta (${sem.length})</h2>${sem.map(cart).join('')}`:'')+(com.length?`<h2>Respondidas</h2>${com.map(cart).join('')}`:'')+(its.length?'':vazio('Nenhuma dúvida','As dúvidas da turma aparecem aqui.'));
}

/* ─── professor: aula (pergunta ao vivo, materiais, avaliação de 1 minuto) ─── */
function vVivoProf(x){
  const v=S.vivoP[x.d],ativo=v&&v.id&&v.aula===x.id&&(v.aberta||Date.now()-ms(v.quando)<3*36e5);
  if(ativo)return `<div class="card ctl" id="vivo-prof">${vivoPainel(x.d)}</div>`;
  const f=S.f;
  return `<div class="card ctl"><div><b>Pergunta ao vivo</b><div class="mut peq">Uma pergunta conceitual para a turma votar pelo celular. Se a turma se dividir, peça para discutirem em dupla e abra a segunda rodada.</div></div>
   ${v&&v.id&&v.aberta&&v.aula!==x.id?`<p class="aviso">Há uma votação aberta na Aula ${AI[v.aula]?AI[v.aula].n:''}. Abrir esta encerra aquela.</p>`:''}
   <div class="campo"><label for="vq">Pergunta</label><textarea id="vq" rows="2" maxlength="300">${esc(f.vq||'')}</textarea></div>
   <div class="campo"><label for="vo">Alternativas, uma por linha (2 a 5)</label><textarea id="vo" rows="4" maxlength="800">${esc(f.vo||'')}</textarea></div>
   <div class="campo"><label for="vc">Alternativa certa</label><select id="vc"><option value="">Não há uma certa (opinião)</option>${'abcde'.split('').map((l,j)=>`<option value="${j}">${l}</option>`).join('')}</select></div>
   <label class="opc"><input type="checkbox" id="vn" checked>Notificar a turma</label>
   <button class="btn pri" data-act="abrirvivo" data-a="${x.id}">Abrir a votação</button></div>`;
}
function vivoBarras(d){
  const v=S.vivoP[d],vt=S.votosP[v.id]||{1:{},2:{}},al=alunosDe(d).length,ct=S.vivoCerta[d];
  const dist=r=>{const c=v.o.map(()=>0);Object.values(vt[r]||{}).forEach(j=>{if(c[j]!=null)c[j]++});return{c,n:c.reduce((s,x)=>s+x,0)}};
  const barras=(dd,rot)=>`<div class="peq" style="font-weight:600;margin-top:6px">${rot} · ${dd.n} de ${al} votaram</div>${v.o.map((o,j)=>{const p=dd.n?Math.round(100*dd.c[j]/dd.n):0;return `<div class="itm"><span class="peq"><b>${letra(j)}</b>${ct===j?' ✓':''}</span><div class="barra"><i style="width:${p}%"></i></div><span class="peq">${dd.c[j]} · ${p}%</span></div>`}).join('')}`;
  return barras(dist(1),'1ª rodada')+(v.rodada===2?barras(dist(2),'2ª rodada'):'');
}
function vivoPainel(d){
  const v=S.vivoP[d],ct=S.vivoCerta[d];
  let h=`<div class="ln" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Pergunta ao vivo · ${v.aberta?'votação aberta':v.mostrar?'resposta revelada':'votação encerrada'}${v.rodada===2?' · 2ª rodada':''}</b><button class="btn" style="min-height:40px" data-act="projvivo" data-d="${d}">Projetar</button></div><p style="font-weight:600">${esc(v.q)}</p><ol type="a" class="pts">${v.o.map(o=>`<li>${esc(o)}</li>`).join('')}</ol><div id="vivo-cont">${vivoBarras(d)}</div><div class="btns">`;
  if(v.aberta)h+=`<button class="btn pri" data-act="fecharvivo" data-d="${d}">Encerrar a votação</button>`;
  else if(!v.mostrar){if(v.rodada===1)h+=`<button class="btn" data-act="rodada2" data-d="${d}">Discutam em dupla: 2ª rodada</button>`;if(Number.isInteger(ct))h+=`<button class="btn pri" data-act="revelar" data-d="${d}">Revelar a resposta</button>`}
  return h+`<button class="btn lin" data-act="novovivo" data-d="${d}">${v.aberta?'Cancelar':'Nova pergunta'}</button></div><p class="mut peq">A turma não vê a distribuição dos votos, só a resposta, quando você revelar.${v.aberta?' Os números se atualizam sozinhos.':''}</p>`;
}
function vMateriaisProf(d,aula){
  const its=Object.entries(S.matP).map(([id,m])=>Object.assign({id},m)).filter(m=>m.d===d&&(aula==null||(m.aula||'')===aula)).sort((a,b)=>((a.aula&&AI[a.aula]?AI[a.aula].date:'0')).localeCompare(b.aula&&AI[b.aula]?AI[b.aula].date:'0')||ms(a.quando)-ms(b.quando));
  const al=alunosDe(d),fm=S.f.novoMat,form=fm&&fm.d===d&&(aula==null||fm.aula===aula||fm.id)?formMaterial(fm):'';
  const cart=m=>{const ab=S.abP[m.id],abriu=ab?al.filter(u=>ab[u]):[],fez=ab?al.filter(u=>ab[u]&&ab[u].feito):[],bloq=m.libera>Date.now(),a=m.aula&&AI[m.aula];
   return `<div class="card mat"><div class="chip"><span class="tag${['gabarito','prova'].includes(m.tipo)?' oc':''}">${esc(TMAT[m.tipo]||'Material')}</span>${aula==null?(a?'Aula '+a.n:'Da disciplina'):''}${m.libera?(bloq?' · libera ':' · liberado ')+dataHora(m.libera):''}</div><h3>${esc(m.titulo)}</h3>${m.desc?`<p class="peq mut" style="white-space:pre-line">${linkar(m.desc)}</p>`:''}${ehUrl(m.link)?`<a class="peq" href="${esc(m.link)}" target="_blank" rel="noopener" style="overflow-wrap:anywhere">${esc(m.link)}</a>`:''}${m.texto?'<div class="peq mut">Tem texto para copiar ('+m.texto.length+' caracteres)</div>':''}<div class="peq mut">${ab?`aberto por ${abriu.length} de ${al.length}${FAZ.includes(m.tipo)?' · feito por '+fez.length:''}`:''}</div><div class="btns">${!bloq&&ab&&abriu.length<al.length?`<button class="btn" data-act="cobrarmat" data-id="${m.id}">Notificar quem não abriu (${al.length-abriu.length})</button>`:''}<a class="btn" href="${esc(zap((TMAT[m.tipo]||'Material')+': '+m.titulo,m.desc||'',m.aula?'aula-'+m.aula:'estudar'))}" target="_blank" rel="noopener">WhatsApp</a><button class="btn lin" data-act="editarmat" data-id="${m.id}">Editar</button><button class="btn err" data-act="apagarmat" data-id="${m.id}">${S.f.apaga===m.id?'Toque de novo':'Apagar'}</button></div></div>`};
  return `<div class="sec"><h2>${aula==null?'Materiais da disciplina':'Materiais da aula'}</h2>${aula==null?'<p class="mut peq">Listas, gabaritos, prompts, provas anteriores e leituras. O aluno vê na aba Estudar e, quando o material é de uma aula, também na aula.</p>':''}${its.map(cart).join('')}${form||`<button class="btn" data-act="novomat" data-d="${d}" data-a="${aula==null?'':aula}">Adicionar material</button>`}</div>`;
}
function formMaterial(fm){
  const aulas=L.filter(x=>x.d===fm.d&&x.kind==='aula'),cx=fm.protegido?(S.conteudos[fm.id]||{}):fm,lib=fm.libera?new Date(fm.libera-new Date(fm.libera).getTimezoneOffset()*6e4).toISOString().slice(0,16):'';
  return `<div class="card ctl" id="form-mat"><b>${fm.id?'Editar material':'Novo material'}</b>
  <div class="campo"><label for="m_tipo">Tipo</label><select id="m_tipo">${Object.entries(TMAT).map(([k,v])=>`<option value="${k}" ${fm.tipo===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div class="campo"><label for="m_aula">Onde aparece</label><select id="m_aula"><option value="">Materiais da disciplina (sem aula)</option>${aulas.map(x=>`<option value="${x.id}" ${fm.aula===x.id?'selected':''}>Aula ${x.n}: ${esc(x.title)}</option>`).join('')}</select></div>
  <div class="campo"><label for="m_tit">Título</label><input type="text" id="m_tit" maxlength="120" value="${esc(fm.titulo||'')}"></div>
  <div class="campo"><label for="m_desc">Descrição (opcional)</label><textarea id="m_desc" rows="2" maxlength="600">${esc(fm.desc||'')}</textarea></div>
  <div class="campo"><label for="m_link">Link (Drive, PDF, formulário…)</label><input type="url" id="m_link" inputmode="url" placeholder="https://…" value="${esc(cx.link||'')}"></div>
  <div class="campo"><label for="m_txt">Texto para copiar, como um prompt (opcional)</label><textarea id="m_txt" rows="5" maxlength="20000">${esc(cx.texto||'')}</textarea></div>
  <div class="campo"><label for="m_lib">Liberar só a partir de (opcional; use no gabarito)</label><input type="datetime-local" id="m_lib" value="${lib}"></div>
  <label class="opc"><input type="checkbox" id="m_not" ${fm.id?'':'checked'}>Notificar a turma${fm.id?' de novo':''}</label>
  <p class="mut peq">No Drive, o arquivo precisa estar como “qualquer pessoa com o link”. Com data de liberação, o link e o texto só chegam ao aluno depois dela.</p>
  <div class="btns"><button class="btn pri" data-act="salvarmat">Salvar</button><button class="btn lin" data-act="cancelamat">Cancelar</button></div></div>`;
}
function vMinutoProf(x){
  if(x.date>hoje())return '';
  const cf=S.cfg[x.id]||{},mp=S.avP[x.id]||{},av=Object.values(mp),al=alunosDe(x.d),falta=al.filter(u=>!mp[u]);
  const c=[1,2,3,4,5].map(n=>av.filter(a=>a.nota===n).length),cf_=av.filter(a=>a.confuso).map(a=>a.confuso).sort((a,b)=>a.localeCompare(b,'pt'));
  return `<div class="card ctl" id="minuto-prof"><div class="ln"><div><b>Avaliação de 1 minuto</b><div class="mut peq">${cf.minutoOff?'Desligada para esta aula':av.length+' de '+al.length+' avaliaram'}${av.length?' · entendimento '+dec(media(av.map(a=>a.nota)))+' de 5 · ritmo: '+ritmoTx(av):''}</div></div><label class="sw"><input type="checkbox" data-act="minoff" data-a="${x.id}" ${cf.minutoOff?'':'checked'} aria-label="Pedir a avaliação desta aula"><span></span></label></div>
   ${av.length?`<div>${c.map((n,i)=>`<div class="itm"><span class="peq">${i+1}</span><div class="barra"><i style="width:${Math.round(100*n/av.length)}%"></i></div><span class="peq">${n}</span></div>`).join('')}</div>`:''}
   ${cf_.length?`<div><b class="peq">O que ficou confuso (sem nomes)</b><ul class="pts" style="margin-top:4px">${cf_.map(t=>`<li class="peq">${esc(t)}</li>`).join('')}</ul></div>`:''}
   ${!cf.minutoOff&&falta.length?`<button class="btn" data-act="cobrarmin" data-a="${x.id}">Lembrar quem não avaliou (${falta.length})</button>`:''}</div>`;
}

/* ─── professor: disciplina (abas) ─── */
function vDisc(k){
  const sec=S.discSec||'visao',d=D[k];
  const cab=`<button class="lk voltar" data-act="tab" data-t="discs">← Disciplinas</button><div><div class="chip">${dot(k)}${d.cod} · ${d.dia}</div><h1 style="margin-top:4px">${d.nome}</h1><div class="seg" style="margin-top:10px">${[['visao','Visão geral'],['materiais','Materiais'],['avaliar','Questionários'],['notas','Notas e grupos'],['painel','Painel']].map(([a,b])=>`<button data-act="discsec" data-d="${k}" data-f="${a}" class="${sec===a?'on':''}">${b}</button>`).join('')}</div></div>`;
  if(sec==='materiais')return cab+vMateriaisProf(k,null)+'<div style="height:16px"></div>';
  if(sec==='avaliar')return cab+vAvaliarProf(k);
  if(sec==='notas')return cab+vNotasProf(k)+vGruposProf(k)+'<div style="height:16px"></div>';
  if(sec==='painel')return cab+vPainel(k);
  return cab+vDiscVisao(k)+vEncerrar(k);
}
function cartaoQ(d,t){
  const q=((S.muralP[d]||{}).questionarios||{})[t]||{},al=alunosDe(d),resp=Object.values(S.qP).filter(x=>x.d===d&&x.tipo===t).length,falta=al.filter(u=>!S.qP[u+'_'+t]).length;
  return `<div class="card"><div class="ln"><div><b>${QT[t].nome}</b><div class="mut peq">${QT[t].quando} · ${QT[t].tempo} · ${resp} resposta${resp===1?'':'s'}${q.aberto?' · aberto':''}</div></div><label class="sw"><input type="checkbox" data-act="qabre" data-d="${d}" data-t="${t}" ${q.aberto?'checked':''} aria-label="Abrir: ${QT[t].nome}"><span></span></label></div>
  <div class="btns" style="margin-top:8px">${q.aberto?`<button class="btn" data-act="avisarq" data-d="${d}" data-t="${t}">Notificar a turma</button>${falta?`<button class="btn" data-act="cobrarq" data-d="${d}" data-t="${t}">Notificar quem falta (${falta})</button>`:''}`:''}${resp||q.em?`<button class="btn pri" data-act="qresult" data-d="${d}" data-t="${t}">Ver resultados</button>`:''}<button class="btn lin" data-act="qprevia" data-d="${d}" data-t="${t}">Ver como o aluno vê</button></div></div>`;
}
function vAvaliarProf(k){
  const pq=(S.muralP[k]||{}).pesquisa||{},aulas=L.filter(x=>x.d===k&&x.kind==='aula'&&x.date<=hoje()),al=alunosDe(k).length;
  let h=`<div class="sec"><h2>Questionários</h2><p class="mut peq">Abra o inicial na primeira semana e o final antes da AP2. Os itens do início e do fim se correspondem: dá para comparar a expectativa com a percepção e a confiança de antes com a de depois. Nenhum vale nota.</p>${Object.keys(QT).map(t=>cartaoQ(k,t)).join('')}</div>`;
  h+=`<details><summary>Usar as respostas em pesquisa</summary><p class="peq mut">Só com o projeto aprovado no CEP antes da coleta. Ligado, o questionário mostra o termo e pergunta se o aluno autoriza; a exportação traz a resposta.</p><div class="campo"><label for="pq_t">Título da pesquisa</label><input type="text" id="pq_t" maxlength="200" value="${esc(pq.titulo||'')}"></div><div class="campo"><label for="pq_c">CAAE</label><input type="text" id="pq_c" maxlength="40" value="${esc(pq.caae||'')}"></div><div class="campo"><label for="pq_l">Link do termo de consentimento</label><input type="url" id="pq_l" placeholder="https://…" value="${esc(pq.link||'')}"></div><label class="opc"><input type="checkbox" id="pq_a" ${pq.ativo?'checked':''}>Mostrar o termo nos questionários</label><button class="btn" data-act="salvarpesquisa" data-d="${k}">Salvar</button></details>`;
  h+=`<div class="sec"><h2>Avaliações de 1 minuto</h2>${aulas.length?`<div class="rolagem"><table class="bol"><thead><tr><th>Aula</th><th class="n">Respostas</th><th class="n">Entendimento</th><th class="n">Rápido</th><th class="n">Confusos</th></tr></thead><tbody>${aulas.map(x=>{const av=Object.values(S.avP[x.id]||{});return `<tr><td><button class="lk" style="min-height:32px;font-size:14px" data-act="abrir" data-a="${x.id}">Aula ${x.n}</button></td><td class="n">${av.length}/${al}</td><td class="n">${av.length?dec(media(av.map(a=>a.nota))):'–'}</td><td class="n">${av.length?Math.round(100*av.filter(a=>a.ritmo==='rapido').length/av.length)+'%':'–'}</td><td class="n">${av.filter(a=>a.confuso).length}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="mut peq">Aparece depois da primeira aula.</p>'}</div>`;
  return h+'<div style="height:16px"></div>';
}

/* ─── professor: resultados dos questionários ─── */
function cartaoEscala(nm,its,rs,t,sus){
  const X=rs.map(r=>sus?susItens(r.r):its.map(i=>r.r&&r.r[i])).filter(l=>l&&l.every(v=>Number.isFinite(v)&&v>0));
  const n=X.length;if(!n)return '';
  const sc=sus?rs.map(r=>susEscore(r.r)).filter(v=>v!=null):X.map(l=>media(l)),m=media(sc),sd=Math.sqrt(vari(sc)),a=n>=10?alfa(X):null,o=n>=10?omega(X):null,max=sus?5:7;
  return `<div class="card"><div class="ln"><b>${esc(nm)}</b><span class="stat">${dec(m,sus?1:2)}</span></div><div class="mut peq">n = ${n} · DP ${dec(sd,2)}${sus?' · escala de 0 a 100':''} · ${n>=10?`α ${dec(a,2)} · ω ${o?dec(o.omega,2):'–'}`:'α e ω a partir de 10 respostas completas'}</div><div style="margin-top:6px">${its.map((i,j)=>{const v=X.map(l=>l[j]),mi=media(v);return `<div class="itm"><span class="peq">${esc(itemCurto(t,i))}${sus&&j%2?' <span class="mut">(invertido)</span>':''}</span><div class="barra"><i style="width:${Math.round(100*(mi-1)/(max-1))}%"></i></div><span class="peq">${dec(mi,1)}</span></div>`}).join('')}</div></div>`;
}
function vComparacao(d,ini,fin){
  const pares=fin.map(f=>[ini.find(i=>i.uid===f.uid),f]).filter(p=>p[0]);
  const lin=ESCALAS.map(([k,nm,its])=>{const sc=q=>{const v=its.map(i=>q.r&&q.r[i]);return v.every(x=>x>0)?media(v):null};
   const pr=pares.map(([a,b])=>[sc(a),sc(b)]).filter(([a,b])=>a!=null&&b!=null);if(!pr.length)return '';
   const ma=media(pr.map(x=>x[0])),mb=media(pr.map(x=>x[1])),dd=pr.map(x=>x[1]-x[0]),md=media(dd),sdd=Math.sqrt(vari(dd)),dz=sdd?md/sdd:null;
   return `<tr><td>${nm}${k==='AUT'?' <span class="mut">(antes × depois)</span>':''}</td><td class="n">${dec(ma,2)}</td><td class="n">${dec(mb,2)}</td><td class="n"><b>${md>0?'+':''}${dec(md,2)}</b></td><td class="n">${dz==null?'–':dec(dz,2)}</td><td class="n">${pr.length}</td></tr>`}).join('');
  if(!lin)return '';
  return `<div class="sec"><h2>Início × fim</h2><p class="mut peq">Mesmo aluno nos dois questionários (${pares.length} pares). Nas escalas da disciplina e do app, o início mede a expectativa e o fim, a percepção: diferença positiva quer dizer que superou o esperado. Na autoeficácia, é a confiança de antes e a de depois. dz = diferença média ÷ desvio-padrão das diferenças. Só descreve: quem respondeu aos dois pode não representar a turma.</p><div class="rolagem"><table class="bol"><thead><tr><th>Escala</th><th class="n">Início</th><th class="n">Fim</th><th class="n">Diferença</th><th class="n">dz</th><th class="n">Pares</th></tr></thead><tbody>${lin}</tbody></table></div></div>`;
}
function vQResult(d,t){
  const rs=Object.values(S.qP).filter(q=>q.d===d&&q.tipo===t),al=alunosDe(d).length,def=QDEF[t]||[];
  let h=`<button class="lk voltar" data-act="voltadisc" data-d="${d}">← ${D[d].nome}</button><div><div class="chip">${dot(d)}${D[d].curto}</div><h1 style="margin-top:4px">${QT[t].nome}</h1><p class="mut peq" style="margin-top:4px">${rs.length} resposta${rs.length===1?'':'s'} de ${al} aluno${al===1?'':'s'} autorizado${al===1?'':'s'}. Sem nomes. Médias de 1 a 7, salvo indicação.</p></div><div class="btns"><button class="btn" data-act="csvq" data-d="${d}" data-t="${t}">Baixar as respostas (CSV)</button><button class="btn lin" data-act="dicq" data-t="${t}">Baixar o dicionário dos itens</button></div>`;
  if(!rs.length)return h+vazio('Sem respostas ainda','Abra o questionário e avise a turma.');
  const esc_=ESCALAS.filter(([,,its])=>its.every(i=>temItem(t,i)));
  if(esc_.length)h+=`<div class="sec"><h2>Escalas</h2>${esc_.map(([,nm,its])=>cartaoEscala(nm,its,rs,t,false)).join('')}</div>`;
  if(temItem(t,'S1'))h+=`<div class="sec"><h2>Usabilidade do app (SUS)</h2><p class="mut peq">De 0 a 100. Em muitos estudos, a média fica em torno de 68. Tradução própria; para publicar, use a versão brasileira validada (Lourenço, Carmona e Lopes, 2022).</p>${cartaoEscala('Escore SUS',SUS.map(x=>x[0]),rs,t,true)}</div>`;
  if(t==='final'){const ini=Object.values(S.qP).filter(q=>q.d===d&&q.tipo==='inicial');if(ini.length)h+=vComparacao(d,ini,rs)}
  def.forEach(s=>{
   if(s.tipo==='lik7'&&!s.itens.some(([id])=>ESCALAS.some(e=>e[2].includes(id))))h+=`<div class="sec"><h2>${esc(s.titulo)}</h2>${s.itens.map(([id,tx])=>{const v=rs.map(r=>r.r&&r.r[id]).filter(x=>x>0);return `<div class="itm"><span class="peq">${esc(tx)}</span><div class="barra"><i style="width:${v.length?Math.round(100*(media(v)-1)/6):0}%"></i></div><span class="peq">${dec(media(v),1)}</span></div>`}).join('')}</div>`;
   if(s.tipo==='escolha')h+=`<div class="sec"><h2>${esc(s.titulo)}</h2>${s.itens.map(([id,tx,ops])=>{const v=rs.map(r=>r.r&&r.r[id]).filter(x=>Number.isInteger(x));return `<div class="card"><b class="peq">${esc(tx)}</b>${ops.map((o,j)=>{const p=v.length?Math.round(100*v.filter(x=>x===j).length/v.length):0;return `<div class="itm"><span class="peq">${esc(o)}</span><div class="barra"><i style="width:${p}%"></i></div><span class="peq">${p}%</span></div>`}).join('')}</div>`}).join('')}</div>`;
   if(s.tipo==='uso'){const lin=s.itens.map(([id,tx])=>{const v=rs.map(r=>r.r&&r.r[id]),us=v.filter(x=>x>=1&&x<=5),nao=v.filter(x=>x===0).length;return{tx,m:media(us),n:us.length,nao}}).sort((a,b)=>(isFinite(b.m)?b.m:-1)-(isFinite(a.m)?a.m:-1));
    h+=`<div class="sec"><h2>${esc(s.titulo)}</h2><p class="mut peq">Média de 1 a 5 entre quem usou.</p>${lin.map(l=>`<div class="itm"><span class="peq">${esc(l.tx)} <span class="mut">· ${l.n} usaram, ${l.nao} não</span></span><div class="barra"><i style="width:${isFinite(l.m)?Math.round(100*(l.m-1)/4):0}%"></i></div><span class="peq">${dec(l.m,1)}</span></div>`).join('')}</div>`}
   if(s.tipo==='texto')h+=`<div class="sec"><h2>${esc(s.titulo)}</h2>${s.itens.map(([id,tx])=>{const v=rs.map(r=>(r.ab||{})[id]).filter(x=>x&&String(x).trim()).sort((a,b)=>String(a).localeCompare(String(b),'pt'));return `<div class="card"><b class="peq">${esc(tx)}</b>${v.length?`<ul class="pts" style="margin-top:6px">${v.map(x=>`<li class="peq" style="white-space:pre-line">${esc(x)}</li>`).join('')}</ul>`:'<p class="mut peq">Sem respostas.</p>'}</div>`}).join('')}</div>`;
  });
  const pq=rs.filter(r=>typeof r.consente==='boolean');if(pq.length)h+=`<p class="mut peq">Pesquisa: ${pq.filter(r=>r.consente).length} de ${pq.length} autorizaram o uso das respostas.</p>`;
  return h+'<div style="height:16px"></div>';
}
async function csvQuest(d,t){
  const def=QDEF[t],fech=def.filter(s=>s.tipo!=='texto').flatMap(s=>s.itens.map(x=>[x[0],s.tipo])),ab=def.filter(s=>s.tipo==='texto').flatMap(s=>s.itens.map(x=>x[0]));
  const esc_=ESCALAS.filter(([,,its])=>its.every(i=>temItem(t,i))),rs=Object.values(S.qP).filter(q=>q.d===d&&q.tipo===t),ids=await Promise.all(rs.map(r=>pseud(r.uid)));
  const cab=['id','disciplina','questionario','respondido_em',...fech.map(x=>x[0]),...esc_.map(e=>e[0]+'_media'),...(temItem(t,'S1')?['SUS_escore']:[]),'autoriza_pesquisa',...ab];
  return csv([cab,...rs.map((r,i)=>{const R=r.r||{};return[ids[i],d,t,r.quando?new Date(ms(r.quando)).toISOString():'',...fech.map(([id,tp])=>{const v=R[id];return v==null?'':tp==='escolha'?v+1:v}),...esc_.map(([,,its])=>{const v=its.map(x=>R[x]);return v.every(x=>x>0)?dec(media(v),3):''}),...(temItem(t,'S1')?[dec(susEscore(R),1)]:[]),typeof r.consente==='boolean'?(r.consente?'sim':'não'):'',...ab.map(id=>(r.ab||{})[id]||'')]})]);
}
function dicQuest(t){
  const ls=[['item','secao','texto','tipo','codigos']];
  QDEF[t].forEach(s=>s.itens.forEach(([id,tx,ops])=>{const tp=s.tipo;ls.push([id,s.titulo,(s.intro?s.intro+' ':'')+tx,tp,tp==='escolha'?ops.map((o,j)=>(j+1)+' = '+o).join(' | '):tp==='lik7'?'1 = '+s.anc[0]+' … 7 = '+s.anc[1]:tp==='lik5'?'1 = '+s.anc[0]+' … 5 = '+s.anc[1]+(/^S(2|4|6|8|10)$/.test(id)?' (item invertido no escore SUS: 5 − valor)':' (no escore SUS: valor − 1)'):tp==='uso'?'0 = não usei; 1 = '+s.anc[0]+' … 5 = '+s.anc[1]:'texto livre'])}));
  ESCALAS.filter(([,,its])=>its.every(i=>temItem(t,i))).forEach(([k,nm,its])=>ls.push([k+'_media','Escala',nm+': média de '+its.join(', '),'calculada','1 a 7']));
  if(temItem(t,'S1'))ls.push(['SUS_escore','Escala','System Usability Scale (tradução própria)','calculada','0 a 100: 2,5 × soma (ímpares: valor − 1; pares: 5 − valor)']);
  return csv(ls);
}

/* ─── professor: notas e grupos ─── */
const COLS_NOTA=k=>[['AP1','AP1'],['AP2','AP2'],...AC_DE(k).map(([c])=>[c,c==='Q'?'Quiz':c==='SEM'?'Sem.':c]),['AS','AS'],['final','Final']];
function vNotasProf(k){
  const al=alunosDe(k).sort(porNome),cols=COLS_NOTA(k),ed=S.notasEd[k]||(S.notasEd[k]={});
  const v=(u,c)=>{const e=ed[u]&&ed[u][c];if(e!==undefined)return e;const n=S.notasP[u];return n&&n[c]!=null?dec(n[c]):''};
  return `<div class="sec"><h2>Notas</h2><p class="mut peq">Cada aluno vê só a própria nota, em Minhas notas. AP1, AP2 e AS de 0 a 10; AC em pontos (${AC_DE(k).map(([,nm,mx])=>nm+' até '+mx).join(', ')}); Final de 0 a 100, opcional: vazio, o app mostra AC + 4 × AP1 + 4 × AP2. O CSV pode ter as colunas Matrícula, AP1, AP2, AS, Quiz, E1, E2, Seminário e Final.</p>
  <div class="btns"><label class="btn file">Importar planilha (CSV)<input type="file" accept=".csv,text/csv" data-act="notascsv" data-d="${k}"></label></div>
  ${al.length?`<div class="rolagem"><table class="bol"><thead><tr><th>Aluno</th>${cols.map(c=>`<th class="n">${c[1]}</th>`).join('')}</tr></thead><tbody>${al.map(u=>`<tr><td>${esc(nomeDe(u))}<div class="mut" style="font-size:12px">${esc((S.insc[u]||{}).matricula||'')}</div></td>${cols.map(([c])=>`<td class="n"><input type="text" inputmode="decimal" class="nt" data-n="${esc(u)}|${c}" data-k="${k}" value="${esc(v(u,c))}" aria-label="${c} de ${esc(nomeDe(u))}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <label class="opc"><input type="checkbox" id="nt_not">Notificar a turma</label><button class="btn pri" data-act="publicarnotas" data-d="${k}">Publicar as notas</button>`:'<p class="mut">Nenhum aluno autorizado.</p>'}</div>`;
}
const grupoInicial=k=>{const gs=(S.gruposP[k]&&S.gruposP[k].lista)||{},ks=Object.keys(gs).sort((a,b)=>+a.slice(1)-+b.slice(1)),m={},temas=[];ks.forEach((g,i)=>{temas[i]=gs[g].tema||'';(gs[g].membros||[]).forEach(x=>m[x.uid]=i)});return{n:ks.length,m,temas}};
function vGruposProf(k){
  const al=alunosDe(k).sort(porNome),ed=S.gruposEd[k]||(S.gruposEd[k]=grupoInicial(k)),ng=ed.n;
  return `<div class="sec"><h2>Grupos de trabalho</h2><p class="mut peq">Cada aluno vê só o próprio grupo, no Início, com o nome dos colegas. O tema é opcional.</p>
  <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap"><div class="campo" style="max-width:150px"><label for="g_n">Quantos grupos</label><input type="text" inputmode="numeric" id="g_n" value="${ng||''}"></div><button class="btn" data-act="sortear" data-d="${k}">Sortear</button><button class="btn lin" data-act="gruposn" data-d="${k}">Montar à mão</button></div>
  ${ng?`${[...Array(ng)].map((_,i)=>`<div class="campo"><label for="g_t${i}">Grupo ${i+1}: tema (opcional)</label><input type="text" id="g_t${i}" maxlength="120" data-gt="${i}" data-k="${k}" value="${esc(ed.temas[i]||'')}"></div>`).join('')}
  <div class="rolagem"><table><tbody>${al.map(u=>`<tr><td>${esc(nomeDe(u))}</td><td class="n"><select data-g="${esc(u)}" data-k="${k}" style="min-height:38px;width:auto" aria-label="Grupo de ${esc(nomeDe(u))}"><option value="">—</option>${[...Array(ng)].map((_,i)=>`<option value="${i}" ${ed.m[u]===i?'selected':''}>Grupo ${i+1}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
  <button class="btn pri" data-act="salvargrupos" data-d="${k}">Salvar e mostrar à turma</button>`:''}</div>`;
}
function lerCSV(tx){
  tx=tx.replace(/^\ufeff/,'');const l0=tx.split(/\r?\n/)[0]||'',sep=(l0.match(/;/g)||[]).length>=(l0.match(/,/g)||[]).length?';':',',rows=[];let row=[],cel='',q=false;
  for(let i=0;i<tx.length;i++){const ch=tx[i];if(q){if(ch==='"'){if(tx[i+1]==='"'){cel+='"';i++}else q=false}else cel+=ch}else if(ch==='"')q=true;else if(ch===sep){row.push(cel);cel=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&tx[i+1]==='\n')i++;row.push(cel);rows.push(row);row=[];cel=''}else cel+=ch}
  if(cel||row.length){row.push(cel);rows.push(row)}return rows.filter(r=>r.some(c=>String(c).trim()))}
const semAc=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

/* ─── professor: painel da turma ─── */
function dadosPainel(k){
  const al=alunosDe(k).sort(porNome),t=hoje(),hs=horariosFeitos(k),mats=Object.entries(S.matP).filter(([,m])=>m.d===k&&!(m.libera>Date.now())).map(([id])=>id),rev=S.revP||{};
  const qzs=L.filter(x=>x.d===k&&x.quiz&&x.date<=t&&S.quizzes[x.id]).slice(-2);
  return al.map(u=>{const b=linhaBoletim(u,k),ua=(S.insc[u]||{}).ultimoAcesso,pil=new Set(Object.values(S.eventos).filter(e=>e.uid===u&&e.tipo==='pilula').map(e=>e.id)).size,ab=mats.filter(id=>(S.abP[id]||{})[u]).length,rv=Object.keys(((rev[u]||{}).dias)||{}).length,sims=((rev[u]||{}).simulados||[]).length,mn=L.filter(x=>x.d===k&&(S.avP[x.id]||{})[u]).length,du=Object.values(S.duvP).filter(x=>x.uid===u).length,nt=S.notasP[u]||{};
   const fl=[];if(!ua)fl.push('nunca abriu o app');else if(Date.now()-ua>14*864e5)fl.push('sem abrir o app há '+Math.floor((Date.now()-ua)/864e5)+' dias');
   const u4=hs.slice(-4);if(u4.length===4&&u4.every(ah=>!S.pres[u+'_'+ah]))fl.push('faltou os 2 últimos encontros');
   if(qzs.length===2&&qzs.every(x=>!(S.resp[u]||{})[x.id]))fl.push('não fez os 2 últimos quizzes');
   if(nt.AP1!=null&&nt.AP1<7)fl.push('AP1 abaixo de 7');
   return{u,b,ua,pil,ab,nm:mats.length,rv,sims,mn,du,nt,fl}});
}
function vPainel(k){
  const ds=dadosPainel(k),n=ds.length;
  if(!n)return '<p class="mut">Nenhum aluno autorizado nesta disciplina ainda.</p>';
  const at=ds.filter(x=>x.ua&&Date.now()-x.ua<7*864e5).length,pres=ds.filter(x=>x.b.hs).map(x=>x.b.p/x.b.hs),aten=ds.filter(x=>x.fl.length);
  const dt=v=>v?Math.floor((Date.now()-v)/864e5)===0?'hoje':Math.floor((Date.now()-v)/864e5)+' d':'–';
  return `<div class="tres" style="margin-top:4px"><div><b>${at}/${n}</b><small>ativos em 7 dias</small></div><div><b>${pres.length?Math.round(100*media(pres))+'%':'–'}</b><small>presença média</small></div><div><b>${ds.filter(x=>x.rv).length}</b><small>usam a revisão</small></div></div>
  ${aten.length?`<div class="sec"><h2>Para conversar (${aten.length})</h2><p class="mut peq">Use para puxar uma conversa, não como diagnóstico: o app não vê o que acontece fora dele.</p>${aten.map(x=>`<div class="item"><div class="f1"><div style="font-weight:600">${esc(nomeDe(x.u))}</div><div class="peq mut">${x.fl.join(' · ')}</div></div><button class="btn" style="min-height:40px" data-act="conversa" data-u="${esc(x.u)}">Conversar</button></div>`).join('')}</div>`:''}
  <div class="sec"><h2>Participação</h2><div class="rolagem"><table class="bol"><thead><tr><th>Aluno</th><th class="n">Último acesso</th><th class="n">Presença</th><th class="n">Quizzes</th><th class="n">Entregas</th><th class="n">Pílulas</th><th class="n">Materiais</th><th class="n">Revisão</th><th class="n">1 min</th></tr></thead><tbody>${ds.map(x=>`<tr><td>${esc(nomeDe(x.u))}</td><td class="n">${dt(x.ua)}</td><td class="n">${x.b.hs?x.b.p+'/'+x.b.hs:'–'}</td><td class="n">${x.b.q.n}/${x.b.q.feitos}</td><td class="n">${x.b.tf?x.b.en+'/'+x.b.tf:'–'}</td><td class="n">${x.pil}</td><td class="n">${x.nm?x.ab+'/'+x.nm:'–'}</td><td class="n">${x.rv} d</td><td class="n">${x.mn}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="sec"><h2>Para avaliar</h2><p class="mut peq">Um arquivo por aluno, sem nomes, com o uso do app, as notas publicadas e as médias dos questionários do início e do fim. O código de cada aluno é o mesmo dos CSVs dos questionários. Lembre: associação não é efeito; quem usa mais o app pode ser quem já estuda mais.</p><button class="btn" data-act="exportaranalise" data-d="${k}">Baixar os dados para análise (CSV)</button></div><div style="height:16px"></div>`;
}
async function csvAnalise(k){
  const ds=dadosPainel(k),ids=await Promise.all(ds.map(x=>pseud(x.u))),qi=u=>S.qP[u+'_inicial'],qf=u=>S.qP[u+'_final'];
  const esc_=(q,its)=>{if(!q)return '';const v=its.map(i=>q.r&&q.r[i]);return v.every(x=>x>0)?dec(media(v),3):''};
  const cab=['id','disciplina','dias_desde_ultimo_acesso','presencas','horarios_com_chamada','quizzes_feitos','quizzes_no_banco','acertos','perguntas_respondidas','entregas','tarefas','pilulas_vistas','materiais_abertos','materiais_publicados','dias_com_revisao','simulados','avaliacoes_1min','duvidas','AP1','AP2','AS',...AC_DE(k).map(x=>x[0]),'final_lancada','final_calculada',...ESCALAS.flatMap(([e])=>[e+'_inicio',e+'_fim']),'SUS_fim'];
  return csv([cab,...ds.map((x,i)=>{const nt=x.nt,c=calcFinal(nt,k);return[ids[i],k,x.ua?Math.floor((Date.now()-x.ua)/864e5):'',x.b.p,x.b.hs,x.b.q.n,x.b.q.feitos,x.b.q.ac,x.b.q.to,x.b.en,x.b.tf,x.pil,x.ab,x.nm,x.rv,x.sims,x.mn,x.du,dec(nt.AP1,2),dec(nt.AP2,2),dec(nt.AS,2),...AC_DE(k).map(([c_])=>dec(nt[c_],2)),dec(nt.final,2),c.final!=null?dec(c.final,2):'',...ESCALAS.flatMap(([,,its])=>[esc_(qi(x.u),its),esc_(qf(x.u),its)]),qf(x.u)?dec(susEscore(qf(x.u).r),1):''].map(v=>v==='–'?'':v)})]);
}

/* ─── professor: encerrar o semestre ─── */
function vEncerrar(k){
  return `<div class="zona" style="margin-top:18px"><b>Encerrar o semestre de ${D[k].curto}</b><p class="peq mut">Primeiro baixe a cópia. Depois apague os dados dos alunos desta disciplina: cadastro, presenças, respostas, entregas, mensagens, avaliações, questionários, dúvidas, revisões, notas e grupos. O conteúdo das aulas e os materiais ficam.</p><div class="btns"><button class="btn" data-act="exportartudo" data-d="${k}">Baixar a cópia (JSON)</button></div><div class="campo"><label for="conf-apaga">Para apagar, escreva APAGAR</label><input type="text" id="conf-apaga" autocomplete="off"></div><button class="btn err" data-act="apagartudo" data-d="${k}">Apagar os dados dos alunos de ${D[k].curto}</button></div><div style="height:16px"></div>`;
}
const COLS_ALUNO=['erros','presencas','tentativas','respostas','entregas','mensagens','minuto','aberturas','votos','questionarios','eventos','aparelhos'];
async function dadosDisciplina(k){
  const Lj=S.loja,us=Object.keys(S.insc).filter(u=>(S.insc[u]||{}).disciplina===k),U=new Set(us),o={geradoEm:new Date().toISOString(),disciplina:k,nome:D[k].nome,alunos:{},colecoes:{}};
  us.forEach(u=>o.alunos[u]=Object.assign({},S.insc[u],S.aces[u]||{}));
  for(const c of COLS_ALUNO){const v=await Lj.listaTudo(c).catch(()=>({}));o.colecoes[c]={};for(const id in v)if(v[id]&&U.has(v[id].uid))o.colecoes[c][id]=v[id]}
  o.colecoes.duvidas=await Lj.listaTudo('duvidas','d',k).catch(()=>({}));
  const por=async c=>{const v=await Lj.listaTudo(c).catch(()=>({}));o.colecoes[c]={};for(const id in v)if(U.has(id))o.colecoes[c][id]=v[id]};
  await Promise.all(['prefs','leituras','revisoes','notas','meugrupo','perfis'].map(por));
  o.colecoes.materiais=Object.fromEntries(Object.entries(S.matP).filter(([,m])=>m.d===k));o.mural=S.muralP[k]||{};o.grupos=S.gruposP[k]||null;
  return{o,us};
}
async function apagarDisciplina(k,prog){
  const{o,us}=await dadosDisciplina(k),ps=[];
  for(const c in o.colecoes){if(c==='materiais')continue;for(const id in o.colecoes[c]){const v=o.colecoes[c][id];if(c==='entregas'&&v&&v.arquivo&&v.arquivo.partes)for(let i=0;i<v.arquivo.partes;i++)ps.push('arquivos/'+id+'/partes/'+i);ps.push(c+'/'+id)}}
  us.forEach(u=>ps.push('users/'+u,'caderno/'+u));ps.push('professor/grupos-'+k,'aovivo/'+k,'professor/vivo-'+k);
  let n=0;const fila=ps.slice(),vai=async()=>{for(let p=fila.shift();p;p=fila.shift()){try{await S.loja.apagar(p);n++;if(n%25===0)prog(n,ps.length)}catch(e){}}};
  await Promise.all([vai(),vai(),vai(),vai(),vai(),vai()]);
  const mu=S.muralP[k]=S.muralP[k]||{};mu.questionarios=Object.assign({},mu.questionarios);
  for(const t in QT){const v={aberto:false,em:0};try{await S.loja.setQuestionario(k,t,v);mu.questionarios[t]=v}catch(e){}}
  return n;
}

/* ─── montagem: conteúdo liberado, leituras e pergunta ao vivo ─── */
function montarMais(){
  const pend=[...app.querySelectorAll('[data-conteudo]')].map(e=>e.dataset.conteudo).filter(id=>!S.conteudos[id]);
  if(pend.length)Promise.all(pend.map(id=>S.loja.conteudo(id).then(c=>{S.conteudos[id]=c||{}},()=>{S.conteudos[id]={}}))).then(()=>{const y=scrollY;render();scrollTo(0,y)});
  if(S.papel==='aluno'&&!S.previa&&S.tela==='msg'&&S.sub==='duvidas'&&duvNovas()){S.leit.duvidas=Date.now();S.loja.marcaLido(S.uid,'duvidas').catch(()=>{})}
  if(S.papel==='prof'&&S.tela==='aula'&&S.aula&&AI[S.aula]){const d=AI[S.aula].d,v=S.vivoP[d];if(v&&v.aberta&&v.aula===S.aula)TIMERS.push(setInterval(async()=>{await lerVotos(d);const el=document.getElementById('vivo-cont');if(el&&S.vivoP[d])el.innerHTML=vivoBarras(d)},3000))}
}
function registraAbertura(id,feito){
  if(S.papel!=='aluno'||S.previa)return;const m=S.mats[id];if(!m)return;const ab=S.aber[id];
  if(ab&&feito==null&&Date.now()-ms(ab.quando)<36e5)return;
  S.aber[id]=Object.assign({},ab,{mat:id,quando:Date.now()},feito!=null?{feito:!!feito}:{});
  S.loja.abrirMaterial(S.uid,id,m,feito).catch(()=>{});
}
const marcaOn=(sel,b)=>{const g=b.closest(sel);if(g)g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const q=b.closest('.qit');if(q)q.classList.remove('falta')};

/* ─── ações ─── */
Object.assign(on,{
 /* aluno */
 fmat(d){S.fmat=d.f;render()},
 async copiar(d){const m=S.mats[d.id]||S.matP[d.id];if(!m)return;const cx=m.protegido?S.conteudos[d.id]:m,t=cx&&cx.texto||'';try{await navigator.clipboard.writeText(t);toast(m.tipo==='prompt'?'Prompt copiado. Cole na IA que você usa.':'Texto copiado.')}catch(e){toast('Não deu para copiar; abra “Ver” e copie à mão.')}registraAbertura(d.id)},
 jafiz(d){registraAbertura(d.id,!!d.v);const y=scrollY;render();scrollTo(0,y)},
 minv(d,b){const st=S.min[d.a]=S.min[d.a]||{};st[d.k]=d.k==='nota'?+d.v:d.v;marcaOn(d.k==='nota'?'.lik':'.seg',b)},
 async enviarmin(d,b){const st=S.min[d.a]||{},tx=val('mc-'+d.a);if(!st.nota)return toast('Toque em quanto você entendeu.');if(!st.ritmo)return toast('Escolha o ritmo da aula.');
  b.disabled=true;try{const v={nota:st.nota,ritmo:st.ritmo,confuso:tx.slice(0,600)};await S.loja.avaliar(S.uid,d.a,v);S.minhasAv[d.a]=Object.assign({aula:d.a},v);delete S.min[d.a];toast('Obrigado! Avaliação enviada.');const y=scrollY;render();scrollTo(0,y)}
  catch(e){b.disabled=false;toast('Não foi possível enviar. Confira a internet.')}},
 mudarmin(d){const f=S.minhasAv[d.a]||{};S.min[d.a]={nota:f.nota,ritmo:f.ritmo,confuso:f.confuso||''};const y=scrollY;render();scrollTo(0,y)},
 async avaliaraula(d){S.aula=d.a;S.tela='aula';render();setTimeout(()=>{const e=document.getElementById('minuto');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},120)},
 duvidaaula(d){S.tela='msg';S.sub='duvidas';S.f={da:d.a};render();scrollTo(0,0);setTimeout(()=>{const e=document.getElementById('dq');if(e)e.focus()},150)},
 async enviarduvida(d,b){const tx=val('dq'),aula=val('da');if(tx.length<5)return toast('Escreva a dúvida com um pouco mais de detalhe.');
  b.disabled=true;const id=S.disc+'-'+novoId(),v={uid:S.uid,d:S.disc,aula,texto:tx.slice(0,1000),mesmo:[]};
  try{await S.loja.novaDuvida(id,v);S.duv[id]=Object.assign({},v,{quando:Date.now()});S.f={};toast('Dúvida enviada. O professor responde aqui.');render()}catch(e){b.disabled=false;toast('Não foi possível enviar. Confira a internet.')}},
 async mesmo(d){const x=S.duv[d.id];if(!x)return;const m=(x.mesmo||[]).slice(),i=m.indexOf(S.uid);if(i>=0)m.splice(i,1);else m.push(S.uid);
  try{await S.loja.setDuvida(d.id,{mesmo:m});x.mesmo=m;const y=scrollY;render();scrollTo(0,y)}catch(e){toast('Não deu agora. Abra o mural de novo e tente outra vez.')}},
 async apagarduvida(d){if(S.f.apaga!==d.id){S.f.apaga=d.id;return render()}try{await S.loja.apagarDuvida(d.id);delete S.duv[d.id];S.f={};render()}catch(e){toast('Não foi possível apagar: talvez já tenha resposta.')}},
 ics(){baixar(new Blob([icsDe(S.disc)],{type:'text/calendar;charset=utf-8'}),'Agenda '+D[S.disc].curto+' IBMEC 2027.1.ics');marcaPasso('agenda');toast('Abra o arquivo para adicionar ao calendário.')},
 async salvarprefs(d,b){const t={};app.querySelectorAll('[data-pref]').forEach(i=>t[i.dataset.pref]=i.checked);t.revisao=!!val('pf_rev');const v={tipos:t,email:!!val('pf_mail'),hora:+val('pf_hora')||19};b.disabled=true;try{await S.loja.salvarPrefs2(S.uid,v);S.prefs=Object.assign({uid:S.uid},v);toast('Escolha salva.')}catch(e){toast('Não foi possível salvar.')}b.disabled=false},
 privacidade(){S.voltaPriv=S.tela;S.tela='privacidade';render();scrollTo(0,0)},
 voltapriv(){S.tela=S.voltaPriv&&S.voltaPriv!=='privacidade'?S.voltaPriv:(S.papel==='prof'?'discs':'cal');render();scrollTo(0,0)},
 notas(){ir('notas')},
 questionario(d){S.qtipo=d.t;ir('questionario')},
 qv(d,b){const st=S.qrsp[d.t]||(S.qrsp[d.t]=rascunhoQ(d.t));st.r[d.i]=+d.v;const box=b.closest('.qit');if(box)box.querySelectorAll('button[data-act=qv]').forEach(x=>x.classList.toggle('on',x===b));if(box)box.classList.remove('falta')},
 qc(d,b){const st=S.qrsp[d.t]||(S.qrsp[d.t]=rascunhoQ(d.t));st.consente=d.v==='1';marcaOn('.escq',b)},
 async enviarq(d,b){const t=d.t,st=S.qrsp[t]||rascunhoQ(t),pq=S.mural.pesquisa;app.querySelectorAll('[data-qa]').forEach(e=>{const v=e.value.trim();if(v)st.ab[e.dataset.qa]=v.slice(0,1500);else delete st.ab[e.dataset.qa]});
  const falta=QDEF[t].filter(s=>s.tipo!=='texto').flatMap(s=>s.itens.map(x=>x[0])).filter(id=>st.r[id]==null);const semC=pq&&pq.ativo&&st.consente==null;
  if(falta.length||semC){st.tentou=true;render();const e=app.querySelector('.qit.falta');if(e)e.scrollIntoView({block:'center'});return toast('Faltam '+(falta.length+(semC?1:0))+' respostas, marcadas em vermelho.')}
  b.disabled=true;try{const v={d:S.disc,r:st.r,ab:st.ab,consente:pq&&pq.ativo?st.consente:null,versao:1};await S.loja.responderQ(S.uid,t,v);S.meusQ[t]=Object.assign({tipo:t},v);delete S.qrsp[t];toast('Obrigado! Respostas enviadas.');ir('inicio')}
  catch(e){b.disabled=false;toast(/permission/i.test(e.code||e.message||'')?'O questionário foi fechado pelo professor.':'Não foi possível enviar. Confira a internet.')}},
 async revisao(){S.revAtual=null;ir('revisao');const pool=await poolDe(S.disc,null);S.revAtual={itens:escolheRevisao(pool,S.rev),pos:0,resp:[]};if(S.tela==='revisao')render()},
 rresp(d){const R=S.revAtual;if(!R)return;const i=R.pos,it=R.itens[i];if(!it||R.resp[i]!=null)return;const j=+d.j;R.resp[i]=j;
  const cx=Object.assign({},(S.rev&&S.rev.caixas)||{}),ant=cx[it.k],c=j===it.c?Math.min(5,(ant?ant.c:1)+1):1;cx[it.k]={c,p:somaDias(hoje(),INTERV[c]),v:(ant?ant.v:0)+1};
  const ds=Object.assign({},(S.rev&&S.rev.dias)||{});if(i+1===R.itens.length){ds[hoje()]=(ds[hoje()]||0)+R.itens.length;const lim=somaDias(hoje(),-90);for(const k in ds)if(k<lim)delete ds[k]}
  S.rev=Object.assign({},S.rev||{},{caixas:cx,dias:ds});const y=scrollY;render();scrollTo(0,y);
  if(!S.previa)S.loja.salvarRevisao(S.uid,S.rev).catch(()=>toast('Não foi possível guardar a revisão.'))},
 rprox(){if(S.revAtual){S.revAtual.pos++;render();scrollTo(0,0)}},
 async simulado(d){S.simul=null;ir('simulado');const pool=await poolDe(S.disc,d.b);S.simul={b:d.b,itens:embaralha(pool).slice(0,10),pos:0,resp:[],fim:false};if(S.tela==='simulado')render()},
 sresp(d){const s=S.simul;if(!s||s.fim)return;s.resp[s.pos]=+d.j;const y=scrollY;render();scrollTo(0,y)},
 sprox(){const s=S.simul;if(!s)return;if(s.pos+1<s.itens.length){s.pos++;render();scrollTo(0,0)}else on.sfim()},
 sfim(){const s=S.simul;s.fim=true;const ac=s.itens.filter((it,i)=>s.resp[i]===it.c).length,sims=((S.rev&&S.rev.simulados)||[]).concat([{b:s.b,ac,n:s.itens.length,dia:hoje()}]).slice(-12);
  S.rev=Object.assign({},S.rev||{},{simulados:sims});render();scrollTo(0,0);if(!S.previa)S.loja.salvarRevisao(S.uid,S.rev).catch(()=>{})},
 async votar(d,b){const v=S.vivo;if(!v||!v.aberta)return;b.disabled=true;try{await S.loja.votar(S.uid,S.disc,v.id,v.rodada,+d.v);S.meuVoto[v.id+'_'+v.rodada]=+d.v;const y=scrollY;render();scrollTo(0,y)}
  catch(e){const a=await S.loja.vivo(S.disc).catch(()=>null);await recebeVivo(a);toast(a&&a.aberta?'Seu voto já estava registrado.':'A votação foi encerrada.');render()}},
 /* professor: materiais */
 novomat(d){S.f={novoMat:{d:d.d,aula:d.a||'',tipo:'lista'}};render();setTimeout(()=>{const e=document.getElementById('form-mat');if(e)e.scrollIntoView({block:'start'})},60)},
 async editarmat(d){const m=S.matP[d.id];if(!m)return;if(m.protegido&&!S.conteudos[d.id]){try{S.conteudos[d.id]=await S.loja.conteudo(d.id)||{}}catch(e){S.conteudos[d.id]={}}}S.f={novoMat:Object.assign({id:d.id},m)};render();setTimeout(()=>{const e=document.getElementById('form-mat');if(e)e.scrollIntoView({block:'start'})},60)},
 cancelamat(){S.f={};render()},
 async salvarmat(d,b){
  const fm=S.f.novoMat;if(!fm)return;
  const tipo=val('m_tipo'),aula=val('m_aula'),titulo=val('m_tit'),desc=val('m_desc'),link=val('m_link'),te=document.getElementById('m_txt'),texto=te?te.value.trim():'',libS=val('m_lib'),avisa=val('m_not');
  if(titulo.length<3)return toast('Escreva um título.');if(link&&!ehUrl(link))return toast('O link precisa começar com https://');if(!link&&!texto)return toast('Cole um link ou um texto.');
  const libera=libS?new Date(libS).getTime():0;if(libS&&!isFinite(libera))return toast('Data de liberação inválida.');
  const id=fm.id||fm.d+'-'+novoId(),prot=libera>Date.now(),v={d:fm.d,aula,tipo,titulo,desc,quando:fm.quando||Date.now()};if(libera)v.libera=libera;if(prot)v.protegido=true;else{if(link)v.link=link;if(texto)v.texto=texto}
  b.disabled=true;
  try{await S.loja.salvarMaterial(id,v,prot?{link,texto}:null);S.matP[id]=v;if(prot)S.conteudos[id]={link,texto};S.f={};render();toast('Material salvo.');
   if(avisa&&!prot){const r=await notificar(alunosDe(fm.d),MODELO.material(fm.d,v));if(r!==undefined){S.loja.marcarMaterial(id,{avisado:Date.now()}).catch(()=>{});v.avisado=Date.now()}}
   else if(avisa&&prot)toast('Salvo. No dia da liberação, o app lembra você de avisar a turma.')}
  catch(e){b.disabled=false;toast('Não foi possível salvar.')}},
 async apagarmat(d){if(S.f.apaga!==d.id){S.f.apaga=d.id;return render()}try{await S.loja.apagarMaterial(d.id);delete S.matP[d.id];S.f={};render()}catch(e){toast('Não foi possível apagar.')}},
 async cobrarmat(d){const m=S.matP[d.id];if(!m)return;const ab=S.abP[d.id]||{};notificar(alunosDe(m.d).filter(u=>!ab[u]),MODELO.material(m.d,m))},
 async avisarmat(d){const m=S.matP[d.id];if(!m)return;const r=await notificar(alunosDe(m.d),MODELO.material(m.d,m));if(r!==undefined||S.demo){await S.loja.marcarMaterial(d.id,{avisado:Date.now()}).catch(()=>{});m.avisado=Date.now();render()}},
 /* professor: pergunta ao vivo */
 async abrirvivo(d,b){const x=AI[d.a],q=val('vq'),os=val('vo').split('\n').map(s=>s.trim()).filter(Boolean),cs=val('vc'),c=cs===''?null:+cs,avisa=val('vn');
  if(q.length<5)return toast('Escreva a pergunta.');if(os.length<2||os.length>5)return toast('Use de 2 a 5 alternativas, uma por linha.');if(c!=null&&c>=os.length)return toast('A alternativa certa não está na lista.');
  b.disabled=true;const pid=novoId(),v={id:pid,aula:x.id,q:q.slice(0,300),o:os.map(s=>s.slice(0,160)),rodada:1,aberta:true,mostrar:false,quando:Date.now()};
  try{await S.loja.setVivoCerta(x.d,{pid,correta:c});await S.loja.setVivo(x.d,v);S.vivoP[x.d]=v;S.vivoCerta[x.d]=c;S.votosP[pid]={1:{},2:{}};S.f={};render();if(avisa)notificar(alunosDe(x.d),MODELO.aovivo(x.d))}
  catch(e){b.disabled=false;toast('Não foi possível abrir a votação.')}},
 async fecharvivo(d){const v=Object.assign({},S.vivoP[d.d],{aberta:false});try{await S.loja.setVivo(d.d,v);S.vivoP[d.d]=v;await lerVivo(d.d);render()}catch(e){toast('Não foi possível encerrar.')}},
 async rodada2(d){const v=Object.assign({},S.vivoP[d.d],{aberta:true,rodada:2,quando:Date.now()});try{await S.loja.setVivo(d.d,v);S.vivoP[d.d]=v;render()}catch(e){toast('Não foi possível abrir a 2ª rodada.')}},
 async revelar(d){const c=S.vivoCerta[d.d];if(!Number.isInteger(c))return;const v=Object.assign({},S.vivoP[d.d],{aberta:false,mostrar:true,correta:c});try{await S.loja.setVivo(d.d,v);S.vivoP[d.d]=v;render()}catch(e){toast('Não foi possível revelar.')}},
 async novovivo(d){try{await S.loja.tirarVivo(d.d);S.vivoP[d.d]=null;render()}catch(e){toast('Não foi possível limpar.')}},
 async cobrarmin(d){const x=AI[d.a],mp=S.avP[x.id]||{};notificar(alunosDe(x.d).filter(u=>!mp[u]),MODELO.minuto(x))},
 /* professor: dúvidas */
 editaduv(d){S.f.editaDuv=d.id;render()},
 async responderduvida(d,b){const x=S.duvP[d.id],tx=val('r-'+d.id);if(!x)return;if(tx.length<2)return toast('Escreva a resposta.');const nova=!x.resposta;b.disabled=true;
  try{const p={resposta:tx.slice(0,3000),respondidaEm:Date.now()};await S.loja.setDuvida(d.id,p);Object.assign(x,p);S.f={};render();toast('Resposta publicada.');if(nova)notificar([...new Set([x.uid,...(x.mesmo||[])])].filter(u=>S.aces[u]),MODELO.duvida(x.d,x))}
  catch(e){b.disabled=false;toast('Não foi possível salvar.')}},
 async fixarduvida(d){const x=S.duvP[d.id];if(!x)return;try{await S.loja.setDuvida(d.id,{fixada:!x.fixada});x.fixada=!x.fixada;render()}catch(e){toast('Não foi possível salvar.')}},
 async apagarduvidap(d){if(S.f.apaga!==d.id){S.f.apaga=d.id;return render()}try{await S.loja.apagarDuvida(d.id);delete S.duvP[d.id];S.f={};render()}catch(e){toast('Não foi possível apagar.')}},
 /* professor: disciplina */
 async discsec(d){S.discSec=d.f;S.f={};render();await precisaDisc(d.d,d.f);if(S.tela==='disc'&&S.discSec===d.f)render()},
 async avisarq(d){notificar(alunosDe(d.d),MODELO.questionario(d.d,d.t))},
 async cobrarq(d){try{S.qP=await S.loja.questionarios()||{}}catch(e){}notificar(alunosDe(d.d).filter(u=>!S.qP[u+'_'+d.t]),MODELO.questionario(d.d,d.t))},
 async qresult(d){try{S.qP=await S.loja.questionarios()||{}}catch(e){}ir('qresult',{qd:d.d,qt:d.t})},
 qprevia(d){on.previa({d:d.d}).then(()=>{S.qtipo=d.t;S.tela='questionario';render();scrollTo(0,0)})},
 voltadisc(d){ir('disc',{discP:d.d,discSec:'avaliar'})},
 async csvq(d){baixar(new Blob([await csvQuest(d.d,d.t)],{type:'text/csv;charset=utf-8'}),QT[d.t].nome+' '+D[d.d].curto+' '+hoje()+'.csv')},
 dicq(d){baixar(new Blob([dicQuest(d.t)],{type:'text/csv;charset=utf-8'}),'Dicionario '+QT[d.t].nome+'.csv')},
 async salvarpesquisa(d){const v={titulo:val('pq_t'),caae:val('pq_c'),link:val('pq_l'),ativo:!!val('pq_a')};if(v.link&&!ehUrl(v.link))return toast('O link precisa começar com https://');if(v.ativo&&!v.caae)return toast('Informe o CAAE do projeto aprovado.');
  try{await S.loja.setPesquisa(d.d,v);(S.muralP[d.d]=S.muralP[d.d]||{}).pesquisa=v;toast(v.ativo?'O termo passa a aparecer nos questionários.':'Salvo.')}catch(e){toast('Não foi possível salvar.')}},
 async publicarnotas(d,b){
  const k=d.d,al=alunosDe(k),cols=COLS_NOTA(k).map(c=>c[0]),erros=[],lotes=[];
  for(const u of al){const v={uid:u,d:k},ant=S.notasP[u]||{};let tem=false;
   for(const c of cols){const e=app.querySelector(`[data-n="${CSS.escape(u+'|'+c)}"]`),x=lerDec(e?e.value:'');if(x===null){v[c]=null;continue}if(isNaN(x)||x<0||x>MAX_NOTA[c]){erros.push(nomeDe(u)+' · '+c);continue}v[c]=Math.round(x*100)/100;tem=true}
   if(tem||Object.keys(ant).length)lotes.push([u,Object.assign(v,{publicadoEm:Date.now()})])}
  if(erros.length)return toast('Confira: '+erros.slice(0,3).join(', ')+(erros.length>3?'…':'')+'.');
  if(!lotes.length)return toast('Nenhuma nota para publicar.');
  b.disabled=true;try{for(const[u,v]of lotes){await S.loja.setNota(u,v);S.notasP[u]=v}S.notasEd[k]={};toast('Notas de '+lotes.length+' aluno'+(lotes.length>1?'s':'')+' publicadas.');render();if(val('nt_not'))notificar(al,MODELO.notas(k))}
  catch(e){b.disabled=false;toast('Não foi possível publicar todas. Tente de novo.')}},
 sortear(d){const k=d.d,n=parseInt(val('g_n'),10),al=embaralha(alunosDe(k));if(!(n>=1&&n<=al.length))return toast('Escolha de 1 a '+al.length+' grupos.');const ed=S.gruposEd[k]=S.gruposEd[k]||grupoInicial(k);ed.n=n;ed.m={};al.forEach((u,i)=>ed.m[u]=i%n);ed.temas=(ed.temas||[]).slice(0,n);render()},
 gruposn(d){const k=d.d,n=parseInt(val('g_n'),10);if(!(n>=1&&n<=60))return toast('Escolha quantos grupos.');const ed=S.gruposEd[k]=S.gruposEd[k]||grupoInicial(k);ed.n=n;for(const u in ed.m)if(ed.m[u]>=n)delete ed.m[u];render()},
 async salvargrupos(d,b){const k=d.d,ed=S.gruposEd[k];if(!ed||!ed.n)return;const lista={},al=alunosDe(k);
  for(let i=0;i<ed.n;i++){const ms_=al.filter(u=>ed.m[u]===i);if(ms_.length)lista['g'+(i+1)]={nome:'Grupo '+(i+1),tema:(ed.temas[i]||'').trim(),membros:ms_.map(u=>({uid:u,nome:nomeDe(u)}))}}
  b.disabled=true;try{for(const u of al){const g=Object.values(lista).find(x=>x.membros.some(m=>m.uid===u));await S.loja.setMeuGrupo(u,g?{d:k,nome:g.nome,tema:g.tema,membros:g.membros.map(m=>m.nome)}:null)}await S.loja.setGruposProf(k,{lista,em:Date.now()});S.gruposP[k]={lista,em:Date.now()};toast('Grupos salvos. Cada aluno já vê o seu.');render()}
  catch(e){b.disabled=false;toast('Não foi possível salvar os grupos.')}},
 async painel(d){S.discSec='painel';ir('disc',{discP:d.d,discSec:'painel'});await precisaDisc(d.d,'painel');if(S.tela==='disc')render()},
 async exportaranalise(d){baixar(new Blob([await csvAnalise(d.d)],{type:'text/csv;charset=utf-8'}),'Dados para analise '+D[d.d].curto+' '+hoje()+'.csv')},
 async exportartudo(d,b){b.disabled=true;toast('Juntando os dados…');try{const{o}=await dadosDisciplina(d.d);baixar(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}),'Copia '+D[d.d].curto+' '+hoje()+'.json');toast('Cópia baixada.')}catch(e){toast('Não foi possível juntar os dados.')}b.disabled=false},
 async apagartudo(d,b){if(val('conf-apaga')!=='APAGAR')return toast('Escreva APAGAR no campo para confirmar.');if(S.f.apagaTudo!==d.d){S.f.apagaTudo=d.d;b.textContent='Toque de novo para apagar de vez';return}
  b.disabled=true;try{const n=await apagarDisciplina(d.d,(i,t)=>toast('Apagando '+i+' de '+t+'…'));await recarregaProf();S.f={};render();toast(n+' registros apagados.')}catch(e){b.disabled=false;toast('A exclusão parou no meio. Tente de novo.')}}
});

/* campos que não pedem novo desenho da tela */
app.addEventListener('click',e=>{const a=e.target.closest('a[data-abre]');if(a)registraAbertura(a.dataset.abre)},true);
app.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.open&&d.dataset.abre)registraAbertura(d.dataset.abre)},true);
app.addEventListener('input',e=>{
  const c=e.target;
  if(c.dataset.n){const[u,col]=c.dataset.n.split('|'),k=c.dataset.k;((S.notasEd[k]=S.notasEd[k]||{})[u]=S.notasEd[k][u]||{})[col]=c.value}
  if(c.dataset.gt!=null&&c.dataset.k){const ed=S.gruposEd[c.dataset.k];if(ed)ed.temas[+c.dataset.gt]=c.value}
  if(c.dataset.qa&&c.dataset.qt){const st=S.qrsp[c.dataset.qt]||(S.qrsp[c.dataset.qt]=rascunhoQ(c.dataset.qt));st.ab[c.dataset.qa]=c.value}
  if(c.dataset.sim){const box=c.closest('.sim');if(!box)return;const g=k=>{const i=box.querySelector(`[data-sim="${k}"]`);return i?+i.value:0};const ac=g('ac'),a1=g('a1');box.querySelectorAll('[data-simv]').forEach(x=>x.textContent=dec(x.dataset.simv==='ac'?ac:a1));const r=box.querySelector('[data-simres]');if(r)r.innerHTML=textoSim(ac,a1)}
});
app.addEventListener('change',async e=>{
  const c=e.target;
  if(c.dataset.act==='revq'){await salvaAula(c.dataset.a,{revisao:c.checked});toast(c.checked?'Quiz liberado para revisão.':'Revisão fechada.');render()}
  if(c.dataset.act==='minoff'){await salvaAula(c.dataset.a,{minutoOff:!c.checked});toast(c.checked?'A turma vai ver a avaliação desta aula.':'Avaliação desligada nesta aula.');render()}
  if(c.dataset.act==='qabre'){const d=c.dataset.d,t=c.dataset.t,v={aberto:c.checked,em:Date.now()};try{await S.loja.setQuestionario(d,t,v);const mu=S.muralP[d]=S.muralP[d]||{};mu.questionarios=Object.assign({},mu.questionarios,{[t]:v});toast(QT[t].nome+(c.checked?' aberto.':' fechado.'));render()}catch(er){toast('Não foi possível salvar.')}}
  if(c.dataset.g&&c.dataset.k){const ed=S.gruposEd[c.dataset.k];if(ed){if(c.value==='')delete ed.m[c.dataset.g];else ed.m[c.dataset.g]=+c.value}}
  if(c.dataset.act==='notascsv'&&c.files&&c.files[0]){
   const k=c.dataset.d;try{const rows=lerCSV(await c.files[0].text());if(rows.length<2)return toast('A planilha não tem linhas.');
    const cab=rows[0].map(semAc),achar=re=>cab.findIndex(h=>re.test(h)),im=achar(/matr/);if(im<0)return toast('Falta a coluna Matrícula.');
    const mapa={AP1:achar(/^ap ?1$/),AP2:achar(/^ap ?2$/),AS:achar(/^as$|substitut/),Q:achar(/quiz/),E1:achar(/^e ?1$/),E2:achar(/^e ?2$/),SEM:achar(/semin/),final:achar(/final/)};
    const porMat={};alunosDe(k).forEach(u=>porMat[String((S.insc[u]||{}).matricula||'').replace(/\D/g,'')]=u);
    const ed=S.notasEd[k]=S.notasEd[k]||{},semAluno=[];let n=0;
    rows.slice(1).forEach(r=>{const mt=String(r[im]||'').replace(/\D/g,'');if(!mt)return;const u=porMat[mt];if(!u){semAluno.push(mt);return}n++;ed[u]=ed[u]||{};for(const col in mapa){const j=mapa[col];if(j>=0&&COLS_NOTA(k).some(x=>x[0]===col)){const x=lerDec(r[j]);ed[u][col]=x==null||isNaN(x)?'':dec(x,2).replace(/,?0+$/,'')}}});
    render();toast(n+' aluno'+(n===1?'':'s')+' reconhecido'+(n===1?'':'s')+(semAluno.length?'; '+semAluno.length+' matrícula(s) sem aluno no app':'')+'. Confira e publique.')}
   catch(er){toast('Não foi possível ler a planilha.')}}
});

/* ════════ Versão 4: central de alertas, avisos programados, robô, preparo para a prova, busca, glossário, caderno, projetor e relatos ════════ */
I.mural='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg>';
I.lupa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>';
I.lapis='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/></svg>';
I.ajuste='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/></svg>';
I.tela='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/></svg>';
I.estr='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.7-5 2.7 1.1-5.5L4 9.7 9.6 9z"/></svg>';
I.relogio='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>';
I.alvo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></svg>';
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ico=(i,n=24)=>i.replace(/<svg(?: width="\d+" height="\d+")?/,`<svg width="${n}" height="${n}"`);
const as=(dataISO,h)=>pd(dataISO).getTime()+h*36e5;
const localDT=v=>{const d=new Date(v);return iso(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const HORA_INI=7,HORA_FIM=21;
const foraDeHora=()=>{const h=new Date().getHours();return h<HORA_INI||h>=HORA_FIM};
const horaAgora=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h');
const curtoP=x=>x.title.split('·')[0].trim();
Object.assign(S,{perfil:{},perfisP:{},fotoG:'',fotoN:null,ajSec:'',ajVolta:null,trocando:false,cad:{},erros:{},agend:{},robo:null,alSec:'agora',proj:null,cart:null,busca:'',mapaB:'b1',leitAntes:0,instEv:null});

/* ajustes deste aparelho: tamanho do texto, aparência e velocidade do áudio */
let AJ=null;const ajuste=()=>{let a=AJ;if(!a){a={};try{a=JSON.parse(localStorage.getItem('ibmec-ajuste')||'{}')}catch(e){}}return{z:[1,1.12,1.25].includes(a.z)?a.z:1,tema:['light','dark'].includes(a.tema)?a.tema:'',vel:[.75,1,1.25,1.5,1.75].includes(a.vel)?a.vel:1,modelo:MODELOS[a.modelo]?a.modelo:''}};
const setAjuste=p=>{AJ=Object.assign(ajuste(),p);try{localStorage.setItem('ibmec-ajuste',JSON.stringify(AJ))}catch(e){}aplicaAjuste()};
function aplicaAjuste(){const a=ajuste(),r=document.documentElement;if(a.tema)r.dataset.theme=a.tema;else delete r.dataset.theme;r.style.setProperty('--z',a.z);app.style.zoom=a.z===1?'':a.z;const m=modelo();r.dataset.modelo=m;const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=MODELOS[m].tema[escuro()?1:0];if(window.PIL){PIL.vel=a.vel;if(PIL.pele&&r._pele!==m){r._pele=m;PIL.pele(m===MODELO_PADRAO?null:m);PIL.redesenha()}}if(S.demo)barraTeste()}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.instEv=e;if(S.papel&&['inicio','ajustes','instalar'].includes(S.tela))render()});
addEventListener('appinstalled',()=>{S.instEv=null;marcaPasso('instalar');if(S.papel)render()});

/* ─── erros e relatos: o app avisa o professor quando algo quebra ─── */
const VERSAO='7.2';let nErros=0;const jaErro=new Set();
function registraErro(onde,e){
  const tx=String(e&&(e.stack||e.message)||e||'').slice(0,900),k=onde+tx.slice(0,120);
  if(!tx||jaErro.has(k)||nErros>=5||/ResizeObserver|Script error|Failed to fetch|NetworkError|Load failed/i.test(tx))return;jaErro.add(k);nErros++;
  if(!S.demo&&S.uid&&S.loja&&S.loja.relatar&&S.papel!=='login')S.loja.relatar({uid:S.uid,d:S.disc||'',tipo:'erro',texto:tx,onde:String(onde).slice(0,80),aparelho:sistema(),versao:VERSAO}).catch(()=>{});
}
addEventListener('error',e=>registraErro(S.papel+'/'+S.tela,e.error||e.message));
addEventListener('unhandledrejection',e=>{if(!/permission|offline|network|unavailable/i.test(String(e.reason&&(e.reason.code||e.reason.message)||e.reason)))registraErro(S.papel+'/'+S.tela,e.reason)});
const vQuebrou=()=>moldura(`<div class="capa"><img src="${IMG.lupa}" alt=""><h1>Algo não abriu direito</h1><p class="sub">O problema já foi registrado para o professor. Recarregue o app para continuar.</p><button class="btn pri" data-act="recarregar">Recarregar</button></div>`,'',true);

/* ─── armazenamento ─── */
function lojaV4(B,inc){return{
  perfis:()=>inc('perfis'),
  caderno:uid=>B.get('caderno/'+uid),perfil:uid=>B.get('perfis/'+uid),salvarPerfil:(uid,v)=>B.set('perfis/'+uid,{uid,foto:v.foto||'',apelido:v.apelido||'',modo:v.modo||'',quando:B.agora()}),salvarCaderno:(uid,p)=>B.set('caderno/'+uid,Object.assign({},p,{uid,quando:B.agora()}),true),
  relatar:v=>B.set('erros/'+novoId(),Object.assign({},v,{quando:B.agora()})),relatos:()=>B.lista('erros'),
  agendados:()=>B.get('professor/agendados').then(v=>v&&v.itens||{}),setAgendado:(id,v)=>B.set('professor/agendados',{itens:{[id]:v}},true),tirarAgendado:id=>B.tira('professor/agendados','itens.'+id),
  robo:()=>B.get('professor/robo'),setRobo:p=>B.set('professor/robo',p,true),
  setAgenda:v=>B.set('professor/agenda',v),
  salvarPrefs2:(uid,v)=>B.set('prefs/'+uid,Object.assign({},v,{uid,quando:B.agora()})),
  tentativasDe:aula=>B.lista('tentativas','aula',aula),
  trocarCodigo:(aula,h,codigo,ant,ate)=>B.set('professor/chamada-'+aula+'h'+h,{codigo,ant,ate}),
  contarPresencas:ah=>B.contar?B.contar('presencas','aula',ah):B.lista('presencas','aula',ah).then(o=>Object.keys(o).length),
  setLimite:(d,v)=>B.set('mural/'+d,{limiteFaltas:v},true)
}}
async function salvaCad(p){
  const funde=(a,b)=>{for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])){a[k]=funde(Object.assign({},a[k]),b[k])}else a[k]=b[k]}return a};
  S.cad=funde(Object.assign({},S.cad||{}),p);
  if(S.previa||!S.uid)return true;
  try{await S.loja.salvarCaderno(S.uid,p);return true}catch(e){toast('Não foi possível guardar. Confira a internet.');return false}
}

/* ─── cabeçalho: busca e sino ─── */
const btIco=(act,ic,lb,n)=>`<button class="hic" data-act="${act}" aria-label="${lb}${n?': '+n+' novos':''}">${ico(ic)}${n?`<span class="badge">${n>9?'9+':n}</span>`:''}</button>`;
const iconesAluno=()=>btIco('busca',I.lupa,'Buscar')+btIco('alertas',I.sino,'Alertas',novosAlertas())+btConta();
const faixaPrevia=()=>`<div class="faixap"><span>Prévia: o app como o aluno vê</span><button data-act="sairprevia">Sair</button></div>`;
const iconesProf=()=>btIco('busca',I.lupa,'Buscar')+btIco('alertas',I.sino,'Alertas',novidadesProf().length+paraAvisar().length)+btConta();

/* ─── aluno: tudo o que pode virar alerta, montado do que já está no app ─── */
function alertasAluno(){
  const d=S.disc,ag=Date.now(),o=[],lim=ag-45*864e5;
  const p=(k,ic,quando,tit,sub,ir,oc)=>{if(quando&&quando<=ag+6e5&&quando>lim)o.push({k,ic,quando,tit,sub:sub||'',ir,oc})};
  avisosDe(S.mural).forEach(a=>p('av-'+a.id,I.mural,ms(a.quando),a.titulo,a.texto.replace(/\s+/g,' ').slice(0,110),'avisos'));
  tarefasDe(S.mural).filter(x=>!x.encerrada).forEach(x=>{
   p('tf-'+x.id,I.livro,ms(x.quando),'Tarefa: '+x.titulo,x.prazo?'Prazo: '+longo(x.prazo):'Sem prazo marcado','tarefa-'+x.id);
   if(x.prazo&&!S.minhasEnt[x.id]){const n=[0,1,3].find(n=>as(somaDias(x.prazo,-n),10)<=ag);if(n!=null&&dias(x.prazo)>=0)p('pz-'+x.id,I.relogio,as(somaDias(x.prazo,-n),10),dias(x.prazo)===0?'O prazo é hoje: '+x.titulo:'Prazo '+quando(x.prazo)+': '+x.titulo,'Você ainda não entregou.','tarefa-'+x.id,1)}});
  Object.entries(S.mats).forEach(([id,m])=>{const q=m.libera?m.libera:ms(m.quando);p('mt-'+id,I.livro,q,(m.libera?'Liberado: ':'Novo: ')+m.titulo,(TMAT[m.tipo]||'Material')+(m.aula&&AI[m.aula]?' · Aula '+AI[m.aula].n:''),m.aula?'aula-'+m.aula:'estudar')});
  const rs=S.conv.filter(m=>m.de==='prof').at(-1);if(rs)p('cv',I.mural,ms(rs.quando),'Resposta do professor',rs.texto.replace(/\s+/g,' ').slice(0,110),'conversa');
  Object.entries(S.duv).forEach(([id,x])=>{if(x.resposta&&(x.uid===S.uid||(x.mesmo||[]).includes(S.uid)))p('dv-'+id,I.quiz,ms(x.respondidaEm),'Dúvida respondida',x.texto.slice(0,110),'duvidas')});
  if(S.nota&&S.nota.publicadoEm)p('nt',I.ok,ms(S.nota.publicadoEm),'Notas atualizadas','Veja em Minhas notas.','notas');
  const qs=S.mural.questionarios||{};Object.keys(QT).forEach(t=>{if((qs[t]||{}).aberto&&!S.meusQ[t])p('qs-'+t,I.quiz,ms(qs[t].em),QT[t].nome+' aberto',QT[t].tempo+' · não vale nota','questionario-'+t)});
  const xs=L.filter(x=>x.d===d);
  xs.filter(x=>x.kind==='aula'&&x.quiz&&(S.cfg[x.id]||{}).quizAberto&&!S.minhas[x.id]&&dias(x.date)<=0&&dias(x.date)>-15).forEach(x=>p('qz-'+x.id,I.quiz,as(x.date,11),'Quiz da Aula '+x.n+' aberto','Três perguntas. Conta para a AC.','aula-'+x.id));
  xs.filter(x=>x.kind==='prova'&&!x.op&&dias(x.date)>=0).forEach(x=>{const n=[1,3,7].find(n=>as(somaDias(x.date,-n),18)<=ag);if(n!=null)p('pv-'+x.id,I.alvo,as(somaDias(x.date,-n),18),dias(x.date)===0?curtoP(x)+' é hoje':curtoP(x)+' '+quando(x.date),'Veja o que ainda falta revisar.','prova',1)});
  const am=xs.find(x=>x.kind==='aula'&&dias(x.date)>=0&&dias(x.date)<=1&&as(somaDias(x.date,-1),18)<=ag);if(am)p('vp-'+am.id,I.relogio,as(somaDias(am.date,-1),18),(dias(am.date)?'Amanhã':'Hoje')+' tem aula','Aula '+am.n+': '+am.title,'aula-'+am.id);
  if(S.vivo&&S.vivo.aberta)p('vv',I.quiz,ms(S.vivo.quando),'Pergunta ao vivo aberta',S.vivo.q,'inicio',1);
  return o.sort((a,b)=>b.quando-a.quando).slice(0,50);
}
const novosAlertas=()=>{const c=+S.leit.central||0;return alertasAluno().filter(a=>a.quando>c).length};
const haQuanto=v=>{const m=Math.max(0,(Date.now()-v)/6e4);return m<1?'agora':m<60?'há '+Math.floor(m)+' min':m<1440&&iso(new Date(v))===hoje()?'há '+Math.floor(m/60)+' h':dataHora(v)};
function linhaAlerta(a,novo){return `<button class="al${novo?' novo':''}${a.oc?' forte':''}" data-act="iralerta" data-ir="${esc(a.ir)}"><span class="ali">${ico(a.ic,22)}</span><span class="alt"><b>${esc(a.tit)}</b>${a.sub?`<span>${esc(a.sub)}</span>`:''}<small>${haQuanto(a.quando)}</small></span></button>`}
function vAlertasAluno(){
  const xs=alertasAluno(),c=S.leitAntes,nv=xs.filter(a=>a.quando>c),an=xs.filter(a=>a.quando<=c);
  let h=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h1>Alertas</h1><button class="lk" data-act="ajustes" data-s="alertas">O que receber</button></div>`;
  if(S.notif!=='ligado')h+=vLigarAlertas(false);
  if(nv.length)h+=`<div class="sec"><h2 style="margin:4px 0">Novos</h2><div class="als">${nv.map(a=>linhaAlerta(a,true)).join('')}</div></div>`;
  if(an.length)h+=`<div class="sec"><h2 style="margin:8px 0 4px">Anteriores</h2><div class="als">${an.map(a=>linhaAlerta(a,false)).join('')}</div></div>`;
  if(!xs.length)h+=vazio('Nenhum alerta por enquanto','Véspera de aula, prova, prazo, material novo e resposta do professor ficam guardados aqui, mesmo com os alertas do celular desligados.');
  return h+'<div style="height:16px"></div>';
}
function selo(n){try{if(!('setAppBadge'in navigator))return;(n?navigator.setAppBadge(n):navigator.clearAppBadge()).catch(()=>{})}catch(e){}}

/* ─── ligar os alertas: explica antes de pedir e ajuda quando o celular bloqueou ─── */
const noApp=()=>/Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent);
const passosIphone=()=>`<ol class="pts"><li>Abra este endereço no <b>Safari</b>${noApp()?' (agora você está dentro de outro app)':''}.</li><li>Toque em <b>Compartilhar</b>. Nos iPhones com iOS 26, ele fica dentro do botão com três pontos.</li><li>Escolha <b>Adicionar à Tela de Início</b> e confirme.</li><li>Abra o app pelo ícone novo e volte aqui para ligar os alertas.</li></ol>`;
function vLigarAlertas(completo){
  const n=S.notif,bt=(t,dis)=>`<button class="btn pri" data-act="notif" ${dis?'disabled':''}>${t}</button>`;
  if(n==='ligado')return `<div class="card"><div class="ln"><div style="display:flex;gap:10px;align-items:center;color:var(--teal)">${I.ok}<b>Alertas ligados neste aparelho</b></div></div><div class="btns" style="margin-top:10px"><button class="btn" data-act="testaralerta">Mandar um teste</button></div>${completo?'<p class="peq mut" style="margin-top:8px">Se o teste não aparecer, confira se o celular está no modo Não perturbe ou Foco.</p>':''}</div>`;
  if(n==='instalar')return `<div class="card destaque"><h3>Alertas no iPhone</h3><p class="peq" style="margin:4px 0 8px">No iPhone, os alertas só chegam com o app na Tela de Início. São quatro passos:</p>${passosIphone()}</div>`;
  if(n==='negado')return `<div class="card destaque"><h3>O celular está bloqueando os alertas</h3><p class="peq" style="margin:4px 0 8px">Só você consegue liberar:</p><ol class="pts">${sistema()==='iPhone'?'<li>Abra <b>Ajustes</b> › <b>Notificações</b> do iPhone.</li><li>Procure <b>Prof. Fagner</b> e ligue <b>Permitir Notificações</b>.</li>':sistema()==='Android'?'<li>Segure o ícone do app e toque em <b>Informações do app</b> › <b>Notificações</b> › <b>Permitir</b>.</li><li>No navegador: toque no ícone ao lado do endereço › <b>Permissões</b> › <b>Notificações</b>.</li>':'<li>Clique no ícone ao lado do endereço do site.</li><li>Em <b>Notificações</b>, escolha <b>Permitir</b>.</li>'}<li>Volte aqui e toque no botão.</li></ol><div class="btns" style="margin-top:8px"><button class="btn pri" data-act="reverealerta">Já liberei</button></div></div>`;
  if(n==='sem'&&!S.demo&&!S.previa)return `<div class="card"><h3>Este navegador não recebe alertas</h3><p class="peq mut" style="margin-top:4px">No Android, abra o app no Chrome. No iPhone, no Safari, com o iOS 16.4 ou mais novo. Enquanto isso, tudo continua aparecendo nesta tela.</p></div>`;
  return `<div class="card destaque"><h3>Ligue os alertas no celular</h3><p class="peq" style="margin:4px 0 10px">Véspera de aula, prova chegando, prazo de entrega, material novo e resposta do professor. No máximo um lembrete por dia, e os automáticos não chegam entre 21h e 7h.</p>${bt('Ligar os alertas',S.previa||S.demo)}${S.previa||S.demo?'<p class="peq mut" style="margin-top:8px">Na prévia, este botão fica desligado.</p>':''}</div>`;
}
function vInstalar(){
  const s=sistema();
  let c='';
  if(instalado())c=`<div class="card ok">${I.ok}<b>O app já está instalado neste aparelho.</b></div>`;
  else if(S.instEv)c=`<div class="card"><p class="peq">O app ocupa quase nada de espaço e abre com um toque, sem a barra do navegador.</p><button class="btn pri" style="margin-top:10px" data-act="instalaragora">Instalar o app</button></div>`;
  else if(s==='iPhone')c=`<div class="card">${passosIphone()}</div>`;
  else if(s==='Android')c=`<div class="card"><ol class="pts"><li>No Chrome, toque nos <b>três pontos</b>, no alto da tela.</li><li>Escolha <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.</li><li>Confirme e abra pelo ícone novo.</li></ol></div>`;
  else c=`<div class="card"><p class="peq">No computador, use o ícone de instalar que aparece na barra de endereço do Chrome ou do Edge. No celular, abra este endereço pelo próprio celular.</p></div>`;
  return `<button class="lk voltar" data-act="voltarde">← Voltar</button><h1>Colocar o app na tela inicial</h1>${c}`;
}

/* ─── primeiros passos ─── */
const passosFeitos=()=>{try{return JSON.parse(localStorage.getItem('ibmec-passos-'+S.uid+S.disc)||'{}')}catch(e){return{}}};
const marcaPasso=k=>{try{const p=passosFeitos();p[k]=1;localStorage.setItem('ibmec-passos-'+S.uid+S.disc,JSON.stringify(p))}catch(e){}};
function listaPassos(){
  const f=S.previa?{}:passosFeitos(),o=[];
  if(PL.uso)o.push(['uso',!S.previa&&usoVisto(),'Ver como usar o app',PIL.tempo('uso').replace(/ s$/,'')+', com a voz do professor','data-act="uso"']);
  o.push(['alertas',S.notif==='ligado','Ligar os alertas','Véspera, prova, prazo e respostas','data-act="ajustes" data-s="alertas"']);
  if(sistema()!=='Computador'||S.previa)o.push(['instalar',instalado()||f.instalar,'Colocar o app na tela inicial','Abre com um toque','data-act="instalar"']);
  o.push(['agenda',f.agenda,'Levar as datas para o calendário','Aulas, provas e prazos','data-act="ics"']);
  const pp=pilulasDe(S.disc)[0];if(pp)o.push(['pilula',f.pilula||Object.keys((S.cad&&S.cad.vistas)||{}).length>0,'Ver a primeira pílula',PIL.tempo(pp)+', com a voz do professor',`data-act="pilula" data-a="${pp}"`]);
  return o;
}
function vPassos(){
  if(!S.previa&&passosFeitos().fim)return '';
  const o=listaPassos(),n=o.filter(x=>x[1]).length,falta=o.filter(x=>!x[1]).slice(0,3);if(!falta.length)return '';
  return `<div class="card passos"><div class="ln"><h3>Primeiros passos</h3><span class="peq mut">${n} de ${o.length}</span></div>${falta.map(([k,ok,t,s,act])=>`<button class="passo" ${act}><span class="pbol">${o.findIndex(x=>x[0]===k)+1}</span><span><b>${t}</b><small>${s}</small></span></button>`).join('')}${S.previa?'':'<button class="lk" style="font-size:13px;min-height:36px;color:var(--mute)" data-act="fimpassos">Não mostrar mais</button>'}</div>`;
}

/* ─── perfil: foto e apelido. Vale na hora neste aparelho; o banco leva para os outros ─── */
const FOTO_OK=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const chPerfil=()=>'ibmec-perfil-'+(S.uid||'prof');
const limpaPerfil=v=>({foto:v&&FOTO_OK.test(v.foto||'')?v.foto:'',apelido:String(v&&v.apelido||'').slice(0,40),modo:v&&['foto','letra'].includes(v.modo)?v.modo:''});
function perfilLocal(){try{const v=JSON.parse(localStorage.getItem(chPerfil())||'null');return v?Object.assign(limpaPerfil(v),v.pend?{pend:true}:{}):{}}catch(e){return{}}}
const guardaPerfil=()=>{try{localStorage.setItem(chPerfil(),JSON.stringify(S.perfil))}catch(e){}};
/* o que ficou só no aparelho (sem internet ou com as regras antigas) sobe na próxima abertura */
function recebePerfil(v){
  if(S.previa)return;
  if(S.perfil&&S.perfil.pend){if(S.uid&&!S.demo)S.loja.salvarPerfil(S.uid,S.perfil).then(()=>{delete S.perfil.pend;guardaPerfil()},()=>{});return}
  if(v){S.perfil=limpaPerfil(v);guardaPerfil()}
}
async function salvaPerfil(p){
  S.perfil=Object.assign(limpaPerfil(S.perfil),p,{pend:true});guardaPerfil();
  if(S.demo||!S.uid||S.previa){delete S.perfil.pend;guardaPerfil();return true}
  if(navigator.onLine===false)return false;
  try{await Promise.race([S.loja.salvarPerfil(S.uid,S.perfil),new Promise((_,n)=>setTimeout(()=>n(new Error('demora')),8000))]);delete S.perfil.pend;guardaPerfil();return true}catch(e){return false}
}
const nomeConta=()=>S.papel==='prof'?'Prof. Fagner Dias':(S.minhaInsc&&S.minhaInsc.nome)||S.nomeG||'';
const chamado=()=>S.previa?'':(S.perfil||{}).apelido||nomeConta().trim().split(/\s+/)[0]||'';
const iniciais=n=>{const p=String(n||'').replace(/\(.*?\)/g,'').trim().split(/\s+/).filter(Boolean);return((p[0]||'')[0]||'').toUpperCase()+(p.length>1?p.at(-1)[0].toUpperCase():'')};
const pessoa='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8.500" r="4.200"/><path d="M3.500 21c0-4.700 3.800-7.500 8.500-7.500s8.500 2.800 8.500 7.500z"/></svg>';
const rodela=(src,nome,n)=>`<span class="avt" style="--a:${n}px">${esc(iniciais(nome))||pessoa}${src?`<img src="${esc(src)}" alt="" referrerpolicy="no-referrer">`:''}</span>`;
function avatar(n,p){p=p||S.perfil||{};const src=S.previa||p.modo==='letra'?'':p.modo==='foto'&&p.foto?p.foto:S.papel==='prof'?IMG.rosto:S.fotoG||'';return rodela(src,S.previa?'':nomeConta(),n)}
const avatarDe=(u,n)=>{const v=limpaPerfil((S.perfisP||{})[u]);return rodela(v.modo==='foto'?v.foto:'',nomeDe(u),n)};
const apelidoDe=u=>limpaPerfil((S.perfisP||{})[u]).apelido;
/* foto que não abre dá lugar às iniciais */
app.addEventListener('error',e=>{if(e.target.matches&&e.target.matches('.avt img'))e.target.remove()},true);
const btConta=()=>`<button class="hic conta" data-act="ajustes" aria-label="Sua conta e ajustes">${avatar(32)}</button>`;
/* recorta em quadrado, um pouco acima do meio, onde o rosto costuma ficar */
async function reduzFoto(f){
  const u=URL.createObjectURL(f);
  try{const im=new Image();im.src=u;await im.decode();const w=im.naturalWidth,h=im.naturalHeight,l=Math.min(w,h);if(!l)throw new Error('vazia');
   const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);g.imageSmoothingQuality='high';g.drawImage(im,(w-l)/2,(h-l)*.35,l,l,0,0,256,256);
   for(const q of[.85,.7,.5,.3]){const d=c.toDataURL('image/jpeg',q);if(d.length<=58000)return d}throw new Error('grande')}
  finally{URL.revokeObjectURL(u)}
}
/* outra pessoa entrou neste aparelho sem a anterior sair: a cópia guardada da primeira não serve */
function trocouConta(uid){try{const a=localStorage.getItem('ibmec-uid');if(a&&a!==uid)Object.keys(localStorage).filter(k=>/^ibmec-(sync|inc|dia|guardadas)/.test(k)||/^ibmec-perfil/.test(k)&&!k.endsWith(uid)).forEach(k=>localStorage.removeItem(k));localStorage.setItem('ibmec-uid',uid)}catch(e){}}

/* ─── conta e ajustes ─── */
const deConta=()=>['ajustes','instalar','relatar'].includes(S.tela)||S.tela==='privacidade'&&S.voltaPriv==='ajustes';
const liAj=(act,ic,t,s)=>`<button class="row" ${act}><div class="dt" style="color:var(--teal)">${ico(ic)}</div><div><div class="tt">${t}</div><div class="sb">${s}</div></div><div class="ic">›</div></button>`;
const segAj=(k,ops,v)=>`<div class="seg">${ops.map(([x,l])=>`<button data-act="ajuste" data-k="${k}" data-v="${x}" class="${String(v)===String(x)?'on':''}" aria-pressed="${String(v)===String(x)}">${l}</button>`).join('')}</div>`;
const TEMAS={'':'como o celular',light:'clara',dark:'escura'};
function vAjustes(){
  const s=S.ajSec,prof=S.papel==='prof';
  if(s==='perfil')return vPerfil();if(s==='visual')return vVisual();if(s==='alertas'&&!prof)return vPrefsAlertas();if(s==='dados')return vMeusDados();if(s==='ajuda')return vAjuda();
  const a=ajuste(),nm=S.previa?'Aluno da turma':nomeConta(),ins=S.minhaInsc||{},ap=(S.perfil||{}).apelido;
  return `<button class="lk voltar" data-act="fechaconta">← Voltar</button><h1>Conta e ajustes</h1>
  <button class="card perf" data-act="ajustes" data-s="perfil">${avatar(68)}<span class="f1"><b>${esc(nm)}</b>${ap?`<small>Como chamar: ${esc(ap)}</small>`:''}${S.email&&!S.previa?`<small>${esc(S.email)}</small>`:''}<small>${prof?'Central do professor':esc(D[S.disc].nome)}</small><span class="edt">Editar perfil</span></span></button>
  <div>${liAj('data-act="ajustes" data-s="visual"',I.tela,'Aparência e leitura',`${MODELOS[modelo()].nome}, ${TEMAS[a.tema]}, voz a ${dec(a.vel,2).replace(/,?0+$/,'')}×`)}
  ${prof?liAj('data-act="alertas"',I.sino,'Alertas','Avisos à turma, robô e quem recebe'):liAj('data-act="ajustes" data-s="alertas"',I.sino,'Alertas',S.notif==='ligado'?'Ligados neste aparelho':'O que receber e a que horas')}
  ${liAj('data-act="ajustes" data-s="dados"',I.livro,'Dados e privacidade',prof?'O que o app guarda e quem vê':'Aulas guardadas, cópia dos seus dados')}
  ${liAj('data-act="ajustes" data-s="ajuda"',I.quiz,'Ajuda',prof?'Como usar, compartilhar o app':'Como usar, instalar, relatar um problema')}</div>
  ${S.previa||S.demo?'<p class="mut peq">Na prévia e na demonstração não há conta para trocar nem sair.</p>':`<div class="card"><h3>Entrar com outro e-mail</h3><p class="peq mut" style="margin:3px 0 11px">Você está com ${esc(S.email||'a sua conta Google')}. Ao sair ou trocar, a cópia guardada neste aparelho é apagada; o que está na sua conta continua lá.</p><div class="btns"><button class="btn" data-act="trocarconta">Trocar de conta</button><button class="btn err" data-act="sair">Sair da conta</button></div></div>`}
  <p class="mut" style="font-size:12px;text-align:center">Versão ${VERSAO}</p>`;
}
const voltaAj=t=>`<button class="lk voltar" data-act="ajustes">← Conta e ajustes</button><h1>${t}</h1>`;
function vPerfil(){
  const p=Object.assign({},S.perfil,S.fotoN||{}),prof=S.papel==='prof',ins=S.minhaInsc||{},temFoto=p.modo==='foto'&&p.foto,off=S.previa?'disabled':'',padrao=prof||S.fotoG;
  return voltaAj('Seu perfil')+`<div class="card pfoto">${avatar(112,p)}<div class="btns"><label class="btn file ${S.previa?'mut':''}">${temFoto?'Trocar a foto':'Escolher uma foto'}<input type="file" accept="image/*" id="pf-foto" aria-label="Escolher uma foto" ${off}></label>
   ${padrao&&p.modo?`<button class="btn lin" data-act="modofoto" data-v="" ${off}>${prof?'Usar o desenho do app':'Usar a foto do Google'}</button>`:''}${p.modo!=='letra'&&(temFoto||padrao)?`<button class="btn lin" data-act="modofoto" data-v="letra" ${off}>Ficar sem foto</button>`:''}</div>
   <p class="peq mut">${prof?'A foto aparece só para você.':'Só você e o professor veem a foto.'}</p></div>
  <div class="campo"><label for="pf-ap">Como quer ser chamado?</label><input type="text" id="pf-ap" maxlength="40" autocomplete="nickname" placeholder="${esc(nomeConta().trim().split(/\s+/)[0]||'')}" value="${esc(S.f['pf-ap']??p.apelido??'')}"></div>
  <button class="btn pri" data-act="salvarperfil" ${off}>Salvar</button>
  ${prof||S.previa?'':`<div class="card"><h3 style="margin-bottom:4px">Dados da matrícula</h3><table class="dad"><tbody><tr><th>Nome</th><td>${esc(ins.nome||'')}</td></tr><tr><th>Matrícula</th><td>${esc(ins.matricula||'')}</td></tr><tr><th>Disciplina</th><td>${esc(D[S.disc].nome)}</td></tr>${S.email?`<tr><th>E-mail</th><td>${esc(S.email)}</td></tr>`:''}</tbody></table><p class="peq mut" style="margin-top:9px">Presença e nota dependem destes dados, então quem corrige é o professor.</p><button class="lk" data-act="pedirdado" data-q="corrigir">Pedir uma correção</button></div>`}`;
}
function vVisual(){
  const a=ajuste();
  return voltaAj('Aparência e leitura')+vEscolheModelo()+`<div class="card"><h3 style="margin-bottom:8px">Claro ou escuro</h3>${segAj('tema',[['light','Claro'],['dark','Escuro'],['','Como o celular']],a.tema)}</div>
  <div class="card"><h3 style="margin-bottom:8px">Tamanho do texto</h3>${segAj('z',[[1,'Normal'],[1.12,'Maior'],[1.25,'Bem maior']],a.z)}</div>
  <div class="card"><h3 style="margin-bottom:8px">Velocidade da voz</h3>${segAj('vel',[[.75,'0,75×'],[1,'1×'],[1.25,'1,25×'],[1.5,'1,5×'],[1.75,'1,75×']],a.vel)}<p class="peq mut" style="margin-top:8px">Vale para as pílulas e o esquenta.</p></div>
  <p class="peq mut">Estas escolhas ficam neste aparelho.</p>`;
}
function vPrefsAlertas(){
  const p=(S.prefs&&S.prefs.tipos)||{},pr=S.prefs||{};
  return voltaAj('Alertas')+vLigarAlertas(true)+`<div class="card"><h3 style="margin-bottom:6px">O que quer receber</h3>${CATS.map(([k,t,s])=>`<label class="opc lin2"><input type="checkbox" data-pref="${k}" ${p[k]===false?'':'checked'}><span>${t}${s?`<small>${s}</small>`:''}</span></label>`).join('')}
   <label class="opc lin2"><input type="checkbox" id="pf_rev" ${p.revisao===true?'checked':''}><span>Lembrete da revisão do dia<small>Só nos dias em que você ainda não revisou. Para sozinho se você ignorar cinco seguidos.</small></span></label>
   <div class="campo" style="margin:2px 0 8px 30px;width:auto"><label for="pf_hora" class="mut">Horário da revisão</label><select id="pf_hora" style="max-width:130px">${[8,12,17,19,20].map(x=>`<option value="${x}"${(pr.hora||19)===x?' selected':''}>${x}h</option>`).join('')}</select></div>
   <label class="opc lin2"><input type="checkbox" id="pf_mail" ${pr.email===true?'checked':''}><span>Se os alertas não chegarem, mandar por e-mail<small>Só provas, prazos e avisos do professor, para ${esc(S.email||'o e-mail da sua conta')}. As mensagens saem marcadas como automáticas.</small></span></label>
   <button class="btn pri" style="margin-top:8px" data-act="salvarprefs" ${S.previa?'disabled':''}>Salvar</button></div>`;
}
function vMeusDados(){
  const prof=S.papel==='prof',g=Object.keys(guardadas()).filter(id=>AI[id]&&AI[id].d===S.disc).sort();
  return voltaAj('Dados e privacidade')+(prof?'':`<div class="card"><h3>Aulas guardadas neste aparelho</h3>${g.length?`<p class="peq mut" style="margin:3px 0 10px">${g.length===1?'Uma aula abre':g.length+' aulas abrem'} sem internet: ${g.map(id=>'Aula '+AI[id].n).join(', ')}.</p><button class="btn" data-act="tiraguardadas">Apagar do aparelho</button>`:'<p class="peq mut" style="margin-top:3px">Nenhuma ainda. No fim de cada aula há o botão “Guardar para usar sem internet”.</p>'}</div>
  <div class="card"><h3>Cópia dos seus dados</h3><p class="peq mut" style="margin:3px 0 10px">Cadastro, presenças, respostas, entregas, mensagens, notas e caderno, em um arquivo.</p><button class="btn" data-act="meusdados" ${S.previa?'disabled':''}>Baixar a cópia</button></div>`)+
  `<div>${liAj('data-act="privacidade"',I.livro,'Como seus dados são usados','Quem vê e por quanto tempo fica')}${prof||S.previa?'':liAj('data-act="pedirdado" data-q="excluir"',I.mural,'Pedir a exclusão dos dados','Abre a conversa com o professor, com o pedido escrito')}</div>`;
}
function vAjuda(){
  const prof=S.papel==='prof';
  return voltaAj('Ajuda')+`<div>${PL.uso?liAj('data-act="uso"',I.pil,'Como usar o app',PIL.tempo('uso').replace(/ s$/,'')+', com a voz do professor'):''}${prof?liAj('data-act="convite"',I.turma,'Convidar a turma','Endereço, QR e mensagem pronta'):liAj('data-act="instalar"',I.casa,'Instalar o app',instalado()?'Já está na tela inicial':'Abre com um toque')+liAj('data-act="relatar"',I.lapis,'Relatar um problema','Algo não abriu ou está errado')+liAj('data-act="tab" data-t="msg" data-s="prof"',I.mural,'Falar com o professor','Conversa particular no Mural')}</div>${insta()}`;
}
/* os alertas desta conta deixam de vir para este aparelho; sem internet, não segura a saída */
const soltaAparelho=()=>Promise.race([idAparelho().then(i=>S.loja.tirarAparelho(i)).catch(()=>{}),new Promise(s=>setTimeout(s,2500))]);
/* ações da conta */
const ACOES_CONTA={
 fechaconta(){const v=S.ajVolta||{t:'inicio'};S.tela=v.t;if(v.a)S.aula=v.a;S.ajSec='';S.f={};render();scrollTo(0,0)},
 modofoto(d){lerF();S.fotoN={modo:d.v,foto:''};render()},
 async salvarperfil(d,b){b.disabled=true;const p=Object.assign({apelido:val('pf-ap').slice(0,40)},S.fotoN||{}),ok=await salvaPerfil(p);S.fotoN=null;S.f={};if(S.tela==='ajustes'){S.ajSec='';render();scrollTo(0,0)}toast(ok?'Perfil salvo.':'Salvo neste aparelho. O app tenta enviar de novo na próxima vez que abrir.')},
 async tiraguardadas(){try{localStorage.removeItem('ibmec-guardadas');if(window.caches)await caches.delete('ibmec-midia')}catch(e){}render();toast('Aulas apagadas do aparelho.')},
 meusdados(){const p=Object.assign({},S.perfil);delete p.pend;const o={geradoEm:new Date().toISOString(),conta:{email:S.email||'',codigo:S.uid},cadastro:S.minhaInsc,perfil:p,presencas:S.minhasPres,quizzes:S.minhas,revisoes:S.rev,entregas:S.minhasEnt,mensagens:S.conv,duvidas:Object.values(S.duv).filter(x=>x.uid===S.uid),avaliacoesDasAulas:S.minhasAv,questionarios:S.meusQ,materiaisAbertos:S.aber,notas:S.nota,grupo:S.grupo,caderno:S.cad,alertas:S.prefs};baixar(new Blob([JSON.stringify(o,(k,v)=>v&&typeof v.toMillis==='function'?new Date(v.toMillis()).toISOString():v,1)],{type:'application/json'}),'Meus dados '+D[S.disc].curto+' '+hoje()+'.json')},
 pedirdado(d){S.tela='msg';S.sub='prof';S.f={msg:d.q==='excluir'?'Professor, peço a exclusão dos meus dados do app.':'Professor, preciso corrigir meu cadastro no app. O certo é: '};render();const e=document.getElementById('msg');if(e){e.scrollIntoView({block:'center'});e.focus()}},
 /* a janela do Google abre na hora do toque; se a pessoa desistir, continua na conta em que estava */
 async trocarconta(d,b){
  const F=S.F;if(!F)return;const antes=S.uid,p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});S.trocando=true;b.disabled=true;
  const tk=meuToken,volta=()=>{S.trocando=false;b.disabled=false;if(tk)ligarNotif(false).catch(()=>{})};
  try{const j=F.signInWithPopup(F.auth,p);if(tk)soltaAparelho();const r=await j;if(r.user.uid===antes){volta();return toast('Você já está nessa conta.')}
   toast('Entrando com '+(r.user.email||'a outra conta')+'…');pararFala();paraEscutas();tiraFaixa();selo(0);await limpaAparelho();location.reload()}
  catch(e){volta();const c=e&&e.code||'';if(/popup-closed|cancelled-popup/.test(c))return;if(/popup-blocked|operation-not-supported/.test(c)){toast('O navegador bloqueou a janela do Google. Toque em Sair da conta e entre com o outro e-mail.')}else toast('Não foi possível trocar agora. Confira a internet.')}}
};
app.addEventListener('change',async e=>{const c=e.target;if(c.id!=='pf-foto'||!c.files||!c.files[0])return;const f=c.files[0];lerF();try{S.fotoN={modo:'foto',foto:await reduzFoto(f)};render();toast('Toque em Salvar para ficar com esta foto.')}catch(x){toast('Este arquivo não abriu como foto. Escolha outro.')}});
function vRelatar(){return `<button class="lk voltar" data-act="ajustes" data-s="ajuda">← Ajuda</button><h1>Relatar um problema</h1><p class="peq mut">O professor recebe o relato com o tipo do seu aparelho. Dúvida sobre a matéria vai em Mural › Dúvidas.</p><div class="campo"><label for="rl">O que aconteceu?</label><textarea id="rl" rows="5" maxlength="1200" placeholder="Ex.: toquei em Abrir na Lista 2 e o arquivo pediu permissão.">${esc(S.f.rl||'')}</textarea></div><button class="btn pri" data-act="enviarrelato" ${S.previa?'disabled':''}>Enviar</button>`}

/* ─── preparo para a prova ─── */
function provaPerto(d){return L.find(x=>x.d===d&&x.kind==='prova'&&!x.op&&dias(x.date)>=0&&dias(x.date)<=14)}
const provaDoBloco=(d,b)=>L.find(x=>x.d===d&&x.kind==='prova'&&!x.op&&(b==='b1'?/AP1/:/AP2/).test(x.title));
const aulasDoBloco=(d,b)=>L.filter(x=>x.d===d&&x.kind==='aula'&&blocoDe(x)===b);
function sinaisAula(x){
  const r=S.minhas[x.id],cx=(S.rev&&S.rev.caixas)||{},ks=Object.keys(cx).filter(k=>k.startsWith(x.id+'_')),cad=S.cad||{},ct=cad.cartas||{},cs=GLOS.filter(g=>g.aula===x.id&&ct[g.id]);
  const q=r&&+r.total?r.acertos/r.total:null,rv=ks.length?media(ks.map(k=>cx[k].c))/5:null,ca=cs.length?media(cs.map(g=>ct[g.id].c))/5:null,nv=({1:.2,2:.6,3:1})[(cad.nivel||{})[x.id]]??null;
  const v=[q,rv,ca,nv].filter(a=>a!=null),p=v.length?media(v):null,pil=!!(cad.vistas||{})[x.id];
  return{q:r,rv:ks.length,ca:cs.length,nv:(cad.nivel||{})[x.id]||0,pil,p,st:p==null?(pil?'indo':'nao'):p>=.75?'firme':p>=.45?'indo':'rever'};
}
const EST={firme:'Firme',indo:'Em andamento',rever:'Rever',nao:'Não começou'};
function resumoBloco(d,b){const xs=aulasDoBloco(d,b).filter(x=>x.date<=hoje()||provaPerto(d)),o={firme:0,indo:0,rever:0,nao:0};xs.forEach(x=>o[sinaisAula(x).st]++);return{xs,o}}
const barraPreparo=(o,n)=>`<div class="prep" role="img" aria-label="${Object.keys(EST).map(k=>o[k]+' '+EST[k].toLowerCase()).join(', ')}">${Object.keys(EST).map(k=>o[k]?`<i class="p-${k}" style="flex:${o[k]}"></i>`:'').join('')}</div>`;
function vCardProva(x,sempre){
  const b=/AP1/.test(x.title)?'b1':'b2',n=dias(x.date),{xs,o}=resumoBloco(x.d,b),ur=n<=14;
  return `<div class="card prova${ur?' perto':''}"><div class="ln"><div><h3>${esc(curtoP(x))} ${n===0?'é hoje':n===1?'é amanhã':'em '+n+' dias'}</h3><div class="mut peq">${cap1(longo(x.date))}</div></div><div class="cont">${n}<small>${n===1?'dia':'dias'}</small></div></div>
  ${xs.length?barraPreparo(o,xs.length)+`<p class="peq" style="margin-top:8px">${o.firme} de ${xs.length} aula${xs.length>1?'s':''} firme${xs.length>1?'s':''}${o.rever?', '+o.rever+' para rever':''}${o.nao?', '+o.nao+' sem começar':''}.</p>`:'<p class="peq mut" style="margin-top:6px">O mapa de preparo começa com a primeira aula.</p>'}
  <div class="btns" style="margin-top:10px"><button class="btn${ur?' pri':''}" data-act="mapa" data-b="${b}">Ver o que falta</button></div></div>`;
}
function vMapa(b){
  const d=S.disc,x=provaDoBloco(d,b),xs=aulasDoBloco(d,b),t=hoje(),sg=xs.map(a=>[a,sinaisAula(a)]),ord={rever:0,nao:1,indo:2,firme:3};
  const com=sg.filter(([a,s])=>a.date<=t&&s.st!=='firme').sort((p,q)=>ord[p[1].st]-ord[q[1].st]||p[0].date.localeCompare(q[0].date)).slice(0,3);
  const f=[...S.simBanco[d+'-'+b]||[]].length,temSim=f||xs.some(a=>a.quiz&&a.date<=t&&(S.minhas[a.id]||(S.cfg[a.id]||{}).revisao||S.previa&&S.quizzes[a.id]));
  const det=s=>[s.pil?'pílula vista':'',s.q?`quiz ${s.q.acertos} de ${s.q.total}`:'',s.rv?`${s.rv} na revisão`:'',s.ca?s.ca+(s.ca>1?' cartões':' cartão'):''].filter(Boolean).join(' · ')||'nada registrado ainda';
  let h=`<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button><div><div class="chip">${x?cap1(longo(x.date))+' · '+quando(x.date):''}</div><h1 style="margin-top:4px">Preparo para a ${b==='b1'?'AP1':'AP2'}</h1></div>
  <div class="seg">${['b1','b2'].map(k=>`<button data-act="mapa" data-b="${k}" class="${k===b?'on':''}">${k==='b1'?'AP1':'AP2'}</button>`).join('')}</div>`;
  if(com.length)h+=`<div class="card destaque"><h3>Comece por aqui</h3>${com.map(([a,s])=>`<button class="row" data-act="abrir" data-a="${a.id}"><div class="dt nr">${a.n}</div><div><div class="tt">${esc(a.title)}</div><div class="sb">${EST[s.st]} · ${det(s)}</div></div><div class="ic">›</div></button>`).join('')}</div>`;
  h+=`<div class="btns">${temSim?`<button class="btn pri" data-act="simulado" data-b="${b}">Fazer o simulado</button>`:''}<button class="btn" data-act="cartoes" data-b="${b}">Cartões do bloco</button></div>`;
  h+=`<div class="sec"><h2>Aula por aula</h2><p class="mut peq">O estado junta o quiz, a revisão, os cartões e o que você marca aqui. É um guia de estudo, não uma nota.</p>${sg.map(([a,s])=>{const fut=a.date>t;return `<div class="mapal"><button class="mapt" data-act="abrir" data-a="${a.id}"><b>${a.n}. ${esc(a.title)}</b><span class="est e-${fut?'fut':s.st}">${fut?quando(a.date):EST[s.st]}</span></button>${fut?'':`<div class="sb mut peq">${det(s)}</div><div class="seg mini" role="group" aria-label="Como você está na Aula ${a.n}">${[[1,'Difícil'],[2,'Mais ou menos'],[3,'Domino']].map(([v,l])=>`<button data-act="nivel" data-a="${a.id}" data-v="${v}" class="${s.nv===v?'on':''}">${l}</button>`).join('')}</div>`}</div>`}).join('')}</div>`;
  return h+'<div style="height:16px"></div>';
}

/* ─── faltas ─── */
function faltasAluno(){let hor=0,pres=0;const t=hoje();L.filter(x=>x.d===S.disc&&x.kind==='aula'&&x.date<=t).forEach(x=>{const c=(S.cfg[x.id]||{}).chamadas||{},ab=chamadaAberta(x.id);HS.forEach(h=>{if(c['h'+h]&&(ab!==h||S.minhasPres[x.id+'h'+h])){hor++;if(S.minhasPres[x.id+'h'+h])pres++}})});return{hor,pres,faltas:hor-pres}}

/* ════════ Glossário: [aula, termo, definição]. Vira busca, termos da aula e cartões de memória ════════ */
const GLOS=[
['eco01','Termo de erro (u)','Tudo o que afeta y e não está no modelo: outros fatores, erro de medida, acaso. Ninguém observa u.'],
['eco01','Resíduo (û)','Distância entre o y observado e o previsto pela reta estimada. É o que dá para calcular; o erro u, não.'],
['eco01','Média condicional zero','E(u | x) = 0: a média do que ficou fora do modelo é a mesma para qualquer x. Sem isso, a inclinação não pode ser lida como efeito de x.'],
['eco01','MQO','Mínimos quadrados ordinários: escolhe os coeficientes que deixam a menor soma dos quadrados dos resíduos.'],
['eco01','Gauss-Markov','Com RLS.1 a RLS.5, o MQO tem a menor variância entre os estimadores lineares não viesados.'],
['eco01','R²','Parte da variação de y na amostra que acompanha o modelo. Não diz se o efeito é causal nem se o modelo está certo.'],
['eco02','Erro-padrão','Quanto o coeficiente estimado costuma variar de uma amostra para outra. É a régua dos testes e dos intervalos.'],
['eco02','p-valor','Supondo H₀ e o modelo verdadeiros, é a probabilidade de um resultado tão ou mais extremo que o observado. Não é a probabilidade de H₀ ser verdadeira.'],
['eco02','Intervalo de confiança de 95%','Construído por um método que acerta em 95% das amostras repetidas. Reúne os valores de β que o teste a 5% não rejeita.'],
['eco02','Erro tipo I e erro tipo II','Tipo I: rejeitar uma H₀ verdadeira. Tipo II: não rejeitar uma H₀ falsa. O poder do teste é 1 menos a probabilidade do tipo II.'],
['eco03','Viés de variável omitida','Aparece quando um fator deixado de fora afeta y e se relaciona com x. O sinal do viés é o produto dos sinais dessas duas relações.'],
['eco03','Mantendo o resto constante','Leitura do coeficiente na regressão múltipla: compara casos iguais nos controles incluídos. O que ficou de fora não está constante.'],
['eco03','Variável proxy','Substituta de um fator que não se observa. O QI, por exemplo, no lugar da habilidade.'],
['eco04','Teste F','Testa várias restrições de uma vez, comparando o modelo restrito com o irrestrito.'],
['eco05','Heterocedasticidade','A variância do erro muda com x. O MQO continua sem viés; o erro-padrão usual é que fica errado.'],
['eco05','Erro-padrão robusto','Refaz o cálculo da incerteza para valer também com heterocedasticidade. O coeficiente não muda.'],
['eco05','VIF','Quantas vezes a relação com os outros x infla a variância do coeficiente. VIF igual a 1: nenhuma inflação.'],
['eco07','Variável binária','Vale 1 para um grupo e 0 para o outro. O coeficiente compara o grupo com a referência, que fica de fora do modelo.'],
['eco07','Interação','Produto de duas variáveis no modelo. Deixa o efeito de uma depender do valor da outra.'],
['eco08','Viés de seleção','Os grupos comparados já eram diferentes antes do tratamento. A diferença observada mistura o efeito com o ponto de partida.'],
['eco08','Validade interna e externa','Interna: a conclusão causal vale para a população estudada. Externa: ela vale também em outras populações e contextos.'],
['eco09','Endogeneidade','x se relaciona com o erro u. Vem de variável omitida, simultaneidade ou erro de medida, e deixa o MQO inconsistente.'],
['eco09','Variável instrumental','Move x (relevância) e só afeta y por meio de x (exclusão). A relevância se testa; a exclusão se argumenta.'],
['eco09','LATE','Efeito médio entre os compliers: as pessoas que mudam x por causa do instrumento.'],
['eco10','MQ2E','Primeiro estágio: prever x com os instrumentos e os controles. Segundo estágio: usar essa previsão no lugar de x, com os mesmos controles.'],
['eco10','Instrumento fraco','Quase não move x. A estimativa fica instável e puxada para o MQO. Regra de bolso: F do primeiro estágio acima de 10.'],
['eco10','Teste de Sargan','Com mais instrumentos do que variáveis endógenas, confere se eles contam a mesma história. Não rejeitar não prova a exclusão.'],

['mu01','Problema de decisão e problema de pesquisa','O de decisão pergunta o que fazer. O de pesquisa pergunta que informação falta para decidir.'],
['mu01','Pesquisa exploratória, descritiva e causal','A exploratória levanta ideias; a descritiva mede como as coisas são; a causal testa se mudar x muda y.'],
['mu02','Item duplo','Pergunta duas coisas de uma vez. Quem concorda com uma e discorda da outra não tem como responder.'],
['mu02','Alfa de Cronbach','Consistência interna da escala, supondo que todos os itens medem o construto com a mesma força. Também sobe quando se acrescentam itens.'],
['mu02','Ômega de McDonald','Confiabilidade calculada com a carga de cada item, sem supor que todos pesam igual.'],
['mu03','Eficiência, eficácia e efetividade','Eficiência: produzir mais com o mesmo recurso. Eficácia: cumprir a meta. Efetividade: mudar a realidade que motivou a ação.'],
['mu03','Lei de Campbell','Quanto mais um indicador decide prêmios e punições, mais ele sofre pressão e menos descreve a realidade.'],
['mu03','Falácia ecológica','Concluir sobre pessoas a partir de dados de grupos.'],
['mu05','Razão de chances','Por quanto a chance se multiplica quando x sobe uma unidade. Chance é p/(1 − p); não é probabilidade.'],
['mu05','AUC','Probabilidade de o modelo dar escore maior a um caso positivo do que a um negativo, sorteados ao acaso. 0,5 equivale à sorte.'],
['mu05','Paradoxo da acurácia','Quando um grupo é raro, chutar sempre o grupo comum já acerta muito. Compare o modelo com esse chute.'],
['mu06','Padronizar (escore z)','Subtrair a média e dividir pelo desvio-padrão. Sem isso, a variável de maior escala domina a distância.'],
['mu06','k-médias','Repete dois passos: cada caso vai ao centro mais próximo; cada centro vai à média dos seus casos. Encontra grupos até onde eles não existem.'],
['mu06','Silhueta','Compara a distância de cada caso ao próprio grupo com a distância ao grupo vizinho. Vai de −1 a 1; perto de 1, o caso está bem encaixado.'],
['mu09','Componente principal','Combinação das variáveis que guarda o máximo de variância. Resume os dados; não mede um construto.'],
['mu09','Análise paralela','Mantém os componentes ou fatores com autovalor maior que o obtido em dados aleatórios do mesmo tamanho.'],
['mu09','KMO','Indica quanto da relação entre as variáveis pode vir de fatores comuns. Referência do curso: acima de 0,60; bom, acima de 0,80.'],
['mu10','Carga fatorial','Força da relação entre o item e o fator. Referência do curso: a partir de 0,40.'],
['mu10','Comunalidade','Parte da variância do item explicada pelos fatores. O restante é a unicidade.'],
['mu10','Reflexivo e formativo','Reflexivo: o construto causa as respostas aos itens (AFE e AFC). Formativo: os itens compõem o índice (PCA).'],
['mu11','Índices de ajuste da AFC','CFI e TLI a partir de 0,95; RMSEA até 0,06; SRMR até 0,08. São referências: olhe o conjunto, os resíduos e a teoria.'],
['mu11','AVE e confiabilidade composta','AVE a partir de 0,50: em média, o fator explica ao menos metade da variância dos itens. CR a partir de 0,70: o conjunto de itens é consistente.'],
['mu11','HTMT','Compara a relação entre itens de fatores diferentes com a relação entre itens do mesmo fator. Abaixo de 0,85, os fatores se distinguem.'],
['mu11','Invariância','A escala funciona do mesmo jeito nos grupos. Métrica: mesmas cargas. Escalar: também os mesmos interceptos; só então se comparam médias.'],
['mu12','Modelo de medida e modelo estrutural','O de medida liga cada construto aos seus itens. O estrutural liga os construtos entre si.'],
['mu12','Atenuação','O erro de medida enfraquece a relação observada. A SEM desconta esse erro; a regressão com as médias dos itens, não.'],
['mu13','Mediação e moderação','O mediador explica por que x se relaciona com y. O moderador diz quando, ou para quem, a relação muda.'],

['mp01','Teste de aderência','Compara o que foi observado com o que uma distribuição teórica prevê.'],
['mp01','Graus de liberdade','Quantos valores ainda podem variar livremente. Na aderência: categorias menos 1, menos os parâmetros estimados.'],
['mp01','Lei de Benford','Em muitos conjuntos de números, cerca de 30% começam com o algarismo 1. O desvio pede investigação; não prova fraude.'],
['mp01','Superdispersão','A variância das contagens passa da média. A Poisson, que exige as duas iguais, deixa de servir.'],
['mp02','Frequência esperada','O que cada célula teria sem associação: total da linha × total da coluna ÷ total geral.'],
['mp02','V de Cramér','Força da associação entre duas variáveis categóricas, de 0 a 1. O p-valor não mede força.'],
['mp02','Resíduo padronizado','Mostra quais células puxam a associação. Acima de 2 em módulo, a célula está longe do esperado.'],
['mp03','Estatística F da ANOVA','Variação média entre os grupos dividida pela variação média dentro dos grupos.'],
['mp03','η² (eta quadrado)','Parte da variação total que está entre os grupos. É uma medida do tamanho do efeito.'],
['mp03','Tukey e Games-Howell','Comparam os grupos dois a dois e controlam o erro do conjunto. O Games-Howell não exige variâncias iguais.'],
['mp04','Correlação de Pearson','Força da relação linear, de −1 a 1. Zero não quer dizer independência: pode haver uma curva.'],
['mp04','Correlação de Spearman','Correlação entre os postos. Capta relação que só sobe ou só desce, mesmo em curva, e resiste mais a valores extremos.'],
['mp05','Intervalo de previsão','Faixa para um caso novo. É mais largo que o intervalo da média, porque soma a variação individual.'],
['mp05','MAE','Média dos erros em módulo, na mesma unidade de y.'],
['mp05','Previsão ingênua','A mais simples possível, como repetir a média do treino. Um modelo que não a vence não ajuda a prever.'],
['mp06','Treino e teste','O modelo aprende numa parte dos dados e é avaliado na outra, que ele nunca viu.'],
['mp07','R² ajustado','Desconta o número de variáveis. Só sobe quando a variável nova tem |t| maior que 1.'],
['mp08','F parcial','Testa se um grupo de variáveis acrescenta algo ao modelo que já tem as outras.'],
['mp09','Distância de Cook','Quanto a regressão mudaria sem aquele caso. Valor alto pede investigação, não exclusão automática.'],
['mp09','Box-Cox','Família de transformações de y que inclui o log. O λ estimado sugere qual delas usar.'],
['mp10','Validação cruzada','Divide o treino em partes, e cada parte serve de teste uma vez. Escolhe o modelo sem gastar o conjunto de teste.'],
['mp10','AIC','Premia o ajuste e cobra por parâmetro. Compara modelos da mesma resposta, nos mesmos dados; menor é melhor.'],
['mp10','Armadilha das dummies','Uma dummy para cada categoria, junto com o intercepto, cria colinearidade perfeita. Uma categoria precisa ficar de referência.'],
['mp11','Sazonalidade','Padrão que se repete em período fixo, como os meses do ano.'],
['mp11','Suavização exponencial','Previsão que dá mais peso ao passado recente. Holt acrescenta a tendência; Holt-Winters, a tendência e a sazonalidade.'],
['mp11','MAPE','Erro médio em porcentagem do valor real. Falha quando o valor real é zero ou perto disso.'],
['mp13','Autocorrelação','Correlação da série com ela mesma, defasada. Nos resíduos, indica que o modelo deixou estrutura de fora.'],
['mp13','AR(1)','O valor de hoje depende do anterior: uₜ = φuₜ₋₁ + eₜ. A autocorrelação cai como φ, φ², φ³…']
].map(([aula,t,d])=>({id:aula+'-'+semAc(t).replace(/[^a-z0-9]+/g,'').slice(0,18),aula,t,d}));

/* ─── caderno: anotações, estrelas e autoavaliação da aula ─── */
const estrela=k=>{const on_=!!((S.cad&&S.cad.favs)||{})[k];return `<button class="estr${on_?' on':''}" data-act="fav" data-k="${esc(k)}" aria-pressed="${on_}" aria-label="${on_?'Tirar dos guardados':'Guardar'}">${I.estr}</button>`};
function vMinhaAula(x){
  if(x.date>hoje()&&!S.previa&&!((S.cad.notas||{})[x.id]))return '';
  const nv=((S.cad&&S.cad.nivel)||{})[x.id];
  return `<div class="sec"><h2>Meu estudo</h2><div class="card"><div style="font-weight:600;font-size:15px">Como você está nesta aula?</div><div class="seg" style="margin-top:6px">${[[1,'Difícil'],[2,'Mais ou menos'],[3,'Domino']].map(([v,l])=>`<button data-act="nivel" data-a="${x.id}" data-v="${v}" class="${nv===v?'on':''}">${l}</button>`).join('')}</div>
  <div class="campo" style="margin-top:12px"><label for="nota-${x.id}">Minhas anotações</label><textarea id="nota-${x.id}" data-nota="${x.id}" rows="4" maxlength="4000" placeholder="Só você vê. O professor não lê as anotações.">${esc((S.cad.notas||{})[x.id]||'')}</textarea></div><div class="ln"><span class="peq mut" id="ns-${x.id}">${(S.cad.notas||{})[x.id]?'Guardada':''}</span><button class="btn" data-act="salvarnota" data-a="${x.id}">Guardar</button></div></div></div>`;
}
function vCaderno(){
  const nt=Object.entries(S.cad.notas||{}).filter(([id,t])=>AI[id]&&AI[id].d===S.disc&&t).sort((a,b)=>AI[a[0]].date.localeCompare(AI[b[0]].date)),fv=Object.keys(S.cad.favs||{}).filter(k=>S.cad.favs[k]);
  const au=fv.filter(k=>k.startsWith('a:')&&AI[k.slice(2)]&&AI[k.slice(2)].d===S.disc).map(k=>AI[k.slice(2)]),te=fv.filter(k=>k.startsWith('t:')).map(k=>GLOS.find(g=>g.id===k.slice(2))).filter(g=>g&&discDe(g.aula)===S.disc);
  let h=`<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button><div><h1>Meu caderno</h1><p class="mut peq" style="margin-top:4px">Suas anotações e o que você guardou com a estrela. Só você vê.</p></div>`;
  if(!nt.length&&!au.length&&!te.length)return h+vazio('Caderno vazio','No fim de cada aula há um espaço para anotar. A estrela guarda aulas e termos aqui.');
  if(nt.length)h+=`<div class="sec"><h2>Anotações</h2>${nt.map(([id,t])=>`<div class="card"><button class="lk" style="min-height:32px" data-act="abrir" data-a="${id}">Aula ${AI[id].n}: ${esc(AI[id].title)}</button><p style="white-space:pre-line;overflow-wrap:anywhere">${esc(t)}</p></div>`).join('')}<div class="btns"><button class="btn" data-act="copiarnotas">Copiar tudo</button><button class="btn lin" data-act="baixarnotas">Baixar em texto</button></div></div>`;
  if(au.length)h+=`<div class="sec"><h2>Aulas guardadas</h2>${au.map(x=>linha(x,false)).join('')}</div>`;
  if(te.length)h+=`<div class="sec"><h2>Termos guardados</h2>${te.map(g=>cartaoTermo(g)).join('')}</div>`;
  return h+'<div style="height:16px"></div>';
}
const textoNotas=()=>Object.entries(S.cad.notas||{}).filter(([id,t])=>AI[id]&&AI[id].d===S.disc&&t).sort((a,b)=>AI[a[0]].date.localeCompare(AI[b[0]].date)).map(([id,t])=>'Aula '+AI[id].n+': '+AI[id].title+'\n'+t).join('\n\n');

/* ─── glossário e cartões de memória ─── */
const termosDe=d=>GLOS.filter(g=>discDe(g.aula)===d);
const cartaoTermo=(g,i,semAula)=>`<div class="termo"><div class="tcab"><b>${esc(g.t)}</b>${estrela('t:'+g.id)}</div><p>${esc(g.d)}</p>${semAula===true?'':`<button class="lk" style="font-size:13px;min-height:32px" data-act="abrir" data-a="${g.aula}">Aula ${AI[g.aula].n}</button>`}</div>`;
function vTermosAula(x){const g=GLOS.filter(t=>t.aula===x.id);return g.length?`<div class="sec"><h2>Termos da aula</h2>${g.map(t=>`<details class="tdet"><summary>${esc(t.t)}</summary><p class="peq">${esc(t.d)}</p></details>`).join('')}</div>`:''}
function vGlossario(){
  const q=semAc(S.f.gq||''),ts=termosDe(S.disc).filter(g=>!q||semAc(g.t+' '+g.d).includes(q)),por={};ts.forEach(g=>(por[g.aula]=por[g.aula]||[]).push(g));
  return `<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button><div><h1>Glossário</h1><p class="mut peq" style="margin-top:4px">${termosDe(S.disc).length} termos de ${esc(D[S.disc].nome)}, na ordem das aulas.</p></div>
  <input type="search" id="gq" class="buscai" placeholder="Procurar um termo" aria-label="Procurar um termo" value="${esc(S.f.gq||'')}"><div id="gres">${listaTermos(por)}</div><div style="height:16px"></div>`;
}
const listaTermos=por=>Object.keys(por).length?Object.entries(por).map(([a,g])=>`<div class="sec"><h2>Aula ${AI[a].n} · ${esc(AI[a].title)}</h2>${g.map(x=>cartaoTermo(x,0,true)).join('')}</div>`).join(''):vazio('Nada com esse nome','Tente uma parte da palavra.');
function baralho(b){
  const d=S.disc,t=hoje(),ct=(S.cad&&S.cad.cartas)||{};
  let ts=termosDe(d).filter(g=>b?blocoDe(AI[g.aula])===b:true),ja=ts.filter(g=>AI[g.aula].date<=t);
  if(!ja.length){const a1=L.find(x=>x.d===d&&x.n===1);ja=ts.filter(g=>g.aula===a1.id)}
  const dv=ja.filter(g=>ct[g.id]&&ct[g.id].p<=t).sort((a,z)=>ct[a.id].c-ct[z.id].c),nv=embaralha(ja.filter(g=>!ct[g.id])),fu=ja.filter(g=>ct[g.id]&&ct[g.id].p>t).sort((a,z)=>ct[a.id].p.localeCompare(ct[z.id].p));
  return[...dv,...nv,...fu].slice(0,8);
}
function vCardCartoes(){
  const t=hoje(),ts=termosDe(S.disc).filter(g=>AI[g.aula].date<=t),ct=(S.cad&&S.cad.cartas)||{},n=ts.filter(g=>!ct[g.id]||ct[g.id].p<=t).length;
  return `<div class="card"><h3>Cartões de memória</h3><p class="peq mut" style="margin:4px 0 10px">${ts.length?`Tente dizer a definição antes de virar. ${n?n+(n>1?' termos esperando':' termo esperando')+'.':'Tudo em dia por hoje.'}`:'Os termos da Aula 1, para chegar com o vocabulário.'}</p><button class="btn${n||!ts.length?' pri':''}" data-act="cartoes">Começar</button></div>`;
}
function vCartoes(){
  const c=S.cart,volta=`<button class="lk voltar" data-act="tab" data-t="estudar">← Estudar</button>`;
  if(!c)return volta+'<p class="mut">Separando os cartões…</p>';
  if(!c.itens.length)return volta+vazio('Nenhum cartão aqui ainda','Os cartões entram conforme as aulas acontecem.');
  if(c.pos>=c.itens.length){const s=c.resp.filter(Boolean).length;return volta+`<div class="card fimquiz">${s===c.itens.length?`<img src="${IMG.comemorando}" alt="Prof. Fagner comemorando">`:''}<div><div class="nota">${s} de ${c.itens.length}</div><p class="mut peq">Os que você não lembrou voltam amanhã; os outros, daqui a alguns dias.</p></div></div><div class="btns"><button class="btn pri" data-act="cartoes" ${c.b?`data-b="${c.b}"`:''}>Mais uma rodada</button><button class="btn" data-act="tab" data-t="estudar">Voltar</button></div>`}
  const g=c.itens[c.pos];
  return volta+`<div><h1>Cartões</h1><p class="mut peq">${c.pos+1} de ${c.itens.length} · Aula ${AI[g.aula].n}</p></div>
  <button class="carta${c.virado?' virada':''}" data-act="virar" ${c.virado?'disabled':''}><b>${esc(g.t)}</b>${c.virado?`<p>${esc(g.d)}</p>`:'<span>Diga a definição em voz alta e toque para virar</span>'}</button>
  ${c.virado?`<div class="duas"><button class="btn" data-act="carta" data-v="0">Não lembrei</button><button class="btn pri" data-act="carta" data-v="1">Lembrei</button></div>`:''}`;
}

/* ─── busca ─── */
function fontesBusca(){
  const prof=S.papel==='prof',ds=prof?Object.keys(D):[S.disc],o=[],p=(g,t,s,act,tx)=>o.push({g,t,s,act,n:semAc(t+' '+(tx||''))});
  L.filter(x=>x.kind==='aula'&&ds.includes(x.d)).forEach(x=>p('Aulas',(prof?D[x.d].curto+' · ':'')+'Aula '+x.n+': '+x.title,x.pts.join('; '),`data-act="abrir" data-a="${x.id}"`,x.pts.join(' ')+' '+(x.q||'')+' '+(x.fim||'')));
  GLOS.filter(g=>ds.includes(discDe(g.aula))).forEach(g=>p('Termos',g.t,g.d,`data-act="abrir" data-a="${g.aula}"`,g.d));
  const mats=prof?S.matP:S.mats;Object.entries(mats).forEach(([id,m])=>p('Materiais',m.titulo,(TMAT[m.tipo]||'Material')+(m.aula&&AI[m.aula]?' · Aula '+AI[m.aula].n:'')+(prof?' · '+D[m.d].curto:''),prof?`data-act="irmat" data-d="${m.d}"`:m.aula?`data-act="abrir" data-a="${m.aula}"`:'data-act="tab" data-t="estudar"',m.desc||''));
  (prof?ds.flatMap(d=>avisosDe(S.muralP[d]||{})):avisosDe(S.mural)).forEach(a=>p('Avisos',a.titulo,a.texto.slice(0,120),'data-act="sub" data-f="avisos"',a.texto));
  Object.entries(prof?S.duvP:S.duv).forEach(([id,x])=>p('Dúvidas da turma',x.texto.slice(0,110),x.resposta?x.resposta.slice(0,120):'Ainda sem resposta','data-act="sub" data-f="duvidas"',(x.resposta||'')));
  if(prof)Object.keys(S.insc).forEach(u=>p('Alunos',nomeDe(u),'Matrícula '+(S.insc[u].matricula||'')+' · '+(D[S.insc[u].disciplina]||{}).curto,`data-act="conversa" data-u="${esc(u)}"`,S.insc[u].matricula));
  else L.filter(x=>ds.includes(x.d)&&visivel(x.id)&&Array.isArray(PL[x.id].cenas)).forEach(x=>PL[x.id].cenas.forEach(c=>p('Dito nas pílulas',(c.tit||'Pílula da Aula '+x.n)+'',c.fala||'',`data-act="abrir" data-a="${x.id}"`,c.fala||'')));
  return o;
}
const realca=(t,q)=>{const s=String(t||'');if(!q)return esc(s);const i=semAcTam(s).indexOf(q);if(i<0)return esc(s.length>150?s.slice(0,147)+'…':s);const a=Math.max(0,i-50);return(a?'…':'')+esc(s.slice(a,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length,i+q.length+100))+(s.length>i+q.length+100?'…':'')};
/* mesma quantidade de letras do original, para o destaque cair no lugar certo */
const semAcTam=s=>[...s].map(c=>{const x=c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return x.length===c.length?x:c.toLowerCase().slice(0,c.length)}).join('');
function resBusca(){
  const q=semAc(S.busca||'');if(q.length<2)return `<p class="mut peq">${S.papel==='prof'?'Aulas das três disciplinas, alunos, materiais, avisos, dúvidas e termos.':'Aulas, termos, materiais, avisos, dúvidas da turma e o que foi dito nas pílulas.'}</p>`;
  const pal=q.split(/\s+/).filter(Boolean),r=fontesBusca().filter(x=>pal.every(w=>x.n.includes(w)));if(!r.length)return vazio('Nada encontrado','Tente uma palavra só, ou uma parte dela.');
  const por={};r.forEach(x=>(por[x.g]=por[x.g]||[]).push(x));
  return Object.entries(por).map(([g,xs])=>`<div class="sec"><h2>${g} <span class="mut" style="font-size:14px;font-weight:500">${xs.length}</span></h2><div>${xs.slice(0,6).map(x=>`<button class="achado" ${x.act}><b>${realca(x.t,pal[0])}</b><span>${realca(x.s,pal[0])}</span></button>`).join('')}${xs.length>6?`<p class="peq mut" style="padding:8px 0">E mais ${xs.length-6}. Escreva mais uma palavra para afinar.</p>`:''}</div></div>`).join('');
}
function vBusca(){return `<h1>Buscar</h1><input type="search" id="bq" class="buscai" placeholder="${S.papel==='prof'?'Aluno, aula, material…':'heterocedasticidade, lista 2…'}" aria-label="Buscar" value="${esc(S.busca||'')}" autocomplete="off"><div id="bres">${resBusca()}</div><div style="height:16px"></div>`}

/* ─── professor: o que falta avisar ─── */
const comAlerta=k=>{const s=new Set(Object.values(S.aparelhos).map(a=>a.uid));return alunosDe(k).filter(u=>s.has(u))};
function paraAvisar(){
  const o=[],t=hoje(),mk=S.conf.avisados||{};
  Object.keys(D).forEach(d=>{
   const al=alunosDe(d),au=L.filter(x=>x.d===d&&x.kind==='aula');
   au.filter(x=>(dias(x.date)===1||dias(x.date)===0)&&!avisado(x,'vesperaAvisada')).forEach(x=>o.push({k:'vs-'+x.id,d,tit:(dias(x.date)?'Amanhã':'Hoje')+' tem aula',sub:'Aula '+x.n+': '+x.title,uids:al,msg:MODELO.vespera(x),fecha:()=>salvaAula(x.id,{vesperaAvisada:Date.now()})}));
   const es=au.filter(x=>x.date>=t&&ehId((S.cfg[x.id]||{}).audio)&&!avisado(x,'esquentaAvisado')&&dias(x.date)<=7);es.forEach(x=>o.push({k:'es-'+x.id,d,tit:'Esquenta da Aula '+x.n,sub:'Áudio enviado',uids:al,msg:MODELO.esquenta(x),fecha:()=>salvaAula(x.id,{esquentaAvisado:Date.now()})}));
   const ps=au.filter(x=>x.date<=t&&dias(x.date)>-15&&PL[x.id]&&!(S.cfg[x.id]||{}).pilulaOculta&&!avisado(x,'pilulaAvisada'));
   if(ps.length)o.push({k:'pi-'+d,d,tit:ps.length>1?ps.length+' pílulas novas':'Pílula da Aula '+ps[0].n,sub:ps.map(x=>'Aula '+x.n).join(', '),uids:al,msg:ps.length>1?{titulo:ps.length+' pílulas novas de '+D[d].curto,corpo:ps.map(x=>x.title).join(' · ').slice(0,140),ir:'pilulas',tag:'pilula-'+d}:MODELO.pilula(ps[0]),fecha:async()=>{for(const x of ps)await salvaAula(x.id,{pilulaAvisada:Date.now()})}});
   Object.entries(S.matP).filter(([,m])=>m.d===d&&m.libera&&m.libera<=Date.now()&&!m.avisado&&Date.now()-m.libera<14*864e5).forEach(([id,m])=>o.push({k:'mt-'+id,d,tit:'Liberado: '+m.titulo,sub:dataHora(m.libera),uids:al,msg:MODELO.material(d,m),fecha:async()=>{await S.loja.marcarMaterial(id,{avisado:Date.now()}).catch(()=>{});m.avisado=Date.now()}}));
   tarefasDe(S.muralP[d]||{}).filter(x=>!x.encerrada&&x.prazo&&dias(x.prazo)>=0&&dias(x.prazo)<=3).forEach(x=>{const f=al.filter(u=>!S.entregas[u+'_'+x.id]),k='pz-'+x.id+'-'+(dias(x.prazo)===0?0:3);if(f.length&&!mk[k])o.push({k,d,tit:'Prazo '+quando(x.prazo)+': '+x.titulo,sub:f.length+' ainda não entreg'+(f.length>1?'aram':'ou'),uids:f,msg:MODELO.prazo(d,x),fecha:()=>marcaAvisado(k)})});
   au.length&&L.filter(x=>x.d===d&&x.kind==='prova'&&!x.op&&dias(x.date)>=0&&dias(x.date)<=7).forEach(x=>{const n=dias(x.date)<=1?1:dias(x.date)<=3?3:7,k='pv-'+x.id+'-'+n;if(!mk[k])o.push({k,d,tit:curtoP(x)+' '+quando(x.date),sub:cap1(longo(x.date)),uids:al,msg:MODELO.prova(x),fecha:()=>marcaAvisado(k)})});
  });
  Object.entries(S.agend||{}).filter(([,a])=>a.feito&&a.push!==false&&!a.enviado&&Date.now()-a.para<3*864e5).forEach(([id,a])=>o.push({k:'ag-'+id,d:a.ds[0],tit:'Aviso publicado: '+a.titulo,sub:'Falta mandar para o celular',uids:a.ds.flatMap(alunosDe),msg:MODELO.aviso(a.ds[0],a),fecha:async()=>{a.enviado=Date.now();await S.loja.setAgendado(id,{enviado:a.enviado}).catch(()=>{})}}));
  return o.filter(x=>x.uids.length);
}
async function marcaAvisado(k){(S.conf.avisados=S.conf.avisados||{})[k]=Date.now();try{await S.loja.setConfig({avisados:{[k]:Date.now()}})}catch(e){}}
Object.assign(MODELO,{
 prova:x=>({titulo:curtoP(x)+' de '+D[x.d].curto+' '+quando(x.date),corpo:'Veja no app o que ainda falta revisar.',ir:'prova',tag:'prova-'+x.d}),
 prazo:(d,t)=>({titulo:'Prazo '+quando(t.prazo)+': '+t.titulo,corpo:'Você ainda não entregou.',ir:'tarefa-'+t.id,tag:'prazo-'+t.id})
});
/* vários avisos de uma vez: cada aluno recebe uma notificação só, com o resumo do que há para ele */
async function avisarVarios(its){
  if(S.demo){for(const it of its)await it.fecha();toast('Na demonstração nada é enviado; os avisos foram marcados como feitos.');return render()}
  try{
   const[pf,lem]=await Promise.all([S.loja.todasPrefs().catch(()=>S.prefsP||{}),S.loja.lembretes().catch(()=>({}))]),t=hoje(),por={},cota={};
   its.forEach((it,i)=>it.uids.forEach(u=>{const c=catDe(it.msg);if(pf&&pf[u]&&pf[u].tipos&&pf[u].tipos[c]===false)return;if(c==='lembretes'&&lem[u]===t)return;(por[u]=por[u]||[]).push(i);if(c==='lembretes')cota[u]=t}));
   const gr={};for(const u in por)(gr[por[u].join(',')]=gr[por[u].join(',')]||[]).push(u);
   if(!Object.keys(gr).length){for(const it of its)await it.fecha();toast('Ninguém para avisar agora: já receberam hoje ou desligaram este tipo.');return render()}
   toast('Enviando…');let ok=0,tot=0,pes=0,erro='';
   for(const k in gr){const xs=k.split(',').map(i=>its[+i]),ds=[...new Set(xs.map(x=>x.d))];
    const msg=xs.length===1?xs[0].msg:{titulo:xs.length+' novidades de '+(ds.length===1?D[ds[0]].curto:'suas aulas'),corpo:xs.map(x=>x.tit).join(' · ').slice(0,170),ir:'alertas',tag:'resumo'};
    const r=await enviarPush(gr[k],msg);ok+=r.ok;tot+=r.total;pes+=r.pessoas;if(r.erro)erro=r.erro}
   if(Object.keys(cota).length&&ok)S.loja.setLembretes(cota).catch(()=>{});
   if(!erro||ok)for(const it of its)await it.fecha();
   toast(!tot?'Nenhum desses alunos ligou os alertas ainda. O aviso fica na tela Alertas do app.':erro?'Enviado a '+ok+' de '+tot+' aparelhos: '+erro+'.':'Enviado a '+pes+' aluno'+(pes===1?'':'s')+', uma notificação para cada.');render()}
  catch(e){toast(/popup|cancel/i.test(e.code||e.message||'')?'Envio cancelado.':'Não foi possível enviar: '+(e.message||'erro'))}
}
const linhaAvisar=(x,i)=>`<div class="item"><div class="f1"><div style="font-weight:600">${esc(x.tit)}</div><div class="peq mut">${dot(x.d)} ${D[x.d].curto} · ${esc(x.sub)}</div></div><button class="btn" style="min-height:40px" data-act="avisarum" data-i="${esc(x.k)}">Avisar</button></div>`;
function vCardAvisar(){
  const xs=paraAvisar();if(!xs.length)return '';
  const al=new Set(xs.flatMap(x=>x.uids)).size;
  return `<div class="card"><div class="ln"><h3>${xs.length} aviso${xs.length>1?'s':''} por enviar</h3><button class="lk" data-act="alertas">Ver tudo</button></div><p class="peq mut" style="margin:2px 0 10px">${xs.slice(0,3).map(x=>esc(D[x.d].curto+': '+x.tit)).join(' · ')}${xs.length>3?' e mais '+(xs.length-3):''}.</p><button class="btn pri" data-act="avisartudo">Avisar tudo de uma vez</button><p class="peq mut" style="margin-top:8px">${al>1?'Cada um dos '+al+' alunos recebe':'O aluno recebe'} uma notificação só, com o resumo do que é dele.</p></div>`;
}
function vEsperando(){
  const np=pendentes().length,nm=Object.keys(convNovas()).length,nd=Object.values(S.duvP).filter(x=>!x.resposta).length,nr=Object.values(S.erros||{}).filter(x=>x.tipo==='relato'&&ms(x.quando)>(+S.conf.relatosVistos||0)).length;
  const o=[[np,'pedido de acesso','pedidos de acesso','data-act="tab" data-t="turmas"',I.turma],[nm,'mensagem de aluno','mensagens de alunos','data-act="tab" data-t="msg" data-s="conversas"',I.mural],[nd,'dúvida da turma sem resposta','dúvidas da turma sem resposta','data-act="tab" data-t="msg" data-s="duvidas"',I.quiz],[nr,'problema relatado no app','problemas relatados no app','data-act="relatos"',I.lapis]].filter(x=>x[0]);
  return o.length?`<div class="card"><h3 style="margin-bottom:4px">Esperando você</h3>${o.map(([n,a,b,act,ic])=>`<button class="row" ${act}><div class="dt nr">${n}</div><div class="tt">${n>1?b:a}</div><div class="ic">›</div></button>`).join('')}</div>`:'';
}
function novidadesProf(){
  const o=[];pendentes().forEach(u=>{const v=S.insc[u]||{};o.push({ic:I.turma,quando:ms(v.em)||Date.now(),tit:v.nome+' pediu acesso',sub:(D[v.disciplina]||{}).nome||'',ir:'turmas'})});
  const nc=convNovas();Object.keys(nc).forEach(u=>{const m=Object.values(S.msgs).filter(x=>x.uid===u&&x.de==='aluno').sort((a,b)=>ms(b.quando)-ms(a.quando))[0];o.push({ic:I.mural,quando:ms(m.quando),tit:nomeDe(u)+' escreveu',sub:m.texto.slice(0,110),ir:'conversa-'+u})});
  Object.entries(S.duvP).filter(([,x])=>!x.resposta).forEach(([id,x])=>o.push({ic:I.quiz,quando:ms(x.quando),tit:'Dúvida sem resposta · '+D[x.d].curto,sub:x.texto.slice(0,110),ir:'duvidas'}));
  const rl=Object.values(S.erros||{}).filter(x=>x.tipo==='relato'&&ms(x.quando)>(+S.conf.relatosVistos||0));if(rl.length)o.push({ic:I.lapis,quando:Math.max(...rl.map(x=>ms(x.quando))),tit:rl.length+' problema'+(rl.length>1?'s relatados':' relatado')+' no app',sub:rl[0].texto.slice(0,110),ir:'relatos'});
  return o.sort((a,b)=>b.quando-a.quando);
}

/* ─── professor: central de alertas ─── */
const TROBO=[['prova','Prova chegando','7, 3 e 1 dia antes, às 18h'],['prazo','Prazo de entrega','3 dias antes e no dia, às 10h, só para quem não entregou'],['material','Material e gabarito com data','Na hora em que abrem'],['vespera','Véspera de aula','Um dia antes, às 18h'],['questionario','Questionário aberto','Uma vez, 3 dias depois de abrir, só para quem não respondeu'],['revisao','Revisão do dia','Só para quem pediu, no horário que escolheu'],['semana','Resumo da semana','Domingo, às 18h'],['professor','Seu resumo da manhã','Às 7h, no seu celular, quando há aula ou algo esperando você']];
const PADRAO_ROBO={prova:true,prazo:true,material:true,vespera:true,questionario:true,revisao:true,semana:false,professor:true};
function vAlertasProf(){
  const s=S.alSec,nv=novidadesProf(),pa=paraAvisar();
  let h=`<h1>Alertas</h1><div class="seg justo">${[['agora','Agora'],['programar','Programados'],['robo','Robô'],['quem','Quem recebe']].map(([k,l])=>`<button data-act="alsec" data-f="${k}" class="${s===k?'on':''}">${l}</button>`).join('')}</div>`;
  if(s==='programar')return h+vProgramados();
  if(s==='robo')return h+vRobo();
  if(s==='quem')return h+vQuemRecebe();
  h+=`<div class="sec"><h2 style="margin-top:4px">Para você</h2>${nv.length?`<div class="als">${nv.map(a=>linhaAlerta(a,true)).join('')}</div>`:'<p class="mut peq">Nenhum pedido, mensagem ou dúvida esperando.</p>'}</div>`;
  h+=`<div class="sec"><h2>Para avisar a turma</h2>${pa.length?`${pa.length>1?'<button class="btn pri" data-act="avisartudo">Avisar tudo de uma vez</button>':''}<div>${pa.map(linhaAvisar).join('')}</div>`:'<p class="mut peq">Tudo avisado.</p>'}</div>`;
  return h+`<button class="btn" data-act="novoaviso">${I.sino}Escrever um aviso</button><div style="height:16px"></div>`;
}
function vProgramados(){
  const xs=Object.entries(S.agend||{}).map(([id,a])=>Object.assign({id},a)),fu=xs.filter(a=>!a.feito).sort((a,b)=>a.para-b.para),ft=xs.filter(a=>a.feito).sort((a,b)=>b.para-a.para).slice(0,8);
  const c=a=>`<div class="item"><div class="f1"><div style="font-weight:600">${esc(a.titulo)}</div><div class="peq mut">${a.ds.map(d=>dot(d)+' '+D[d].curto).join(' · ')} · ${dataHora(a.para)}${a.push===false?' · sem notificação':''}${a.feito?a.enviado?' · enviado':' · publicado':''}</div></div>${a.feito?'':`<button class="btn" style="min-height:40px" data-act="editaprog" data-id="${esc(a.id)}">Abrir</button>`}</div>`;
  return `<button class="btn pri" data-act="novoaviso">Programar um aviso</button>${fu.length?`<div class="sec"><h2>Esperando a hora</h2>${fu.map(c).join('')}</div>`:vazio('Nada programado','Escreva o aviso agora e escolha o dia e a hora em que ele sai.')}${ft.length?`<div class="sec"><h2>Já saíram</h2>${ft.map(c).join('')}</div>`:''}<div style="height:16px"></div>`;
}
function estadoRobo(){
  const r=S.robo||{},u=+r.ultimo||0,min=(Date.now()-u)/6e4;
  if(!u)return{st:'nunca',t:'O robô ainda não foi ligado'};if(r.pausado)return{st:'pausa',t:'Em pausa'};
  const h=new Date().getHours(),ativo=h>=HORA_INI&&h<HORA_FIM;
  return min<60||!ativo&&min<14*60?{st:'ok',t:'Funcionando · última volta '+haQuanto(u)}:{st:'parado',t:'Parado desde '+dataHora(u)};
}
function vRobo(){
  const r=S.robo||{},tp=Object.assign({},PADRAO_ROBO,r.tipos||{}),e=estadoRobo(),hi=(r.hist||[]).slice(-12).reverse();
  let h=`<div class="card${e.st==='ok'?'':' destaque'}"><div class="ln"><h3>${e.t}</h3>${e.st==='nunca'?'':`<button class="btn" data-act="robopausa">${r.pausado?'Voltar a enviar':'Pausar'}</button>`}</div><p class="peq mut" style="margin-top:4px">${e.st==='nunca'?'O robô manda os avisos sozinho, sem você abrir o app. Roda de graça na sua conta Google e leva alguns minutos para instalar.':'Ele olha o app a cada 10 minutos, das 7h às 21h, e manda no máximo um lembrete por dia para cada aluno.'}</p>${r.erro?`<p class="peq" style="color:var(--err);margin-top:6px">Último erro: ${esc(r.erro)}</p>`:''}</div>`;
  h+=`<div class="card"><h3 style="margin-bottom:4px">O que ele manda</h3>${TROBO.map(([k,t,s])=>`<div class="ln swl"><div><b>${t}</b><div class="mut peq">${s}</div></div><label class="sw"><input type="checkbox" data-act="robotipo" data-k="${k}" ${tp[k]?'checked':''} aria-label="${t}"><span></span></label></div>`).join('')}<p class="peq mut" style="margin-top:10px">Chamada, quiz e pergunta ao vivo continuam no seu toque, porque dependem do que acontece na sala. Os textos do robô terminam com “automático”.</p></div>`;
  h+=`<div class="card"><h3>Receber no seu celular</h3><p class="peq mut" style="margin:4px 0 8px">${S.notif==='ligado'?'Este aparelho recebe o seu resumo da manhã.':'Ligue neste aparelho para receber o resumo da manhã e testar os envios.'}</p><div class="btns">${S.notif==='ligado'?'<button class="btn" data-act="testeprof">Mandar um teste para mim</button>':`<button class="btn" data-act="notif" ${S.demo?'disabled':''}>Ligar neste aparelho</button>`}</div></div>`;
  h+=`<details ${e.st==='nunca'?'open':''}><summary>Como instalar o robô</summary><ol class="pts" style="margin:8px 0 12px"><li>Toque em <b>Copiar o código do robô</b>, aqui embaixo.</li><li>Abra o <b>Google Apps Script</b> com a mesma conta do Firebase e crie um projeto.</li><li>Apague o que vier no editor, cole o código e salve.</li><li>Em Configurações do projeto (engrenagem), marque <b>Mostrar o arquivo de manifesto “appsscript.json”</b>. Volte ao editor, abra esse arquivo, troque o conteúdo pelo que está em <b>Copiar o manifesto</b> e salve.</li><li>Escolha a função <b>instalar</b> e toque em <b>Executar</b>. O Google pede a sua permissão uma vez.</li><li>Volte aqui: em até 10 minutos o quadro de cima muda para “Funcionando”.</li></ol><div class="btns"><button class="btn pri" data-act="copiarobo" data-q="codigo.txt">Copiar o código do robô</button><button class="btn" data-act="copiarobo" data-q="appsscript.json">Copiar o manifesto</button><a class="btn lin" href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">Abrir o Apps Script</a></div></details>`;
  if(hi.length)h+=`<div class="sec"><h2>Últimos envios</h2>${hi.map(x=>`<div class="item"><div class="f1"><div style="font-weight:600">${esc(x.titulo)}</div><div class="peq mut">${dataHora(x.quando)} · ${x.alunos} aluno${x.alunos===1?'':'s'}${x.emails?' · '+x.emails+' por e-mail':''}${x.erros?' · '+x.erros+' falha'+(x.erros>1?'s':''):''}</div></div></div>`).join('')}</div>`;
  return h+'<div style="height:16px"></div>';
}
function vQuemRecebe(){
  return Object.keys(D).map(k=>{const al=alunosDe(k).sort(porNome),c=comAlerta(k),f=al.filter(u=>!c.includes(u)),mail=f.filter(u=>(S.prefsP[u]||{}).email===true).length;
   return `<div class="card"><div class="ln"><h3>${dot(k)} ${D[k].curto}</h3><b>${c.length} de ${al.length}</b></div>${al.length?`<div class="barra" style="margin:8px 0"><i style="width:${Math.round(100*c.length/al.length)}%"></i></div>${f.length?`<details><summary>Sem alerta (${f.length})</summary><p class="peq">${f.map(u=>esc(nomeDe(u))).join(', ')}.${mail?' '+mail+' recebe'+(mail>1?'m':'')+' por e-mail.':''}</p></details>`:'<p class="peq mut">Todos recebem.</p>'}`:'<p class="peq mut">Nenhum aluno autorizado ainda.</p>'}</div>`}).join('')+
  `<a class="btn" href="${esc(zap('Ligue os alertas do app','No app das aulas, toque no sino e depois em “Ligar os alertas”. No iPhone, antes é preciso colocar o app na Tela de Início; o passo a passo está lá.','ajustes'))}" target="_blank" rel="noopener">Pedir no WhatsApp da turma</a><p class="peq mut">Quem está sem alerta continua vendo tudo na tela Alertas do app.</p><div style="height:16px"></div>`;
}

/* ─── professor: projetor (chamada com código que muda, pergunta ao vivo e convite) ─── */
const codigo4=()=>String(Math.floor(1000+Math.random()*9000));
function vProjetor(){
  const p=S.proj;if(!p)return moldura('','',true);
  const pe=(b)=>`<footer class="pjpe"><span>Prof. Fagner Dias${marca()}</span><div>${b||''}<button data-act="telacheia">Tela cheia</button><button data-act="sairproj">Sair</button></div></footer>`;
  if(p.tipo==='chamada'){const x=AI[p.a],h=chamadaAberta(p.a),cod=S.codigos[p.a+'h'+p.h]||'····',al=alunosDe(x.d).length;
   if(h!==p.h)return `<div class="pj"><main class="pjm"><h1>Chamada encerrada</h1><p class="pjs">${hLb(p.h)} · Aula ${x.n}: ${esc(x.title)}</p><p class="pjs"><b id="pj-n">${p.n||0}</b> de ${al} presentes</p></main>${pe(`<button data-act="reabreproj">Abrir de novo</button><button data-act="projhor">${p.h===1?'2º horário':'1º horário'}</button>`)}</div>`;
   return `<div class="pj"><main class="pjm duo"><div><p class="pjs">${D[x.d].nome} · ${hLb(p.h)}</p><div class="pjc" id="pj-c">${cod}</div><div class="pjt"><i id="pj-t"></i></div><p class="pjs">Abra o app e digite o código, ou aponte a câmera.</p></div><div class="pjq"><div id="pj-q"></div><p class="pjs"><b id="pj-n">${p.n||0}</b> de ${al} presentes</p></div></main>${pe('<button data-act="encerraproj">Encerrar a chamada</button>')}</div>`}
  if(p.tipo==='vivo'){const v=S.vivoP[p.d];if(!v||!v.id)return `<div class="pj"><main class="pjm"><h1>Nenhuma pergunta aberta</h1></main>${pe()}</div>`;
   const vt=(S.votosP[v.id]||{1:{},2:{}})[v.rodada]||{},n=Object.keys(vt).length,al=alunosDe(p.d).length,ct=v.o.map((o,j)=>Object.values(vt).filter(z=>z===j).length),ver=!v.aberta&&(p.ver||v.mostrar);
   return `<div class="pj"><main class="pjm vv"><p class="pjs">${v.rodada===2?'2ª rodada: discuta com o colega e vote de novo':'Pergunta ao vivo'}</p><h1>${esc(v.q)}</h1><ol>${v.o.map((o,j)=>`<li class="${v.mostrar&&v.correta===j?'certa':''}"><i style="width:${ver&&n?Math.round(100*ct[j]/n):0}%"></i><b>${letra(j)}</b><span>${esc(o)}</span>${ver?`<em>${n?Math.round(100*ct[j]/n):0}%</em>`:''}</li>`).join('')}</ol><p class="pjs"><b id="pj-n">${n}</b> de ${al} votaram${v.aberta?'':' · votação encerrada'}</p></main>${pe(v.aberta?`<button data-act="fecharvivo" data-d="${p.d}">Encerrar a votação</button>`:`${ver||v.mostrar?'':'<button data-act="verproj">Mostrar os votos</button>'}${v.rodada===1&&!v.mostrar?`<button data-act="rodada2" data-d="${p.d}">2ª rodada</button>`:''}${!v.mostrar&&Number.isInteger(S.vivoCerta[p.d])?`<button data-act="revelar" data-d="${p.d}">Revelar a resposta</button>`:''}`)}</div>`}
  return `<div class="pj"><main class="pjm duo"><div><h1>Entre no app da disciplina</h1><ol class="pjo"><li>Aponte a câmera para o código.</li><li>Entre com o seu Gmail.</li><li>Escolha a disciplina e informe nome e matrícula.</li><li>Ligue os alertas.</li></ol><p class="pjs">${esc(linkApp('').replace(/^https?:\/\//,''))}</p></div><div class="pjq"><div id="pj-q"></div></div></main>${pe()}</div>`;
}
function desenhaQR(el,texto,n){if(!el)return;el.innerHTML='';if(window.QRCode)new QRCode(el,{text:texto,width:n,height:n,correctLevel:QRCode.CorrectLevel.M});else el.textContent=texto}
function montarProjetor(){
  const p=S.proj;if(!p)return;const lado=()=>Math.round(Math.min(innerWidth*.34,innerHeight*.56,460));
  if(p.tipo==='convite')return desenhaQR(document.getElementById('pj-q'),linkApp(p.d?'entrar-'+p.d:''),lado());
  if(p.tipo==='vivo'){const v=S.vivoP[p.d];if(v&&v.aberta)TIMERS.push(setInterval(async()=>{await lerVotos(p.d);const e=document.getElementById('pj-n');if(e)e.textContent=Object.keys((S.votosP[v.id]||{})[v.rodada]||{}).length},3000));return}
  const k=p.a+'h'+p.h;if(chamadaAberta(p.a)!==p.h)return;
  const pinta=()=>{const c=document.getElementById('pj-c');if(c)c.textContent=S.codigos[k]||'····';desenhaQR(document.getElementById('pj-q'),linkApp('presenca-'+k+'-'+S.codigos[k]),lado())};pinta();
  const TROCA=20;let t0=Date.now(),ocupado=false;
  TIMERS.push(setInterval(async()=>{
   const s=(Date.now()-t0)/1000,b=document.getElementById('pj-t');if(b)b.style.width=Math.max(0,100-100*s/TROCA)+'%';
   if(chamadaAberta(p.a)!==p.h){pararTimers();return render()}
   if(s>=TROCA&&!ocupado){ocupado=true;const ant=S.codigos[k]||'',nv=codigo4();try{await S.loja.trocarCodigo(p.a,p.h,nv,ant,S.cfg[p.a].chamada.ate);S.codigos[k]=nv;pinta()}catch(e){}t0=Date.now();ocupado=false}
  },250));
  const conta=async()=>{try{p.n=await S.loja.contarPresencas(k);const e=document.getElementById('pj-n');if(e)e.textContent=p.n}catch(e){}};conta();TIMERS.push(setInterval(conta,4000));
}

/* ─── professor: análise do quiz ─── */
function analiseQuiz(x,tent){
  const Q=S.quizzes[x.id],al=new Set(alunosDe(x.d)),por={};if(!Q)return null;
  for(const k in tent){const v=tent[k];if(v&&v.aula===x.id&&al.has(v.uid))(por[v.uid]=por[v.uid]||{})[v.i]=v.r}
  const us=Object.keys(por);
  return{n:us.length,q:Q.map((q,i)=>{
   const rs=us.filter(u=>por[u][i]!=null),n=rs.length,ct=q.o.map((o,j)=>rs.filter(u=>por[u][i]===j).length),ac=ct[q.c]||0;
   let mj=-1;ct.forEach((c,j)=>{if(j!==q.c&&c>0&&(mj<0||c>ct[mj]))mj=j});
   /* relação entre acertar esta e a proporção de acertos no resto (nesta e nas outras aulas) */
   const pr=rs.map(u=>{let a=0,t=0;Q.forEach((z,l)=>{if(l!==i&&por[u][l]!=null){t++;if(por[u][l]===z.c)a++}});Object.entries(S.resp[u]||{}).forEach(([au,r])=>{if(au!==x.id&&+r.total){a+=+r.acertos||0;t+=+r.total}});return t?[por[u][i]===q.c?1:0,a/t]:null}).filter(Boolean);
   let r=null;if(pr.length>=15){const mx=media(pr.map(p=>p[0])),my=media(pr.map(p=>p[1])),sx=Math.sqrt(vari(pr.map(p=>p[0]))),sy=Math.sqrt(vari(pr.map(p=>p[1])));if(sx&&sy)r=pr.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/(pr.length-1)/(sx*sy)}
   return{n,ct,p:n?ac/n:null,mj,r}})};
}
function vAnalise(x){
  const an=S.anl&&S.anl.id===x.id?S.anl.v:null;
  if(!an)return `<button class="btn" data-act="analisar" data-a="${x.id}">Ver onde a turma errou</button>`;
  if(!an.n)return '<p class="peq mut">Ninguém respondeu ainda.</p>';
  const Q=S.quizzes[x.id];
  return an.q.map((a,i)=>{const q=Q[i];return `<div class="card"><b>${i+1}. ${esc(q.q)}</b><div class="ln" style="margin:6px 0"><span class="stat">${a.p==null?'–':Math.round(100*a.p)+'%'}</span><span class="peq mut">acertaram, de ${a.n}</span></div>${q.o.map((o,j)=>`<div class="itm"><span class="peq"${j===q.c?' style="font-weight:700;color:var(--teal)"':''}>${letra(j)}. ${esc(o)}</span><div class="barra"><i style="width:${a.n?Math.round(100*a.ct[j]/a.n):0}%;${j===q.c?'':'background:var(--mute)'}"></i></div><span class="peq">${a.ct[j]}</span></div>`).join('')}
   <p class="peq mut" style="margin-top:6px">${a.mj>=0?`Erro mais comum: ${letra(a.mj)}, com ${Math.round(100*a.ct[a.mj]/a.n)}%. `:''}${a.r==null?(a.n<15?'Com menos de 15 respostas, ainda não dá para dizer se a questão separa quem sabe de quem não sabe.':''):a.r<0?'Quem vai melhor no resto erra mais aqui: confira o enunciado e o gabarito.':a.r<.2?'A questão separa pouco quem sabe de quem não sabe (r = '+dec(a.r,2)+').':'A questão separa bem quem sabe de quem não sabe (r = '+dec(a.r,2)+').'}</p>${a.p!=null&&a.p<.6?`<button class="btn lin" data-act="copiarerro" data-a="${x.id}" data-i="${i}">Copiar para abrir a próxima aula</button>`:''}</div>`}).join('');
}

/* ─── professor: convite e relatos ─── */
const textoConvite=()=>'Entrem com o Gmail que vão usar no semestre, escolham a disciplina e informem nome e matrícula. Depois que eu autorizar, liguem os alertas pelo sino. O vídeo “Como usar o app”, na tela de entrada, mostra o passo a passo.';
function vConvite(){return `<button class="lk voltar" data-act="tab" data-t="turmas">← Turmas</button><div><h1>Convidar a turma</h1><p class="mut peq" style="margin-top:4px">O mesmo endereço serve para as três disciplinas.</p></div><div class="card" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div id="cv-qr" class="qr"></div><div class="peq" style="overflow-wrap:anywhere;text-align:center">${esc(linkApp(''))}</div></div><div class="btns"><a class="btn pri" href="${esc(zap('App das aulas · Prof. Fagner Dias',textoConvite(),''))}" target="_blank" rel="noopener">Mandar no WhatsApp</a><button class="btn" data-act="projconvite">${I.tela}Projetar na sala</button><button class="btn lin" data-act="copiarlink">Copiar o endereço</button></div><div style="height:16px"></div>`}
function vRelatos(){
  const xs=Object.entries(S.erros||{}).map(([id,v])=>Object.assign({id},v)).sort((a,b)=>ms(b.quando)-ms(a.quando)),r=xs.filter(x=>x.tipo==='relato'),e=xs.filter(x=>x.tipo!=='relato');
  const c=x=>`<div class="card"><div class="chip">${esc(nomeDe(x.uid))}${x.d&&D[x.d]?' · '+D[x.d].curto:''} · ${esc(x.aparelho||'')} · ${dataHora(x.quando)}</div><p style="white-space:pre-line;overflow-wrap:anywhere;margin:4px 0 8px${x.tipo==='relato'?'':';font:500 12px/1.45 ui-monospace,monospace'}">${esc(x.texto)}</p><div class="btns">${x.tipo==='relato'&&S.aces[x.uid]?`<button class="btn" data-act="conversa" data-u="${esc(x.uid)}">Responder</button>`:''}<button class="btn lin" data-act="apagarrelato" data-id="${esc(x.id)}">Resolvido</button></div></div>`;
  return `<button class="lk voltar" data-act="tab" data-t="discs">← Disciplinas</button><h1>Problemas no app</h1>${r.length?r.map(c).join(''):vazio('Nenhum relato','Quando um aluno relatar um problema, ele aparece aqui.')}${e.length?`<details><summary>Falhas registradas pelo app (${e.length})</summary>${e.slice(0,20).map(c).join('')}</details>`:''}<div style="height:16px"></div>`;
}

/* ─── carregamento da versão 4 ─── */
async function carregaAlunoV4(){S.cad=await S.loja.caderno(S.uid).catch(()=>null)||{}}
async function carregaTurmaV4(){
  const Lj=S.loja;[S.agend,S.robo,S.erros]=await Promise.all([Lj.agendados().catch(()=>({})),Lj.robo().catch(()=>null),Lj.relatos().catch(()=>({}))]);
  S.agend=S.agend||{};S.erros=S.erros||{};
  await publicaVencidos();sincronizaAgenda();
}
/* aviso programado cuja hora passou: sai agora, se o robô não o publicou antes */
async function publicaVencidos(){
  for(const[id,a]of Object.entries(S.agend)){if(a.feito||!(a.para<=Date.now()))continue;
   try{for(const d of a.ds){const v={titulo:a.titulo,texto:a.texto,fixado:!!a.fixado,quando:Date.now()};await S.loja.muralItem(d,'avisos',d+'-'+id,v);const mu=S.muralP[d]=S.muralP[d]||{};(mu.avisos=mu.avisos||{})[d+'-'+id]=v}
    a.feito=Date.now();await S.loja.setAgendado(id,{feito:a.feito})}catch(e){}}
}
/* o robô lê daqui as datas das aulas e das provas: o app continua sendo o único lugar em que elas mudam */
function sincronizaAgenda(){
  const itens=L.filter(x=>x.kind!=='feriado'&&!x.op).map(x=>({id:x.id,d:x.d,k:x.kind,n:x.n||0,t:x.kind==='prova'?curtoP(x):x.title,dt:x.date})),v={itens,discs:Object.fromEntries(Object.entries(D).map(([k,d])=>[k,d.curto])),link:linkApp('')},h=JSON.stringify(v).split('').reduce((s,c)=>(s*31+c.charCodeAt(0))|0,7);
  if(S.conf.agendaH===h||S.demo)return;S.loja.setAgenda(Object.assign(v,{em:Date.now()})).then(()=>S.loja.setConfig({agendaH:h})).catch(()=>{});S.conf.agendaH=h;
}

/* ─── ações da versão 4 ─── */
Object.assign(on,ACOES_CONTA);
const voltaPara=()=>{const v=S.volta||{t:'inicio'};S.tela=v.t;if(v.a)S.aula=v.a;S.f={};render();scrollTo(0,0)};
const abreTela=t=>{if(!['alertas','ajustes','busca','instalar','relatar'].includes(S.tela))S.volta={t:S.tela,a:S.aula};S.tela=t;S.f={};render();scrollTo(0,0)};
async function presencaPorLink(b){
  const m=/^((?:mu|eco|mp)\d\d)h([12])-(\d{4})$/.exec(b||'');if(!m||discDe(m[1])!==S.disc)return;
  S.tela='aula';S.aula=m[1];const ah=m[1]+'h'+m[2];
  if(S.minhasPres[ah]){render();return toast('Sua presença já estava registrada.')}
  try{await S.loja.presenca(S.uid,ah,m[3]);S.minhasPres[ah]={aula:ah};render();toast('Presença registrada.')}
  catch(e){render();toast('O código já mudou. Digite o que está na tela agora.')}
}
Object.assign(on,{
 recarregar(){location.reload()},
 async alertas(){
  if(S.papel==='prof'){S.alSec='agora';if(!S.demo){S.notif=await estadoNotif();await recarregaProf(true)}return abreTela('alertas')}
  if(!S.previa)await atualizaAluno();S.leitAntes=+S.leit.central||0;abreTela('alertas');
  const nv=novosAlertas(),ate=Math.max(Date.now(),...alertasAluno().map(a=>a.quando));S.leit.central=ate;if(!S.previa&&nv)S.loja.marcaLido(S.uid,'central',ate).catch(()=>{});
  selo(0);const b=app.querySelector('.hic[data-act=alertas] .badge');if(b)b.remove();
 },
 alsec(d){S.alSec=d.f;render();scrollTo(0,0)},
 iralerta(d){if(S.papel==='prof'){if(d.ir==='turmas'){S.turma='pendentes';return on.tab({t:'turmas'})}if(d.ir==='relatos')return on.relatos()}irPara(d.ir)},
 async ajustes(d){if(S.papel==='aluno'&&!S.previa)S.notif=await estadoNotif();if(!deConta())S.ajVolta={t:S.tela,a:S.aula};S.ajSec=d&&d.s||'';S.fotoN=null;S.tela='ajustes';S.f={};render();scrollTo(0,0)},
 busca(){S.busca='';abreTela('busca');setTimeout(()=>{const e=document.getElementById('bq');if(e)e.focus()},60)},
 instalar(){S.volta=['ajustes','instalar'].includes(S.tela)?{t:'ajustes'}:{t:S.tela,a:S.aula};S.tela='instalar';render();scrollTo(0,0)},
 voltarde(){voltaPara()},
 async instalaragora(){const e=S.instEv;if(!e)return;e.prompt();try{const r=await e.userChoice;if(r&&r.outcome==='accepted')marcaPasso('instalar')}catch(x){}S.instEv=null;render()},
 relatar(){S.tela='relatar';S.f={};render();scrollTo(0,0)},
 async enviarrelato(d,b){const t=val('rl');if(t.length<8)return toast('Conte um pouco mais do que aconteceu.');b.disabled=true;
  try{await S.loja.relatar({uid:S.uid,d:S.disc||'',tipo:'relato',texto:t.slice(0,1200),onde:(S.volta&&S.volta.t)||'',aparelho:sistema(),versao:VERSAO});S.f={};S.tela='ajustes';S.ajSec='ajuda';render();toast('Relato enviado. Obrigado!')}catch(e){b.disabled=false;toast('Não foi possível enviar. Confira a internet.')}},
 async reverealerta(){S.notif=await estadoNotif();if(S.notif==='desligado'||S.notif==='ligado'){const ok=await ligarNotif(true).catch(()=>false);S.notif=await estadoNotif();toast(ok?'Alertas ligados neste aparelho.':'Ainda bloqueado neste aparelho.')}else toast('Ainda bloqueado neste aparelho.');render()},
 async testaralerta(){try{const r=await navigator.serviceWorker.ready;await r.showNotification('Teste do app',{body:'Se você está vendo isto, os alertas chegam neste aparelho.',icon:'icone-192.png',badge:'selo-96.png',tag:'teste',data:{ir:'alertas'}})}catch(e){toast('Este aparelho não mostrou o teste.')}},
 async testeprof(){try{const r=await enviarPush([S.uid],{titulo:'Teste do app',corpo:'O envio pelo Firebase está funcionando.',ir:'alertas',tag:'teste'});toast(r.ok?'Teste enviado. Deve chegar em segundos.':r.total?'Não chegou: '+(r.erro||'aparelho desligado')+'.':'Ligue os alertas neste aparelho antes.')}catch(e){toast('Envio cancelado.')}},
 ajuste(d){const v=['tema','modelo'].includes(d.k)?d.v:+d.v;setAjuste({[d.k]:v});aplicaVel();const y=scrollY;render();scrollTo(0,y)},
 vel(){const vs=[1,1.25,1.5,1.75,.75],i=vs.indexOf(ajuste().vel),v=vs[(i+1)%vs.length];setAjuste({vel:v});aplicaVel();mostraVel()},
 fimpassos(){marcaPasso('fim');render()},
 nivel(d){const v=+d.v,ant=((S.cad&&S.cad.nivel)||{})[d.a];salvaCad({nivel:{[d.a]:ant===v?0:v}});const y=scrollY;render();scrollTo(0,y)},
 async fav(d,b){const on_=!((S.cad&&S.cad.favs)||{})[d.k];b.classList.toggle('on',on_);b.setAttribute('aria-pressed',on_);await salvaCad({favs:{[d.k]:on_}});toast(on_?'Guardado no seu caderno.':'Tirado do caderno.')},
 async salvarnota(d){const e=document.getElementById('nota-'+d.a);if(!e)return;const ok=await salvaCad({notas:{[d.a]:e.value.slice(0,4000)}}),s=document.getElementById('ns-'+d.a);if(ok&&s)s.textContent='Guardada às '+horaAgora()},
 async copiarnotas(){try{await navigator.clipboard.writeText(textoNotas());toast('Anotações copiadas.')}catch(e){toast('Não deu para copiar.')}},
 baixarnotas(){baixar(new Blob([textoNotas()],{type:'text/plain;charset=utf-8'}),'Caderno '+D[S.disc].curto+'.txt')},
 caderno(){ir('caderno')},glossario(){ir('glossario')},
 mapa(d){S.mapaB=d.b||'b1';ir('mapa')},
 cartoes(d){S.cart={itens:baralho(d.b||''),pos:0,virado:false,resp:[],b:d.b||''};ir('cartoes')},
 virar(){if(S.cart){S.cart.virado=true;render()}},
 carta(d){const c=S.cart;if(!c||!c.virado)return;const g=c.itens[c.pos],ok=d.v==='1',ant=((S.cad&&S.cad.cartas)||{})[g.id],cx=ok?Math.min(5,(ant?ant.c:1)+1):1;c.resp.push(ok);c.pos++;c.virado=false;salvaCad({cartas:{[g.id]:{c:cx,p:somaDias(hoje(),INTERV[cx])}}});render();scrollTo(0,0)},
 irmat(d){S.discSec='materiais';ir('disc',{discP:d.d,discSec:'materiais'});precisaDisc(d.d,'materiais').then(()=>{if(S.tela==='disc')render()})},
 /* professor */
 async avisarum(d,b){const x=paraAvisar().find(y=>y.k===d.i);if(!x)return render();b.disabled=true;await avisarVarios([x])},
 async avisartudo(d,b){if(foraDeHora()&&S.f.forca!=='tudo'){S.f.forca='tudo';b.textContent='São '+horaAgora()+'. Toque de novo para mandar assim mesmo';return}b.disabled=true;await avisarVarios(paraAvisar());S.f.forca=''},
 editaprog(d){const a=S.agend[d.id];if(a)ir('novoaviso',{edita:Object.assign({prog:true,id:d.id},a)})},
 async cancelaprog(d){try{await S.loja.tirarAgendado(d.id);delete S.agend[d.id];S.edita=null;S.alSec='programar';ir('alertas');toast('Aviso cancelado.')}catch(e){toast('Não foi possível cancelar.')}},
 async atualizaturma(d,b){b.disabled=true;b.textContent='Lendo…';await recarregaProf();render();toast('Turma atualizada às '+horaAgora()+'.')},
 async robopausa(){const v=!(S.robo&&S.robo.pausado);try{await S.loja.setRobo({pausado:v});S.robo=Object.assign({},S.robo,{pausado:v});render()}catch(e){toast('Não foi possível salvar.')}},
 async copiarobo(d){try{let t=await fetch('robo/'+d.q,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()});if(d.q==='codigo.txt')t=t.replace("'COLE_AQUI_O_ID_DO_PROJETO'","'"+(FIREBASE.projectId||'COLE_AQUI_O_ID_DO_PROJETO')+"'").replace("'COLE_AQUI_O_SEU_CODIGO'","'"+(S.demo?'COLE_AQUI_O_SEU_CODIGO':S.uid||'')+"'");await navigator.clipboard.writeText(t);toast(d.q==='codigo.txt'?'Código copiado. Cole no Apps Script.':'Manifesto copiado.')}catch(e){toast('Não deu para copiar. O arquivo está na pasta robo do pacote.')}},
 convite(){ir('convite')},relatos(){S.tela='relatos';S.f={};render();scrollTo(0,0);const v=Date.now();S.conf.relatosVistos=v;S.loja.setConfig({relatosVistos:v}).catch(()=>{})},
 async apagarrelato(d){try{await S.loja.apagar('erros/'+d.id);delete S.erros[d.id];render()}catch(e){toast('Não foi possível apagar.')}},
 async copiarlink(){try{await navigator.clipboard.writeText(linkApp(''));toast('Endereço copiado.')}catch(e){toast(linkApp(''))}},
 async projchamada(d,b){
  const x=AI[d.a];if(!x)return;let h=+d.h||chamadaAberta(d.a)||(new Date().getHours()<10?1:2);
  if(chamadaAberta(d.a)!==h){if(b)b.disabled=true;await abreChamada(d.a,h)}
  else if(!S.codigos[d.a+'h'+h])await lerCodigo(d.a);
  S.volta={t:'aula',a:d.a};S.proj={tipo:'chamada',a:d.a,h,n:0};S.tela='projetor';render();scrollTo(0,0)},
 projvivo(d){S.volta={t:'aula',a:S.aula};S.proj={tipo:'vivo',d:d.d};S.tela='projetor';render();scrollTo(0,0)},
 projconvite(){S.volta={t:'convite'};S.proj={tipo:'convite'};S.tela='projetor';render();scrollTo(0,0)},
 verproj(){S.proj.ver=true;render()},
 telacheia(){const r=document.documentElement;if(document.fullscreenElement)document.exitFullscreen();else if(r.requestFullscreen)r.requestFullscreen().catch(()=>{})},
 async sairproj(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});S.proj=null;pararTimers();if(!S.demo)await recarregaProf();voltaPara()},
 async encerraproj(){const p=S.proj;try{await S.loja.fecharChamada(p.a,p.h);S.cfg[p.a].chamada={h:p.h,ate:0};render()}catch(e){toast('Não foi possível encerrar.')}},
 async reabreproj(){const p=S.proj;await abreChamada(p.a,p.h);render()},
 async projhor(){const p=S.proj,h=p.h===1?2:1;await abreChamada(p.a,h);S.proj={tipo:'chamada',a:p.a,h,n:0};render()},
 async analisar(d,b){b.disabled=true;b.textContent='Lendo as respostas…';const x=AI[d.a];try{S.anl={id:d.a,v:analiseQuiz(x,await S.loja.tentativasDe(d.a)||{})}}catch(e){toast('Não foi possível ler as respostas.')}const y=scrollY;render();scrollTo(0,y)},
 async copiarerro(d){const x=AI[d.a],q=S.quizzes[d.a][+d.i],a=S.anl.v.q[+d.i],t='Voltando à Aula '+x.n+'\n'+q.q+'\n'+q.o.map((o,j)=>letra(j)+') '+o).join('\n')+'\n\nNa turma: '+Math.round(100*a.p)+'% acertaram.'+(a.mj>=0?' Erro mais comum: '+letra(a.mj)+') '+q.o[a.mj]+' ('+Math.round(100*a.ct[a.mj]/a.n)+'%).':'')+'\nResposta: '+letra(q.c)+') '+q.o[q.c]+'\n'+(q.e||'');try{await navigator.clipboard.writeText(t);toast('Copiado. Cole no slide de abertura.')}catch(e){toast('Não deu para copiar.')}},
 async salvarlimite(d){const v=parseInt(val('lim-'+d.d),10);const n=v>=1&&v<=60?v:0;try{await S.loja.setLimite(d.d,n);(S.muralP[d.d]=S.muralP[d.d]||{}).limiteFaltas=n;toast(n?'Limite salvo. O aluno passa a ver as faltas sobre '+n+'.':'Limite retirado.')}catch(e){toast('Não foi possível salvar.')}}
});
async function abreChamada(a,h){const cod=codigo4(),ate=Date.now()+10*6e4;try{await S.loja.abrirChamada(a,h,cod,ate);S.cfg[a]=Object.assign(S.cfg[a]||{},{chamada:{h,ate}});S.cfg[a].chamadas=Object.assign({},S.cfg[a].chamadas,{['h'+h]:true});S.codigos[a+'h'+h]=cod}catch(e){toast('Não foi possível abrir a chamada.')}}
function aplicaVel(){const v=ajuste().vel;app.querySelectorAll('audio').forEach(a=>{a.playbackRate=v;a.defaultPlaybackRate=v})}
/* depois de cada tela desenhada */
function montarV4(){
  aplicaVel();tiraFaixa();
  if(S.papel==='prof'&&S.tela==='projetor')return montarProjetor();
  if(S.papel==='aluno'&&S.tela==='espera'&&!S.previa&&!S.demo)esperaAcesso();
  if(S.papel==='prof'&&S.tela==='convite')desenhaQR(document.getElementById('cv-qr'),linkApp(''),180);
  if(S.papel==='aluno'&&!S.previa&&!['entrada','espera'].includes(S.tela))selo(S.tela==='alertas'?0:novosAlertas());
  app.querySelectorAll('audio[data-tit]').forEach(a=>a.addEventListener('play',()=>midia(a.dataset.tit,D[S.disc||(AI[S.aula]||{}).d]?.nome||'',a),{once:true}));
}
/* título e botões do áudio na tela bloqueada */
function midia(tit,sub,a){if(!('mediaSession'in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:tit,artist:'Prof. Fagner Dias',album:sub,artwork:[{src:'icone-512.png',sizes:'512x512',type:'image/png'}]});if(a){navigator.mediaSession.setActionHandler('play',()=>a.play());navigator.mediaSession.setActionHandler('pause',()=>a.pause());navigator.mediaSession.setActionHandler('seekbackward',()=>{a.currentTime=Math.max(0,a.currentTime-10)});navigator.mediaSession.setActionHandler('seekforward',()=>{a.currentTime+=10})}}catch(e){}}
const mostraVel=()=>app.querySelectorAll('.velb').forEach(b=>b.textContent=dec(ajuste().vel,2).replace(/,?0+$/,'')+'×');
if(window.PIL)PIL.aoMudarVel=v=>{setAjuste({vel:v});aplicaVel();mostraVel()};
if(window.PIL)PIL.aoTocar=id=>{if(id==='uso'){try{localStorage.setItem('ibmec-uso','1')}catch(e){}midia('Como usar o app','Prof. Fagner Dias');return}const x=AI[id];if(!x)return;midia('Pílula da Aula '+x.n+': '+x.title,D[x.d].nome);if(S.papel!=='aluno'||S.previa)return;marcaPasso('pilula');if(!((S.cad&&S.cad.vistas)||{})[id]){salvaCad({vistas:{[id]:Date.now()}});if(!S.demo)S.loja.evento(S.uid,'pilula',id).catch(()=>{})}};
let tQR=0;addEventListener('resize',()=>{if(S.papel!=='prof'||S.tela!=='projetor'||!S.proj||S.proj.tipo==='vivo')return;clearTimeout(tQR);tQR=setTimeout(()=>{if(S.tela==='projetor')render()},250)});
let tNota=null;
app.addEventListener('input',e=>{
  const c=e.target;
  if(c.id==='bq'){S.busca=c.value;const r=document.getElementById('bres');if(r)r.innerHTML=resBusca()}
  if(c.id==='gq'){S.f.gq=c.value;const q=semAc(c.value),por={};termosDe(S.disc).filter(g=>!q||semAc(g.t+' '+g.d).includes(q)).forEach(g=>(por[g.aula]=por[g.aula]||[]).push(g));const r=document.getElementById('gres');if(r)r.innerHTML=listaTermos(por)}
  if(c.dataset.nota){const s=document.getElementById('ns-'+c.dataset.nota);if(s)s.textContent='Escrevendo…';clearTimeout(tNota);const id=c.dataset.nota,v=c.value;tNota=setTimeout(async()=>{const ok=await salvaCad({notas:{[id]:v.slice(0,4000)}});const z=document.getElementById('ns-'+id);if(ok&&z)z.textContent='Guardada às '+horaAgora()},1500)}
});
app.addEventListener('change',async e=>{const c=e.target;if(c.dataset.act==='robotipo'){const k=c.dataset.k,v=c.checked;try{await S.loja.setRobo({tipos:{[k]:v}});S.robo=Object.assign({},S.robo,{tipos:Object.assign({},(S.robo||{}).tipos,{[k]:v})})}catch(er){c.checked=!v;toast('Não foi possível salvar.')}}});
document.addEventListener('visibilitychange',async()=>{if(document.visibilityState!=='visible'||S.papel!=='aluno'||S.previa||S.demo||!S.loja||!['inicio','alertas','msg'].includes(S.tela))return;try{await atualizaAluno();const y=scrollY;render();scrollTo(0,y)}catch(e){}});

/* ─── leituras do banco: poucas e na hora ───
   O plano gratuito do Firebase tem um teto de leituras por dia. O app faz uma leitura completa por dia em cada aparelho;
   depois abre pela cópia guardada e escuta só o que muda. O mural da disciplina traz um "sinal" (v) do que o professor alterou. */
const chSync=()=>'ibmec-sync-'+S.uid;
const lerSync=()=>{try{return JSON.parse(localStorage.getItem(chSync())||'{}')}catch(e){return{}}};
const gravaSync=o=>{try{localStorage.setItem(chSync(),JSON.stringify(o))}catch(e){}};
const cp2=v=>JSON.parse(JSON.stringify(v||{}));
let ESCUTAS=[],escutando=false;
async function sincronizaAluno(){
  const sy=lerSync(),d=S.disc,L0=S.loja,fresco=sy.cheia&&Date.now()-sy.cheia<20*36e5&&Date.now()>=sy.cheia&&sy.d===d&&L0.local;
  const tudo=async()=>{await carregaComum();await Promise.all([S.loja.respostas(S.uid).then(v=>S.minhas=v||{},()=>S.minhas={}),carregaAluno().catch(()=>{})])};
  if(fresco){S.loja=L0.local;try{await tudo()}finally{S.loja=L0}S.sinal=cp2(sy.v);return 'cache'}
  await tudo();S.sinal=cp2(S.mural.v);gravaSync({cheia:Date.now(),d,v:S.sinal});return 'rede';
}
/* compara o sinal do mural com o último visto e relê só o que mudou */
async function segueSinais(){
  const v=S.mural.v||{},a=S.sinal||{},d=S.disc,Lj=S.loja,ps=[];
  for(const id in v.a||{})if(discDe(id)===d&&v.a[id]!==(a.a||{})[id])ps.push(Lj.umaAula(id).then(x=>{S.cfg[id]=x||{}}));
  if(v.mat&&v.mat!==a.mat)ps.push(Lj.materiais(d).then(m=>{S.mats=m||{};S.conteudos={}}));
  if(v.duv&&v.duv!==a.duv)ps.push(Lj.duvidas(d).then(m=>{S.duv=m||{}}));
  if(v.base&&v.base!==a.base)ps.push(Lj.bases().then(m=>{S.bases=m||{}}));
  if(v.sim&&v.sim!==a.sim)ps.push(Promise.all(['b1','b2'].map(b=>Lj.simulado(d+'-'+b).then(s=>{if(s&&Array.isArray(s.perguntas))S.simBanco[d+'-'+b]=s.perguntas},()=>{}))));
  if(!ps.length)return false;
  const r=await Promise.allSettled(ps);if(r.every(x=>x.status==='fulfilled')){S.sinal=cp2(v);const sy=lerSync();if(sy.cheia)gravaSync(Object.assign(sy,{v:S.sinal}))}
  return true;
}
const paraEscutas=()=>{ESCUTAS.forEach(f=>{try{f()}catch(e){}});ESCUTAS=[];escutando=false};
function ligaEscutas(){
  if(escutando||S.previa||S.papel!=='aluno'||!S.loja.ouvir||!S.uid||!D[S.disc])return;escutando=true;
  const u=S.uid,d=S.disc,Lj=S.loja,on_=(p,f)=>{const un=Lj.ouvir(p,async v=>{if(S.uid!==u||S.disc!==d||S.previa)return;try{if(await f(v)!==false)redesenha()}catch(e){console.warn(e)}});if(un)ESCUTAS.push(un)};
  on_('mural/'+d,async v=>{const ant=JSON.stringify(S.mural);S.mural=v||{};const m=await segueSinais();return m||ant!==JSON.stringify(S.mural)});
  on_('aovivo/'+d,async v=>{const a=S.vivo||{};if(!v&&!S.vivo)return false;if(v&&v.id===a.id&&v.rodada===a.rodada&&v.aberta===a.aberta&&v.mostrar===a.mostrar)return false;await recebeVivo(v)});
  on_('notas/'+u,v=>{if(JSON.stringify(v)===JSON.stringify(S.nota||null))return false;S.nota=v});
  on_('meugrupo/'+u,v=>{if(JSON.stringify(v)===JSON.stringify(S.grupo||null))return false;S.grupo=v});
  /* caderno aberto em dois aparelhos: um acompanha o outro */
  const so=c=>JSON.stringify(['notas','favs','vistas','cartas','nivel'].map(k=>c&&c[k]||{}));
  on_('caderno/'+u,v=>{if(!v||so(v)===so(S.cad))return false;S.cad=v});
  on_('perfis/'+u,v=>{if(!v||S.perfil.pend||['foto','apelido','modo'].every(k=>(v[k]||'')===(S.perfil[k]||'')))return false;recebePerfil(v)});
  on_('users/'+u,v=>{const sai=()=>{paraEscutas();entradaAluno()};if(v&&(v.status!=='autorizado'||v.disciplina!==d))sai();else if(!v&&navigator.onLine!==false)Lj.inscricao(u).then(x=>{if(!x&&S.uid===u)sai()},()=>{});return false});
  const uc=Lj.ouvirLista('mensagens','uid',u,o=>{if(S.uid!==u||S.previa)return;const n=Object.values(o||{}).sort((a,b)=>(ms(a.quando)||9e15)-(ms(b.quando)||9e15));if(n.length===S.conv.length&&JSON.stringify(n.map(x=>x.texto))===JSON.stringify(S.conv.map(x=>x.texto))){S.conv=n;return}S.conv=n;redesenha()});if(uc)ESCUTAS.push(uc);
}
/* professor: pedidos, mensagens e dúvidas chegam sem recarregar a turma inteira */
function ligaEscutasProf(){
  if(escutando||S.demo||S.previa||S.papel!=='prof'||!S.loja.ouvirDesde)return;escutando=true;
  const Lj=S.loja,poe=(f,...a)=>{const un=f(...a);if(un)ESCUTAS.push(un)},vale=()=>S.papel==='prof'||S.previa;
  const junta2=(alvo,o)=>{let m=false;for(const id in o)if(JSON.stringify(alvo[id])!==JSON.stringify(o[id])){alvo[id]=o[id];m=true}return m};
  poe(Lj.ouvirLista,'users','status','pendente',o=>{if(!vale())return;let m=false;for(const id in o){const v=o[id];if(!S.insc[id]||S.insc[id].disciplina!==v.disciplina||S.insc[id].nome!==v.nome||S.aces[id]){S.insc[id]={nome:v.nome,matricula:v.matricula,disciplina:v.disciplina,em:v.em,email:v.email,ultimoAcesso:v.ultimoAcesso};delete S.aces[id];m=true}}if(m)redesenha()});
  poe(Lj.ouvirDesde,'mensagens',Date.now()-7*864e5,o=>{if(!vale())return;for(const k in S.msgs)if(k.startsWith('novo'))delete S.msgs[k];if(junta2(S.msgs,o))redesenha()});
  poe(Lj.ouvirDesde,'duvidas',Date.now()-14*864e5,o=>{if(vale()&&junta2(S.duvP,o))redesenha()});
}
/* ao sair da conta, apaga a cópia guardada: vale para computador de laboratório */
async function limpaAparelho(){
  try{Object.keys(localStorage).filter(k=>/^ibmec-(sync|inc|dia|guardadas|prof|perfil|uid)/.test(k)).forEach(k=>localStorage.removeItem(k));if(window.caches)await caches.delete('ibmec-midia')}catch(e){}
  const F=S.F;if(!F||!F.terminate)return;try{await F.terminate(F.db);await F.clearIndexedDbPersistence(F.db)}catch(e){}location.reload();
}
/* tela de espera: entra sozinho quando o professor autoriza */
function esperaAcesso(){if(!S.loja||!S.loja.ouvir||ESCUTAS.length)return;const u=S.uid,un=S.loja.ouvir('users/'+u,v=>{if(S.uid===u&&S.tela==='espera'&&v&&v.status!=='pendente'){paraEscutas();entradaAluno()}});if(un)ESCUTAS.push(un)}
/* redesenha sem atrapalhar: não interrompe áudio, pílula, quiz ou texto que o aluno esteja escrevendo */
function ocupado(){
  const e=document.activeElement;if(e&&/^(TEXTAREA|INPUT|SELECT)$/.test(e.tagName)&&e.type!=='checkbox')return true;
  if(document.querySelector('.reels')||falando)return true;
  if([...document.querySelectorAll('audio,video')].some(a=>!a.paused))return true;
  if(S.tela==='aula'&&S.q[S.aula]&&S.q[S.aula].env)return true;
  if(S.papel==='prof')return !['inicio','alertas','msg','turmas'].includes(S.tela)||!!S.f.editaDuv||[...app.querySelectorAll('textarea')].some(t=>t.value&&t.value!==t.defaultValue);
  return !['inicio','alertas','aulas','cal','msg','aula','estudar','tarefa','notas'].includes(S.tela);
}
let faixaNova=null;
function redesenha(){
  if(!S.tela||S.papel!=='aluno'&&S.papel!=='prof'||S.salvo&&S.previa)return;
  if(S.papel==='prof'&&!['inicio','alertas','msg','turmas'].includes(S.tela))return;
  if(ocupado()){if(faixaNova||!['inicio','alertas','msg','aula','estudar'].includes(S.tela))return;faixaNova=document.createElement('button');faixaNova.className='novid';faixaNova.textContent='Há novidade. Toque para atualizar';faixaNova.onclick=()=>{tiraFaixa();const y=scrollY;render();scrollTo(0,y)};document.body.appendChild(faixaNova);const vig=setInterval(()=>{if(!faixaNova)return clearInterval(vig);if(!ocupado()){clearInterval(vig);redesenha()}},1500);return}
  tiraFaixa();const y=scrollY;render();scrollTo(0,y);
}
function tiraFaixa(){if(faixaNova){faixaNova.remove();faixaNova=null}}
document.addEventListener('visibilitychange',()=>{if(S.demo||S.previa||!S.loja||!S.uid)return;if(document.visibilityState==='hidden')return paraEscutas();if(S.papel==='prof')ligaEscutasProf();else if(S.papel==='aluno'){if(S.tela==='espera')esperaAcesso();else if(S.tela!=='entrada')ligaEscutas()}});

/* exemplo de caderno, só para a prévia da demonstração */
function exemploCad(d){
  const xs=L.filter(x=>x.d===d&&x.kind==='aula'&&x.date<=hoje()),nv=[3,2,1,3,2,0,2],o={vistas:{},nivel:{},cartas:{},favs:{},notas:{}};
  xs.forEach((x,i)=>{if(i<xs.length-1||xs.length===1)o.vistas[x.id]=Date.now();if(nv[i%7])o.nivel[x.id]=nv[i%7];GLOS.filter(g=>g.aula===x.id).slice(0,2).forEach((g,j)=>o.cartas[g.id]={c:[4,2,1,3][(i+j)%4],p:somaDias(hoje(),j?-1:4)})});
  if(xs[0]){o.favs['a:'+xs[0].id]=true;o.notas[xs[0].id]='Rever a diferença entre erro e resíduo antes da AP1. (exemplo)'}
  return o;
}

/* ════════ Modelos de visual: o texto de capa e o desenho de cada aula ════════
   g: número ou sinal grande · m: chamada curta · j: manchete de jornal · s: linha fina · f: desenho
   Os números vêm das pílulas e do plano de cada aula, com as bases reais da disciplina. Quando o desenho não usa dado real, a legenda diz. */
const CAPAS={
eco01:{g:'0,54',m:'Quanto vale estudar?',j:'Um ano a mais de estudo vem com 54 centavos de dólar por hora',s:'Um ano a mais de estudo, 54 centavos de dólar a mais por hora. A reta mostra de onde sai a conta.',f:{t:'pontos',b:'salario',leg:'526 trabalhadores, EUA, 1976',x:'anos de estudo',y:'salário por hora'}},
eco02:{g:'8,3%',m:'Sinal ou sorte?',j:'Retorno de 8,3% por ano de estudo: sinal ou sorte da amostra?',s:'Um ano a mais de estudo, 8,3% a mais de salário. A aula testa se esse número resiste ao acaso.',f:{t:'hist',leg:'2.000 amostras com os salários embaralhados'},v:{t:'pontos',b:'salario',leg:'526 trabalhadores, EUA, 1976'}},
eco03:{g:'3,9%',m:'O QI entrou na conta',j:'Quando o QI entra na conta, o retorno do estudo cai de 6% para 3,9%',s:'Sem o QI, um ano de estudo vale 6%. Com o QI no modelo, 3,9%. Os dados são os mesmos.',f:{t:'barras',v:[['sem o QI',6,'6%'],['com o QI',3.9,'3,9%',1]],leg:'retorno por ano de estudo, 935 trabalhadores'}},
eco04:{g:'9,55',m:'Juntas, elas contam',j:'Desempenho não paga salário no beisebol? O teste F discorda',s:'Três medidas de desempenho e nenhuma significativa sozinha. O teste F olha as três de uma vez, e a história muda.',f:{t:'barras',v:[['limite a 5%',2.63,'2,63'],['F das três',9.55,'9,55',1]],leg:'353 jogadores, liga dos EUA, 1993'}},
eco05:{g:'1,65',m:'A régua estava errada',j:'Tamanho do terreno perde a certeza quando a régua é trocada',s:'O t do terreno cai de 3,22 para 1,65 com o erro-padrão robusto. O coeficiente é o mesmo: quem mudou foi a régua.',f:{t:'cone',leg:'desenho ilustrativo: a dispersão cresce com x'}},
eco06:{g:'73%',m:'Sem explicação',j:'73% da diferença salarial entre homens e mulheres fica sem explicação',s:'Estudo, experiência e tempo de empresa explicam 27% da diferença. O resto pede outra conversa, e ela cai na AP1.',f:{t:'partes',v:[['explicado',27,'27%'],['sem explicação',73,'73%',1]],leg:'decomposição de Oaxaca-Blinder, base de 1976'}},
eco07:{g:'2,6%',m:'Vale para todos?',j:'Vendas 10% maiores, salário do CEO 2,6% maior. Vale para todos?',s:'Em log, 10% a mais de vendas vem com 2,6% a mais no salário do CEO. E se o efeito mudar de um grupo para o outro?',f:{t:'retas',leg:'desenho ilustrativo: a inclinação muda com o grupo',n:['grupo A','grupo B']}},
eco08:{g:'−15,2',m:'O curso piora a renda?',j:'Curso que parecia derrubar a renda aumenta a renda no sorteio',s:'Na comparação simples, quem fez o curso ganha US$ 15,2 mil a menos. No sorteio, US$ 1,79 mil a mais.',f:{t:'barras',v:[['sem sorteio',-15.2,'−15,2 mil',1],['com sorteio',1.79,'+1,79 mil']],leg:'efeito estimado do curso na renda anual, em dólares'}},
eco09:{g:'Z',m:'Um sorteio resolve',j:'Loteria de guerra vira instrumento para medir efeito no salário',s:'Quando x anda junto com o erro, o instrumento empurra x por fora. O caso da aula é a loteria do Vietnã.',f:{t:'caminho',n:['sorteio','x','y','u'],leg:'o instrumento move x sem passar pelo erro'}},
eco10:{g:'6,1%',m:'Dois estágios',j:'Escolaridade dos pais serve de instrumento e põe o retorno em 6,1%',s:'Com a escolaridade dos pais como instrumento, o retorno do estudo fica em 6,1% por ano. O preço é a precisão.',f:{t:'caminho',n:['pais','estudo','salário','u'],leg:'428 mulheres que trabalhavam, EUA, 1975'}},
eco11:{g:'−0,17',m:'Estudo e filhos',j:'Em Botsuana, cada ano de estudo vem com menos filhos',s:'São 4.361 mulheres. No MQO, cada ano de estudo vem com 0,09 filho a menos; com o instrumento, 0,17.',f:{t:'barras',v:[['MQO',-0.09,'−0,09'],['com instrumento',-0.17,'−0,17',1]],leg:'filhos por ano de estudo, Botsuana, 1988'}},
eco12:{g:'1995',m:'Vocês no quadro',j:'Dois clássicos de variáveis instrumentais vão à arguição',s:'Card (1995) e Acemoglu, Johnson e Robinson (2001): os grupos apresentam, e os outros perguntam.',f:{t:'lista',v:['a pergunta do artigo','o instrumento','a defesa','a arguição']}},
eco13:{g:'AP2',m:'Última chamada',j:'Revisão da AP2: interprete, critique e decida',s:'Ler β em cada forma funcional, dar nome à ameaça e escolher a estratégia. Traga as dúvidas.',f:{t:'lista',v:['ler o coeficiente','achar a ameaça','escolher a estratégia','ler os diagnósticos']}},

mp01:{g:'33%',m:'O 1 sai na frente',j:'Um terço dos números começa com 1, e isso não é fraude',s:'Em 500 anúncios do Airbnb, 33% das contagens começam com 1. O teste de aderência diz se isso é estranho.',f:{t:'barras',v:[['1',30.1,'30%',1],['2',17.6],['3',12.5],['4',9.7],['5',7.9],['6',6.7],['7',5.8],['8',5.1],['9',4.6]],leg:'o que a Lei de Benford prevê para cada primeiro dígito'}},
mp02:{g:'0,17',m:'Juntos, mas pouco',j:'Metade dos anfitriões com seis anúncios ou mais tem o selo de superhost',s:'O selo e o número de anúncios andam juntos: 26%, 43%, metade. A força da relação é fraca: V de 0,17.',f:{t:'barras',v:[['1 anúncio',26,'26%'],['2 a 5',43,'43%'],['6 ou mais',50,'50%',1]],leg:'anfitriões com selo de superhost, Airbnb do Rio'}},
mp03:{g:'766',m:'Ipanema cobra mais',j:'Diária em Ipanema é o dobro da de Botafogo. É real ou é a amostra?',s:'A diária média vai de R$ 378 em Botafogo a R$ 766 em Ipanema. A ANOVA separa a diferença do ruído.',f:{t:'barras',v:[['Botafogo',378,'R$ 378'],['Ipanema',766,'R$ 766',1]],leg:'diária média, 40 anúncios por bairro'}},
mp04:{g:'75',m:'Mais um hóspede',j:'Cada hóspede a mais vale R$ 75 na diária em Copacabana',s:'Em 60 apartamentos de Copacabana, cada hóspede a mais vem com R$ 75 a mais na diária, em média.',f:{t:'pontos',b:'airbnb',leg:'60 apartamentos em Copacabana',x:'hóspedes',y:'diária'}},
mp05:{g:'75%',m:'E com outra amostra?',j:'Intervalo que promete 95% acerta só 75% das vezes no Airbnb',s:'O valor do hóspede pode ir de R$ 16 a R$ 135. E o intervalo que promete 95% acertou só 75% das vezes.',f:{t:'faixa',a:16,b:135,p:75,r:119,u:'R$ ',leg:'intervalo de 95%; na base completa, R$ 119'}},
mp06:{g:'587',m:'587 mil por noite',j:'Anúncio pede R$ 587 mil por noite e expõe o problema da base crua',s:'A base do Airbnb tem um anúncio de R$ 587 mil. Antes do modelo, vêm as decisões de recorte.',f:{t:'barras',v:[['chutar a média',458,'R$ 458'],['reta com quartos',363,'R$ 363',1]],leg:'erro médio no teste, Ipanema'}},
mp07:{g:'12',m:'Era carona',j:'Valor do hóspede cai de R$ 107 para R$ 12 quando entram quartos e banheiros',s:'Sozinho, cada hóspede vale R$ 107. Com quartos e banheiros no modelo, R$ 12. O resto era carona.',f:{t:'barras',v:[['sozinho',107,'R$ 107'],['com quartos',24,'R$ 24'],['com banheiros',12,'R$ 12',1]],leg:'valor de um hóspede a mais, 300 anúncios'}},
mp08:{g:'50,1',m:'O conjunto importa',j:'Um quarto a mais vale entre R$ 63 e R$ 284 na diária',s:'O F global dá 50,1. O intervalo de um quarto a mais vai de R$ 63 a R$ 284, com o erro robusto.',f:{t:'faixa',a:63,b:284,p:174,u:'R$ ',leg:'intervalo de 95% para um quarto a mais'}},
mp09:{g:'203',m:'O log erra menos',j:'Modelo em log erra R$ 203; o linear, R$ 217; o chute, R$ 289',s:'No teste, o erro médio cai de R$ 217 para R$ 203 quando a diária entra em log.',f:{t:'barras',v:[['chute',289,'R$ 289'],['linear',217,'R$ 217'],['em log',203,'R$ 203',1]],leg:'erro médio em 1.000 anúncios de teste'}},
mp10:{g:'+50%',m:'Endereço tem preço',j:'Endereço em Ipanema acrescenta 50% à diária',s:'Em log, Ipanema fica 50% acima do bairro de referência, e Botafogo, 11% abaixo. É a ANOVA escrita como regressão.',f:{t:'barras',v:[['Ipanema',50,'+50%',1],['Botafogo',-11,'−11%']],leg:'diferença para o bairro de referência'}},
mp11:{g:'66 mil',m:'E em fevereiro?',j:'Airbnb do Rio deve ter 66 mil avaliações em fevereiro, diz o modelo',s:'A previsão para fevereiro de 2027 é de 66 mil avaliações, com faixa de 46 a 86 mil.',f:{t:'serie',a:'46 mil',b:'86 mil',p:'66 mil',leg:'desenho ilustrativo; a previsão e a faixa são da aula'}},
mp12:{g:'−29%',m:'O teste confirma?',j:'Modelo escolhido na validação erra 29% menos que o chute',s:'A validação cruzada escolheu o modelo. No teste, ele errou 29% menos que o chute. Hoje tem arguição.',f:{t:'barras',v:[['validação',315,'R$ 315'],['teste',324,'R$ 324',1]],leg:'erro médio na diária, Ipanema'}},
mp13:{g:'5,5%',m:'A reta venceu',j:'Regressão com mês e evento erra 5,5% e bate o Holt-Winters',s:'Com mês e evento, a regressão errou 5,5% no teste; o Holt-Winters, 15,3%. Metade da aula é revisão da AP2.',f:{t:'barras',v:[['Holt-Winters',15.3,'15,3%'],['regressão',5.5,'5,5%',1]],leg:'erro percentual no teste, janeiro a agosto de 2026'}},

mu01:{g:'1.200',m:'Qual é a pergunta?',j:'Mesma base, três perguntas, três técnicas',s:'A mesma base de 1.200 alunos serve a três técnicas. Quem escolhe é a decisão, não o software.',f:{t:'ramos',v:[['quem vai cancelar?','logística'],['que perfis existem?','cluster'],['como resumir?','PCA']],leg:'uma base, três decisões'}},
mu02:{g:'3,4',m:'A nota não mexe',j:'Satisfação fica em 3,4 e cancelamentos sobem de 9% para 14%',s:'A satisfação está parada em 3,4 e os cancelamentos foram de 9% para 14%. O que o questionário não mede?',f:{t:'linhas',leg:'academia, seis meses: a nota e os cancelamentos'}},
mu03:{g:'8%',m:'8% de quê?',j:'Os mesmos 100 cancelamentos rendem três taxas diferentes',s:'Cem cancelamentos viram 8,3%, 8,1% ou 71%. Quem manda na taxa é o denominador.',f:{t:'barras',v:[['alunos no início',8.3,'8,3%'],['alunos no fim',8.1,'8,1%'],['matrículas novas',71,'71%',1]],leg:'100 cancelamentos divididos por…'}},
mu04:{g:'230',m:'Um aluno de 230 anos',j:'Academia tem aluno de 230 anos, segundo a própria base',s:'Tem um aluno de 230 anos na base, e faltam 75 notas de satisfação. Antes da técnica, o diagnóstico.',f:{t:'fora',leg:'idades na base (desenho ilustrativo; o 230 é real)'}},
mu05:{g:'300',m:'Para quem ligar?',j:'Com 300 ligações, academia tenta segurar 235 cancelamentos',s:'Dá para ligar para 300 dos 1.200 alunos, e 235 vão cancelar. O modelo faz a lista.',f:{t:'barras',v:[['sorteio, 300 ligações',59,'59'],['modelo, 272 ligações',119,'119',1]],leg:'cancelamentos encontrados'}},
mu06:{g:'41%',m:'Uma campanha só?',j:'Quatro grupos de alunos: num, 41% cancelam; em outro, 1%',s:'Quatro grupos entre 600 alunos do aplicativo. Num deles, 41% cancelam; em outro, 1%.',f:{t:'grupos',leg:'desenho ilustrativo; as taxas são da aula'}},
mu07:{g:'E1',m:'Do tema à pergunta',j:'Entrega 1 vale 5 pontos e começa pela pergunta',s:'A entrega 1 vale 5 pontos: pergunta, base, variáveis, técnica e uma primeira análise.',f:{t:'lista',v:['pergunta','base','variáveis','técnica','primeira análise']}},
mu08:{g:'AP1',m:'40 pontos em jogo',j:'AP1 distribui 40 pontos; veja onde eles estão',s:'São 22 pontos em questões objetivas e 18 em três discursivas. Em todas, o raciocínio conta.',f:{t:'partes',v:[['objetivas',22,'22'],['discursivas',18,'18',1]],leg:'os 40 pontos da AP1'}},
mu09:{g:'65%',m:'80 cidades, 1 índice',j:'Índice escolhe 20 de 80 municípios para receber R$ 40 milhões',s:'São R$ 40 milhões para 20 de 80 municípios. Um componente resume 65% dos oito indicadores.',f:{t:'barras',v:[['1',5.19,'5,19',1],['2',.84],['3',.48],['4',.41],['5',.33],['6',.28],['7',.28],['8',.21]],leg:'autovalor de cada componente'}},
mu10:{g:'16',m:'16 itens, 4 ideias',j:'Pesquisa de 16 itens mede quatro coisas, e dois itens saem',s:'São 16 itens e 420 respostas. A análise encontra quatro dimensões, e dois itens não param em pé.',f:{t:'itens',v:[4,4,3,3],x:2,leg:'cada quadro é um item da pesquisa'}},
mu11:{g:'0,98',m:'Passou no teste',j:'Estrutura de quatro fatores se confirma em amostra nova',s:'Amostra nova, 400 pessoas. A estrutura de quatro fatores se confirma: CFI de 0,980 e RMSEA de 0,037.',f:{t:'barras',v:[['1 fator',.56,'0,56'],['3 fatores',.84,'0,84'],['4 fatores',.98,'0,98',1]],leg:'CFI de cada modelo'}},
mu12:{g:'0,36',m:'O que segura o aluno',j:'Atendimento é o que mais segura o aluno, mostra modelo',s:'Das quatro dimensões do serviço, o atendimento é a que mais move a permanência: beta de 0,36.',f:{t:'barras',v:[['Atendimento',.36,'0,36',1],['Preço',.22,'0,22'],['Instrutores',.19,'0,19'],['Ambiente',.16,'0,16']],leg:'beta padronizado sobre a permanência'}},
mu13:{g:'2 × 1',m:'Para quem vale?',j:'Novatos e veteranos: o mesmo modelo serve para os dois?',s:'O mesmo modelo, separado em novatos e veteranos. Entram mediação, moderação e análise multigrupo.',f:{t:'caminho',n:['serviço','intenção de ficar','cancela','+'],leg:'mediação: a intenção fica no meio do caminho'}},
mu14:{g:'E2',m:'Defesa do trio',j:'Trios defendem o artigo; entrega 2 vale 10 pontos',s:'As arguições começam. A entrega 2 vale 10 pontos e fecha em 24 de maio.',f:{t:'lista',v:['artigo completo','submissão à revista','arguição do trio']}},
mu15:{g:'PLS',m:'Com a mão no JASP',j:'Laboratório tem invariância, interação e PLS-SEM no JASP',s:'Invariância entre grupos, interação e PLS-SEM, com a mão no JASP.',f:{t:'lista',v:['invariância','interação','PLS-SEM']}},
mu16:{g:'AP2',m:'Revisão e palestra',j:'Última aula divide revisão da AP2 e palestra de empreendedorismo',s:'Metade da aula no formato da AP2. A outra metade é a palestra de empreendedorismo.',f:{t:'partes',v:[['revisão',50,'metade',1],['palestra',50,'metade']],leg:'como a aula se divide'}}
};

/* ─── desenho da aula, em SVG, no traço de cada modelo ───
   As cores vêm do CSS: .a principal, .m destaque, .n apoio, .e eixo, .x texto. giz: traço de lousa. v: barras em pé. nu: sem texto, para fundo de tela. */
const HIST_T=[1,6,4,16,22,40,62,93,144,169,229,233,256,204,164,135,102,64,30,14,4,5,0,1]; /* 2.000 inclinações com os salários embaralhados, de 0,25 em 0,25 ponto */
const f1=v=>Math.round(v*10)/10;
function pincel(giz,sem){
  const r=rnd(sem||11),tr=(x1,y1,x2,y2)=>{const n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/60)),k=giz?1.6:0;let d='';for(let i=0;i<=n;i++){const u=i/n,q=i&&i<n?k:0;d+=(i?'L':'M')+f1(x1+(x2-x1)*u+(r()-.5)*2*q)+' '+f1(y1+(y2-y1)*u+(r()-.5)*2*q)}return d};
  const l=(x1,y1,x2,y2,c='e',w=1.5,o='')=>`<path class="t ${c}" d="${giz?tr(x1,y1,x2,y2):`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`}" stroke-width="${giz?Math.max(3,w*1.5):w}" ${o}/>`;
  const ret=(x,y,w,h,c='a',ra=0)=>{if(w<=0||h<=0)return '';
    if(!giz)return `<rect class="${c}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${ra}"/>`;
    /* na lousa, a barra é contorno e hachura */
    let d='';for(let s=8;s<w+h;s+=9){const x1=Math.max(0,s-h),y1=Math.min(h,s),x2=Math.min(w,s),y2=Math.max(0,s-w);d+=`M${f1(x+x1)} ${f1(y+y1)}L${f1(x+x2)} ${f1(y+y2)}`}
    return `<path class="t ${c}" d="${d}" stroke-width="2.2" opacity=".62"/>`+l(x,y+h,x,y,c,2.4)+l(x,y,x+w,y,c,2.4)+l(x+w,y,x+w,y+h,c,2.4)};
  const pt=(ps,c='a',w=5,op=1)=>`<path class="t ${c}" d="${ps.map(p=>`M${f1(p[0])} ${f1(p[1])}h.01`).join('')}" stroke-width="${w}" opacity="${op}"/>`;
  const tx=(x,y,s,o={})=>`<text class="${o.c||'x'}" x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a||'start'}" font-size="${o.f||13}" font-weight="${o.w||500}"${o.k?` class="k"`:''}>${esc(s)}</text>`;
  const cam=(d,c='a',w=3,o='')=>`<path class="t ${c}" d="${d}" stroke-width="${giz?w*1.4:w}" ${o}/>`;
  const seta=(x1,y1,x2,y2,c='a',w=3,o='')=>{const t=Math.atan2(y2-y1,x2-x1),s=7+w;return l(x1,y1,x2,y2,c,w,o)+cam(`M${f1(x2-s*Math.cos(t-.5))} ${f1(y2-s*Math.sin(t-.5))}L${f1(x2)} ${f1(y2)}L${f1(x2-s*Math.cos(t+.5))} ${f1(y2-s*Math.sin(t+.5))}`,c,w)};
  return{r,l,ret,pt,tx,cam,seta};
}
const FIGURAS={
 /* nuvem de pontos com a reta: bases reais das pílulas */
 pontos(P,w,h,f,o){
  let D=[],A,B,x0,x1,y0,y1;const sal=f.b==='salario';
  if(window.PIL&&(sal?PIL.wage1:PIL.anuncios60))D=(sal?PIL.wage1:PIL.anuncios60).map(p=>[p[0],p[1]]);
  if(!D.length)return '';
  const n=D.length,mx=D.reduce((s,p)=>s+p[0],0)/n,my=D.reduce((s,p)=>s+p[1],0)/n;B=D.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/D.reduce((s,p)=>s+(p[0]-mx)**2,0);A=my-B*mx;
  x0=sal?-.6:.4;x1=sal?18.8:Math.max(...D.map(p=>p[0]))+.6;y0=0;y1=sal?20:1500;
  if(o.fundo){const l0=A+B*(sal?2:1),R=(A+B*(x1-.4)-l0)/.2;y0=l0-.53*R;y1=y0+R} /* fundo de tela: a reta passa acima da cabeça */
  const b=o.nu?0:24,X=v=>(v-x0)/(x1-x0)*w,Y=v=>(h-b)-(v-y0)/(y1-y0)*(h-b-4),ps=D.filter(p=>p[1]<=y1).map(p=>[X(p[0]+(P.r()-.5)*.45),Y(p[1])]);
  return P.pt(ps,'a',o.nu?6.5:sal?4:6,o.nu?.75:sal?.55:.8)+P.l(X(sal?2:1),Y(A+B*(sal?2:1)),X(x1-.4),Y(A+B*(x1-.4)),'m',o.nu?8:4.5)+(o.nu?'':P.l(0,h-b,w,h-b,'e')+P.tx(0,h-6,f.x)+P.tx(w,h-6,(sal?'+US$ 0,54 por ano':'+R$ 75 por hóspede'),{a:'end',c:'xm',w:700}));
 },
 hist(P,w,h,f,o){
  const b=o.nu||o.chao?0:24,x0=o.nu?-4.4:-3.4,x1=o.nu?13:9.2,X=v=>(v-x0)/(x1-x0)*w,tp=o.nu?30:16,Y=c=>(h-b)-(c/256)*(h-b-tp),bw=X(.25)-X(0),g=o.giz?0:Math.min(2,bw*.18);let s='';
  HIST_T.forEach((n,i)=>{const c=-2.875+.25*i;if(!n)return;s+=o.giz||o.fino?P.l(X(c),h-b,X(c),Y(n),'a',o.giz?4:Math.max(2,bw*.52)):P.ret(X(c)-bw/2+g/2,Y(n),bw-g,h-b-Y(n),'a')});
  const m=X(8.27),mt=(h-b)-(h-b)*.68,mw=o.fino?5:o.giz?8:Math.max(6,bw*1.7);s+=o.giz||o.fino?P.l(m,h-b,m,mt,'m',mw):P.ret(m-mw/2,mt,mw,h-b-mt,'m');
  if(!o.nu)s+=P.l(0,h-b,w,h-b,'e')+P.tx(X(2.1),(h-b)*.52,'o acaso')+P.tx(m-mw/2-6,mt+13,'8,3%',{a:'end',c:'xm',w:800,f:16})+(o.chao?'':[-3,0,3,6,9].map(v=>P.tx(X(v),h-6,String(v).replace('-','−')+'%',{a:v===9?'end':'middle',f:12})).join(''));
  return s;
 },
 barras(P,w,h,f,o){
  const V=f.v,n=V.length,mx=Math.max(0,...V.map(v=>v[1])),mn=Math.min(0,...V.map(v=>v[1])),am=mx-mn||1;let s='';
  if(w<240&&mn<0&&!o.nu)o=Object.assign({},o,{v:1,fv:17});
  if(o.v||o.nu||n>4){ /* em pé */
   const muitas=n>4,g=muitas?w*.012+2:o.nu?14:12,bw=(w-g*(n-1))/n,cx=o.nu||o.chao?0:20,topo=o.nu?6:muitas?22:44,neg=mn<0?(o.nu?0:34):0,H=h-cx-topo-neg,zero=topo+H*mx/am;
   V.forEach(([t,v,r,d],i)=>{const x=i*(bw+g),a=Math.abs(v)/am*H,y=v>=0?zero-a:zero;s+=P.ret(x,y,bw,Math.max(2,a),d?'m':'a',o.raio||0);
    if(o.nu)return;const ty=v>=0?y-8:y+a+20;if(r)s+=P.tx(x+(muitas?bw/2:0),ty,r,{f:muitas?13:o.fv||24,w:800,c:d?'xm':'x',a:muitas?'middle':'start'});if(!muitas)s+=P.tx(x,v>=0?ty-(o.fv||24)*.95:ty+17,t,{f:12.5,w:600});else if(cx)s+=P.tx(x+bw/2,h-4,t,{f:12,w:600,a:'middle'})});
   if(!o.nu&&!o.chao||mn<0)s+=P.l(0,zero,w,zero,'e');return s;
  }
  /* deitada: rótulo em cima, valor no fim da barra */
  const lh=h/n,bh=Math.min(n<3?50:n<4?34:26,lh-22),lab=mn<0?Math.max(58,...V.map(v=>String(v[2]||'').length*9.6+9)):58,z=mn<0?(-mn/am)*(w-lab*2)+lab:0,L_=mn<0?w-lab*2:w-lab;
  V.forEach(([t,v,r,d],i)=>{const y=i*lh+16,a=Math.max(2,Math.abs(v)/am*L_),x=v>=0?z:z-a;s+=P.tx(mn<0?(v<0?z-6:z+6):z,y-4,t,{a:v<0?'end':'start',f:13})+P.ret(x,y+1,a,bh,d?'m':'a',o.raio||0)+P.tx(v>=0?x+a+7:x-7,y+bh/2+6,r||'',{a:v>=0?'start':'end',f:16,w:800,c:d?'xm':'x'})});
  if(mn<0)s+=P.l(z,4,z,h-4,'e');return s;
 },
 partes(P,w,h,f,o){
  const tot=f.v.reduce((s,v)=>s+v[1],0),bh=Math.min(o.nu?h:78,h-46),y=o.nu?0:(h-bh)/2+10;let x=0,s='';
  f.v.forEach(([t,v,r,d],i)=>{const l=v/tot*w;s+=P.ret(x+(i?2:0),y,l-(i?2:0),bh,d?'m':'a',0);if(!o.nu)s+=P.tx(i?w:0,y-10,t,{a:i?'end':'start',w:600})+P.tx(i?w-10:x+10,y+bh/2+10,r,{a:i?'end':'start',f:28,w:800,c:o.giz?(d?'xm':'x'):d?'xsm':'xs'});x+=l});return s;
 },
 cone(P,w,h,f,o){
  const b=o.nu?0:22,Y=v=>o.fundo?h*(.47-.2*v):(h-b)*(.78-.56*v),am=o.fundo?.62:1,ps=[];for(let i=0;i<150;i++){const u=.04+.94*P.r(),e=gauss(P.r)*(.02+.17*u)*am;ps.push([u*w,Math.max(4,Math.min(h-b-4,Y(u)-e*(h-b)))])}
  return P.pt(ps,'a',o.nu?7:5,.75)+P.l(0,Y(0),w,Y(1),'m',o.nu?8:4)+P.l(0,Y(0)-6,w,Y(1)-(h-b)*.33*am,'n',1.6,'stroke-dasharray="6 7"')+P.l(0,Y(0)+6,w,Y(1)+(h-b)*.33*am,'n',1.6,'stroke-dasharray="6 7"')+(o.nu?'':P.l(0,h-b,w,h-b,'e')+P.tx(0,h-5,'casas pequenas')+P.tx(w,h-5,'casas grandes',{a:'end'}));
 },
 retas(P,w,h,f,o){const b=o.nu?0:8;return P.l(0,h*.74,w,h*.1,'m',o.nu?11:6)+P.l(0,h*.86,w,h*.6,'a',o.nu?11:6)+(o.nu?'':P.l(0,h-b,w,h-b,'e')+P.tx(w,h*.1+(w<240?-10:24),f.n[0],{a:'end',c:'xm',w:700,f:15})+P.tx(w,h*.6-12,f.n[1],{a:'end',w:700,f:15}))},
 caminho(P,w,h,f,o){
  const[a,m,y,u]=f.n,med=u==='+',cy=med?h*.68:h*.7,r=Math.min(38,h*.21,w*.118),X=[r+4,w/2,w-r-4],no=(x,yy,t,c,tr)=>`<circle class="no ${c}" cx="${f1(x)}" cy="${f1(yy)}" r="${f1(r)}" ${tr?'stroke-dasharray="6 6"':''} stroke-width="${o.giz?4:3}"/>`+t.split(' ').reduce((l,p)=>{const k=l.at(-1);if(k&&(k+' '+p).length<=9)l[l.length-1]=k+' '+p;else l.push(p);return l},[]).map((q,i,z)=>P.tx(x,yy+4.500+(i-(z.length-1)/2)*14,q,{a:'middle',f:(q.length>8?11.500:13.500)*(r<30?.88:1),w:700,c:c==='m'?'xm':'x'})).join('');
  if(med)return P.seta(X[0]+r*.8,cy-r*.72,X[1]-r-3,h*.27+4,'m',3.500)+P.seta(X[1]+r+3,h*.27+4,X[2]-r*.8,cy-r*.72,'m',3.500)+P.seta(X[0]+r+3,cy,X[2]-r-5,cy,'n',2.500,'stroke-dasharray="7 6"')+no(X[0],cy,a,'a')+no(X[1],h*.27,m,'m')+no(X[2],cy,y,'a');
  return P.seta(X[0]+r+3,cy,X[1]-r-5,cy,'m',4)+P.seta(X[1]+r+3,cy,X[2]-r-5,cy,'a',4)+P.seta(X[1]+(X[2]-X[1])/2-r*.7,h*.2+r*.6,X[1]+r*.62,cy-r-3,'n',2.500,'stroke-dasharray="6 6"')+P.seta(X[1]+(X[2]-X[1])/2+r*.7,h*.2+r*.6,X[2]-r*.62,cy-r-3,'n',2.500,'stroke-dasharray="6 6"')+no(X[0],cy,a,'m')+no(X[1],cy,m,'a')+no(X[2],cy,y,'a')+`<circle class="no n" cx="${f1((X[1]+X[2])/2)}" cy="${f1(h*.2)}" r="${f1(r*.62)}" stroke-dasharray="5 5" stroke-width="2.500"/>`+P.tx((X[1]+X[2])/2,h*.2+5,'u',{a:'middle',f:16,w:700});
 },
 faixa(P,w,h,f,o){
  const mx=f.b*1.18,X=v=>v/mx*w,y=h*.5,al=o.nu?h*.2:h*.16;let s=P.l(0,y+al+14,w,y+al+14,'e')+P.ret(X(f.a),y-al/2,X(f.b)-X(f.a),al,'a',0)+P.l(X(f.p),y-al,X(f.p),y+al,'m',o.nu?10:6);
  if(f.r)s+=P.l(X(f.r),y-al*1.35,X(f.r),y+al+14,'n',2.500,'stroke-dasharray="5 5"');if(o.nu)return s;
  return s+P.tx(X(f.a),y-al-8,f.u+f.a,{w:800,f:17})+P.tx(X(f.b),y-al-8,f.u+f.b,{w:800,f:17,a:'end'})+P.tx(X(f.p),y+al+34,f.u+f.p,{w:800,f:17,c:'xm',a:'middle'})+(f.r?P.tx(X(f.r),w<240?y+al+52:y+al+34,'base completa',{a:'middle',f:12}):'')+P.tx(0,y+al+34,'zero',{f:12});
 },
 serie(P,w,h,f,o){
  const n=44,b=o.nu?0:8,Y=v=>o.fundo?h*(.6-.48*v):(h-b)*(1-v),v=[];for(let i=0;i<n;i++)v.push(.2+.42*i/n+.075*Math.sin(i/12*2*Math.PI+1)+(P.r()-.5)*.045+(i===20||i===33?.13:0));
  const X=i=>i/(n+7)*w,xf=X(n+6),u=v.at(-1),p=.66;let s=`<path class="n2" d="M${f1(X(n-1))} ${f1(Y(u))}L${f1(xf)} ${f1(Y(p+.2))}L${f1(xf)} ${f1(Y(p-.2))}Z"/>`+P.cam(v.map((q,i)=>(i?'L':'M')+f1(X(i))+' '+f1(Y(q))).join(''),'a',o.nu?7:3)+P.l(X(n-1),Y(u),xf,Y(p),'m',o.nu?8:4,'stroke-dasharray="9 7"');
  return o.nu?s:s+P.l(0,h-b,w,h-b,'e')+P.tx(w,Y(p+.2)-7,f.b,{a:'end'})+P.tx(xf-8,Y(p)-10,f.p,{a:'end',c:'xm',w:800,f:17})+P.tx(w,Y(p-.2)+16,f.a,{a:'end'});
 },
 ramos(P,w,h,f,o){
  if(w<240&&!o.nu){let s='';f.v.forEach(([q,t],i)=>{const y=h*(i+.5)/f.v.length;s+=P.cam(`M0 ${f1(h/2)}C10 ${f1(h/2)} 6 ${f1(y)} 20 ${f1(y)}`,i===0?'m':'a',3.5)+P.tx(27,y-4,q,{f:12.5})+P.tx(27,y+15,t,{f:18,w:800,c:i===0?'xm':'x'})});return s}
  const n=f.v.length,x0=o.nu?20:58,xa=w*.36;let s='';f.v.forEach(([q,t],i)=>{const y=h*(i+.5)/n;s+=P.cam(`M${x0} ${f1(h/2)}C${f1(x0+40)} ${f1(h/2)} ${f1(xa-46)} ${f1(y)} ${f1(xa-6)} ${f1(y)}`,i===0?'m':'a',o.nu?9:3.500)+(o.nu?P.ret(xa,y-h*.1,w-xa,h*.2,i===0?'m':'a',0):P.tx(xa,y-3,q,{f:14})+P.tx(xa,y+16,t,{f:18,w:800,c:i===0?'xm':'x'}))});
  return s+(o.nu?'':P.tx(0,h/2-2,'1.200',{f:20,w:800})+P.tx(0,h/2+14,'alunos',{f:13}));
 },
 linhas(P,w,h,f,o){
  const xf=o.nu?w:w-58,y=v=>v*h,c=[.8,.77,.66,.56,.42,.26];return P.l(0,y(.46),xf,y(.46),'a',o.nu?10:5)+P.cam(c.map((q,i)=>(i?'L':'M')+f1(i/5*xf)+' '+f1(y(q))).join(''),'m',o.nu?10:5)+(o.nu?'':P.tx(0,y(.46)-9,'satisfação',{f:13})+P.tx(xf+8,y(.46)+6,'3,4',{f:18,w:800})+P.tx(0,y(.8)+22,'9% cancelam',{f:13,c:'xm',w:700})+P.tx(xf+8,y(.26)+6,'14%',{f:18,w:800,c:'xm'}));
 },
 fora(P,w,h,f,o){
  const b=o.nu?0:24,X=v=>v/245*w,al=[];for(let i=0;i<150;i++){const v=Math.max(17,Math.min(68,34+gauss(P.r)*10));al.push(Math.round(v/3)*3)}const c={},d=o.nu?9:6.500;let ps=al.map(v=>{c[v]=(c[v]||0)+1;return[X(v),h-b-d*.8-(c[v]-1)*d*1.02]}).filter(p=>p[1]>4);
  return P.pt(ps,'a',d)+P.pt([[X(230),h-b-9]],'m',o.nu?26:17)+(o.nu?'':P.l(0,h-b,w,h-b,'e')+P.tx(X(230),h-b-26,'230 anos',{a:'end',c:'xm',w:800,f:18})+[0,50,100,150,200].map(v=>P.tx(X(v),h-6,String(v),{a:v?'middle':'start',f:12})).join(''));
 },
 grupos(P,w,h,f,o){
  const nr=!o.nu,C_=nr?[[.2,.34],[.62,.3],[.3,.76],[.8,.7]]:[[.2,.27],[.62,.2],[.3,.76],[.8,.7]],e=['a','n','a','m'];let s='';C_.forEach(([x,y],i)=>{const ps=[];for(let k=0;k<34;k++)ps.push([Math.max(4,Math.min(w-4,x*w+gauss(P.r)*w*.05)),Math.max(4,Math.min(h-4,y*h+gauss(P.r)*h*.075))]);s+=P.pt(ps,e[i],o.nu?9:6,i===2?.5:.9)});
  return o.nu?s:s+P.tx(nr?w:.8*w,nr?h-4:.7*h-h*.21,'41% cancelam',{a:nr?'end':'middle',c:'xm',w:800,f:15})+P.tx(.62*w,Math.max(12,.2*h-h*.13),'1% cancela',{a:'middle',f:13});
 },
 itens(P,w,h,f,o){
  if(w<300&&!o.nu){ /* estreito: dois grupos por linha */
   const g=7,q=Math.min(((w-24)/2-g)/2,(h/2-34-g)/2),gw=q*2+g,gh=gw+34;let s='';
   f.v.forEach((n,c)=>{const x0=(c%2)*(w/2+12),y0=Math.floor(c/2)*gh;for(let i=0;i<4;i++){const x=x0+(i%2)*(q+g),y=y0+Math.floor(i/2)*(q+g);s+=i<n?P.ret(x,y,q,q,c===0?'m':'a',0):P.l(x+3,y+3,x+q-3,y+q-3,'n',2.5)+P.l(x+q-3,y+3,x+3,y+q-3,'n',2.5)}s+=P.tx(x0,y0+gw+18,['Atendimento','Ambiente','Instrutores','Preço'][c],{f:12.5,w:600})});return s}
  const cols=f.v.length,g=8,q=Math.min((w-g*3*cols)/(cols*2),(h-(o.nu?0:30)-g)/2.2),lw=q*2+g;let s='';const gap=(w-lw*cols)/(cols-1||1);
  f.v.forEach((n,c)=>{for(let i=0;i<4;i++){const x=c*(lw+gap)+(i%2)*(q+g),y=Math.floor(i/2)*(q+g);if(i<n)s+=P.ret(x,y,q,q,c===0?'m':'a',0);else s+=P.l(x+3,y+3,x+q-3,y+q-3,'n',2.500)+P.l(x+q-3,y+3,x+3,y+q-3,'n',2.500)}if(!o.nu)s+=P.tx(c*(lw+gap),Math.min(h-6,q*2+g+20),['Atendimento','Ambiente','Instrutores','Preço'][c],{f:12.500,w:600})});return s;
 },
 lista(P,w,h,f,o){
  const n=f.v.length,lh=Math.min(h/n,46),q=Math.min(20,lh*.55),ft=Math.min(21,lh*.55,(w-q-13)/(Math.max(...f.v.map(t=>t.length))*.53));let s='';f.v.forEach((t,i)=>{const y=i*lh+lh/2;s+=P.ret(0,y-q/2,q,q,i===0?'m':'a',0)+(o.nu?'':P.tx(q+13,y+ft*.35,t,{f:ft,w:700}))});return s;
 }
};
function desenho(f,w,h,o={}){
  if(!f||!FIGURAS[f.t])return '';const P=pincel(o.giz,o.sem);let s='';try{s=FIGURAS[f.t](P,w,h,f,o)}catch(e){console.warn(e);return ''}
  return `<svg class="fig f-${f.t}${o.giz?' giz':''}" viewBox="0 0 ${w} ${h}" ${o.nu?'preserveAspectRatio="xMidYMid slice"':''} role="img" aria-label="${esc(f.leg||(f.v||f.n||[]).join(', '))}">${s}</svg>${f.leg&&!o.nu&&!o.semleg?`<p class="figl">${esc(f.leg)}</p>`:''}`;
}
const figura=(id,w,h,o)=>desenho((CAPAS[id]||{}).f,w,h,o);

/* ════════ Versão 5: modelos de visual ════════
   Cada modelo tem letra, cor e estrutura próprias. O app é o mesmo: muda a capa, o topo das telas, a lista, a barra de baixo e a pele das pílulas. */
const MODELOS={
 lousa:{n:9,nome:'Lousa',aba:'Quadro',tema:['#1F4C40','#1F4C40'],sub:'Quadro verde, no padrão dos slides'},
 caderno:{n:3,nome:'Caderno',aba:'Capa',tema:['#FAD0B8','#211713'],sub:'Página de jornal, com letra de imprensa'},
 grade:{n:10,nome:'Grade',aba:'Início',tema:['#FFFFFF','#0A0A0A'],sub:'Branco, preto e vermelho, sem enfeite'}
};
const MODELO_PADRAO='lousa',HORA='8h';
const modelo=()=>ajuste().modelo||MODELO_PADRAO;
const escuro=()=>{const t=ajuste().tema;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};

/* ícones cheios */
const cheio=(d,n=24)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={
 inicio:'M12 2.6 1.9 11.2l1.500 1.800L5 11.700V21h5.400v-6h3.200v6H19v-9.300l1.600 1.300 1.500-1.800z',
 aulas:'M3 4h4v4H3zm6 .4h12v3.200H9zM3 10h4v4H3zm6 .4h12v3.200H9zM3 16h4v4H3zm6 .4h12v3.200H9z',
 estudar:'M11 5.200C8.700 3.600 5.700 3.200 2 3.300V19c3.700-.1 6.700.4 9 2zM13 5.200C15.300 3.600 18.300 3.200 22 3.300V19c-3.700-.1-6.700.4-9 2z',
 msg:'M3 3.500h18v13h-9.500L6.500 21v-4.500H3z',
 cal:'M6 2h2.600v2.200h6.800V2H18v2.200h3.500V21h-19V4.200H6zM5 10v8.500h14V10z',
 play:'M6 3.500v17l15-8.500z',
 fone:'M12 3a9 9 0 0 0-9 9v7.500h5.500V12.500H5.600V12a6.400 6.400 0 0 1 12.800 0v.5h-2.900v7H21V12a9 9 0 0 0-9-9z',
 lista:'M5 2h14v20l-3.500-2.200L12 22l-3.500-2.200L5 22zm3 5v2h8V7zm0 4.500v2h8v-2z',
 salvar:'M5.500 2.500h13V22L12 17l-6.500 5z',
 enviar:'M2 11.200 22 2.500 15.300 22l-3.500-7.600L18 7.300l-8 5.500z',
 duvida:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.300 15h2.700v2.500h-2.700zm-2.900-8.300C8 6.200 9.700 4.900 12.100 4.900c2.300 0 4.100 1.300 4.100 3.500 0 1.500-.8 2.400-1.900 3.200-.9.700-1.100 1-1.100 1.900v.6h-2.500v-.9c0-1.400.5-2.200 1.700-3.100.8-.6 1.100-.9 1.100-1.500 0-.7-.5-1.200-1.400-1.200-1 0-1.500.6-1.600 1.700z',
 seta:'M13.500 3.500 22 12l-8.500 8.500-2-2L16.700 13.300H2v-2.600h14.700L11.500 5.500z',
 volta:'M10.500 3.500 2 12l8.500 8.500 2-2L7.300 13.300H22v-2.600H7.300L12.500 5.500z',
 sino:'M12 2a2 2 0 0 0-1.900 1.500C7.100 4.300 5 7 5 10.200V15l-2 2.600V19h18v-1.400L19 15v-4.800c0-3.200-2.100-5.900-5.100-6.700A2 2 0 0 0 12 2zM9.300 20.400a2.800 2.800 0 0 0 5.400 0z',
 busca:'M10 2.500a7.500 7.500 0 1 0 4.600 13.400l5.200 5.200 1.900-1.900-5.200-5.200A7.500 7.500 0 0 0 10 2.500zm0 2.700a4.800 4.800 0 1 1 0 9.600 4.800 4.800 0 0 1 0-9.600z',
 turmas:'M8.500 4a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400zM1.500 20c0-4 3-6.800 7-6.800s7 2.800 7 6.800zM16.800 5.200a3 3 0 1 1-.8 5.900 5.800 5.800 0 0 0 .8-5.900zM17.500 20c0-2.600-1-4.800-2.600-6.300 3.800-.9 7.600 1.500 7.600 6.300z'
};
IC.agenda=IC.cal;IC.discs=IC.estudar;
const icg=(k,n)=>cheio(IC[k],n);

/* frases de data */
const quandoAula=x=>{const n=dias(x.date),d=pd(x.date);return n===0?'hoje, às '+HORA:n===1?'amanhã, às '+HORA:n>1&&n<7?W[d.getDay()]+', às '+HORA:d.getDate()+' de '+Ml[d.getMonth()]};
const diaMes=s=>{const d=pd(s);return(d.getDate()===1?'1º':d.getDate())+' '+M[d.getMonth()]};
const tempoL=id=>PIL.tempo(id).replace(/ s$/,'').replace(/ min 0(\d)$/,' min $1');
const tempoC=id=>{const s=Math.round(PIL.prepara(PIL.lista[id]).dur);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const nomeProva=x=>curtoP(x);
const proxProva=d=>L.find(x=>x.d===d&&x.kind==='prova'&&!x.op&&x.date>=hoje());
const abrirA=id=>`data-act="abrir" data-a="${id}"`;

/* o assunto do dia: a próxima aula, a prova que chegou antes dela ou o fim do semestre */
function assunto(){
  const d=S.disc,nx=proxAula(d),pv=proxProva(d),n=pv?dias(pv.date):null;
  if(pv&&(!nx||pv.date<nx.date)){
   const b=/AP2/.test(pv.title)?'b2':'b1',{xs,o}=resumoBloco(d,b),nm=nomeProva(pv);
   return{tipo:'prova',x:pv,g:n===0?nm:String(n),gc:n===0?'é hoje':n+(n===1?' dia':' dias'),mc:n===0?nm:'até a '+nm,m:n===0?nm+' é hoje':n===1?'Falta um dia':'Faltam '+n+' dias',j:n===0?nm+' é hoje: leia tudo antes de começar':nm+(n===1?' é amanhã':' chega em '+n+' dias')+' com '+o.firme+' de '+xs.length+' aulas firmes',
    s:`A ${nm} ${n===0?'começa às '+HORA:n===1?'é amanhã, às '+HORA:'é na '+longo(pv.date).replace(/^(\S+), /,'$1, ')}. ${o.firme} de ${xs.length} aulas firmes${o.rever?', '+o.rever+' para rever':''}${o.nao?', '+o.nao+' sem começar':''}.`,
    abre:`data-act="mapa" data-b="${b}"`,b,prep:o,tot:xs.length,rot:'Preparo para a '+nm}}
  if(nx){const c=CAPAS[nx.id]||{g:String(nx.n),m:nx.title,j:nx.title,s:nx.q||''};
   return{tipo:'aula',x:nx,id:nx.id,g:c.g,m:c.m,j:c.j,s:c.s,abre:abrirA(nx.id),rot:'Aula '+nx.n+', '+quandoAula(nx)}}
  return{tipo:'fim',g:'fim',m:'Semestre encerrado',j:'Semestre encerrado: o material continua no ar',s:'Todas as aulas já passaram. As aulas, as pílulas e as listas continuam aqui para você estudar.',abre:'data-act="tab" data-t="estudar"',rot:D[d].nome}
}
/* fatos curtos, cada um com o seu número e o seu toque */
function fatos(){
  const d=S.disc,F={},pv=proxProva(d),n=novosAluno();
  if(pv){const k=dias(pv.date);F.prova={n:k,t:(k===1?'dia':'dias')+' até a '+nomeProva(pv),act:`data-act="mapa" data-b="${/AP2/.test(pv.title)?'b2':'b1'}"`,x:pv}}
  const li=Object.entries(S.mats).filter(([id,m])=>m.tipo==='lista'&&!(m.libera>Date.now())&&!(S.aber[id]&&S.aber[id].feito)).sort((a,b)=>ms(b[1].quando)-ms(a[1].quando))[0];
  if(li){const m=li[1],q=(m.titulo+' '+(m.desc||'')).match(/(\d+)\s+quest/i);F.lista={n:q?q[1]:1,q:q?q[1]:'',t:q?'questões na lista':'lista para fazer',nome:m.titulo.split(':')[0].trim(),m,act:'data-act="irlista"'}}
  if(revDisponivel()&&!((S.rev&&S.rev.dias)||{})[hoje()])F.revisao={n:3,t:'perguntas para revisar',act:'data-act="revisao"'};
  const al=novosAlertas();if(al)F.alertas={n:al,t:al>1?'alertas novos':'alerta novo',act:'data-act="alertas"'};
  if(n.tf)F.tarefa={n:n.tf,t:n.tf>1?'tarefas por entregar':'tarefa por entregar',act:'data-act="tab" data-t="msg" data-s="tarefas"'};
  return F;
}
const ctaP=(x,lb,cls='')=>visivel(x.id)?`<button class="cta ${cls}" data-act="pilula" data-a="${x.id}"><span>${lb||'Assistir à pílula'}, ${tempoL(x.id)}</span>${icg('play',20)}</button>`:`<button class="cta ${cls}" data-act="esquenta" data-a="${x.id}" data-lbl="Ouvir o esquenta"><span>Ouvir o esquenta</span>${icg('fone',20)}</button>`;
const ctaOuvir=(x,lb='Ouvir')=>visivel(x.id)&&!ehId((S.cfg[x.id]||{}).audio)?`<button class="cta seg2" data-act="esquenta" data-a="${x.id}" data-lbl="${lb}">${icg('fone',19)}<span>${lb}</span></button>`:'';
const ctaDe=a=>a.tipo==='aula'?ctaP(a.x):a.tipo==='prova'?`<button class="cta" ${a.abre}><span>Ver o que falta revisar</span>${icg('seta',20)}</button>`:`<button class="cta" ${a.abre}><span>Ir para o estudo</span>${icg('seta',20)}</button>`;
/* desenho do dia: o da aula ou as barras do preparo para a prova */
function figDia(a,w,h,o){
  if(a.id)return figura(a.id,w,h,o);
  if(a.tipo!=='prova'||!a.tot)return '';
  const P=pincel(o.giz),v=[['firmes',a.prep.firme],['em andamento',a.prep.indo],['para rever',a.prep.rever],['sem começar',a.prep.nao]].map(([t,n],i)=>[t,n,String(n),i===2?1:0]);
  return `<svg class="fig f-barras${o.giz?' giz':''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${v.map(x=>x[1]+' '+x[0]).join(', ')}">${FIGURAS.barras(P,w,h,{v},o)}</svg>`+(o.nu||o.semleg?'':`<p class="figl">Suas ${a.tot} aulas do bloco, pelo que você já estudou no app</p>`);
}
/* modelo Vídeo: nuvem de pontos no fundo da tela; o resto ao lado do rosto, em cima da mão, ou acima dele */
const MODO_V={pontos:'tex',cone:'tex',serie:'tex',caminho:'alto',itens:'alto'};
function modoV(a){const c=a.id&&CAPAS[a.id];if(!c)return{m:a.tipo==='prova'&&a.tot?'lado':'vazio'};let f=c.v||c.f;if(f.t==='partes')f=Object.assign({},f,{t:'barras'});return{f,m:MODO_V[f.t]||'lado'}}
function poeV(){
  const e=app.querySelector('.hv-p');if(!e)return;const a=assunto(),{f,m}=modoV(a),w=e.clientWidth,h=e.clientHeight,k=w+'x'+h;if(e.dataset.k===k)return;e.dataset.k=k;
  e.innerHTML=m!=='tex'&&(w<90||h<64)?'':f?desenho(f,w,h,m==='tex'?{nu:1,fundo:1}:{semleg:1}):figDia(a,w,h,{semleg:1});
}
/* lista do que há para fazer, com o que já foi feito */
function afazeres(a,F){
  const o=[],d=S.disc,t=hoje(),q=L.filter(x=>x.d===d&&x.quiz&&x.date<=t).at(-1);
  if(q){const r=S.minhas[q.id];if(r||(S.cfg[q.id]||{}).quizAberto)o.push({t:r?`Quiz da Aula ${q.n}: ${+r.acertos||0} de ${+r.total||0}`:`Quiz da Aula ${q.n}`,ok:!!r,act:abrirA(q.id)})}
  if(a.tipo==='aula'&&visivel(a.id))o.push({t:'Pílula, '+tempoL(a.id),ok:!!((S.cad&&S.cad.vistas)||{})[a.id],act:`data-act="pilula" data-a="${a.id}"`});
  if(F.lista)o.push({t:F.lista.nome+(F.lista.q?', '+F.lista.q+' questões':''),ok:false,act:F.lista.act});
  if(revDisponivel())o.push({t:'Revisão, 3 perguntas',ok:!!((S.rev&&S.rev.dias)||{})[t],act:'data-act="revisao"'});
  const tf=tarefasDe(S.mural).find(x=>!x.encerrada&&!S.minhasEnt[x.id]);if(tf)o.push({t:tf.titulo.replace(/ \(exemplo\)$/,'')+(tf.prazo?', '+quando(tf.prazo):''),ok:false,act:`data-act="tarefa" data-t="${tf.id}"`});
  if(a.tipo==='prova')o.unshift({t:'Mapa do que falta',ok:false,act:a.abre});
  return o.slice(0,5);
}
/* notícias do mural, para a primeira página */
function noticias(F){
  const o=[],curto=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;const c=s.slice(0,n);return c.slice(0,Math.max(c.lastIndexOf(' '),n-14)).replace(/[,;:.]$/,'')+'…'};
  if(F.lista)o.push({h:F.lista.nome+(F.lista.q?' sai com '+F.lista.q+' questões':' está no ar'),p:curto((F.lista.m.desc||'Resolva antes da prova.').split(/(?<=\.)\s/)[0],96),lk:'Abrir a lista',act:F.lista.act});
  const dv=Object.values(S.duv).filter(x=>x.resposta).sort((a,b)=>ms(b.respondidaEm)-ms(a.respondidaEm))[0];
  if(dv)o.push({h:curto(dv.texto,66),p:'O professor respondeu à dúvida da turma.',lk:'Ler a resposta',act:'data-act="tab" data-t="msg" data-s="duvidas"'});
  const tf=tarefasDe(S.mural).find(x=>!x.encerrada&&!S.minhasEnt[x.id]);if(tf)o.push({h:curto(tf.titulo.replace(/ \(exemplo\)$/,''),60),p:tf.prazo?'O prazo é '+(dias(tf.prazo)<=1?quando(tf.prazo):longo(tf.prazo))+'.':'Sem prazo marcado.',lk:'Entregar',act:`data-act="tarefa" data-t="${tf.id}"`});
  avisosDe(S.mural).slice(0,2).forEach(a=>o.push({h:curto(a.titulo,60),p:curto(a.texto,90),lk:'Ler o aviso',act:'data-act="tab" data-t="msg" data-s="avisos"'}));
  return o;
}
const icones5=()=>`<span class="cabi">${iconesAluno()}</span>`;
const urgente=()=>{
  const d=S.disc,hj=L.find(x=>x.d===d&&x.kind==='aula'&&chamadaAberta(x.id));let h='';
  if(hj&&!S.minhasPres[hj.id+'h'+chamadaAberta(hj.id)])h+=`<button class="card alerta" ${abrirA(hj.id)}><div class="chip">Chamada aberta, ${hLb(chamadaAberta(hj.id))}</div><h3>Marque presença na Aula ${hj.n}</h3><div class="mut peq">Digite o código que está no quadro.</div></button>`;
  return h+vCardVivo();
};
/* seis próximas datas depois da aula do dia */
const proximas=(a,n)=>L.filter(x=>x.d===S.disc&&x.date>=hoje()&&x!==a.x&&!x.op).slice(0,n);

/* ─── início: uma capa por modelo ─── */
const tracoC=()=>`<svg class="traco" viewBox="0 0 90 8" aria-hidden="true"><path d="M2 5 C 22 2 52 6 88 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
const HOME5={
 capa(a){
  const F=fatos(),e=F.lista||F.revisao||F.tarefa||F.alertas,q=(f,c)=>f?`<button class="hc-q ${c}" ${f.act}><b>${f.n}</b><span>${f.t}</span></button>`:'';
  return `<section class="hc"><div class="hc-t"><span><b>Prof. Fagner Dias</b><br>${a.x&&a.x.n?'Nº '+a.x.n+', ':''}${longo(hoje())}</span>${icones5()}</div>
  <div class="hc-m" data-cabe data-max=".135"><span>${D[S.disc].curto}</span></div>
  <button class="hc-g" data-cabe data-max=".25" data-estica ${a.abre} aria-label="${esc(a.gc||a.g)}. ${esc(a.mc||a.m)}"><span>${esc(a.gc||a.g)}</span></button>
  <div class="hc-f"><img src="${IMG.ombros}" alt="Prof. Fagner Dias">${q(e,'esq')}${a.tipo==='prova'?q(e===F.revisao?F.alertas:F.revisao,'dir'):q(F.prova,'dir')}</div>
  <div class="hc-b"><button class="hc-h" ${a.abre}><h1 data-cabe data-max="70" data-px><span>${esc(a.mc||a.m)}</span></h1></button><p><b>${esc(a.rot)}.</b> ${esc(a.s)}</p><div class="ctas">${ctaDe(a)}${a.tipo==='aula'?`<button class="cta seg2" ${a.abre}>Aula</button>`:''}</div></div></section>`},
 caderno(a){
  const F=fatos(),N=noticias(F),n=(x,c='')=>x?`<button class="hj-n ${c}" ${x.act}><b>${esc(x.h)}</b><span>${esc(x.p)}</span><u>${x.lk}</u></button>`:'';
  return `<section class="hj"><div class="hj-t"><span>${cap1(longo(hoje()))} de ${hoje().slice(0,4)}</span>${icones5()}</div>
  <div class="hj-m" data-cabe data-max="46" data-px><span>Caderno de ${D[S.disc].curto}</span></div>
  <button class="hj-h${a.j.length>56?' longa':''}" ${a.abre}><h1>${esc(a.j)}</h1></button>
  <p class="hj-l">${esc(a.s)} <button class="hj-k" ${a.abre}>${esc(a.rot)}</button></p>
  <div class="hj-f">${figDia(a,354,134,{fino:1})}</div>
  <div class="ctas">${a.tipo==='aula'?ctaP(a.x,'Assistir à reportagem'):ctaDe(a)}</div>
  <div class="hj-2"><div>${n(N[0])}</div><div>${n(N[1])}${F.prova&&a.tipo!=='prova'?`<button class="hj-d" ${F.prova.act}><b>${F.prova.n}</b><span>${F.prova.n===1?'dia':'dias'} para a ${nomeProva(F.prova.x)},<br>em ${pd(F.prova.x.date).getDate()} de ${Ml[pd(F.prova.x.date).getMonth()]}</span></button>`:''}</div></div>
  ${N.length>2?`<div class="hj-3">${N.slice(2,5).map(x=>n(x,'curta')).join('')}</div>`:''}</section>`},
 video(a){
  const F=fatos(),d=S.disc,bl=a.x?L.filter(x=>x.d===d&&x.kind==='aula'&&(a.tipo==='prova'?aulasDoBloco(d,a.b).includes(x):blocoDe(x)===blocoDe(a.x))):[],nd=Object.values(S.duv).length;
  const modo=modoV(a).m,tit=a.tipo!=='aula'?a.j:PL[a.id]?PL[a.id].chamada:a.j.length<=52?a.j:a.m;
  const lado=(k,t,act,on_)=>`<button class="hv-l${on_?' on':''}" ${act}>${icg(k,29)}<span>${t}</span></button>`,fv=a.id&&((S.cad&&S.cad.favs)||{})['a:'+a.id];
  return `<section class="hv ${modo}">
  ${bl.length?`<div class="hv-seg" role="img" aria-label="${bl.filter(x=>x.date<hoje()).length} de ${bl.length} aulas do bloco já passaram">${bl.map(x=>`<i class="${x.date<hoje()?'ja':x.id===a.id?'meia':''}"></i>`).join('')}</div>`:''}
  <div class="hv-t"><span class="av"><img src="${IMG.rosto}" alt=""></span><span><b>Prof. Fagner</b><small>${D[d].curto}</small></span>${icones5()}</div>
  <button class="hv-h" ${a.abre}><h1>${esc(tit)}</h1></button><div class="hv-p"></div>
  <img class="hv-3" src="${IMG.apresentando}" alt="Prof. Fagner Dias">
  ${a.tipo==='aula'?(visivel(a.id)?`<button class="hv-y" data-act="pilula" data-a="${a.id}" aria-label="Assistir à pílula, ${tempoL(a.id)}">${icg('play',22)}<span>Assistir, ${tempoC(a.id)}</span></button>`:`<button class="hv-y" data-act="esquenta" data-a="${a.id}" data-lbl="Ouvir">${icg('fone',22)}<span>Ouvir</span></button>`):`<button class="hv-y" ${a.abre}>${icg('seta',20)}<span>${a.tipo==='prova'?'O que falta rever':'Abrir'}</span></button>`}
  <div class="hv-b">${a.id?lado('salvar',fv?'Salva':'Salvar',`data-act="salva5" data-k="a:${a.id}"`,fv):''}${lado('duvida',nd?nd+(nd>1?' dúvidas':' dúvida'):'Dúvida','data-act="tab" data-t="msg" data-s="duvidas"')}${F.lista?lado('lista','Lista',F.lista.act):''}${a.id?lado('enviar','Enviar',`data-act="enviar5" data-a="${a.id}"`):''}</div></section>
  <section class="hv-s"><button class="hv-a" ${a.abre}>${a.x?`<span class="n"><b>${pd(a.x.date).getDate()}</b><small>${M[pd(a.x.date).getMonth()]}, ${HORA}</small></span>`:''}<span><b>${esc(a.tipo==='aula'?a.x.title:a.tipo==='prova'?a.rot:'O material continua aqui')}</b><small>${a.tipo==='aula'?esc(cap1(a.rot))+'.'+(F.prova?' '+nomeProva(F.prova.x)+' em '+F.prova.n+' dias.':''):esc(a.s)}</small></span></button>`},
 lousa(a){
  const F=fatos(),T=afazeres(a,F),lg=a.tipo==='aula'?a.x.title:a.m,cx=ok=>`<svg width="26" height="26" viewBox="0 0 25 25" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4 C 9 3 17 4 21.500 3.500 C 22 9 21 16 21.500 21.500 C 15 22 9 21 3.500 21.500 C 4 15 3 9 3 4z" stroke="currentColor" stroke-width="2.600"/>${ok?'<path d="M7 12 L11.500 17 L23 1" stroke="var(--teal)" stroke-width="3.400"/>':''}</svg>`;
  return `<section class="hl"><div class="qd"><div class="hl-t"><span>${D[S.disc].curto}, ${hoje().split('-').reverse().slice(0,2).join('/')}</span>${icones5()}</div>
  <button class="hl-h" ${a.abre}><span>${esc(a.tipo==='aula'?cap1(quandoAula(a.x)):a.rot)}</span><h1 class="${lg.length>40?'longa':''}">${esc(lg)}</h1>${tracoC()}</button>
  <div class="hl-f"><div class="giz">${figDia(a,350,186,{giz:1,semleg:1})}</div></div><p class="assina">Prof. Dr. Fagner Dias</p></div>
  <p class="hl-q"><span>${esc(a.tipo==='aula'?a.m:a.s)}</span></p>
  <div class="hl-l">${T.map(t=>`<button class="hl-i${t.ok?' ok':''}" ${t.act}>${cx(t.ok)}<span>${esc(t.t)}</span></button>`).join('')}</div>
  <div class="hl-p"><img src="${IMG.apresentando}" alt="Prof. Fagner Dias apresentando">${F.prova?`<button class="hl-c" ${F.prova.act}><svg viewBox="0 0 178 124" aria-hidden="true"><path d="M88 7 C 146 3 173 30 170 62 C 167 99 128 119 84 116 C 36 114 6 92 8 58 C 10 24 46 6 100 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><b>${F.prova.n}</b><span>${F.prova.t}</span></button>`:''}</div></section>`},
 grade(a){
  const F=fatos(),x=a.x,dt=x?pd(x.date):pd(hoje()),nova=(n,t,act,v)=>`<button ${act}><b class="${v?'v':''}">${n}</b><span>${esc(t)}</span></button>`,al=novosAlertas();
  const q=[a.tipo==='aula'&&visivel(a.id)?nova(tempoC(a.id),'Pílula: '+a.m.charAt(0).toLowerCase()+a.m.slice(1),`data-act="pilula" data-a="${a.id}"`,1):a.tipo==='aula'?nova(a.g,a.m,a.abre,1):a.tipo==='prova'?nova(a.prep.firme+'/'+a.tot,'aulas firmes',a.abre,1):'',F.lista?nova(F.lista.n,F.lista.q?'questões na '+F.lista.nome:F.lista.t,F.lista.act):'',F.revisao?nova(3,'perguntas para revisar',F.revisao.act):F.tarefa?nova(F.tarefa.n,F.tarefa.t,F.tarefa.act):''].filter(Boolean);
  return `<section class="hg"><div class="hg-t"><button class="hg-n" ${a.abre} aria-label="${x?longo(x.date):''}">${dt.getDate()}</button><div class="hg-d"><p><b>${Ml[dt.getMonth()]}<br>${W[dt.getDay()]}<br>${HORA}</b></p><button data-act="busca" aria-label="Buscar">${icg('busca',23)}<span>Buscar</span></button><button data-act="alertas">${icg('sino',23)}<span class="${al?'v':''}">${al?al+(al>1?' alertas':' alerta'):'Alertas'}</span></button><button data-act="ajustes" aria-label="Sua conta e ajustes">${avatar(26)}<span>Conta</span></button></div></div>
  <button class="hg-h" ${a.abre}><h1>${esc(a.tipo==='aula'?x.title:a.tipo==='prova'?nomeProva(x)+': '+a.m.toLowerCase():a.m)}</h1>${icg('seta',26)}</button>
  <div class="hg-3 c${q.length}">${q.join('')}</div>
  <div class="hg-l">${proximas(a,6).filter(x=>x.kind!=='prova').slice(0,5).map(x=>x.kind==='feriado'?`<p class="off"><b>${diaMes(x.date)}</b><span>${esc(x.title.replace(' · ',', '))}</span></p>`:`<button ${abrirA(x.id)}><b>${diaMes(x.date)}</b><span>${esc(x.title)}</span></button>`).join('')}</div>
  ${F.prova&&a.tipo!=='prova'?`<button class="hg-p" ${F.prova.act}><b>${diaMes(F.prova.x.date)}</b><b>${nomeProva(F.prova.x)}</b><b>${F.prova.n} ${F.prova.n===1?'dia':'dias'}</b></button>`:''}</section>`}
};
/* o que vem depois da capa, igual em todos */
function extras5(a){
  const m=modelo(),n=novosAluno(),nx=a.x&&a.tipo==='aula'?a.x.id:'',pv=proxProva(S.disc);let h='',vis=false;try{vis=!localStorage.getItem('ibmec-bv-'+S.uid+S.disc)}catch(e){}
  if(vis&&!S.previa&&!S.demo)h+=`<div class="fagner bv"><img src="${IMG.acenando}" alt="Prof. Fagner Dias acenando"><div class="fala"><b>Prof. Fagner</b><p>${esc(boasVindas())}</p><div class="btns" style="margin-top:8px"><button class="btn" style="min-height:40px" data-act="ouvirbv">${I.som}<span>Ouvir</span></button><button class="btn lin" style="min-height:40px" data-act="okbv">Entendi</button></div></div></div>`;
  if(a.tipo==='prova'||pv&&dias(pv.date)<=14)h+=vCardProva(pv);
  h+=vPassos();
  if(m!=='grade')h+=vEstaSemana(nx,pv&&dias(pv.date)<=14?pv.id:'');
  if(m!=='caderno'&&(n.av||n.cv||n.tf||n.dv))h+=`<button class="card novas" data-act="tab" data-t="msg"${!n.av&&!n.cv&&!n.tf?' data-s="duvidas"':''}><div class="chip">No mural</div><h3>${[n.av?n.av+' aviso'+(n.av>1?'s':'')+' novo'+(n.av>1?'s':''):'',n.cv?n.cv+' resposta'+(n.cv>1?'s':'')+' do professor':'',n.tf?n.tf+' tarefa'+(n.tf>1?'s':'')+' por entregar':'',n.dv?n.dv+' dúvida'+(n.dv>1?'s':'')+' respondida'+(n.dv>1?'s':''):''].filter(Boolean).join(', ')}</h3></button>`;
  return h+vCardsAluno()+vMeuSemestre();
}
function vInicioAluno(){
  const a=assunto(),u=urgente(),m=modelo();
  return (u?`<div class="urg">${u}</div>`:'')+HOME5[m](a)+`<div class="ext">${extras5(a)}</div>`+(m==='video'?'</section>':'');
}

/* ─── topo das telas de dentro ─── */
function cab5(marca,icones){return `<header class="cab qd"><div class="cabl"><span class="cabv">${marca}</span>${icones}</div><div class="cabt"></div></header>`}
/* leva o “voltar” e o título da tela para o topo do modelo */
function montarCab(){
  const cab=app.querySelector('.cab');if(!cab)return;const raiz=cab.parentElement,v=[...raiz.children].find(e=>e.classList.contains('voltar'));
  if(v){const t=v.textContent.replace(/^←\s*/,'');v.innerHTML=icg('volta',18)+'<span>'+esc(t)+'</span>';cab.querySelector('.cabv').replaceChildren(v)}
  const h=[...app.querySelectorAll('.app h1')].find(x=>!x.closest('.cab,.card,section,.capa,.pj'));if(!h){const c=raiz.querySelector('.calh');if(c)cab.querySelector('.cabt').append(c);else cab.classList.add('semt');return}
  let b=h;while(b.parentElement!==raiz&&b.parentElement!==app)b=b.parentElement;
  const alvo=cab.querySelector('.cabt');
  /* título ao lado de um botão: vai a linha inteira, e só ela */
  let n=h;while(b!==h&&n.parentElement!==b)n=n.parentElement;
  if(b===h||b.style.display==='flex'){const p=b.nextElementSibling;alvo.append(b);if(b===h&&p&&p.matches('p.mut.peq'))alvo.append(p)}
  else if(n!==h){const p=n.nextElementSibling;alvo.append(n);if(p&&p.matches('p.mut.peq'))alvo.append(p);if(!b.childElementCount)b.remove()}
  else{const a=h.previousElementSibling,p=h.nextElementSibling;if(a&&a.matches('.chip'))alvo.append(a);alvo.append(h);if(p&&p.matches('p.mut.peq'))alvo.append(p);if(!b.childElementCount)b.remove()}
}

/* ─── topo da aula: um por modelo ─── */
const volta5=()=>`<button class="lk volta5" data-act="tab" data-t="aulas">${icg('volta',18)}<span>Aulas</span></button>`;
const pontos5=(x,tag='li')=>x.pts.map(p=>`<${tag}>${esc(p)}</${tag}>`).join('');
const diaAula=x=>{const n=dias(x.date);return n===1?'Amanhã':n===0?'Hoje':cap1(W[pd(x.date).getDay()])};
const rotPts=(x,foi,vai,perto)=>{const n=dias(x.date);return n<0?foi:n>6?vai:diaAula(x)+perto};
const AULA5={
 capa(x,c,u){return `<section class="ac"><div class="ac-y"><div class="ac-t">${volta5()}<span>Aula ${x.n}, ${quandoAula(x)}</span>${estrela('a:'+x.id)}</div><h1 data-tit="64">${esc(x.title)}</h1><div class="ac-f">${figura(x.id,390,190,{chao:1,semleg:1})}</div></div></section>${u}
  <section class="ac2"><p class="ac-s">${esc(c.s||x.q||'')}</p>${c.f&&c.f.leg?`<p class="figl">${esc(c.f.leg)}</p>`:''}<div class="ctas">${ctaP(x,'Assistir')}${ctaOuvir(x)}</div>${x.pts.length?`<ol class="ac-p">${pontos5(x)}</ol>`:''}</section>`},
 caderno(x,c,u){const l=String(c.s||x.q||x.title);return `<section class="aj"><div class="aj-t">${volta5()}<span>Aula ${x.n}</span>${estrela('a:'+x.id)}</div><h1 data-tit="42">${esc(x.title)}</h1><p class="aj-a">Por <b>Fagner Dias</b>, ${quandoAula(x)}</p>${u}
  <p class="aj-l"><span>${esc(l.charAt(0))}</span>${esc(l.slice(1))}</p><div class="aj-f">${figura(x.id,354,156,{fino:1})}</div>
  <div class="ctas">${ctaP(x,'Assistir')}${ctaOuvir(x)}</div>
  ${x.nums.length?`<div class="aj-n"><h2>Em números</h2>${x.nums.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}
  ${x.fim?`<blockquote>“${esc(x.fim.replace(/“/g,'‘').replace(/”/g,'’'))}”</blockquote>`:''}
  ${x.pts.length?`<div class="aj-e"><h2>Nesta edição</h2><ol>${pontos5(x)}</ol></div>`:''}</section>`},
 video(x,c,u){const ou=pilulasDe(x.d).filter(i=>i!==x.id).slice(0,8);return `<section class="av5">${c.f&&['pontos','cone','serie','grupos','fora','hist'].includes(c.f.t)?`<div class="av-g">${figura(x.id,390,251,{nu:1})}</div>`:''}<div class="av-t">${volta5()}${estrela('a:'+x.id)}</div><h1 data-tit="33">${esc(x.title)}</h1><p>Aula ${x.n}, ${quandoAula(x)}</p></section>
  <section class="av-s">${u}<div class="ctas">${ctaP(x,'Assistir')}${ctaOuvir(x)}</div><h2>${esc(c.m||'A pergunta da aula')}</h2>${c.f&&c.f.t!=='lista'?figura(x.id,354,168,{raio:3}):''}<p class="av-l">${esc(c.s||x.q||'')}</p>
  ${x.pts.length?`<h2>${rotPts(x,'O que teve na aula','O que você vai ver',' você vai ver')}</h2><ul>${pontos5(x)}</ul>`:''}
  ${ou.length?`<h2>Outras pílulas</h2><div class="av-o">${ou.map((i,k)=>`<button class="k${k%4}" data-act="pilula" data-a="${i}"><b>${esc((CAPAS[i]||{}).m||AI[i].title)}</b><span>${icg('play',13)}${tempoC(i)}</span></button>`).join('')}</div>`:''}</section>`},
 lousa(x,c,u){return `<section class="al5"><div class="qd"><div class="al-t">${volta5()}<span>Aula ${x.n}, ${quandoAula(x)}</span>${estrela('a:'+x.id)}</div><h1 data-tit="34">${esc(x.title)}</h1>${tracoC()}<div class="giz">${figura(x.id,350,190,{giz:1,semleg:1})}</div>${c.f&&c.f.leg?`<p class="figl">${esc(c.f.leg)}</p>`:''}<p class="assina">Prof. Dr. Fagner Dias</p></div>${u}
  <p class="al-g"><b>${esc(c.g||'')}</b><span>${esc(c.m||'')}</span></p><p class="al-s">${esc(c.s||x.q||'')}</p>
  <div class="ctas">${ctaP(x,'Pílula')}${ctaOuvir(x)}</div>${x.pts.length?`<h2>${rotPts(x,'O que ficou no quadro','O que vai para o quadro',' no quadro')}</h2><ul>${pontos5(x)}</ul>`:''}</section>`},
 grade(x,c,u){const ps=c.f&&['barras','hist','partes'].includes(c.f.t);return `<section class="ag"><div class="ag-t">${volta5()}<span>Aula ${x.n}, ${quandoAula(x)}</span>${estrela('a:'+x.id)}</div>${u}<h1 data-tit="38">${esc(x.title)}</h1>
  <div class="ag-f"><div class="ag-g${(c.g||String(x.n)).length<3?' reto':''}"><span>${esc(c.g||String(x.n))}</span></div><div>${figura(x.id,236,ps?300:260,{v:c.f&&c.f.t==='barras'&&c.f.v.length<=3,fv:20,semleg:1})}</div></div>${c.f&&c.f.leg?`<p class="figl">${esc(c.f.leg)}</p>`:''}
  <h2>${esc(c.m||'')}</h2><p class="ag-s">${esc(c.s||x.q||'')}</p>${x.pts.length?`<ul>${pontos5(x)}</ul>`:''}
  <button class="ag-p" ${visivel(x.id)?`data-act="pilula" data-a="${x.id}"`:`data-act="esquenta" data-a="${x.id}"`}><span><b>${visivel(x.id)?'Assistir':'Ouvir'}</b><small>${visivel(x.id)?tempoL(x.id)+', com a voz do professor':'o esquenta da aula'}</small></span>${icg(visivel(x.id)?'play':'fone',42)}</button>${visivel(x.id)?`<div class="ctas">${ctaOuvir(x,'Ouvir o esquenta')}</div>`:''}</section>`}
};
function vAulaAluno(x){
  if(!x)return vInicioAluno();
  const cf=S.cfg[x.id]||{},gd=guardadas()[x.id],m=modelo(),fim=x.fim&&m!=='caderno';
  return AULA5[m](x,CAPAS[x.id]||{},blocoChamadaAluno(x)+vCardVivo(x.id))+`<div class="miolo">${transcricao(x.id)}
  ${ehId(cf.audio)?blocoAudio(x):''}
  ${(x.video||ehId(cf.video))?`<div class="sec"><h2>Vídeo ilustrativo</h2>${blocoVideo(x)}</div>`:''}
  ${fim?`<div class="sec"><h2>Para revisar</h2><p class="fim">${esc(x.fim)}</p></div>`:''}
  ${vTermosAula(x)}
  ${x.quiz?`<div class="sec"><h2>Quiz de saída</h2>${vQuiz(x)}</div>`:''}
  ${vMinutoAluno(x)}
  ${ehUrl(cf.slides)?`<div class="sec"><h2>Slides</h2><a class="btn" href="${esc(cf.slides)}" target="_blank" rel="noopener">Abrir a apresentação</a></div>`:''}
  ${vMateriaisAula(x)}
  ${blocoBases(x)}
  ${vMinhaAula(x)}
  ${S.previa?'':`<button class="btn lin" data-act="duvidaaula" data-a="${x.id}">Tenho uma dúvida sobre esta aula</button>`}
  ${S.previa||S.demo?'':`<button class="btn lin" style="margin-top:6px" data-act="guardar" data-a="${x.id}">${gd?'Guardada no celular ✓':'Guardar para usar sem internet'}</button>`}
  <div style="height:20px"></div></div>`;
}

/* ─── letra que ocupa a largura ─── */
let larguraFeita=0;
function cabe(){
  const z=ajuste().z,tb=document.documentElement.classList.contains('teste')?52:0,alt=Math.max(540,(innerHeight-tb-57)/z);larguraFeita=innerWidth;
  app.querySelectorAll('[data-cabe]').forEach(e=>{const s=e.firstElementChild,w=e.clientWidth-(parseFloat(getComputedStyle(e).paddingLeft)||0)*2;if(!s||w<=0)return;s.style.fontStretch='';s.style.fontSize='100px';const l=s.offsetWidth;if(!l)return;
   const mx=e.dataset.px!=null?+e.dataset.max:+e.dataset.max*alt;let f=100*w/l;
   if(f>mx){f=mx;s.style.fontSize=f+'px';if(e.dataset.estica!=null){let a=62,b=125;for(let i=0;i<7;i++){const m=(a+b)/2;s.style.fontStretch=m+'%';s.offsetWidth>w?b=m:a=m}s.style.fontStretch=a+'%'}}
   s.style.fontSize=f+'px'});
  /* título longo: diminui até a maior palavra caber */
  app.querySelectorAll('[data-tit]').forEach(e=>{const t=e.textContent.length;let f=+e.dataset.tit*(t>58?.68:t>42?.8:t>32?.92:1);e.style.fontSize=f+'px';for(let i=0;i<14&&e.scrollWidth>e.clientWidth+1;i++){f*=.95;e.style.fontSize=f+'px'}});
  /* número girado: ocupa a altura do desenho ao lado */
  app.querySelectorAll('.ag-g').forEach(g=>{const s=g.firstElementChild;s.style.fontSize='100px';const l=s.offsetWidth||1;s.style.fontSize=(g.classList.contains('reto')?Math.min(100*g.clientWidth/l,170):Math.min(100*(g.clientHeight-4)/l,g.clientWidth/.72,170))+'px'});
  poeV();
  /* o retrato da capa cresce com o espaço que sobra */
  const f=app.querySelector('.hc-f');if(f){const h=f.clientHeight,s=Math.min(104,h*.36+24),im=f.querySelector('img'),w=Math.min(f.clientWidth*1.17,(h+s)/.6);im.style.width=w+'px';im.style.top=-s+'px'}
}
addEventListener('resize',()=>{if(innerWidth!==larguraFeita)cabe()});
if(document.fonts){document.fonts.ready.then(()=>cabe());document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>cabe())}
/* giz: grão nos desenhos parados; no iPhone, só nos desenhos, para a letra não borrar */
const FILTROS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="giz" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.200" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55 .7" numOctaves="1" seed="9" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -3 0 0 0 2.500" result="po"/><feComposite in="d" in2="po" operator="in"/></filter></svg>`;
document.body.insertAdjacentHTML('beforeend',FILTROS);
if(window.CSS&&CSS.supports('-webkit-touch-callout','none'))document.documentElement.classList.add('ios');

/* depois de cada tela desenhada, no modelo atual */
function montarV5(){montarCab();cabe()}
Object.assign(on,{
 irlista(){S.fmat='lista';S.tela='estudar';S.f={};render();const e=app.querySelector('#materiais');if(e)e.scrollIntoView();else scrollTo(0,0)},
 async salva5(d,b){const v=!((S.cad&&S.cad.favs)||{})[d.k];b.classList.toggle('on',v);b.querySelector('span').textContent=v?'Salva':'Salvar';await salvaCad({favs:{[d.k]:v}});toast(v?'Guardada no seu caderno.':'Tirada do caderno.')},
 async enviar5(d){const x=AI[d.a],u=linkApp('aula-'+x.id),t='Aula '+x.n+' de '+D[x.d].nome+': '+x.title;try{if(navigator.share)await navigator.share({title:t,text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);toast('Link da aula copiado.')}}catch(e){if(!e||e.name!=='AbortError')toast('Não deu para enviar agora.')}},
 modelo(d){marcaPasso('modelo');trocaModelo(d.m,true)},
 async irmodelo(){await on.ajustes({s:'visual'});const e=app.querySelector('.esco');if(e)e.scrollIntoView({block:'center'})}
});
/* troca sem sair da tela */
function trocaModelo(m,fica){
  if(!MODELOS[m])return;const y=scrollY,muda=()=>{setAjuste({modelo:m});render();scrollTo(0,fica?y:0);if(fica){const e=app.querySelector('.esco');if(e)e.scrollIntoView({block:'center'})}};
  if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(muda);else muda();
}
/* escolha do aluno, nos Ajustes */
function vEscolheModelo(){
  const m=modelo();
  return `<div class="card esco"><h3>Modelo do app</h3><p class="peq mut" style="margin:2px 0 10px">${MODELOS[m].sub}. O conteúdo é o mesmo nos três.</p><div class="escm">${Object.entries(MODELOS).map(([k,o])=>`<button data-act="modelo" data-m="${k}" class="${k===m?'on':''}" aria-pressed="${k===m}"><img src="img/modelo-${k}${escuro()?'-escuro':''}.webp" alt="" width="180" height="320"><b>${o.nome}</b></button>`).join('')}</div></div>`;
}

/* ════════ Demonstração: barra de teste dos modelos ════════ */
const DEMO_ALUNO={eco:'a2',mu:'a1',mp:'a4'};
const guardaTeste=()=>{try{localStorage.setItem('ibmec-teste',JSON.stringify(TESTE))}catch(e){}};
let menuTeste=false;
function barraTeste(){
  let b=document.getElementById('teste');if(!b){b=document.createElement('div');b.id='teste';b.setAttribute('role','region');b.setAttribute('aria-label','Teste dos modelos');document.body.insertBefore(b,document.body.firstChild);document.documentElement.classList.add('teste');
   b.addEventListener('click',e=>{e.stopPropagation();const x=e.target.closest('button');if(!x)return;const d=x.dataset;if(d.m)trocaModelo(d.m);else if(d.menu!=null){menuTeste=!menuTeste;barraTeste()}else if(d.t)mudaTeste(d.t,d.v)});
   document.addEventListener('click',e=>{if(menuTeste&&!e.target.closest('#teste')){menuTeste=false;barraTeste()}})}
  const m=modelo(),sg=(k,ops,v)=>`<div class="tsg">${ops.map(([x,l])=>`<button data-t="${k}" data-v="${x}" class="${x===v?'on':''}" aria-pressed="${x===v}">${l}</button>`).join('')}</div>`;
  b.innerHTML=`<div class="tb so"><p>Demonstração: dados de exemplo</p><button class="tmais${menuTeste?' on':''}" data-menu aria-expanded="${menuTeste}" aria-label="Opções do teste">${menuTeste?'×':'•••'}</button></div>
  ${menuTeste?`<div class="tmenu"><p>Tudo aqui é exemplo: alunos, avisos, notas e links.</p><b>Ver como</b>${sg('papel',[['aluno','Aluno'],['prof','Professor']],S.papel==='prof'?'prof':'aluno')}<b>Disciplina do aluno</b>${sg('disc',[['eco','Econometria'],['mu','Multivariada'],['mp','Preditivos']],TESTE.disc)}<b>Dia do semestre</b>${sg('dia',[['vespera','Véspera de aula'],['ap1','Antes da AP1'],['ap2','Antes da AP2'],['real','Hoje, de verdade']],TESTE.dia)}<button class="tz" data-t="zera">Recomeçar a demonstração</button></div>`:''}`;
}
async function mudaTeste(k,v){
  menuTeste=false;S.previa=false;S.salvo=null;
  if(k==='zera'){S.loja.zerar();try{Object.keys(localStorage).filter(x=>/^ibmec-(passos|bv)-/.test(x)).forEach(x=>localStorage.removeItem(x))}catch(e){}}
  else TESTE[k]=v;
  guardaTeste();await entraDemo();
}
async function entraDemo(){
  RELOGIO.acerta();S.loja=loja(bancoDemo(),false);S.demo=true;S.q={};S.cal=null;S.cart=null;S.revAtual=null;S.simul=null;S.tela='inicio';S.previa=false;S.quizzes={};
  if(TESTE.papel==='prof'){S.papel='prof';S.uid=null;S.disc=null;S.perfil={};await Promise.all([carregaComum(),carregaTurma()]);render();scrollTo(0,0)}
  else{S.papel='aluno';S.uid=DEMO_ALUNO[TESTE.disc];S.email='';S.perfil=perfilLocal();await entradaAluno();scrollTo(0,0)}
  barraTeste();
}
/* dados de exemplo para a data escolhida: o que já aconteceu, aconteceu */
function semeia(d,n){
  const t=iso(new Date(n)),dia=864e5,NQ={eco:['80','25 de múltipla escolha, 40 de V ou F e 15 discursivas'],mu:['95','30 de múltipla escolha, 50 de V ou F e 15 discursivas'],mp:['95','30 de múltipla escolha, 50 de V ou F e 15 discursivas']};
  d['users/a4']={nome:'Davi Rocha (exemplo)',matricula:'202701004',disciplina:'mp',status:'autorizado',em:n-2e8};
  const AV={eco:['Bem-vindos à Econometria I','Tragam o R instalado na primeira aula. O pacote wooldridge também.'],mu:['Bem-vindos à Multivariada','Os trios do artigo precisam estar formados até a terceira aula.'],mp:['Bem-vindos aos Métodos Preditivos','A base do Airbnb do Rio está no app. Baixem antes da aula.']};
  const DV={eco:['Por que usamos o log do salário, e não o salário direto?','Porque um ano a mais de estudo muda o salário em porcentagem, não em um valor fixo. Com o log, o coeficiente já sai nessa leitura. (resposta de exemplo)'],mu:['O alfa pode subir quando tiro um item?','Pode. Quando o item não anda com os outros, tirá-lo melhora a escala. É o caso do ATD5. (resposta de exemplo)'],mp:['Com 39 mil anúncios, o teste sempre rejeita?','Quase sempre. Por isso olhamos também o tamanho do desvio, com o MAD. (resposta de exemplo)']};
  Object.keys(D).forEach(k=>{
   const u=DEMO_ALUNO[k],au=L.filter(x=>x.d===k&&x.kind==='aula'&&x.date<t),ap=L.filter(x=>x.d===k&&x.kind==='prova'&&!x.op),b=ap[0]&&ap[0].date>=t?'AP1':'AP2',m=d['mural/'+k]=d['mural/'+k]||{avisos:{},tarefas:{}};
   m.avisos=Object.assign({},{[k+'-ex1']:{titulo:AV[k][0],texto:AV[k][1],quando:n-8*dia,fixado:true}},au.length?{[k+'-ex2']:{titulo:'Lista da '+b+' no app',texto:'São '+NQ[k][0]+' questões, com gabarito comentado no fim. Comecem pelas aulas que já tivemos.',quando:n-5*36e5}}:{});
   m.limiteFaltas=4;
   au.forEach((x,i)=>{d['aulas/'+x.id]={d:k,chamadas:{h1:true,h2:true},quizAberto:!!x.quiz};[1,2].forEach(h=>{if(!(i===2&&h===2))d['presencas/'+u+'_'+x.id+'h'+h]={uid:u,aula:x.id+'h'+h,codigo:'prof',quando:pd(x.date).getTime()+8*36e5}})});
   if(au.some(x=>x.quiz))d['respostas/'+u+'_'+k+'01']={uid:u,aula:k+'01',acertos:3,total:3,resp:[1,0,1],quando:n-5*dia};
   if(au.length)d['materiais/'+k+'-lista']={d:k,aula:'',tipo:'lista',titulo:'Lista da '+b+': '+NQ[k][0]+' questões',desc:NQ[k][1]+'. Gabarito comentado no fim. (Na demonstração, o link é de exemplo.)',link:'https://www.example.com/lista',quando:n-5*36e5};
   if(au.length)d['duvidas/'+k+'-ex2']={uid:k==='eco'?'a9':u,d:k,aula:k+'01',texto:DV[k][0],quando:n-2*dia,mesmo:[u],resposta:DV[k][1],respondidaEm:n-26*36e5};
   d['leituras/'+u]={avisos:n-dia,conversa:n,duvidas:n,central:n-dia};
   if(au.length>2)d['caderno/'+u]=Object.assign(exemploCad(k),{uid:u});
   else if(au.length)d['caderno/'+u]={uid:u,vistas:{[au[0].id]:n-4*dia},nivel:{[au[0].id]:2},favs:{},notas:{},cartas:{}};
  });
  /* só o que já teria acontecido nesta data */
  if(t<'2027-04-20')delete d['notas/a2'];
  delete d['duvidas/eco-ex1'];d['duvidas/eco-ex1']={uid:'a2',d:'eco',aula:'eco01',texto:'Como sei se o erro u e o x estão correlacionados?',quando:n-5e7,mesmo:[]};
}

if(!FIREBASE.apiKey)S.demo=true;
aplicaAjuste();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!ajuste().tema){aplicaAjuste();if(S.papel)redesenha()}});
boot();
