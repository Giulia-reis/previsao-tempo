let chave = "0d62f2b62cceb7914945955dcb0697e4"

function clique(){
    let cidade = document.querySelector(".input-cidade").value 
    
    buscarCidade(cidade);
}   
function clique() {
    var cidade = document.getElementById("cidade").value.trim();
    if (cidade === '') {
        alert("Por favor, digite o nome da cidade antes de pesquisar!");
    } else {
        buscarCidade(cidade);
    }
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

async function buscarCidade(cidade)  {
       let dados = await fetch(
    "https://api.openweathermap.org/data/2.5/weather?q="+
    cidade+
   "&appid="+
   chave +
   "&lang=pt_br"+
   "&units=metric")
    .then(res =>res.json())

    colocaNatela(dados)
    
    console.log(dados);


}
function colocaNatela(dados){
document.querySelector(".nome-cidade") .innerHTML = dados.name;
    document.querySelector(".tempo").innerHTML = dados.main.temp + "°C";
    document.querySelector(".Descrição").innerHTML = "Descrição: " + dados.weather[0].description;
    document.querySelector(".Umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
  document.querySelector("#icon").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}
