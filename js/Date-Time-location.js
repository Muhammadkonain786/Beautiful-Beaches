let ticker = document.querySelector(".ticker-content");
let locationText = "Locating...";

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(4);
      const lon = position.coords.longitude.toFixed(4);
      locationText = `Lat: ${lat} | Lon: ${lon}`;
    },
    (error) => {
      locationText = `Location unavailable (${error.message})`;
    },
    {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 60000,
    }
  );
} else {
  locationText = "Geolocation not supported";
}

setInterval(function () {
  let now = new Date();

  let Day = String(now.getDate()).padStart(2, "0");
  let Month = String(now.getMonth() + 1).padStart(2, "0");
  let Year = String(now.getFullYear()).padStart(2, "0");
  let Hours = String(now.getHours()).padStart(2, "0");
  let Minutes = String(now.getMinutes()).padStart(2, "0");
  let Seconds = String(now.getSeconds()).padStart(2, "0");

  if (ticker) {
    ticker.innerText = `Today Date: ${Day}/${Month}/${Year} | Time : ${Hours} : ${Minutes} : ${Seconds} | ${locationText}`;
  }
}, 1000);