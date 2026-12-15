let ticker = document.querySelector(".ticker-content");

let locationText ="";
if(navigator.geolocation){
navigator.geolocation.watchPosition((position)=>{
const lat = position.coords.latitude
const long = position.coords.longitude
locationText = `Latitude: ${lat} | Longitude: ${long}`;

let reverseUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${long}`;
fetch(reverseUrl)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log(data);

    locationText = data.display_name;
  })
  .catch((error) => {
    console.log(error);
  });

}, (error)=>{
console.log(error);

})

}else{
console.log("Geolocation is not supported");
    
}

setInterval(function () {
  let now = new Date();

  let Day = String(now.getDate()).padStart(2, "0");
  let Month = String(now.getMonth() + 1).padStart(2, "0");
  let Year = now.getFullYear()
  let Hours = String(now.getHours()).padStart(2, "0");
  let Minutes = String(now.getMinutes()).padStart(2, "0");
  let Seconds = String(now.getSeconds()).padStart(2, "0");

  if (ticker) {
    ticker.innerText = `Today Date: ${Day}/${Month}/${Year} | Time : ${Hours} : ${Minutes} : ${Seconds} | ${locationText}`;
  }
}, 1000);