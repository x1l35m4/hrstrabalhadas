const calendario = document.querySelector("#calendario");
const inputEntrada = document.querySelector("#inputEntrada");

const inputSaidaAlmoco = document.querySelector("#inputSaidaAlmoco");

const inputVoltaAlmoco = document.querySelector("#inputVoltaAlmoco");

const inputSaida = document.querySelector("#inputSaida");

const inputQuantDias = document.querySelector("#inputQuantDias");

const btnEnv = document.querySelector("#btnEnv");

const inputMenu = document.querySelector("#inputMenu");

const resultHtml = document.querySelector("#result");

let currentTool = "home";

window.onload = () => {
  atualizaCaledario();
  setInterval(atualizaCaledario, 1000)
}

btnEnv.addEventListener("click", (evt) => {
  evt.preventDefault()
  calculaCargaHoraria();
})

inputMenu.addEventListener("change", (evt) => {
  currentTool = evt.target.value
  if (currentTool) console.log(currentTool);
})

function converteTempoParaDecimal(time) {
  return (60 * time.h + time.m) / 60;
}

function converteDecimalParaTempo(decimal) {
  const h = Number.parseInt(decimal);
  let m = (decimal - h) * 60;
  m = Number(m.toFixed(2));
  
  const time = `${h}:${m}`;
  return time;
}

function atualizaCaledario() {
  calendario.innerHTML = new Date().toLocaleString('pt-BR');
}

function strigToDate(id, time) {
  const [h, m] = time.split(':').map(Number);
  return { id, h, m }
}

function pegaOsValores() {
  const entrada = inputEntrada.value;
  const saidaAlmoco = inputSaidaAlmoco.value;
  const voltaAlmoco = inputVoltaAlmoco.value;
  const saida = inputSaida.value;
  
  return [
    strigToDate("entrada", entrada),
    strigToDate("saidaAlmoco", saidaAlmoco),
    strigToDate("voltaAlmoco", voltaAlmoco),
    strigToDate("saida", saida)
  ]
}

function calculaCargaHoraria() {
  const params = pegaOsValores();
  
  const result = params.map((time) =>
    converteTempoParaDecimal(time));
  
  const ht = (result[1] - result[0]) + (result[3] - result[2])
  const hts = ht * inputQuantDias.value;
  
  const time = converteDecimalParaTempo(ht)
  const timeSem = converteDecimalParaTempo(hts)
  
  adicionaResult(time, timeSem)
  
}

function rolarParaBaixo(div) {
  div.scrollTop = div.scrollHeight;
}

function adicionaResult(result, resultSem) {
  const html = `
  <div class="mini-card">
   
   <div class="card-session">
    <div class="card-campo">
     <span>Entrada:</span> 
     <p>${inputEntrada.value}</p>
    </div>
   
    <div class="card-campo">
     <span>Saida Almoço:</span> 
     <p>${inputSaidaAlmoco.value}</p>
    </div>
   
   </div>
   
   <div class="card-session">
    <div class="card-campo">
     <span>Volta Almoço:</span> 
     <p>${inputVoltaAlmoco.value}</p>
    </div>
   
    <div class="card-campo">
     <span>Saida:</span> 
     <p>${inputSaida.value}</p>
    </div>
   </div>
   
   <div class="card-session">
     <div style="
     margin-top:10px;
     border: 1px solid #000;
     width:100%;
     padding: 10px;
     ">
     <p>
      <b><i>Resultado:</i></b>
     </p>
      <span>Você teve </span>${result}Hrs<span> Trabalhadas por dia e </span>${resultSem}Hrs<span> na semana</span>
     </div>
    </div>
  </div>
  `;
  
  resultHtml.innerHTML += html;
  rolarParaBaixo(resultHtml)
  
}