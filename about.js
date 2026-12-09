
/* ABOUT ME PHOTO SLIDESHOW */

// photo filenames
const photos = [
"abby.jpeg",
"abby1.jpeg",
"abby2.jpeg"
];

let currentPhoto = 0;

const photoElement = document.getElementById("aboutPhoto");
const dotsContainer = document.getElementById("photoDots");

// Create slideshow dots
photos.forEach((photo, index) => {

const dot = document.createElement("button");

dot.className = "photo-dot";
dot.type = "button";

dot.setAttribute(
"aria-label",
"Show photo " + (index + 1)
);

dot.onclick = function() {
showPhoto(index);
};

dotsContainer.appendChild(dot);

});

// Show selected photo
function showPhoto(index) {

currentPhoto =
(index + photos.length) % photos.length;

photoElement.src = photos[currentPhoto];

const dots = document.querySelectorAll(".photo-dot");

dots.forEach((dot, i) => {
dot.classList.toggle(
"active",
i === currentPhoto
);
});

}

// Change photo when clicking arrows
function changePhoto(direction) {
showPhoto(currentPhoto + direction);
}

// Show first photo
showPhoto(0);
