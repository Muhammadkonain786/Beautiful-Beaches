let lightbox = document.querySelectorAll(".gallery-card img");

let imageLightbox = document.getElementById("imageLightbox");

let lightboxImage = document.getElementById("lightboxImage");

let closeLightbox = document.getElementById("closeLightbox");


// All gallery images par click event
lightbox.forEach((image) => {

    image.addEventListener("click", () => {

        // Clicked image ka source set karna
        lightboxImage.src = image.src;

        // Lightbox show karna
        imageLightbox.classList.add("show");

    });

});


// Close button par click
closeLightbox.addEventListener("click", () => {

    imageLightbox.classList.remove("show");

});


// Background par click karne se close
imageLightbox.addEventListener("click", (event) => {

    if (event.target === imageLightbox) {

        imageLightbox.classList.remove("show");

    }

});