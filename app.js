async function pegarClima() {
    const resposta = await fetch("https://api.openweathermap.org/data/2.5/weather?q=Americana&appid=040a4dcfbef492afc9ee1f2557713373&units=metric")


    const dados = await resposta.json();

    console.log(dados)

    
    document.getElementById("temperatura").innerText = 
    dados.main.temp + "°C"

    document.getElementById("vento").innerText = 
    dados.wind.speed + " km/h"
}







pegarClima();

