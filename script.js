// -------------------------
// Mobile Menu Toggle
// -------------------------
function toggleMenu() {
  document.getElementById("mainNav").classList.toggle("active");
}

// -------------------------
// Universal Lightbox
// -------------------------

// Project images (grouped by projectId)
const projectImages = {
  project1: ["pic2.jpeg", "office2.jpg", "office3.jpg"],  
  project2: ["pic3.jpeg", "villa2.jpg", "villa3.jpg"],    
  project3: ["pic5.jpeg", "retail2.jpg", "retail3.jpg"],  
  project4: ["pic4.jpg", "factory2.jpg", "factory3.jpg"]
};

let lightboxImages = [];  
let lightboxIndex = 0;

// Open project gallery
function openGallery(projectId) {
  lightboxImages = projectImages[projectId].map(src => ({src}));
  lightboxIndex = 0;
  openLightbox();
}

// Open main gallery
function openLightboxFromGallery(img) {
  const galleryImgs = Array.from(document.querySelectorAll(".gallery-grid img"));
  lightboxImages = galleryImgs.map(imgEl => ({src: imgEl.src}));
  lightboxIndex = galleryImgs.indexOf(img);
  openLightbox();
}

// Core open function
function openLightbox() {
  document.getElementById("lightbox").style.display = "flex";
  showLightboxImage();
}

// Close
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Change image
function changeLightboxImage(step) {
  lightboxIndex = (lightboxIndex + step + lightboxImages.length) % lightboxImages.length;
  showLightboxImage();
}

// Show current image
function showLightboxImage() {
  document.getElementById("lightbox-img").src = lightboxImages[lightboxIndex].src;
}

// Optional: Keyboard support
document.addEventListener("keydown", function(e) {
  if (document.getElementById("lightbox").style.display === "flex") {
    if (e.key === "ArrowRight") changeLightboxImage(1);
    if (e.key === "ArrowLeft") changeLightboxImage(-1);
    if (e.key === "Escape") closeLightbox();
  }
});
