const K='calfit_v1';let data=JSON.parse(localStorage.getItem(K)||'null')||{profile:null,foods:[],weights:[]};
data.foods=data.foods||[];data.weights=data.weights||[];data.favorites=data.favorites||[];data.savedMeals=data.savedMeals||[];data.customFoods=data.customFoods||[];data.measurements=data.measurements||[];data.progressPhotos=data.progressPhotos||[];data.water=data.water||{};data.lastBackupAt=data.lastBackupAt||null;data.mealReminder=!!data.mealReminder;data.repeatedMeals=data.repeatedMeals||{};delete data.geminiKey;delete data.aiKey;data.reminderDismissed=data.reminderDismissed||null;data.profile=data.profile||null;if(data.profile&&!data.profile.waterGoal)data.profile.waterGoal=2000;if(data.profile&&!data.profile.proteinTarget)data.profile.proteinTarget=Math.round((+data.profile.weight||70)*1.6);
const isoToday=()=>{let d=new Date(),o=d.getTimezoneOffset();return new Date(d-o*60000).toISOString().slice(0,10)};
const brDate=s=>{if(!s)return'';let [y,m,d]=s.split('-');return `${d}/${m}/${y}`};
data.foods.forEach(x=>{if(!x.date)x.date=isoToday()});
let selectedDate=isoToday(),page='home';
const DB=[["Arroz branco cozido",100,128,2.5,28.1,0.2],["Arroz integral cozido",100,124,2.6,25.8,1],["Arroz com cenoura",100,135,2.6,28,1.4],["Arroz carreteiro",100,190,7,24,7],["Feijão carioca cozido",100,76,4.8,13.6,0.5],["Feijão preto cozido",100,77,4.5,14,0.5],["Feijão tropeiro",100,220,9,24,10],["Feijoada",100,150,9,12,7],["Carne bovina grelhada",100,219,32,0,9],["Bife bovino acebolado",100,230,29,4,11],["Carne bovina ensopada",100,210,25,5,10],["Carne bovina cozida",100,215,30,0,10],["Carne bovina assada",100,240,31,0,12],["Bife bovino frito",100,280,29,3,18],["Carne moída refogada",100,215,26,3,12],["Carne de panela com legumes",100,175,20,8,7],["Peito de frango grelhado",100,159,32,0,2.5],["Frango cozido sem pele",100,165,31,0,3.6],["Frango ensopado",100,185,26,4,8],["Frango assado sem pele",100,190,29,0,7],["Frango frito",100,270,27,7,15],["Frango desfiado refogado",100,175,29,3,5],["Strogonoff de frango",100,180,15,7,10],["Lombo suíno assado",100,242,28,0,14],["Bisteca suína grelhada",100,250,27,0,16],["Carne suína cozida",100,235,27,0,14],["Linguiça calabresa frita",100,330,18,3,28],["Tilápia grelhada",100,128,26,0,2.7],["Tilápia frita",100,220,23,8,11],["Peixe cozido",100,125,24,1,3],["Peixe ensopado",100,150,22,5,5],["Sardinha assada",100,164,32,0,3.5],["Atum em água drenado",100,116,26,0,1],["Ovo cozido",50,73,6.3,0.3,4.8],["Ovo mexido",50,90,6.3,0.5,7],["Ovo frito",50,105,6.3,0.4,8.2],["Omelete simples",100,155,11,2,11],["Omelete com queijo",100,205,14,3,15],["Macarrão cozido",100,157,5.8,30.9,0.9],["Macarrão ao molho de tomate",100,145,4.5,27,2.5],["Macarrão à bolonhesa",100,175,8,23,6],["Macarrão alho e óleo",100,220,5,31,8],["Lasanha à bolonhesa",100,190,10,16,10],["Pão francês",50,150,4.5,29,1.5],["Pão de forma integral",25,63,2.5,11,1],["Cuscuz de milho cozido",100,113,2.2,25.3,0.7],["Cuscuz com ovo",100,160,6,22,5],["Tapioca pronta",100,230,0.2,56,0.1],["Tapioca com queijo",100,260,8,42,7],["Crepioca simples",100,190,9,20,8],["Pão de queijo",50,165,3.5,20,8],["Batata-doce cozida",100,77,0.6,18.4,0.1],["Batata-doce assada",100,95,1.5,22,0.2],["Batata inglesa cozida",100,52,1.2,11.9,0],["Batata frita",100,312,3.4,41,15],["Purê de batata",100,110,2,17,4],["Mandioca cozida",100,125,0.6,30.1,0.3],["Mandioca frita",100,300,2,44,13],["Inhame cozido",100,97,2.1,23.2,0.1],["Aipim com manteiga",100,180,1,30,7],["Farofa pronta",30,122,1.2,23,3],["Farofa de ovo",100,260,7,35,11],["Vinagrete",100,45,1,8,1],["Salada verde sem molho",100,25,1.5,4,0.3],["Salada com azeite",100,90,1.5,5,7],["Legumes cozidos",100,45,2,9,0.3],["Banana prata",100,98,1.3,26,0.1],["Maçã",100,56,0.3,15.2,0],["Mamão",100,45,0.8,11.6,0.1],["Manga",100,72,0.4,19.4,0.2],["Laranja",100,46,0.9,11.5,0.1],["Abacaxi",100,48,0.9,12.3,0.1],["Abacate",100,96,1.2,6,8.4],["Melancia",100,30,0.6,8,0.2],["Uva",100,69,0.7,18,0.2],["Morango",100,32,0.7,7.7,0.3],["Goiaba",100,54,1.1,13,0.4],["Leite integral",100,61,3.2,4.7,3.3],["Leite desnatado",100,35,3.4,5,0.2],["Iogurte natural integral",100,51,4.1,1.9,3],["Queijo muçarela",30,96,6.8,0.7,7.4],["Queijo minas frescal",30,79,5.2,1,5.9],["Requeijão cremoso",30,77,2.8,1.5,6.5],["Café sem açúcar",100,3,0.1,0.6,0],["Café com açúcar",100,40,0.1,10,0],["Café com leite integral",100,45,2,4,2],["Suco de laranja natural",200,90,1.4,21,0.2],["Refrigerante comum",200,84,0,21,0],["Refrigerante zero",200,0,0,0,0],["Água de coco",200,38,0.4,9,0.2],["Açúcar",10,39,0,10,0],["Azeite de oliva",10,88,0,0,10],["Aveia em flocos",30,118,4.2,20,2.5],["Granola",30,135,3,20,5],["Pasta de amendoim",20,118,5,4,10],["Whey protein",30,120,23,3,2],["Hambúrguer caseiro bovino grelhado",100,230,25,2,14],["Hambúrguer completo",200,520,25,45,27],["Pizza muçarela",100,280,12,32,12],["Pizza calabresa",100,300,12,30,15],["Coxinha de frango",100,260,9,30,12],["Pastel de carne frito",100,300,10,28,17],["Acarajé recheado",100,285,8,25,17],["Moqueca de peixe",100,160,15,6,9],["Arroz à grega",100,145,3,27,3],["Arroz com frango",100,175,9,24,5],["Arroz com carne",100,185,9,25,6],["Baião de dois",100,190,8,25,7],["Maria-isabel",100,195,9,25,7],["Risoto de frango",100,170,8,25,4],["Feijão fradinho cozido",100,78,5,14,0.5],["Feijão verde cozido",100,76,5,13,0.5],["Feijão com carne seca",100,145,10,15,5],["Acém bovino cozido",100,215,29,0,11],["Acém bovino assado",100,240,30,0,13],["Patinho grelhado",100,219,35,0,8],["Patinho moído refogado",100,210,28,2,10],["Alcatra grelhada",100,240,32,0,12],["Contrafilé grelhado",100,260,30,0,15],["Picanha grelhada",100,290,28,0,20],["Costela bovina assada",100,320,25,0,24],["Carne seca cozida",100,250,33,0,12],["Carne seca acebolada",100,280,31,4,16],["Fígado bovino acebolado",100,190,27,5,7],["Bife à milanesa",100,285,24,16,14],["Frango à milanesa",100,260,25,16,11],["Coxa de frango assada",100,215,27,0,11],["Sobrecoxa de frango assada",100,230,25,0,14],["Frango ao molho",100,175,25,5,6],["Frango com quiabo",100,165,22,7,6],["Galinha ensopada",100,190,25,4,9],["Pernil suíno assado",100,260,28,0,16],["Costelinha suína assada",100,300,25,0,22],["Bisteca suína frita",100,290,25,2,20],["Bacalhau cozido",100,140,28,2,3],["Sardinha frita",100,230,25,6,13],["Atum em óleo drenado",100,198,29,0,8],["Camarão cozido",100,100,21,1,1.5],["Camarão ao alho e óleo",100,180,21,3,9],["Moqueca de peixe",100,160,18,6,7],["Moqueca de camarão",100,175,18,7,9],["Ovo pochê",50,72,6.3,0.4,4.8],["Omelete com queijo",100,190,14,2,14],["Omelete com legumes",100,140,11,5,9],["Cuscuz com queijo",100,185,7,22,7],["Cuscuz com leite",100,140,4,23,4],["Cuscuz com carne seca",100,210,12,22,8],["Tapioca com frango",100,220,12,37,3],["Tapioca com ovo",100,205,7,38,4],["Crepioca com queijo",100,225,12,19,12],["Aipim cozido",100,125,1,30,0.3],["Aipim frito",100,300,2,42,14],["Inhame cozido",100,97,2,23,0.2],["Cará cozido",100,116,1.5,28,0.2],["Batata inglesa cozida",100,87,1.9,20,0.1],["Batata inglesa frita",100,312,3.4,41,15],["Purê de batata",100,110,2,17,4],["Abóbora cozida",100,40,1,10,0.1],["Quiabo cozido",100,35,2,7,0.2],["Beterraba cozida",100,44,1.7,10,0.2],["Cenoura cozida",100,35,0.8,8,0.2],["Brócolis cozido",100,35,2.4,7,0.4],["Couve refogada",100,90,3,7,6],["Vinagrete",100,45,1,8,1.5],["Salada de maionese",100,180,3,18,11],["Macarrão com frango",100,175,9,25,4],["Macarrão com carne moída",100,185,9,24,6],["Macarrão com queijo",100,210,9,25,9],["Espaguete à carbonara",100,240,10,27,10],["Nhoque ao molho de tomate",100,150,4,30,2],["Lasanha de frango",100,180,11,15,9],["Escondidinho de carne",100,190,10,22,7],["Escondidinho de frango",100,175,11,23,5],["Panqueca de carne",100,190,10,18,8],["Panqueca de frango",100,175,11,18,6],["Pizza muçarela",100,270,11,32,11],["Pizza calabresa",100,290,12,31,13],["Hambúrguer bovino grelhado",100,250,26,2,16],["Cachorro-quente completo",100,240,9,28,10],["Pastel de carne",100,310,10,30,17],["Pastel de queijo",100,330,11,29,19],["Coxinha de frango",100,280,10,30,13],["Empada de frango",100,300,10,25,18],["Acarajé",100,290,10,30,15],["Vatapá",100,220,7,16,15],["Banana-da-terra cozida",100,122,1.3,32,0.4],["Banana-da-terra frita",100,250,1.5,38,11],["Mamão",100,43,0.5,11,0.3],["Manga",100,60,0.8,15,0.4],["Abacaxi",100,50,0.5,13,0.1],["Melancia",100,30,0.6,8,0.2],["Uva",100,69,0.7,18,0.2],["Goiaba",100,68,2.6,14,1],["Açaí polpa sem xarope",100,70,1,6,5],["Açaí com xarope",100,120,1,22,3],["Iogurte natural integral",170,105,6,8,5],["Iogurte natural desnatado",170,75,8,10,0.5],["Queijo muçarela",30,90,7,1,7],["Queijo minas frescal",30,79,5,1,6],["Requeijão cremoso",30,77,3,2,6],["Leite integral",200,122,6.4,9.4,6.6],["Leite desnatado",200,70,7,10,0.2],["Aveia em flocos",30,117,4,20,2.4],["Granola tradicional",30,135,3,20,5],["Pasta de amendoim",15,90,4,3,8],["Castanha de caju",30,172,5,9,14],["Suco de laranja natural",200,90,1.4,21,0.2],["Suco de acerola sem açúcar",200,45,1,10,0.3],["Café com leite sem açúcar",200,65,3,6,3],["Café com leite com açúcar",200,105,3,16,3],["Refrigerante comum",200,84,0,21,0],["Refrigerante zero",200,0,0,0,0],["Água de coco",200,38,0.7,9,0.4],["Pipoca feita com óleo",25,125,3,14,7],["Pipoca sem óleo",25,95,3,19,1],["Arroz parboilizado cozido",100,123,2.6,26,0.4],["Arroz com brócolis",100,130,3,26,1.5],["Feijão branco cozido",100,92,6,17,0.4],["Patinho bovino grelhado",100,219,35,0,8],["Coxão mole cozido",100,220,31,0,10],["Acém cozido",100,215,28,0,11],["Peito de frango assado",100,165,31,0,4],["Coxa de frango assada com pele",100,230,24,0,15],["Coxa de frango assada sem pele",100,185,26,0,9],["Sobrecoxa assada com pele",100,250,23,0,17],["Frango empanado assado",100,210,25,12,7],["Bacon frito",30,162,11,0.4,13],["Linguiça toscana assada",100,300,18,2,25],["Salmão grelhado",100,208,22,0,13],["Merluza grelhada",100,120,24,0,2.5],["Camarão frito",100,220,20,10,11],["Omelete com frango",100,180,18,2,10],["Cuscuz com manteiga",100,170,2.5,25,7],["Cuscuz com frango",100,175,11,23,5],["Tapioca com coco",100,250,3,48,6],["Crepioca com frango",100,195,17,18,6],["Pão francês com manteiga",60,210,5,30,8],["Pão francês com ovo",100,245,12,30,9],["Pão integral com ovo",75,170,10,20,6],["Pão de forma branco",25,67,2,12,1],["Biscoito cream cracker",30,130,3,20,4.5],["Biscoito maisena",30,132,2,22,4],["Mingau de aveia com leite",200,180,7,28,5],["Vitamina de banana com leite",250,210,7,38,4],["Açaí com banana e granola",200,330,6,55,10],["Abóbora refogada",100,75,1.2,10,3.5],["Chuchu cozido",100,24,0.6,5.5,0.1],["Quiabo refogado",100,85,2,10,4],["Milho verde cozido",100,98,3.2,21,1.2],["Pera",100,53,0.6,14,0.1],["Kiwi",100,51,1.1,11.5,0.5],["Maracujá",100,68,2,12,2],["Acerola",100,33,0.9,8,0.2],["Caju",100,43,1,10,0.3],["Tangerina",100,44,0.7,11,0.2],["Melão",100,29,0.7,7.5,0.2],["Iogurte grego natural",100,95,8,5,5],["Iogurte proteico",100,70,10,6,1],["Queijo prato",30,108,7,0.5,9],["Queijo coalho",30,96,7,1,7],["Ricota",30,52,3.5,1,4],["Cottage",100,98,11,3.4,4.3],["Leite semidesnatado",100,46,3.3,4.8,1.6],["Bebida vegetal de aveia",100,45,1,7,1.5],["Bebida vegetal de amêndoas sem açúcar",100,20,0.7,1,1.5],["Café com leite e açúcar",100,70,2,10,2],["Suco de uva integral",200,120,0.6,29,0.2],["Suco de maracujá com açúcar",200,110,0.5,27,0.2],["Suco de acerola com açúcar",200,95,0.6,24,0.2],["Amendoim torrado",30,181,8,6,15],["Chia",15,73,2.5,6,4.7],["Linhaça",15,80,2.7,4,6.3],["Mel",20,61,0,16.5,0],["Whey protein com água",30,120,23,3,2],["Whey protein com leite integral",230,260,30,14,9],["Barra de proteína",50,190,15,18,7],["Purê de aipim",100,145,1,27,4],["Bobó de camarão",100,180,8,12,11],["Caruru",100,160,5,14,10],["Moqueca de frango",100,175,15,7,10],["Caldo de feijão",100,95,5,13,3],["Sopa de legumes com carne",100,75,6,8,2],["Canja de galinha",100,65,6,8,1.5],["Sanduíche natural de frango",150,280,20,32,8],["Quibe assado",100,190,12,20,7],["Quibe frito",100,270,11,22,15],["Esfiha de carne",100,240,10,30,9],["Brigadeiro",20,72,1,11,3],["Bolo de chocolate",100,350,5,50,15],["Bolo de milho",100,300,5,45,12],["Pudim de leite",100,240,6,36,8],["Pão de milho",50,135,3,25,2.5],["Margarina",10,72,0,0,8],["Pão de milho com margarina",60,207,3,25,10.5]].map((x,i)=>({id:i,name:x[0],base:x[1],cal:x[2],protein:x[3],carbs:x[4],fat:x[5]}));
const foodCategory=n=>{n=norm(n);if(/frango|carne|bife|patinho|acem|picanha|costela|figado|pernil|bisteca|linguica|bacon|hamburguer/.test(n))return'Carnes';if(/peixe|tilapia|salmao|sardinha|atum|camarao|bacalhau|merluza/.test(n))return'Peixes';if(/banana|maca|mamao|manga|laranja|abacaxi|abacate|melancia|uva|morango|goiaba|pera|kiwi|maracuja|acerola|caju|tangerina|melao/.test(n))return'Frutas';if(/leite|iogurte|queijo|requeijao|ricota|cottage/.test(n))return'Laticínios';if(/suco|cafe|refrigerante|agua de coco|bebida/.test(n))return'Bebidas';if(/arroz|feijao|macarrao|cuscuz|tapioca|pao|batata|aipim|mandioca|inhame|cara|aveia|granola/.test(n))return'Carboidratos';if(/salada|legume|abobora|quiabo|beterraba|cenoura|brocolis|couve|chuchu|milho|vinagrete/.test(n))return'Vegetais';if(/whey|barra de proteina/.test(n))return'Suplementos';return'Outros'};
const allFoods=()=>DB.concat(typeof TACO_DB!=='undefined'?TACO_DB:[],data.customFoods.map((x,i)=>({...x,id:10000+i,custom:true})));

const save=()=>localStorage.setItem(K,JSON.stringify(data));
function calc(p){let age=+p.age,w=+p.weight,h=+p.height;let bmr=p.sex==='f'?10*w+6.25*h-5*age-161:10*w+6.25*h-5*age+5;let f={sed:1.2,light:1.375,mod:1.55,high:1.725}[p.activity]||1.2;let tdee=bmr*f,goal=p.goal==='lose'?tdee-400:p.goal==='gain'?tdee+300:tdee;return{bmr:Math.round(bmr),tdee:Math.round(tdee),goal:Math.max(p.sex==='f'?1200:1500,Math.round(goal))}}
function dayFoods(date=selectedDate){return data.foods.filter(x=>(x.date||isoToday())===date)}
function consumed(date=selectedDate){return Math.round(dayFoods(date).reduce((a,x)=>a+(+x.cal||0),0))}
function macros(k,date=selectedDate){return Math.round(dayFoods(date).reduce((a,x)=>a+(+x[k]||0),0)*10)/10}
function shell(content){return `<div class='wrap'><div class='top'><div class='brand'>Cal<span>Fit</span></div><div class='pill'>APP</div></div>${content}</div><div class='nav'><div class='navin'>${[['home','⌂','Início'],['diary','☷','Diário'],['add','+',''],['evolution','↗','Evolução'],['profile','◉','Perfil']].map(([p,i,t])=>`<button class='${p===page?'active':''} ${p==='add'?'plus':''}' onclick="go('${p}')">${i}${t?`<br>${t}`:''}</button>`).join('')}</div></div>`}
function register(){return `<div class='wrap'><div class='brand'>Cal<span>Fit</span> App</div><p class='muted'>Sua alimentação. Seus resultados.</p><div class='card'><h2>Vamos começar</h2><p class='muted'>Preencha seus dados para estimarmos sua meta diária.</p><form onsubmit='signup(event)'><label>Nome completo</label><input name='name' required placeholder='Seu nome'><div class='row'><div><label>Idade</label><input name='age' type='number' min='14' required></div><div><label>Sexo</label><select name='sex'><option value='m'>Masculino</option><option value='f'>Feminino</option></select></div></div><div class='row'><div><label>Altura (cm)</label><input name='height' type='number' required></div><div><label>Peso atual (kg)</label><input name='weight' type='number' step='.1' required></div></div><label>Peso desejado (kg)</label><input name='target' type='number' step='.1' required><label>Objetivo</label><select name='goal'><option value='lose'>Emagrecer</option><option value='maintain'>Manter peso</option><option value='gain'>Ganhar massa muscular</option></select><label>Nível de atividade</label><select name='activity'><option value='sed'>Sedentário</option><option value='light'>Levemente ativo</option><option value='mod'>Moderadamente ativo</option><option value='high'>Muito ativo</option></select><button>Criar meu perfil</button></form><p class='notice'>Os valores são estimativas educativas e não substituem avaliação individual de nutricionista ou médico.</p></div></div>`}
function home(){selectedDate=isoToday();let p=data.profile,c=calc(p),used=consumed(),left=c.goal-used,pct=Math.min(100,Math.round(used/c.goal*100));let hour=new Date().getHours(),g=hour<12?'Bom dia':hour<18?'Boa tarde':'Boa noite';return shell(`<h2 style='margin-top:28px'>${g}, ${p.name.split(' ')[0]}! 👋</h2><p class='muted'>Vamos cuidar da sua alimentação hoje?</p><div class='card center'><div class='muted'>Meta diária</div><div class='big'>${c.goal}</div><div class='muted'>kcal</div><div class='progress' style='margin-top:16px'><div class='bar' style='width:${pct}%'></div></div><p class='notice' style='margin:9px 0 0'>${pct}% da meta consumida</p></div><div class='grid'><div class='card metric'><span>Consumido</span><strong>${used}</strong><small>kcal</small></div><div class='card metric'><span>Restante</span><strong>${left}</strong><small>kcal</small></div></div><div class='card'><h3>Macronutrientes</h3><div class='grid'><div>Proteínas<br><strong>${macros('protein')} / ${p.proteinTarget||0} g</strong><div class='progress'><div class='bar' style='width:${Math.min(100,Math.round(macros('protein')/(p.proteinTarget||1)*100))}%'></div></div></div><div>Carboidratos<br><strong>${macros('carbs')} g</strong></div><div>Gorduras<br><strong>${macros('fat')} g</strong></div><div>Sequência<br><strong>${streak()} dia(s) 🔥</strong></div></div></div>${homeBanners()}${waterCard()}<button onclick="go('add')">+ Registrar alimento</button><p class='notice'>Meta calculada a partir dos dados informados e nível de atividade. É uma estimativa, não uma prescrição nutricional.</p>`) }
function diary(){let groups=['Café da manhã','Almoço','Lanche','Jantar'],foods=dayFoods();return shell(`<h2 style='margin-top:28px'>Diário alimentar</h2><div class='card'><label>Data</label><input type='date' value='${selectedDate}' onchange='changeDay(this.value)'><p class='muted'>${selectedDate===isoToday()?'Hoje':brDate(selectedDate)}: <b>${consumed()} kcal</b></p><button class='secondary' onclick='copyYesterday()'>Copiar dia anterior</button></div>${repeatMealCard()}${groups.map(g=>`<div class='card'><h3>${g}</h3>${foods.filter(x=>x.meal===g).length?foods.filter(x=>x.meal===g).map(x=>`<div class='meal'><div><b>${x.name}</b><br><small class='muted'>${x.amount||''} · P ${x.protein||0}g · C ${x.carbs||0}g · G ${x.fat||0}g</small></div><div><b>${Math.round(x.cal)} kcal</b><div class='food-actions'><button class='secondary' onclick='toggleFavoriteName(${JSON.stringify(x.name)})'>${data.favorites.includes(x.name)?'★':'☆'}</button><button class='secondary' onclick='editFood(${x.id})'>Editar</button><button class='danger' onclick='delFood(${x.id})'>Excluir</button></div></div></div>`).join(''):`<div class='empty'>Nenhum alimento</div>`}</div>`).join('')}<button onclick="go('add')">+ Adicionar alimento</button>`) }
window.changeDay=d=>{selectedDate=d||isoToday();render()};
function add(){return shell(`<h2 style='margin-top:28px'>Contar calorias</h2><p class='muted'>Pesquise um alimento, informe a quantidade e o CalFit faz a conta.</p><div class='card'><label>Adicionar em</label><input id='foodDate' type='date' value='${selectedDate}'></div>${data.favorites.length?`<div class='card'><h3>⭐ Favoritos</h3><div class='food-results'>${data.favorites.map(n=>{let x=allFoods().find(f=>f.name===n);return x?`<button class='foodpick' onclick='selectFood(${x.id})'><b>${x.name}</b><small>${x.cal} kcal / ${x.base} g</small></button>`:''}).join('')}</div></div>`:''}${data.savedMeals.length?`<div class='card'><h3>Refeições salvas</h3>${data.savedMeals.map((m,i)=>`<div class='meal'><div><b>${m.name}</b><br><small class='muted'>${m.items.length} itens</small></div><button class='secondary' onclick='useSavedMeal(${i})'>Adicionar</button></div>`).join('')}</div>`:''}<div class='card'><label>Categoria</label><select id='foodCategory' onchange='filterFoods()'><option value=''>Todas</option>${['Carnes','Peixes','Frutas','Laticínios','Bebidas','Carboidratos','Vegetais','Suplementos','Outros'].map(x=>`<option>${x}</option>`).join('')}</select><label>Pesquisar alimento</label><input id='foodSearch' oninput='filterFoods()' placeholder='Ex.: carne ensopada, frango grelhado, macarrão à bolonhesa'><div id='foodResults' class='food-results'></div><div id='calcBox' style='display:none'><hr><h3 id='selectedName'></h3><button id='favBtn' class='secondary' onclick='toggleSelectedFavorite()'>☆ Favoritar</button><label>Como deseja informar?</label><select id='measure' onchange='changeMeasure()'><option value='g'>Gramas (g/ml)</option></select><label id='qtyLabel'>Quantidade (g/ml)</label><input id='qty' type='number' min='0.1' step='0.1' value='100' oninput='previewFood()'><small id='measureHint' class='muted'>Use o peso aproximado da porção.</small><div class='card' style='margin:12px 0'><div class='grid'><div class='metric'><span>Calorias</span><strong id='pcal'>0</strong><small>kcal</small></div><div class='metric'><span>Proteína</span><strong id='pp'>0</strong><small>g</small></div><div class='metric'><span>Carbo</span><strong id='pc'>0</strong><small>g</small></div><div class='metric'><span>Gordura</span><strong id='pf'>0</strong><small>g</small></div></div></div><label>Refeição</label><select id='meal'>${['Café da manhã','Almoço','Lanche','Jantar'].map(x=>`<option>${x}</option>`).join('')}</select><button onclick='confirmFood()'>Adicionar ao diário</button></div></div>${repeatMealCard()}${aiPhotoCard()}<div class='card'><h3>📷 Código de barras</h3><p class='muted'>Leia o código pela câmera quando o navegador permitir. O CalFit procura nos seus alimentos e na base pública Open Food Facts (só o código é enviado). Confira os dados antes de salvar; sem internet, preencha pelo rótulo.</p><button class='secondary' onclick='scanBarcode()'>Ler código de barras</button><input id='barcodeManual' inputmode='numeric' placeholder='Ou digite o código' oninput='findBarcode(this.value)'><div id='barcodeStatus' class='muted'></div></div><div class='card'><h3>Não encontrou?</h3><p class='muted'>Cadastre manualmente usando os dados do rótulo. Ele ficará salvo em “Meus alimentos”.</p><button class='secondary' onclick='showManual()'>Cadastrar meu alimento</button><div id='manual' style='display:none;margin-top:12px'><form onsubmit='addManual(event)'><label>Refeição</label><select name='meal'>${['Café da manhã','Almoço','Lanche','Jantar'].map(x=>`<option>${x}</option>`).join('')}</select><label>Alimento</label><input name='name' required><label>Código de barras (opcional)</label><input name='barcode' id='manualBarcode' inputmode='numeric'><label>Quantidade / porção</label><input name='amount' placeholder='Ex.: 30 g'><label>Calorias</label><input name='cal' type='number' required><div class='row'><div><label>Proteína (g)</label><input name='protein' type='number' step='.1'></div><div><label>Carbo (g)</label><input name='carbs' type='number' step='.1'></div></div><label>Gordura (g)</label><input name='fat' type='number' step='.1'><button>Adicionar</button></form></div></div><p class='notice'>Base com ${DB.length+TACO_DB.length} alimentos (inclui subconjunto da TACO — NEPA/UNICAMP, 4ª ed. 2011, valores por 100 g). Os valores são referências aproximadas e podem variar por marca, preparo e receita. Para alimentos industrializados, confira o rótulo.</p>`) }
function evolution(){let p=data.profile,ws=data.weights.slice(-12),maxW=Math.max(...ws.map(x=>+x.weight||0),1),last7=[...Array(7)].map((_,i)=>{let d=new Date();d.setDate(d.getDate()-(6-i));let iso=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);return{date:iso,cal:consumed(iso)}}),maxC=Math.max(...last7.map(x=>x.cal),1),month=isoToday().slice(0,7),monthFoods=data.foods.filter(x=>(x.date||'').startsWith(month)),monthDays=[...new Set(monthFoods.map(x=>x.date))].length,monthAvg=monthDays?Math.round(monthFoods.reduce((a,x)=>a+(+x.cal||0),0)/monthDays):0;return shell(`<h2 style='margin-top:28px'>Sua evolução</h2><div class='grid'><div class='card metric'>Peso inicial<strong>${p.startWeight||p.weight} kg</strong></div><div class='card metric'>Peso atual<strong>${p.weight} kg</strong></div><div class='card metric'>Meta<strong>${p.target} kg</strong></div><div class='card metric'>Média do mês<strong>${monthAvg} kcal</strong></div></div><div class='card'><form onsubmit='addWeight(event)'><label>Registrar peso de hoje</label><input name='weight' type='number' step='.1' required placeholder='Peso em kg'><button>Registrar</button></form></div>${weightChartCard()}<div class='card'><h3>Calorias — últimos 7 dias</h3><div class='mini-chart'>${last7.map(x=>`<div class='chart-col'><span style='height:${Math.max(4,(x.cal/maxC)*100)}%'></span><small>${x.date.slice(8)}</small></div>`).join('')}</div></div><div class='card'><h3>Resumo dos últimos 7 dias</h3><div class='grid'><div>Proteína<br><strong>${Math.round(last7.reduce((s,d)=>s+macros('protein',d.date),0)/7)} g/dia</strong></div><div>Carboidratos<br><strong>${Math.round(last7.reduce((s,d)=>s+macros('carbs',d.date),0)/7)} g/dia</strong></div><div>Gorduras<br><strong>${Math.round(last7.reduce((s,d)=>s+macros('fat',d.date),0)/7)} g/dia</strong></div><div>Calorias<br><strong>${Math.round(last7.reduce((s,d)=>s+d.cal,0)/7)} kcal/dia</strong></div></div><p class='notice'>Média dos 7 dias corridos, incluindo dias sem registros.</p></div><div class='card'><h3>Histórico de peso</h3>${data.weights.length?data.weights.slice().reverse().map(x=>`<div class='meal'><span>${x.date}</span><b>${x.weight} kg</b></div>`).join(''):`<div class='empty'>Ainda não há registros.</div>`}</div>`) }
function profile(){let p=data.profile,c=calc(p);return shell(`<h2 style='margin-top:28px'>Perfil <small style='font-size:12px;opacity:.65'>CalFit V9 · ${DB.length+TACO_DB.length} alimentos + os seus</small></h2><div class='card'><h3>${p.name}</h3><p class='muted'>${p.age} anos · ${p.height} cm · ${p.weight} kg</p><div class='meal'><span>Meta diária</span><b>${c.goal} kcal</b></div><div class='meal'><span>Meta de proteína</span><b>${p.proteinTarget||0} g</b></div><button class='secondary' onclick='showEditProfile()'>Editar metas e perfil</button><div id='editProfile' style='display:none'><form onsubmit='editProfile(event)'><label>Peso atual</label><input name='weight' type='number' step='.1' value='${p.weight}' required><label>Peso desejado</label><input name='target' type='number' step='.1' value='${p.target}' required><label>Objetivo</label><select name='goal'><option value='lose' ${p.goal==='lose'?'selected':''}>Emagrecer</option><option value='maintain' ${p.goal==='maintain'?'selected':''}>Manter peso</option><option value='gain' ${p.goal==='gain'?'selected':''}>Ganhar massa muscular</option></select><label>Nível de atividade</label><select name='activity'><option value='sed' ${p.activity==='sed'?'selected':''}>Sedentário</option><option value='light' ${p.activity==='light'?'selected':''}>Levemente ativo</option><option value='mod' ${p.activity==='mod'?'selected':''}>Moderadamente ativo</option><option value='high' ${p.activity==='high'?'selected':''}>Muito ativo</option></select><label>Meta de proteína (g/dia)</label><input name='proteinTarget' type='number' min='0' value='${p.proteinTarget||0}' required><label>Meta de água (ml/dia)</label><input name='waterGoal' type='number' min='0' step='50' value='${p.waterGoal||2000}'><button>Salvar alterações</button></form></div></div><div class='card'><h3>🍽️ Meus pratos / refeições</h3><p class='muted'>Salve todos os alimentos de uma refeição do dia selecionado e reutilize depois.</p><label>Refeição</label><select id='saveMealType'>${['Café da manhã','Almoço','Lanche','Jantar'].map(x=>`<option>${x}</option>`).join('')}</select><label>Nome para salvar</label><input id='saveMealName' placeholder='Ex.: Meu almoço padrão'><button onclick='saveCurrentMeal()'>Salvar meu prato</button>${data.savedMeals.map((m,i)=>`<div class='meal'><span>${m.name}</span><button class='danger' onclick='deleteSavedMeal(${i})'>Excluir</button></div>`).join('')}</div><div class='card'><h3>📏 Medidas corporais</h3><form onsubmit='addMeasurement(event)'><div class='row'><div><label>Cintura (cm)</label><input name='waist' type='number' step='.1'></div><div><label>Abdômen (cm)</label><input name='abdomen' type='number' step='.1'></div></div><div class='row'><div><label>Quadril (cm)</label><input name='hip' type='number' step='.1'></div><div><label>Braço (cm)</label><input name='arm' type='number' step='.1'></div></div><div class='row'><div><label>Coxa (cm)</label><input name='thigh' type='number' step='.1'></div><div><label>Panturrilha (cm)</label><input name='calf' type='number' step='.1'></div></div><button>Registrar medidas</button></form>${data.measurements.slice(-3).reverse().map(x=>`<div class='notice'>${brDate(x.date)} · cintura ${x.waist||'-'} · abdômen ${x.abdomen||'-'} · quadril ${x.hip||'-'} cm</div>`).join('')}</div><div class='card'><h3>📸 Fotos de evolução</h3><p class='muted'>As fotos ficam somente neste navegador/aparelho (armazenamento separado, IndexedDB) e entram no backup. O CalFit reduz a imagem para economizar espaço.</p><input type='file' accept='image/*' capture='environment' onchange='addProgressPhoto(event)'>${getPhotos().length?`<div class='photo-grid'>${getPhotos().slice().reverse().map(x=>`<div><img src='${x.data}' alt='Evolução'><small>${brDate(x.date)}</small><button class='danger' style='padding:6px;margin-top:4px;font-size:12px' onclick="deleteProgressPhoto('${x.id}')">Excluir</button></div>`).join('')}</div>`:''}</div><div class='card'><h3>Meus alimentos</h3><p class='muted'>${data.customFoods.length} alimento(s) cadastrado(s) por você.</p>${data.customFoods.slice(0,10).map((x,i)=>`<div class='meal'><span>${x.name}</span><button class='danger' onclick='deleteCustomFood(${i})'>Excluir</button></div>`).join('')}</div><div class='card'><h3>🔔 Lembretes no app</h3><label style='display:flex;gap:10px;align-items:center'><input type='checkbox' style='width:auto' ${data.mealReminder?'checked':''} onchange='toggleMealReminder(this.checked)'> Avisar na tela inicial se faltar registrar almoço/jantar</label><p class='notice'>Lembrete apenas dentro do app, sem notificações push.</p></div><div class='card'><h3>Backup dos seus dados</h3><p class='muted'>${data.lastBackupAt?`Último backup: ${brDate(data.lastBackupAt.slice(0,10))}`:'Nenhum backup exportado ainda nesta versão.'}</p><button onclick='exportBackup()'>Exportar backup completo</button><label>Restaurar backup</label><input id='backupFile' type='file' accept='.json,application/json' onchange='importBackup(event)'></div><div class='card'><button class='secondary' onclick='resetProfile()'>Refazer cadastro</button></div><p class='notice'>Metas e cálculos são estimativas e não substituem acompanhamento profissional.</p>`) }
let selected=null;
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
window.filterFoods=()=>{let q=norm(document.getElementById('foodSearch')?.value||''),cat=document.getElementById('foodCategory')?.value||'',el=document.getElementById('foodResults');let terms=q.split(' ').filter(Boolean);let hits=allFoods().map(x=>({x,n:norm(x.name)})).filter(o=>(!cat||foodCategory(o.x.name)===cat)&&(!terms.length||terms.every(t=>o.n.includes(t)))).sort((a,b)=>{let ae=q&&a.n.startsWith(q)?0:1,be=q&&b.n.startsWith(q)?0:1;return ae-be||a.n.localeCompare(b.n)}).slice(0,25).map(o=>o.x);if(!q&&!cat){el.innerHTML='';return}el.innerHTML=hits.length?hits.map(x=>`<button class='foodpick' onclick='selectFood(${x.id})'><b>${x.name}</b><small>${x.cal} kcal / ${x.base} g${x.custom?' · Meu alimento':''}</small></button>`).join(''):`<div class='empty'>Alimento não encontrado. Você pode cadastrá-lo abaixo.</div>`};
const MEASURES=[
 {test:/arroz|farofa|cuscuz|pure|purê|macarrao|macarrão|carne moida|carne moída|legume|salada/i,opts:[['colher','Colher de sopa',25],['xicara','Xícara',160],['porcao','Porção média',100]]},
 {test:/feijao|feijão|sopa|caldo/i,opts:[['concha','Concha média',100],['colher','Colher de sopa',20],['xicara','Xícara',170]]},
 {test:/ovo/i,opts:[['unidade','Unidade',50],['porcao','Porção de 2 unidades',100]]},
 {test:/pao frances|pão francês/i,opts:[['unidade','Unidade',50],['meia','Meia unidade',25]]},
 {test:/pao de forma|pão de forma|queijo|presunto|peito de peru/i,opts:[['fatia','Fatia',25],['porcao','Porção',50]]},
 {test:/banana/i,opts:[['unidade','Unidade média',90],['porcao','Porção',100]]},
 {test:/maca|maçã|laranja|pera|pêra/i,opts:[['unidade','Unidade média',130],['porcao','Porção',100]]},
 {test:/tapioca/i,opts:[['unidade','Unidade média',100],['colher','Colher de goma',20]]},
 {test:/frango|carne bovina|bife|peixe|tilapia|tilápia|salmao|salmão|porco|suino|suíno/i,opts:[['bife','Bife/filé médio',100],['porcao','Porção média',120]]},
 {test:/leite|suco|cafe|café|refrigerante|agua de coco|água de coco/i,opts:[['copo','Copo',200],['xicara','Xícara',150]]}
];
function measureOptions(){if(!selected)return[];let hit=MEASURES.find(m=>m.test.test(selected.name));return hit?hit.opts:[]}
function gramsFromInput(){let q=+(document.getElementById('qty')?.value||0),m=document.getElementById('measure')?.value||'g';if(m==='g')return q;let opt=measureOptions().find(o=>o[0]===m);return opt?q*opt[2]:q}
function amountText(){let q=+(document.getElementById('qty')?.value||0),m=document.getElementById('measure')?.value||'g';if(m==='g')return `${q} g`;let opt=measureOptions().find(o=>o[0]===m);return `${q} ${opt?opt[1].toLowerCase():m} (~${Math.round(gramsFromInput())} g)`}
window.selectFood=id=>{selected=allFoods().find(x=>x.id===id);document.getElementById('selectedName').textContent=selected.name;document.getElementById('calcBox').style.display='block';document.getElementById('foodResults').innerHTML='';document.getElementById('foodSearch').value=selected.name;let fb=document.getElementById('favBtn');if(fb)fb.textContent=data.favorites.includes(selected.name)?'★ Favorito':'☆ Favoritar';let s=document.getElementById('measure');s.innerHTML=`<option value='g'>Gramas (g/ml)</option>`+measureOptions().map(o=>`<option value='${o[0]}'>${o[1]} (~${o[2]} g)</option>`).join('');changeMeasure()};
window.changeMeasure=()=>{let m=document.getElementById('measure').value,q=document.getElementById('qty'),lab=document.getElementById('qtyLabel'),hint=document.getElementById('measureHint');if(m==='g'){lab.textContent='Quantidade (g/ml)';q.value=100;hint.textContent='Use o peso aproximado da porção.'}else{let opt=measureOptions().find(o=>o[0]===m);lab.textContent='Quantidade de porções';q.value=1;hint.textContent=opt?`Cada ${opt[1].toLowerCase()} equivale aproximadamente a ${opt[2]} g.`:''}previewFood()};
window.previewFood=()=>{if(!selected)return;let g=gramsFromInput(),r=g/selected.base;document.getElementById('pcal').textContent=Math.round(selected.cal*r);document.getElementById('pp').textContent=(selected.protein*r).toFixed(1);document.getElementById('pc').textContent=(selected.carbs*r).toFixed(1);document.getElementById('pf').textContent=(selected.fat*r).toFixed(1)};
window.confirmFood=()=>{if(!selected)return;let g=gramsFromInput();if(g<=0)return;let r=g/selected.base;data.foods.push({id:Date.now(),date:document.getElementById('foodDate')?.value||selectedDate,meal:document.getElementById('meal').value,name:selected.name,amount:amountText(),cal:Math.round(selected.cal*r),protein:+(selected.protein*r).toFixed(1),carbs:+(selected.carbs*r).toFixed(1),fat:+(selected.fat*r).toFixed(1)});save();selected=null;page='diary';render()};
window.showManual=()=>document.getElementById('manual').style.display='block';window.addManual=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target)),date=document.getElementById('foodDate')?.value||selectedDate;let custom={name:o.name,barcode:o.barcode||'',base:parseFloat(o.amount)||100,cal:+o.cal||0,protein:+o.protein||0,carbs:+o.carbs||0,fat:+o.fat||0};if(!data.customFoods.some(x=>norm(x.name)===norm(custom.name)&&x.barcode===custom.barcode))data.customFoods.push(custom);data.foods.push({id:Date.now(),date,meal:o.meal,name:o.name,amount:o.amount,cal:+o.cal||0,protein:+o.protein||0,carbs:+o.carbs||0,fat:+o.fat||0});save();page='diary';render()};
function streak(){let dates=[...new Set(data.foods.map(x=>x.date).filter(Boolean))],n=0,d=new Date();for(;;){let iso=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);if(dates.includes(iso)){n++;d.setDate(d.getDate()-1)}else break}return n}
window.copyYesterday=()=>{let d=new Date(selectedDate+'T12:00:00');d.setDate(d.getDate()-1);let prev=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10),items=dayFoods(prev);if(!items.length)return alert('O dia anterior não possui alimentos registrados.');if(!confirm(`Copiar ${items.length} item(ns) de ${brDate(prev)} para ${brDate(selectedDate)}?`))return;items.forEach((x,i)=>data.foods.push({...x,id:Date.now()+i,date:selectedDate}));save();render()};
window.editFood=id=>{let x=data.foods.find(f=>f.id===id);if(!x)return;let amount=prompt('Quantidade/porção:',x.amount||''),cal=prompt('Calorias:',x.cal),protein=prompt('Proteína (g):',x.protein||0),carbs=prompt('Carboidratos (g):',x.carbs||0),fat=prompt('Gorduras (g):',x.fat||0);if(cal===null)return;x.amount=amount??x.amount;x.cal=+cal||0;x.protein=+protein||0;x.carbs=+carbs||0;x.fat=+fat||0;save();render()};
window.showEditProfile=()=>document.getElementById('editProfile').style.display='block';
window.editProfile=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));Object.assign(data.profile,o);save();render()};
window.addMeasurement=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));o.date=isoToday();data.measurements.push(o);save();render()};
window.addProgressPhoto=e=>{let f=e.target.files?.[0];if(!f)return;let r=new FileReader();r.onload=()=>{let im=new Image();im.onload=async()=>{let max=640,s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);let photo={id:'p'+Date.now(),date:isoToday(),data:c.toDataURL('image/jpeg',.65)};try{await photoStoreAdd(photo);render()}catch(_){alert('Sem espaço suficiente para salvar a foto. Exporte um backup e remova fotos antigas.')}};im.src=r.result};r.readAsDataURL(f)};
window.deleteCustomFood=i=>{let x=data.customFoods[i];if(!x)return;if(confirm(`Excluir ${x.name} dos seus alimentos?`)){data.customFoods.splice(i,1);save();render()}};
window.findBarcode=async code=>{code=(code||'').trim();let st=document.getElementById('barcodeStatus');if(!code){if(st)st.textContent='';return}let x=data.customFoods.find(f=>f.barcode===code);if(x){if(st)st.textContent=`Encontrado: ${x.name}`;let food=allFoods().find(f=>f.custom&&f.barcode===code);if(food)selectFood(food.id);return}let mb=document.getElementById('manualBarcode');if(mb)mb.value=code;if(code.length<8)return;if(st)st.textContent='Buscando produto na Open Food Facts…';let found=await lookupOpenFoodFacts(code);if(found){fillManualForm(found,code);if(st)st.textContent=`Encontrado: ${found.name}. Confira os dados abaixo e toque em Adicionar.`}else{if(st)st.textContent='Produto não encontrado (ou sem internet). Preencha os dados do rótulo abaixo.';showManual()}};
window.scanBarcode=async()=>{let st=document.getElementById('barcodeStatus');if(!('BarcodeDetector'in window)){st.textContent='A leitura automática não está disponível neste navegador. Digite o número do código abaixo.';return}try{let input=document.createElement('input');input.type='file';input.accept='image/*';input.capture='environment';input.onchange=async()=>{let f=input.files?.[0];if(!f)return;let bmp=await createImageBitmap(f),det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});let codes=await det.detect(bmp);if(codes[0]){document.getElementById('barcodeManual').value=codes[0].rawValue;findBarcode(codes[0].rawValue)}else st.textContent='Não consegui ler o código. Tente novamente ou digite o número.'};input.click()}catch(_){st.textContent='Não foi possível abrir o leitor. Digite o código manualmente.'}};
window.toggleSelectedFavorite=()=>{if(!selected)return;toggleFavoriteName(selected.name);let fb=document.getElementById('favBtn');if(fb)fb.textContent=data.favorites.includes(selected.name)?'★ Favorito':'☆ Favoritar'};
window.toggleFavoriteName=name=>{data.favorites=data.favorites.includes(name)?data.favorites.filter(x=>x!==name):[...data.favorites,name];save();if(page==='diary')render()};
window.saveCurrentMeal=()=>{let type=document.getElementById('saveMealType').value,name=document.getElementById('saveMealName').value.trim(),items=dayFoods().filter(x=>x.meal===type);if(!name)return alert('Digite um nome para a refeição.');if(!items.length)return alert('Não há alimentos nessa refeição na data selecionada.');data.savedMeals.push({name,meal:type,items:items.map(({id,date,...x})=>x)});save();render()};
window.deleteSavedMeal=i=>{data.savedMeals.splice(i,1);save();render()};
window.useSavedMeal=i=>{let m=data.savedMeals[i],date=document.getElementById('foodDate')?.value||selectedDate;if(!m)return;m.items.forEach((x,j)=>data.foods.push({...x,id:Date.now()+j,date}));save();page='diary';render()};
window.exportBackup=async()=>{let photos=await photoStoreAll().catch(()=>getPhotos());let exportData={...data,progressPhotos:photos};let blob=new Blob([JSON.stringify({app:'CalFit',version:9,exportedAt:new Date().toISOString(),data:exportData},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`calfit-backup-${isoToday()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);data.lastBackupAt=new Date().toISOString();save();render()};
window.importBackup=e=>{let f=e.target.files?.[0];if(!f)return;let r=new FileReader();r.onload=async()=>{try{let o=JSON.parse(r.result),d=o.data||o;if(!d.profile||!Array.isArray(d.foods)||!Array.isArray(d.weights))throw 0;if(!confirm('Restaurar este backup? Os dados atuais serão substituídos.'))return;let photos=Array.isArray(d.progressPhotos)?d.progressPhotos:[];data=d;data.favorites=data.favorites||[];data.savedMeals=data.savedMeals||[];data.customFoods=data.customFoods||[];data.measurements=data.measurements||[];data.water=data.water||{};data.lastBackupAt=data.lastBackupAt||o.exportedAt||null;data.mealReminder=!!data.mealReminder;data.foods.forEach(x=>{if(!x.date)x.date=isoToday()});await photoStoreReplaceAll(photos).catch(()=>{data.progressPhotos=photos});if(photoCache!==null)data.progressPhotos=[];save();selectedDate=isoToday();page='home';render();alert('Backup restaurado com sucesso.')}catch(_){alert('Arquivo de backup inválido.')}};r.readAsText(f)};
window.go=p=>{page=p;selected=null;render()};window.signup=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));o.startWeight=o.weight;o.proteinTarget=Math.round((+o.weight||70)*1.6);data.profile=o;data.weights=[{date:new Date().toLocaleDateString('pt-BR'),weight:o.weight}];save();render()};window.delFood=id=>{data.foods=data.foods.filter(x=>x.id!==id);save();render()};window.addWeight=e=>{e.preventDefault();let w=e.target.weight.value;data.weights.push({date:new Date().toLocaleDateString('pt-BR'),weight:w});data.profile.weight=w;save();render()};window.resetProfile=()=>{if(confirm('Deseja apagar o perfil e começar novamente?')){data={profile:null,foods:[],weights:[],favorites:[],savedMeals:[],customFoods:[],measurements:[],progressPhotos:[],water:{},lastBackupAt:null,mealReminder:false,reminderDismissed:null,repeatedMeals:{}};try{localStorage.removeItem('calfit_gemini_key')}catch(_){};save();render()}};function render(){document.getElementById('app').innerHTML=!data.profile?register():({home,diary,add,evolution,profile}[page]||home)()}render();

/* ===== CalFit V8 =====
   Fotos em IndexedDB, água, lembretes no app, backup semanal e
   código de barras via Open Food Facts. Dados V7 são migrados sem perda. */

// ---- Fotos de evolução (IndexedDB, separado do localStorage) ----
let photoCache=null; // null = ainda carregando; usa data.progressPhotos enquanto isso
function getPhotos(){return photoCache!==null?photoCache:(data.progressPhotos||[])}
function photoDbOpen(){
  return new Promise((resolve,reject)=>{
    if(!('indexedDB' in window))return reject(new Error('sem IndexedDB'));
    let req=indexedDB.open('calfit-photos',1);
    req.onupgradeneeded=()=>{req.result.createObjectStore('photos',{keyPath:'id'})};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
async function photoStoreAll(){
  let db=await photoDbOpen();
  return new Promise((resolve,reject)=>{
    let req=db.transaction('photos').objectStore('photos').getAll();
    req.onsuccess=()=>resolve((req.result||[]).sort((a,b)=>(a.date||'').localeCompare(b.date||'')||String(a.id).localeCompare(String(b.id))));
    req.onerror=()=>reject(req.error);
  });
}
async function photoStorePutAll(photos){
  let db=await photoDbOpen();
  return new Promise((resolve,reject)=>{
    let tx=db.transaction('photos','readwrite'),store=tx.objectStore('photos');
    photos.forEach(p=>store.put(p));
    tx.oncomplete=()=>resolve();
    tx.onerror=()=>reject(tx.error);
  });
}
async function photoStorePrune(keepIds){
  let all=await photoStoreAll(),extra=all.filter(p=>!keepIds.includes(p.id));
  if(!extra.length)return;
  let db=await photoDbOpen();
  return new Promise((resolve,reject)=>{
    let tx=db.transaction('photos','readwrite'),store=tx.objectStore('photos');
    extra.forEach(p=>store.delete(p.id));
    tx.oncomplete=()=>resolve();
    tx.onerror=()=>reject(tx.error);
  });
}
async function photoStoreAdd(photo){
  if(photoCache===null){ // IndexedDB indisponível: comportamento V7
    data.progressPhotos.push(photo);
    if(data.progressPhotos.length>20)data.progressPhotos=data.progressPhotos.slice(-20);
    save();return;
  }
  await photoStorePutAll([photo]);
  photoCache=[...photoCache,photo].slice(-20);
  await photoStorePrune(photoCache.map(p=>p.id));
}
async function photoStoreReplaceAll(photos){
  let normalized=photos.slice(-20).map((p,i)=>({id:p.id||('p-import-'+i+'-'+(p.date||'')),date:p.date||isoToday(),data:p.data}));
  await photoStorePutAll(normalized);
  await photoStorePrune(normalized.map(p=>p.id));
  photoCache=normalized;
}
window.deleteProgressPhoto=async id=>{
  if(!confirm('Excluir esta foto de evolução?'))return;
  if(photoCache===null){data.progressPhotos=data.progressPhotos.filter(p=>p.id!==id);save();render();return}
  await photoStorePrune(photoCache.filter(p=>p.id!==id).map(p=>p.id)).catch(()=>{});
  photoCache=photoCache.filter(p=>p.id!==id);
  render();
};
(async function initPhotos(){
  try{
    let stored=await photoStoreAll();
    let legacy=(data.progressPhotos||[]).map((p,i)=>({id:p.id||('p-v7-'+i+'-'+(p.date||'')),date:p.date||isoToday(),data:p.data}));
    let known=new Set(stored.map(p=>p.id));
    let toMigrate=legacy.filter(p=>!known.has(p.id));
    if(toMigrate.length)await photoStorePutAll(toMigrate);
    photoCache=[...stored,...toMigrate].sort((a,b)=>(a.date||'').localeCompare(b.date||'')).slice(-20);
    await photoStorePrune(photoCache.map(p=>p.id));
    if(data.progressPhotos&&data.progressPhotos.length){data.progressPhotos=[];save()} // libera o localStorage após migrar
    if(page==='profile')render();
  }catch(_){photoCache=null/* mantém fotos no localStorage, como na V7 */}
})();

// ---- Água ----
function waterToday(){return +((data.water||{})[isoToday()]||0)}
function waterCard(){
  let goal=+(data.profile.waterGoal||2000),ml=waterToday(),pct=goal?Math.min(100,Math.round(ml/goal*100)):0;
  return `<div class='card'><h3>💧 Água de hoje</h3><div class='meal'><span>${ml} ml de ${goal} ml</span><b>${pct}%</b></div><div class='progress'><div class='bar' style='width:${pct}%'></div></div><div class='food-actions' style='margin-top:12px'><button class='secondary' onclick='addWater(200)'>+200 ml</button><button class='secondary' onclick='addWater(300)'>+300 ml</button><button class='secondary' onclick='addWater(500)'>+500 ml</button><button class='secondary' onclick='addWater(-200)'>−200 ml</button></div></div>`;
}
window.addWater=ml=>{
  data.water=data.water||{};
  data.water[isoToday()]=Math.max(0,waterToday()+ml);
  save();render();
};

// ---- Lembretes dentro do app (backup semanal + refeição) ----
function backupDue(){
  if(!data.foods.length)return false;
  if(!data.lastBackupAt)return true;
  return (Date.now()-new Date(data.lastBackupAt).getTime())>7*24*60*60*1000;
}
function mealReminderText(){
  if(!data.mealReminder||data.reminderDismissed===isoToday())return '';
  let hour=new Date().getHours(),today=dayFoods(isoToday());
  if(hour>=19&&!today.some(x=>x.meal==='Jantar'))return 'Ainda não registrou o jantar de hoje.';
  if(hour>=13&&hour<19&&!today.some(x=>x.meal==='Almoço'))return 'Ainda não registrou o almoço de hoje.';
  return '';
}
function homeBanners(){
  let out='';
  if(backupDue())out+=`<div class='card'><h3>💾 Hora do backup</h3><p class='muted'>Seus dados ficam só neste aparelho. Exporte um backup para não perder seu histórico.</p><button onclick='exportBackup()'>Exportar backup agora</button></div>`;
  let meal=mealReminderText();
  if(meal)out+=`<div class='card'><h3>🔔 Lembrete</h3><p class='muted'>${meal}</p><div class='food-actions'><button onclick="go('add')">Registrar</button><button class='secondary' onclick='dismissMealReminder()'>Agora não</button></div></div>`;
  return out;
}
window.dismissMealReminder=()=>{data.reminderDismissed=isoToday();save();render()};
window.toggleMealReminder=on=>{data.mealReminder=!!on;save();render()};

// ---- Código de barras: Open Food Facts (só o código é enviado) ----
async function lookupOpenFoodFacts(code){
  try{
    let url='https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(code)+'.json?fields=product_name,brands,nutriments';
    let res=await fetch(url,{headers:{'Accept':'application/json'}});
    if(!res.ok)return null;
    let json=await res.json();
    if(json.status!==1||!json.product)return null;
    let p=json.product,n=p.nutriments||{};
    let name=[p.product_name,p.brands].filter(Boolean).join(' — ').trim();
    if(!name)return null;
    let num=v=>{let x=parseFloat(v);return isNaN(x)?0:Math.round(x*10)/10};
    return {name,cal:num(n['energy-kcal_100g']),protein:num(n['proteins_100g']),carbs:num(n['carbohydrates_100g']),fat:num(n['fat_100g'])};
  }catch(_){return null}
}
function fillManualForm(found,code){
  showManual();
  let form=document.querySelector('#manual form');if(!form)return;
  let set=(name,value)=>{let el=form.querySelector(`[name='${name}']`);if(el)el.value=value};
  set('name',found.name);set('barcode',code);set('amount','100 g');
  set('cal',found.cal);set('protein',found.protein);set('carbs',found.carbs);set('fat',found.fat);
}

if('serviceWorker' in navigator){
 let refreshing=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!refreshing){refreshing=true;location.reload()}});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
   reg.update();
   setInterval(()=>reg.update(),60*60*1000);
 }).catch(()=>{});
}

/* ===== CalFit V9 =====
   Busca com sinônimos, repetir refeição de ontem, gráfico de peso com
   tendência/previsão, foto do prato por IA (chave do próprio usuário) e
   subconjunto da TACO (NEPA/UNICAMP). Dados V7/V8 preservados. */

data.repeatedMeals=data.repeatedMeals||{};

// ---- Subconjunto TACO (valores por 100 g) ----
// Fonte: NEPA-UNICAMP. Tabela Brasileira de Composição de Alimentos,
// 4ª ed. rev. e ampl., Campinas: NEPA-UNICAMP, 2011. Reprodução permitida
// com citação da fonte. Dados estruturados via raulfdm/taco-api (MIT).
const TACO_DB=[["Arroz tipo 1 cozido",100,128,2.5,28.1,0.2],["Arroz tipo 2 cozido",100,130,2.6,28.2,0.4],["Biscoito doce recheado com chocolate",100,472,6.4,70.5,19.6],["Biscoito doce recheado com morango",100,471,5.7,71,19.6],["Biscoito doce wafer recheado de chocolate",100,502,5.6,67.5,24.7],["Biscoito doce wafer recheado de morango",100,513,4.5,67.4,26.4],["Bolo pronto aipim",100,324,4.4,47.9,12.7],["Bolo pronto chocolate",100,410,6.2,54.7,18.5],["Bolo pronto coco",100,333,5.7,52.3,11.3],["Bolo pronto milho",100,311,4.8,45.1,12.4],["Cereais milho flocos com sal",100,370,7.3,80.8,1.6],["Cereais milho flocos sem sal",100,363,6.9,80.4,1.2],["Cereais mingau milho infantil",100,394,6.4,87.3,1.1],["Cereal matinal milho",100,365,7.2,83.8,1],["Cereal matinal milho açúcar",100,377,4.7,88.8,0.7],["Curau milho verde",100,78,2.4,13.9,1.6],["Lasanha massa fresca cozida",100,164,5.8,32.5,1.2],["Macarrão instantâneo",100,436,8.8,62.4,17.2],["Milho verde enlatado drenado",100,98,3.2,17.1,2.4],["Pão aveia forma",100,343,12.4,59.6,5.7],["Pão de soja",100,309,11.3,56.5,3.6],["Pão glúten forma",100,253,12,44.1,2.7],["Pão milho forma",100,292,8.3,56.4,3.1],["Pão trigo forma integral",100,253,9.4,49.9,3.7],["Pão trigo sovado",100,311,8.4,61.5,2.8],["Pastel massa frita",100,570,6,49.3,40.9],["Polenta pré-cozida",100,103,2.3,23.3,0.3],["Abobrinha italiana cozida",100,15,1.1,3,0.2],["Abobrinha italiana refogada",100,24,1.1,4.2,0.8],["Almeirão refogado",100,65,1.7,5.7,4.8],["Batata baroa cozida",100,80,0.9,18.9,0.2],["Batata inglesa sauté",100,68,1.3,14.1,0.9],["Berinjela cozida",100,19,0.7,4.5,0.1],["Biscoito polvilho doce",100,438,1.3,80.5,12.2],["Catalonha refogada",100,63,2,4.8,4.8],["Coentro folhas desidratadas",100,309,20.9,48,10.4],["Couve-flor cozida",100,19,1.2,3.9,0.3],["Espinafre Nova Zelândia refogado",100,67,2.7,4.2,5.4],["Fécula de mandioca",100,331,0.5,81.1,0.3],["Mandioca farofa temperada",100,406,2.1,80.3,9.1],["Nhoque batata cozido",100,181,5.9,36.8,1.9],["Palmito juçara em conserva",100,23,1.8,4.3,0.4],["Palmito pupunha em conserva",100,29,2.5,5.5,0.5],["Polvilho doce",100,351,0.4,86.8,0],["Repolho roxo refogado",100,42,1.8,7.6,1.2],["Seleta de legumes enlatada",100,57,3.4,12.7,0.4],["Tomate extrato",100,61,2.4,15,0.2],["Tomate molho industrializado",100,38,1.4,7.7,0.9],["Tomate purê",100,28,1.4,6.9,0],["Tomate salada",100,21,0.8,5.1,0],["Abacaxi polpa congelada",100,31,0.5,7.8,0.1],["Açaí polpa congelada",100,58,0.8,6.2,3.9],["Acerola polpa congelada",100,22,0.6,5.5,0],["Ameixa calda enlatada",100,183,0.4,46.9,0],["Ameixa em calda enlatada drenada",100,177,1,47.7,0.3],["Banana doce em barra",100,280,2.2,75.7,0.1],["Cajá polpa congelada",100,26,0.6,6.4,0.2],["Caju polpa congelada",100,37,0.5,9.4,0.2],["Cupuaçu polpa congelada",100,49,0.8,11.4,0.6],["Figo enlatado em calda",100,184,0.6,50.3,0.2],["Goiaba doce em pasta",100,269,0.6,74.1,0],["Goiaba doce cascão",100,286,0.4,78.7,0.1],["Graviola polpa congelada",100,38,0.6,9.8,0.1],["Laranja baía suco",100,37,0.7,8.7,0],["Laranja da terra suco",100,41,0.7,9.6,0.1],["Laranja lima suco",100,39,0.7,9.2,0.1],["Laranja pêra suco",100,33,0.7,7.6,0.1],["Laranja valência suco",100,36,0.5,8.6,0.1],["Limão cravo suco",100,14,0.3,5.2,0],["Limão galego suco",100,22,0.6,7.3,0.1],["Mamão doce em calda drenado",100,196,0.2,54,0.1],["Mamão verde doce em calda drenado",100,209,0.3,57.6,0.1],["Manga polpa congelada",100,48,0.4,12.5,0.2],["Maracujá polpa congelada",100,39,0.8,9.6,0.2],["Pêssego enlatado em calda",100,63,0.7,16.9,0],["Pitanga polpa congelada",100,19,0.3,4.8,0.1],["Tangerina Poncã suco",100,36,0.5,8.8,0],["Umbu polpa congelada",100,34,0.5,8.8,0.1],["Manteiga com sal",100,726,0.4,0.1,82.4],["Manteiga sem sal",100,758,0.4,0,86],["Margarina com óleo hidrogenado com sal (65% de lipídeos)",100,596,0,0,67.4],["Margarina com óleo hidrogenado sem sal (80% de lipídeos)",100,723,0,0,81.7],["Margarina com óleo interesterificado com sal (65%de lipídeos)",100,594,0,0,67.2],["Margarina com óleo interesterificado sem sal (65% de lipídeos)",100,593,0,0,67.1],["Abadejo filé congelado assado",100,112,23.5,0,1.2],["Abadejo filé congelado cozido",100,91,19.3,0,0.9],["Abadejo filé congelado grelhado",100,130,27.6,0,1.3],["Atum conserva em óleo",100,166,26.2,0,6],["Bacalhau salgado refogado",100,140,24,1.2,3.6],["Cação posta cozida",100,116,25.6,0,0.7],["Caranguejo cozido",100,83,18.5,0,0.4],["Corimbatá assado",100,261,19.9,0,19.6],["Corimbatá cozido",100,239,20.1,0,16.9],["Corvina grande assada",100,147,26.8,0,3.6],["Corvina grande cozida",100,100,23.4,0,2.6],["Dourada de água doce fresca",100,131,18.8,0,5.6],["Lambari congelado frito",100,327,28.4,0,22.8],["Manjuba frita",100,349,30.1,0,24.5],["Merluza filé assado",100,122,26.6,0,0.9],["Merluza filé frito",100,192,26.9,0,8.5],["Pescada branca frita",100,223,27.4,0,11.8],["Pescada filé frito",100,154,28.6,0,3.6],["Pescada filé molho escabeche",100,142,11.8,5,8],["Pintado assado",100,192,36.5,0,4],["Pintado grelhado",100,152,30.8,0,2.3],["Sardinha conserva em óleo",100,285,15.9,0,24],["Apresuntado",100,129,13.5,2.9,6.7],["Caldo de carne tablete",100,241,7.8,15.1,16.6],["Caldo de galinha tablete",100,251,6.3,10.6,20.4],["Carne bovina almôndegas fritas",100,272,18.2,14.3,15.8],["Carne bovina bucho cozido",100,133,21.6,0,4.5],["Carne bovina charque cozido",100,263,36.4,0,11.9],["Carne bovina contra-filé à milanesa",100,352,20.6,12.2,24],["Carne bovina contra-filé de costela grelhado",100,275,29.9,0,16.3],["Carne bovina contra-filé com gordura grelhado",100,278,32.4,0,15.5],["Carne bovina contra-filé sem gordura grelhado",100,194,35.9,0,4.5],["Carne bovina coxão duro sem gordura cozido",100,217,31.9,0,8.9],["Carne bovina cupim assado",100,330,28.6,0,23],["Carne bovina fígado grelhado",100,225,29.9,4.2,9],["Carne bovina filé mingnon sem gordura grelhado",100,220,32.8,0,8.8],["Carne bovina flanco sem gordura cozido",100,196,29.4,0,7.8],["Carne bovina lagarto cozido",100,222,32.9,0,9.1],["Carne bovina miolo de alcatra sem gordura grelhado",100,241,31.9,0,11.6],["Carne bovina músculo sem gordura cozido",100,194,31.2,0,6.7],["Carne bovina peito sem gordura cozido",100,338,22.2,0,27],["Croquete de carne frito",100,347,16.9,18.1,22.7],["Frango caipira inteiro com pele cozido",100,243,23.9,0,15.6],["Frango coração grelhado",100,207,22.4,0.6,12.1],["Frango peito com pele assado",100,212,33.4,0,7.6],["Frango peito sem pele grelhado",100,159,32,0,2.5],["Hambúrguer bovino frito",100,258,20,6.3,17],["Lingüiça frango frita",100,245,18.3,0,18.5],["Lingüiça frango grelhada",100,244,18.2,0,18.4],["Lingüiça porco frita",100,280,20.5,0,21.3],["Lingüiça porco grelhada",100,296,23.2,0,21.9],["Mortadela",100,269,12,5.8,21.6],["Peru congelado assado",100,163,26.2,0,5.7],["Porco bisteca frita",100,311,33.7,0,18.5],["Porco bisteca grelhada",100,280,28.9,0,17.4],["Porco costela assada",100,402,30.2,0,30.3],["Porco lombo assado",100,210,35.7,0,6.4],["Porco pernil assado",100,262,32.1,0,13.9],["Presunto com capa de gordura",100,128,14.4,1.4,6.8],["Presunto sem capa de gordura",100,94,14.3,2.1,2.7],["Salame",100,398,25.8,2.9,30.6],["Toucinho frito",100,697,27.3,0,64.3],["Bebida láctea pêssego",100,55,2.1,7.6,1.9],["Creme de Leite",100,221,1.5,4.5,22.5],["Iogurte sabor morango",100,70,2.7,9.7,2.3],["Iogurte sabor pêssego",100,68,2.5,9.4,2.3],["Leite condensado",100,313,7.7,57,6.7],["Leite de cabra",100,66,3.1,5.2,3.8],["Leite de vaca achocolatado",100,83,2.1,14.2,2.2],["Leite fermentado",100,70,1.9,15.7,0.1],["Queijo minas meia cura",100,321,21.2,3.6,24.6],["Queijo mozarela",100,330,22.6,3,25.2],["Queijo parmesão",100,453,35.6,1.7,33.5],["Queijo pasteurizado",100,303,9.4,5.7,27.4],["Queijo petit suisse morango",100,121,5.8,18.5,2.8],["Queijo ricota",100,140,12.6,3.8,8.1],["Bebida isotônica sabores variados",100,26,0,6.4,0],["Café infusão 10%",100,9,0.7,1.5,0.1],["Cana caldo de",100,65,0,18.2,0],["Cerveja pilsen 2",100,41,0.6,3.3,0],["Chá erva-doce infusão 5%",100,1,0,0.4,0],["Chá mate infusão 5%",100,3,0,0.6,0.1],["Chá preto infusão 5%",100,2,0,0.6,0],["Refrigerante tipo água tônica",100,31,0,8,0],["Refrigerante tipo cola",100,34,0,8.7,0],["Refrigerante tipo guaraná",100,39,0,10,0],["Refrigerante tipo laranja",100,46,0,11.8,0],["Refrigerante tipo limão",100,40,0,10.3,0],["Omelete de queijo",100,268,15.6,0.4,22],["Ovo de galinha clara cozida/10minutos",100,59,13.4,0,0.1],["Ovo de galinha gema cozida/10minutos",100,353,15.9,1.6,30.8],["Açúcar cristal",100,387,0.3,99.6,0],["Açúcar mascavo",100,369,0.8,94.5,0.1],["Açúcar refinado",100,387,0.3,99.5,0],["Chocolate ao leite",100,540,7.2,59.6,30.3],["Chocolate ao leite com castanha do Pará",100,559,7.4,55.4,34.2],["Chocolate ao leite dietético",100,557,6.9,56.3,33.8],["Chocolate meio amargo",100,475,4.9,62.4,29.9],["Cocada branca",100,449,1.1,81.4,13.6],["Doce de abóbora cremoso",100,199,0.9,54.6,0.2],["Doce de leite cremoso",100,306,5.5,59.5,6],["Geléia mocotó natural",100,106,2.1,24.2,0.1],["Glicose de milho",100,292,0,79.4,0],["Maria mole",100,301,3.8,73.6,0.2],["Maria mole coco queimado",100,307,3.9,75.1,0.1],["Marmelada",100,257,0.4,70.8,0.1],["Mel de abelha",100,309,0,84,0],["Melado",100,297,0,76.6,0],["Quindim",100,411,4.7,46.3,24.4],["Rapadura",100,352,1,90.8,0.1],["Fermento biológico levedura tablete",100,90,17,7.7,1.5],["Shoyu",100,61,3.3,11.6,0.3],["Tempero a base de sal",100,21,2.7,2.1,0.3],["Azeitona preta conserva",100,194,1.2,5.5,20.3],["Azeitona verde conserva",100,137,0.9,4.1,14.2],["Chantilly spray com gordura vegetal",100,315,0.5,16.9,27.3],["Leite de coco",100,166,1,2.2,18.4],["Maionese tradicional com ovos",100,302,0.6,7.9,30.5],["Barreado",100,165,18.3,0.2,9.5],["Bife à cavalo com contra filé",100,291,23.7,0,21.1],["Bolinho de arroz",100,274,8,41.7,8.3],["Camarão à baiana",100,101,7.9,3.2,6],["Charuto de repolho",100,78,6.8,10.1,1.1],["Cuscuz paulista",100,142,2.6,22.5,4.6],["Cuxá molho",100,80,5.6,5.7,3.6],["Dobradinha",100,125,19.8,0,4.4],["Estrogonofe de carne",100,173,15,3,10.8],["Estrogonofe de frango",100,157,17.6,2.6,8],["Frango com açafrão",100,113,9.7,4.1,6.2],["Macarrão molho bolognesa",100,120,4.9,22.5,0.9],["Maniçoba",100,134,10,3.4,8.7],["Quibebe",100,86,8.6,6.6,2.7],["Salada de legumes cozida no vapor",100,35,2,7.1,0.3],["Salpicão de frango",100,148,13.9,4.6,7.8],["Sarapatel",100,123,18.5,1.1,4.4],["Tabule",100,57,2,10.6,1.2],["Tacacá",100,47,7,3.4,0.4],["Tapioca com manteiga",100,348,0.1,63.6,10.9],["Tucupi com pimenta-de-cheiro",100,27,2.1,4.7,0.3],["Vaca atolada",100,145,5.1,10.1,9.3],["Virado à paulista",100,307,10.2,14.1,25.6],["Yakisoba",100,113,7.5,18.3,2.6],["Ervilha em vagem",100,88,7.5,14.2,0.5],["Ervilha enlatada drenada",100,74,4.6,13.4,0.4],["Feijão jalo cozido",100,93,6.1,16.5,0.5],["Feijão rajado cozido",100,85,5.5,15.3,0.4],["Feijão rosinha cozido",100,68,4.5,11.8,0.5],["Feijão roxo cozido",100,77,5.7,12.9,0.5],["Lentilha cozida",100,93,6.3,16.3,0.5],["Paçoca amendoim",100,487,16,52.4,26.1],["Pé-de-moleque amendoim",100,503,13.2,54.7,28],["Soja extrato solúvel natural fluido",100,39,2.4,4.3,1.6],["Soja queijo (tofu)",100,64,6.6,2.1,4],["Tremoço em conserva",100,121,11.1,12.4,3.8],["Amêndoa torrada salgada",100,581,18.6,29.5,47.3],["Gergelim semente",100,584,21.2,21.6,50.4],["Linhaça semente",100,495,14.1,43.3,32.3],["Pinhão cozido",100,174,3,43.9,0.7],["Pupunha cozida",100,219,2.5,29.6,12.8]].map((x,i)=>({id:1000+i,name:x[0],base:x[1],cal:x[2],protein:x[3],carbs:x[4],fat:x[5],taco:true}));

// ---- Busca com sinônimos, sem acento, ordem livre ----
// Favoritos primeiro, depois alimentos pessoais, depois o banco.
const SYNONYMS={
  frango:['galinha'],galinha:['frango'],carne:['bife','patinho','acem','alcatra'],
  bife:['carne'],ovo:['ovos','omelete'],ovos:['ovo'],queijo:['mozarela','mussarela','minas','parmesao','ricota'],
  mussarela:['mozarela','queijo'],mozarela:['mussarela','queijo'],
  macarrao:['massa','espaguete','lasanha','nhoque'],massa:['macarrao'],
  mandioca:['aipim','macaxeira'],aipim:['mandioca','macaxeira'],macaxeira:['mandioca','aipim'],
  abobora:['jerimum','quibebe'],jerimum:['abobora'],mamao:['papaia'],papaia:['mamao'],
  refrigerante:['refri','cola','guarana'],refri:['refrigerante'],
  peixe:['tilapia','sardinha','atum','merluza','pescada','corvina','bacalhau'],
  margarina:['manteiga'],manteiga:['margarina'],tapioca:['beiju'],beiju:['tapioca'],
  cuscuz:['cuscus'],cuscus:['cuscuz'],hamburguer:['burger'],burger:['hamburguer'],
  bolo:['torta'],torta:['bolo'],sopa:['caldo'],caldo:['sopa'],
  linguica:['calabresa'],calabresa:['linguica'],bacon:['toucinho'],toucinho:['bacon'],
  farinha:['farofa'],farofa:['farinha'],vinagrete:['campanha'],campanha:['vinagrete'],
  iogurte:['yogurte'],whey:['proteina'],proteina:['whey'],
  chocolate:['achocolatado','cacau'],cafe:['cafezinho'],suco:['sumo'],
  acai:['acai'],amendoim:['pacoca'],pacoca:['amendoim'],
  presunto:['apresuntado'],apresuntado:['presunto'],milho:['pamonha','curau','polenta'],
  feijao:['feijoada','lentilha'],batata:['baroa','inglesa'],doce:['cocada','quindim','rapadura','marmelada'],
  salada:['alface','vinagrete','tabule','salpicao'],leite:['lactea','condensado','fermentado']
};
function searchTerms(q){return norm(q).split(' ').filter(Boolean).map(t=>t.length>3&&t.endsWith('s')?t.slice(0,-1):t)}
function foodMatches(name,terms){
  const n=norm(name),words=n.split(' ');
  return terms.every(t=>{
    const opts=[t].concat(SYNONYMS[t]||[]);
    return opts.some(o=>n.includes(o)||words.some(w=>w.startsWith(o)));
  });
}
function searchFoods(query,cat){
  const terms=searchTerms(query||'');
  if(!terms.length&&!cat)return[];
  return allFoods()
    .filter(x=>(!cat||foodCategory(x.name)===cat)&&foodMatches(x.name,terms))
    .map(x=>{
      const n=norm(x.name);
      const exact=terms.every(t=>n.includes(t))?0:1; // sinônimo fica depois do exato
      const rank=data.favorites.includes(x.name)?0:(x.custom?1:2);
      return{x,rank,exact,n};
    })
    .sort((a,b)=>a.rank-b.rank||a.exact-b.exact||a.n.localeCompare(b.n))
    .slice(0,25).map(o=>o.x);
}
window.filterFoods=()=>{
  const el=document.getElementById('foodResults');if(!el)return;
  const q=document.getElementById('foodSearch')?.value||'';
  const cat=document.getElementById('foodCategory')?.value||'';
  if(!norm(q)&&!cat){el.innerHTML='';return}
  const hits=searchFoods(q,cat);
  el.innerHTML=hits.length?hits.map(x=>`<button class='foodpick' onclick='selectFood(${x.id})'><b>${data.favorites.includes(x.name)?'★ ':''}${x.name}</b><small>${x.cal} kcal / ${x.base} g${x.custom?' · Meu alimento':x.taco?' · TACO':''}</small></button>`).join('')
    :`<div class='empty'>Alimento não encontrado. Você pode cadastrá-lo abaixo ou fotografar o prato.</div>`;
};

// ---- Repetir refeição de ontem (por refeição, sem duplicar) ----
function prevDateISO(iso){const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()-1);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function yesterdayMealItems(meal,date){return dayFoods(prevDateISO(date||selectedDate)).filter(x=>x.meal===meal)}
function repeatMealKey(meal,date){return (date||selectedDate)+'|'+meal}
function alreadyRepeated(meal,date){return !!(data.repeatedMeals||{})[repeatMealKey(meal,date)]}
window.repeatMeal=(meal)=>{
  const date=selectedDate,items=yesterdayMealItems(meal,date);
  if(!items.length)return alert(`Ontem não teve ${meal.toLowerCase()} registrado.`);
  if(alreadyRepeated(meal,date))return alert(`Você já repetiu o ${meal.toLowerCase()} de ontem. Nada foi duplicado.`);
  const existing=dayFoods(date).filter(x=>x.meal===meal);
  const fresh=items.filter(x=>!existing.some(y=>y.name===x.name&&y.amount===x.amount&&+y.cal===+x.cal));
  fresh.forEach((x,i)=>data.foods.push({...x,id:Date.now()+i,date,copiedFrom:prevDateISO(date)}));
  data.repeatedMeals[repeatMealKey(meal,date)]=prevDateISO(date);
  save();page='diary';render();
  alert(fresh.length?`${meal} de ontem repetido: ${fresh.length} item(ns).`:`Esses itens já estavam no ${meal.toLowerCase()} de hoje. Nada foi duplicado.`);
};
function repeatMealCard(){
  const meals=['Café da manhã','Almoço','Lanche','Jantar'];
  const rows=meals.map(m=>{
    const items=yesterdayMealItems(m),done=alreadyRepeated(m);
    if(!items.length)return'';
    const kcal=items.reduce((a,x)=>a+(+x.cal||0),0);
    return `<div class='meal'><div><b>${m} de ontem</b><br><small class='muted'>${items.length} item(ns) · ${Math.round(kcal)} kcal</small></div><button class='secondary' style='width:auto' ${done?'disabled':''} onclick="repeatMeal('${m}')">${done?'✓ Repetido':'Repetir'}</button></div>`;
  }).filter(Boolean).join('');
  return rows?`<div class='card'><h3>↩ Repetir de ontem</h3><p class='muted'>Um toque copia a refeição de ontem para ${brDate(selectedDate)}. Não duplica se já repetiu.</p>${rows}</div>`:'';
}

// ---- Peso: gráfico, tendência e previsão (regressão linear) ----
function parseWeightDate(s){
  if(!s)return null;
  let m=String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  m=String(s).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if(m)return new Date(+m[3],+m[2]-1,+m[1]);
  const d=new Date(s);return isNaN(d)?null:d;
}
function weightSeries(){
  const byDay={};
  (data.weights||[]).forEach(x=>{
    const d=parseWeightDate(x.date),w=+x.weight;
    if(d&&w>0)byDay[d.toISOString().slice(0,10)]={date:d,weight:w};
  });
  return Object.values(byDay).sort((a,b)=>a.date-b.date);
}
function weightTrend(){
  const pts=weightSeries();
  if(pts.length<3)return{ok:false,reason:'Registre seu peso em pelo menos 3 dias diferentes para ver a tendência e a previsão.',points:pts};
  const t0=pts[0].date.getTime(),day=86400000;
  const xs=pts.map(p=>(p.date.getTime()-t0)/day),ys=pts.map(p=>p.weight);
  const span=xs[xs.length-1]-xs[0];
  if(span<7)return{ok:false,reason:'Ainda é cedo: a previsão precisa de registros ao longo de pelo menos 7 dias.',points:pts};
  const n=xs.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;
  let num=0,den=0;
  xs.forEach((x,i)=>{num+=(x-mx)*(ys[i]-my);den+=(x-mx)*(x-mx)});
  if(!den)return{ok:false,reason:'Registros insuficientes para calcular a tendência.',points:pts};
  const slope=num/den,intercept=my-slope*mx; // kg por dia
  const last=pts[pts.length-1],target=+(data.profile||{}).target||0;
  const result={ok:true,points:pts,slopePerWeek:slope*7,last,target,
    trendAt:d=>intercept+slope*((d.getTime()-t0)/day)};
  if(target>0){
    const remaining=target-last.weight;
    if(Math.abs(remaining)<0.05)result.forecast='Você já está na meta. 🎯';
    else if(Math.abs(slope)<0.001)result.forecast='No ritmo atual o peso está estável — sem previsão de chegada à meta.';
    else if(Math.sign(remaining)!==Math.sign(slope))result.forecast='No ritmo atual você está se afastando da meta — sem previsão de chegada. Vale revisar calorias e registros.';
    else{
      const days=remaining/slope;
      if(days>365*3)result.forecast='No ritmo atual a meta levaria mais de 3 anos — ritmo muito lento ou registros ainda instáveis.';
      else{
        const when=new Date(last.date.getTime()+days*day);
        result.forecast=`Mantendo o ritmo atual, previsão de chegar a ${target} kg por volta de ${when.toLocaleDateString('pt-BR')} (~${Math.round(days)} dias). É uma estimativa pela tendência, não uma garantia.`;
        result.forecastDate=when;result.forecastDays=Math.round(days);
      }
    }
  }
  return result;
}
function weightChartCard(){
  const t=weightTrend(),pts=t.points,target=+(data.profile||{}).target||0;
  if(!pts.length)return `<div class='card'><h3>Peso x meta</h3><div class='empty'>Sem registros de peso ainda.</div></div>`;
  const W=320,H=180,padL=34,padR=10,padT=14,padB=24;
  const weights=pts.map(p=>p.weight).concat(target>0?[target]:[]);
  let min=Math.min(...weights),max=Math.max(...weights);
  if(max-min<2){max+=1;min-=1}else{const m=(max-min)*0.12;max+=m;min-=m}
  const tMin=pts[0].date.getTime(),tMax=Math.max(pts[pts.length-1].date.getTime(),tMin+86400000);
  const X=d=>padL+(d.getTime()-tMin)/(tMax-tMin)*(W-padL-padR);
  const Y=w=>padT+(max-w)/(max-min)*(H-padT-padB);
  const line=pts.map(p=>`${X(p.date).toFixed(1)},${Y(p.weight).toFixed(1)}`).join(' ');
  const dots=pts.map(p=>`<circle cx='${X(p.date).toFixed(1)}' cy='${Y(p.weight).toFixed(1)}' r='3' fill='#f47b20'/>`).join('');
  const trendLine=t.ok?`<line x1='${X(pts[0].date)}' y1='${Y(t.trendAt(pts[0].date))}' x2='${X(pts[pts.length-1].date)}' y2='${Y(t.trendAt(pts[pts.length-1].date))}' stroke='#7dd3fc' stroke-width='2' stroke-dasharray='5 4'/>`:'';
  const targetLine=target>0?`<line x1='${padL}' y1='${Y(target)}' x2='${W-padR}' y2='${Y(target)}' stroke='#4ade80' stroke-width='1.5' stroke-dasharray='2 3'/><text x='${W-padR}' y='${Y(target)-4}' fill='#4ade80' font-size='10' text-anchor='end'>meta ${target} kg</text>`:'';
  const rate=t.ok?`<p class='muted'>Tendência: <b>${t.slopePerWeek>0?'+':''}${t.slopePerWeek.toFixed(2).replace('.',',')} kg/semana</b> (${pts.length} registros)</p>`:'';
  const note=t.ok?(t.forecast?`<p>${t.forecast}</p>`:''):`<p class='muted'>${t.reason}</p>`;
  return `<div class='card'><h3>Peso x meta</h3>
  <svg viewBox='0 0 ${W} ${H}' style='width:100%;height:auto' role='img' aria-label='Gráfico de peso'>
  <text x='2' y='${Y(max)+4}' fill='#aaa' font-size='10'>${max.toFixed(0)}</text>
  <text x='2' y='${Y(min)+4}' fill='#aaa' font-size='10'>${min.toFixed(0)}</text>
  ${targetLine}${trendLine}
  <polyline points='${line}' fill='none' stroke='#f47b20' stroke-width='2.5'/>${dots}
  <text x='${padL}' y='${H-6}' fill='#aaa' font-size='10'>${pts[0].date.toLocaleDateString('pt-BR')}</text>
  <text x='${W-padR}' y='${H-6}' fill='#aaa' font-size='10' text-anchor='end'>${pts[pts.length-1].date.toLocaleDateString('pt-BR')}</text>
  </svg>${rate}${note}<p class='notice'>Linha laranja: seus registros. Tracejada azul: tendência. Verde: meta.</p></div>`;
}

// ---- Foto do prato por IA (chave do próprio usuário, BYOK) ----
// A chave fica só neste aparelho (localStorage separado, fora do backup)
// e só é enviada para a API do Google Gemini. Sem chave, nada é enviado.
const AI_KEY_STORAGE='calfit_gemini_key';
const AI_MODELS=['gemini-flash-lite-latest','gemini-2.5-flash-lite','gemini-2.5-flash'];
let aiPhotoData=null,aiItems=[];
function aiKey(){try{return localStorage.getItem(AI_KEY_STORAGE)||''}catch(_){return''}}
window.saveAiKey=()=>{
  const v=(document.getElementById('aiKeyInput')?.value||'').trim();
  if(!v)return alert('Cole sua chave gratuita do Google AI Studio primeiro.');
  localStorage.setItem(AI_KEY_STORAGE,v);render();
  alert('Chave salva só neste aparelho. Ela não entra no backup.');
};
window.removeAiKey=()=>{localStorage.removeItem(AI_KEY_STORAGE);aiPhotoData=null;aiItems=[];render()};
function aiPhotoCard(){
  const has=!!aiKey();
  return `<div class='card'><h3>📸 Foto do prato por IA</h3>
  <p class='muted'>Fotografe o prato e a IA estima alimentos, gramas e calorias. <b>É estimativa</b> — você confere e edita antes de salvar.</p>
  ${has?`<p class='notice'>✓ Chave salva neste aparelho. <button class='secondary' style='width:auto;padding:6px 10px' onclick='removeAiKey()'>Remover chave</button></p>`
  :`<p class='notice'>Usa a chave gratuita do Google Gemini (sem cartão): crie em <a href='https://aistudio.google.com' target='_blank' rel='noopener' style='color:#f47b20'>aistudio.google.com</a> → Get API key, e cole aqui. A chave fica só neste aparelho e a foto vai só para o Google. No plano gratuito, o Google pode usar o conteúdo para melhorar o serviço.</p>
  <label>Sua chave Gemini</label><input id='aiKeyInput' type='password' autocomplete='off' placeholder='Cole a chave aqui'>
  <button class='secondary' onclick='saveAiKey()'>Salvar chave neste aparelho</button>`}
  <label>Foto do prato</label>
  <input id='aiPhotoInput' type='file' accept='image/*' capture='environment' onchange='aiPhotoChosen(event)'>
  <div id='aiPreview'></div>
  <label>Refeição</label><select id='aiMeal'>${['Café da manhã','Almoço','Lanche','Jantar'].map(x=>`<option>${x}</option>`).join('')}</select>
  <button onclick='analyzePlatePhoto()' ${has?'':'disabled style="opacity:.5"'}>Analisar foto</button>
  <div id='aiStatus' class='muted' style='margin-top:10px'></div>
  <div id='aiResults'></div></div>`;
}
window.aiPhotoChosen=e=>{
  const f=e.target.files?.[0];if(!f)return;
  const img=new Image(),url=URL.createObjectURL(f);
  img.onload=()=>{
    const max=1024,scale=Math.min(1,max/Math.max(img.width,img.height));
    const c=document.createElement('canvas');
    c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    aiPhotoData=c.toDataURL('image/jpeg',0.82);
    URL.revokeObjectURL(url);
    const prev=document.getElementById('aiPreview');
    if(prev)prev.innerHTML=`<img src='${aiPhotoData}' alt='Foto do prato' style='width:100%;border-radius:14px;margin-top:10px'>`;
  };
  img.src=url;
};
function parseAiItems(text){
  const clean=String(text||'').replace(/```json|```/g,'').trim();
  const start=clean.indexOf('{'),end=clean.lastIndexOf('}');
  if(start<0||end<0)throw new Error('resposta sem JSON');
  const obj=JSON.parse(clean.slice(start,end+1));
  const items=Array.isArray(obj.items)?obj.items:[];
  return items.map(x=>({
    name:String(x.name||'Alimento').slice(0,80),
    grams:Math.max(1,Math.min(2000,+x.grams||100)),
    cal:Math.max(0,Math.min(5000,Math.round(+x.cal||0))),
    protein:Math.max(0,Math.min(500,+(+x.protein||0).toFixed(1))),
    carbs:Math.max(0,Math.min(500,+(+x.carbs||0).toFixed(1))),
    fat:Math.max(0,Math.min(500,+(+x.fat||0).toFixed(1)))
  })).filter(x=>x.cal>0).slice(0,12);
}
async function geminiAnalyze(base64,mime,key,fetchFn){
  const prompt='Você é um nutricionista brasileiro. Analise a foto do prato e estime cada alimento visível, com porção em gramas e valores nutricionais da porção (não por 100g). Responda SOMENTE com JSON válido neste formato: {"items":[{"name":"Arroz branco cozido","grams":150,"cal":192,"protein":3.8,"carbs":42,"fat":0.3}]}. Sem texto fora do JSON.';
  let lastErr=null;
  for(const model of AI_MODELS){
    const res=await fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{
      method:'POST',
      headers:{'Content-Type':'application/json','x-goog-api-key':key},
      body:JSON.stringify({contents:[{parts:[{inline_data:{mime_type:mime,data:base64}},{text:prompt}]}],
        generationConfig:{responseMimeType:'application/json',temperature:0.2}})
    });
    if(res.status===404){lastErr=new Error('modelo indisponível: '+model);continue}
    if(res.status===429)throw new Error('Limite gratuito do Gemini atingido por hoje/minuto. Tente mais tarde.');
    if(res.status===400||res.status===403)throw new Error('Chave recusada pelo Google. Confira se copiou a chave inteira do AI Studio.');
    if(!res.ok)throw new Error('Erro na análise (HTTP '+res.status+'). Tente de novo.');
    const json=await res.json();
    const text=(json.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
    return parseAiItems(text);
  }
  throw lastErr||new Error('Nenhum modelo gratuito disponível agora.');
}
window.analyzePlatePhoto=async()=>{
  const status=document.getElementById('aiStatus'),box=document.getElementById('aiResults');
  if(!aiKey())return alert('Salve sua chave Gemini primeiro.');
  if(!aiPhotoData)return alert('Escolha ou tire a foto do prato primeiro.');
  status.textContent='Analisando a foto…';box.innerHTML='';
  try{
    const base64=aiPhotoData.split(',')[1];
    aiItems=await geminiAnalyze(base64,'image/jpeg',aiKey(),fetch);
    if(!aiItems.length){status.textContent='Não reconheci alimentos nessa foto. Tente outra foto, mais de perto e com boa luz.';return}
    status.innerHTML='Confira e edite se precisar — <b>é estimativa</b>:';
    box.innerHTML=aiItems.map((x,i)=>`<div class='card' style='margin:10px 0'>
      <label style='display:flex;gap:8px;align-items:center;margin:0'><input type='checkbox' id='aiUse${i}' checked style='width:auto'> <b>Item ${i+1}</b></label>
      <label>Alimento</label><input id='aiName${i}' value='${x.name.replace(/'/g,'&#39;')}'>
      <div class='row'><div><label>Gramas</label><input id='aiGrams${i}' type='number' value='${x.grams}'></div>
      <div><label>Calorias</label><input id='aiCal${i}' type='number' value='${x.cal}'></div></div>
      <div class='row'><div><label>Proteína (g)</label><input id='aiP${i}' type='number' step='.1' value='${x.protein}'></div>
      <div><label>Carbo (g)</label><input id='aiC${i}' type='number' step='.1' value='${x.carbs}'></div>
      <div><label>Gordura (g)</label><input id='aiF${i}' type='number' step='.1' value='${x.fat}'></div></div>
    </div>`).join('')+`<button onclick='saveAiItems()'>Salvar no diário</button>`;
  }catch(err){status.textContent=err.message||'Falha na análise. Confira a internet e tente de novo.'}
};
window.saveAiItems=()=>{
  const meal=document.getElementById('aiMeal')?.value||'Almoço';
  const date=document.getElementById('foodDate')?.value||selectedDate;
  let saved=0;
  aiItems.forEach((x,i)=>{
    if(!document.getElementById('aiUse'+i)?.checked)return;
    const name=(document.getElementById('aiName'+i)?.value||x.name).trim()||x.name;
    const grams=+document.getElementById('aiGrams'+i)?.value||x.grams;
    data.foods.push({id:Date.now()+i,date,meal,name,amount:grams+' g (foto IA)',
      cal:Math.round(+document.getElementById('aiCal'+i)?.value||0),
      protein:+(+document.getElementById('aiP'+i)?.value||0).toFixed(1),
      carbs:+(+document.getElementById('aiC'+i)?.value||0).toFixed(1),
      fat:+(+document.getElementById('aiF'+i)?.value||0).toFixed(1)});
    saved++;
  });
  if(!saved)return alert('Nenhum item marcado para salvar.');
  save();aiItems=[];aiPhotoData=null;page='diary';selectedDate=date;render();
};

// ---- Código de barras: fallback ZXing WASM (iOS/Safari) ----
// zxing-wasm 3.1.9 (MIT, vendor/zxing-reader.js + zxing_reader.wasm,
// ~981 KB) vendorizado no próprio app, sem CDN. Só é baixado/carregado
// quando o navegador NÃO tem BarcodeDetector nativo.
let zxingModulePromise=null;
function loadZxingReader(){
  if(!zxingModulePromise){
    zxingModulePromise=import('./vendor/zxing-reader.js').then(m=>{
      m.prepareZXingModule({overrides:{locateFile:(path,prefix)=>path.endsWith('.wasm')?'./vendor/'+path:prefix+path}});
      return m;
    });
  }
  return zxingModulePromise;
}
window.scanBarcode=async()=>{
  const st=document.getElementById('barcodeStatus');
  const input=document.createElement('input');
  input.type='file';input.accept='image/*';input.capture='environment';
  input.onchange=async()=>{
    const f=input.files?.[0];if(!f)return;
    st.textContent='Lendo o código…';
    try{
      let code='';
      if('BarcodeDetector' in window){
        const bmp=await createImageBitmap(f);
        const det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});
        const codes=await det.detect(bmp);
        code=codes[0]?.rawValue||'';
      }else{
        st.textContent='Carregando leitor de código (só na primeira vez)…';
        const m=await loadZxingReader();
        const results=await m.readBarcodesFromImageFile(f,{formats:['EAN-13','EAN-8','UPC-A','UPC-E'],tryHarder:true});
        code=results.find(r=>r.isValid!==false)?.text||results[0]?.text||'';
      }
      if(code){document.getElementById('barcodeManual').value=code;findBarcode(code)}
      else st.textContent='Não consegui ler o código. Tente outra foto, mais de perto, ou digite o número.';
    }catch(_){st.textContent='Não foi possível ler agora. Digite o código manualmente.'}
  };
  input.click();
};
