import {iso,normalizeFormat} from './core.mjs';
export const taskStages=['Pendente','Em andamento','Em revisão','Concluída'];
export const taskStage=t=>t.done?'Concluída':taskStages.slice(0,3).includes(t.status)?t.status:'Pendente';
export function moveTask(t,s){if(!t||!taskStages.includes(s))return false;t.status=s;t.done=s==='Concluída';return true}
export function occasions(y){const fixed=[['01-01','Ano Novo','Stories: metas de economia para o ano'],['03-08','Dia da Mulher','Stories: valorizar mulheres da equipe e do setor'],['03-15','Dia do Consumidor','Post: como comparar propostas solares'],['03-22','Dia Mundial da Água','Stories: energia e consumo consciente'],['04-22','Dia da Terra','Post: pequenas escolhas, impacto ambiental'],['05-01','Dia do Trabalhador','Stories: homenagem a quem constrói o futuro'],['06-05','Dia Mundial do Meio Ambiente','Post: benefícios ambientais da energia solar'],['06-24','São João','Story regional: tradição e energia'],['09-07','Independência do Brasil','Story comemorativo'],['09-15','Dia do Cliente','Story de agradecimento aos clientes'],['10-12','Dia das Crianças','Stories: futuro sustentável'],['11-20','Consciência Negra','Story respeitoso de valorização e reflexão'],['12-25','Natal','Story de boas festas'],['12-31','Réveillon','Stories: agradecimento e metas']];fixed.push(...extraDates);const nth=(m,n)=>{let d=new Date(y,m-1,1);d.setDate(1+(7-d.getDay())%7+7*(n-1));return iso(d)};return [...movableDates(y),...fixed.map(([d,title,idea])=>({date:`${y}-${d}`,title,idea})),{date:nth(5,2),title:'Dia das Mães',idea:'Story de homenagem'},{date:nth(8,2),title:'Dia dos Pais',idea:'Story de homenagem'}].sort((a,b)=>a.date.localeCompare(b.date))}
export function postReports(posts,reports,window){const ids=new Set(posts.map(p=>p.id)), map=new Map();for(const r of reports){if(!ids.has(r.postId)||r.window!==window)continue;const old=map.get(r.postId);if(!old||String(r.recordedAt||'')>=String(old.recordedAt||''))map.set(r.postId,r)}return [...map.values()]}
export function numeric(v){return v==null||v===''||!Number.isFinite(Number(v))?null:Number(v)}
export function sumKnown(rows,key){const a=rows.map(r=>numeric(r[key])).filter(v=>v!==null);return a.length?a.reduce((x,y)=>x+y,0):null}
export function growth(a,b){a=numeric(a);b=numeric(b);return a!==null&&b!==null&&b>0?100*(a-b)/b:null}
export const creativeIdeas=['Story | Enquete: qual aparelho você acha que mais consome? Revele a resposta no próximo story, explicando potência × tempo.','Reels IA | A conta de luz entra em uma entrevista de emprego e o sol disputa a vaga. Final: solicite uma simulação. Identificar ficção.','Carrossel | Raio-X de uma proposta solar: 5 itens que você precisa conferir antes de assinar.','Story | Quiz de 3 perguntas: energia solar funciona de noite? Na chuva? Durante apagão? Responda com contexto técnico.','Reels real | Da chegada do material à instalação: timelapse sem mostrar rostos, com autorização.','Arte | Quanto custa manter um ar-condicionado ligado? Exemplo com potência, horas e tarifa informadas.','Carrossel | A anatomia da conta de luz: consumo, tarifa, impostos e compensação. Use conta anonimizada.','Reels IA | Mini equipe montando um telhado solar em uma maquete: explicar cada etapa sem apresentar como obra real.','Story | Escolha seu objetivo: economia, previsibilidade ou sustentabilidade. Use respostas para orientar próximos conteúdos.','Arte | Antes de instalar, seu telhado precisa passar por estas três verificações.','Carrossel | Sistema conectado à rede versus sistema com bateria: diferenças e limitações.','Story | Bastidor técnico: mostre um inversor e peça que o público adivinhe sua função.','Reels | Três perguntas que ninguém faz antes de financiar energia solar. Sem prometer parcelas ou economia.','Story | Caixa de perguntas: mande sua dúvida sobre a conta de luz. Responder em sequência.','Arte | Pernambuco e o sol: explique por que localização e sombreamento influenciam geração, sem inventar números.'].map(x=>{const [f,...rest]=x.split(' | ');return [normalizeFormat(f),...rest].join(' | ')});
const extraDates=[
['01-26','Dia Internacional da Energia Limpa','Post: energia limpa e o papel da geração solar'],
['02-02','Dia Mundial das Zonas Úmidas','Stories: conservação ambiental e energia responsável'],
['02-14','Dia Mundial da Energia (campanha de conscientização)','Stories: hábitos para reduzir desperdício'],
['03-05','Dia Mundial da Eficiência Energética','Post: consumo eficiente antes e depois da instalação'],
['03-12','Aniversário do Recife e de Olinda','Stories: homenagem às cidades e aos clientes locais'],
['03-06','Data Magna de Pernambuco','Stories: homenagem ao estado'],
['03-21','Dia Internacional das Florestas','Stories: responsabilidade ambiental'],
['04-07','Dia Mundial da Saúde','Stories: conforto térmico e uso consciente de energia'],
['04-10','Dia da Engenharia','Post: por que projeto elétrico importa'],
['04-28','Dia Mundial da Segurança e Saúde no Trabalho','Post: segurança em instalações fotovoltaicas'],
['05-03','Dia Internacional do Sol (energia solar)','Reels: o caminho da luz até a tomada'],
['05-17','Dia Mundial da Reciclagem','Stories: descarte responsável de equipamentos'],
['06-12','Dia dos Namorados','Stories: planos a dois e economia doméstica'],
['06-17','Dia Mundial de Combate à Desertificação e à Seca','Post: sustentabilidade no Nordeste'],
['06-29','São Pedro','Stories: tradição junina e homenagem regional'],
['07-17','Dia de Proteção às Florestas','Stories: escolhas conscientes'],
['08-14','Dia do Controle da Poluição Industrial','Post: energia e responsabilidade empresarial'],
['08-27','Dia do Corretor de Imóveis','Stories: parceria com profissionais do mercado imobiliário'],
['09-05','Dia da Amazônia','Stories: preservação ambiental'],
['09-21','Dia da Árvore','Post: sustentabilidade sem promessas exageradas'],
['09-23','Dia Nacional dos Profissionais de Nível Técnico','Post: homenagem aos técnicos'],
['10-05','Dia Nacional da Micro e Pequena Empresa','Post: energia solar para pequenos negócios'],
['10-15','Dia do Professor','Stories: homenagem aos educadores'],
['10-17','Dia do Eletricista','Post: homenagem e segurança elétrica'],
['10-21','Dia Nacional da Economia de Energia','Post: dicas práticas para economizar'],
['10-25','Dia da Construção Civil','Post: integração do projeto solar à obra'],
['11-05','Dia Nacional da Cultura','Stories: cultura pernambucana'],
['11-15','Proclamação da República','Stories: mensagem institucional'],
['11-23','Dia Nacional do Engenheiro Eletricista','Post: engenharia por trás da geração solar'],
['12-11','Dia do Engenheiro','Post: homenagem e qualidade técnica'],
['12-15','Dia do Arquiteto e Urbanista','Post: integração entre arquitetura e energia solar'],
['12-21','Campanha de verão','Reels: consumo de ar-condicionado e geração solar; data editorial aproximada']
];
function movableDates(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;const easter=new Date(y,Math.floor(n/31)-1,n%31+1);const offset=x=>{const t=new Date(easter);t.setDate(t.getDate()+x);return iso(t)};const nov=new Date(y,10,1);nov.setDate(1+(4-nov.getDay()+7)%7+21+1);return [{date:offset(-47),title:'Carnaval',idea:'Stories: mensagem de feriado'},{date:offset(-2),title:'Sexta-feira Santa',idea:'Stories: mensagem respeitosa'},{date:offset(0),title:'Páscoa',idea:'Stories: mensagem de renovação'},{date:offset(60),title:'Corpus Christi',idea:'Stories: mensagem de feriado'},{date:iso(nov),title:'Black Friday',idea:'Post: condições comerciais reais e verificadas'}]}
