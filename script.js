let images = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

/* OPEN LIGHTBOX */

// When you click on an image in the gallery, this function opens the lightbox (popup) and displays the clicked image inside it

function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = "flex";
  lightboxImg.src = images[index].src;
}

/* CLOSE LIGHTBOX */
function closeLightbox() {
  lightbox.style.display = "none";
}

/* NEXT / PREVIOUS */
function changeImage(step) {
  currentIndex += step;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;
  lightboxImg.src = images[currentIndex].src;
}

/* FILTER IMAGES */

// When you click on a filter button (All / Nature / City), this function shows only the images from the selected category and hides all the others

function filterImages(category) {
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}