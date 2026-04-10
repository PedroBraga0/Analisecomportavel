function iniciar(){

let nomeInput = document.getElementById("nome").value.trim();

if(nomeInput === ""){
alert("Digite seu nome primeiro 👀");
return;
}

document.getElementById("botao").style.display="none";
document.getElementById("loading").style.display="block";

let logs = [
"Iniciando varredura comportamental...",
"Analisando padrões sociais...",
"Cruzando dados de personalidade...",
"Aplicando modelo preditivo...",
"Gerando definição..."
];

let i = 0;
let progresso = 0;

let intervalo = setInterval(()=>{

document.getElementById("status").innerText = logs[i];
progresso += 20;
document.getElementById("progresso").style.width = progresso + "%";
i++;

if(progresso >= 100){
clearInterval(intervalo);
mostrar(nomeInput);
}

},900);

}

function mostrar(nome){

let nomeFormatado = nome.trim().toLowerCase();
let texto = "";

// 💖 CASO ESPECIAL (FRAN)
if(nomeFormatado.startsWith("fran")){

texto = `
<strong>Análise concluída.</strong><br><br>

Foi identificado um perfil com características muito especiais.<br><br>

Você demonstra um jeito tranquilo e gentil,
que transmite paz e faz bem a quem está por perto.<br><br>

Existe uma simplicidade no seu comportamento que,
ao mesmo tempo, revela algo muito bonito e verdadeiro.<br><br>

Seu modo de agir mostra alguém que valoriza o que é importante,
com respeito, cuidado e um coração sincero.<br><br>

Durante a análise…<br>
foi possível perceber que sua presença é significativa
de uma forma calma, mas muito especial.<br><br>

<strong>Perfil identificado:</strong><br>
Alguém de bom coração, leve na essência e agradável de estar por perto.
`;

document.getElementById("refazer").innerText = "Refazer análise";

}

// 🧠 OUTROS USUÁRIOS
else{

const respostas = [

`<strong>Análise concluída.</strong><br><br>
Você demonstra ser uma pessoa estratégica,
que pensa antes de agir.<br><br>
Perfil identificado: mente analítica e foco.`,

`<strong>Análise concluída.</strong><br><br>
Seu comportamento indica alguém comunicativo,
com facilidade de criar conexões.<br><br>
Perfil identificado: sociável e influente.`,

`<strong>Análise concluída.</strong><br><br>
Você apresenta traços de criatividade acima da média,
com uma visão diferente das coisas.<br><br>
Perfil identificado: criativo e observador.`,

`<strong>Análise concluída.</strong><br><br>
Seu padrão indica alguém mais reservado,
mas extremamente atento aos detalhes.<br><br>
Perfil identificado: calmo e inteligente.`

];

texto = respostas[Math.floor(Math.random() * respostas.length)];

document.getElementById("refazer").innerText = "Refazer teste";

}

document.getElementById("resultado").innerHTML = texto;
document.getElementById("refazer").style.display = "block";

}

function refazer(){

document.getElementById("nome").value = "";
document.getElementById("resultado").innerHTML = "";

document.getElementById("loading").style.display = "none";
document.getElementById("botao").style.display = "block";
document.getElementById("refazer").style.display = "none";

document.getElementById("progresso").style.width = "0%";
document.getElementById("status").innerText = "";

}