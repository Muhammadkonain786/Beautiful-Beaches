let ticker = document.querySelector(".ticker-content")


setInterval(function ( ) { 

let now = new Date ()

let Day = String(now.getDate()).padStart(2, "0")
let Month = String(now.getMonth() + 1).padStart(2, "0")
let Year = String(now.getFullYear()).padStart(2, "0")
let Hours =String (now.getHours()).padStart(2, "0")
let Minutes = String(now.getMinutes()).padStart(2, "0")
let Seconds = String(now.getSeconds()).padStart(2, "0")

ticker.innerText = `Today Date: ${Day}/${Month}/${Year} | Time : ${Hours} : ${Minutes} : ${Seconds}`;

 }, 1000)
