let visitorbox = document.getElementById("visitorBox")

if (visitorbox){
let count = Number(localStorage.getItem("visitorCount") || 0 )
count++
localStorage.setItem("visitorCount", count)
visitorbox.textContent = `Visitors : ${count}`
// console.log(count);

}


