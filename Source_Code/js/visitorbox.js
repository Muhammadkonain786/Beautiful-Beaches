let visitorbox = document.getElementById("visitorBox");

if (visitorbox) {

    let count = Number(localStorage.getItem("visitorCount") || 0);

    if (!sessionStorage.getItem("visited")) {

        count++;

        localStorage.setItem("visitorCount", count);

        sessionStorage.setItem("visited", "true");
    }

    visitorbox.textContent = `Visitors : ${count}`;
}