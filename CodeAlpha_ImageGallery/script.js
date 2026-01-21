let galleryImages = Array.from(document.querySelectorAll('#gallery img'));
let lightbox = document.getElementById('lightbox');
let lightboxImg = document.getElementById('lightbox-img');
let currentIndex = 0;

/* Filter function */
function filterSelection(category) {
    galleryImages.forEach(img => {
        img.style.display = (category === 'all' || img.dataset.category === category) ? 'block' : 'none';
    });
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

/* Lightbox open */
function openLightbox(img) {
    currentIndex = galleryImages.indexOf(img);
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
}

/* Close lightbox */
function closeLightbox() {
    lightbox.style.display = 'none';
}

/* Navigate images */
function changeImage(direction) {
    let visibleImages = galleryImages.filter(img => img.style.display !== 'none');
    let idx = visibleImages.indexOf(galleryImages[currentIndex]);
    idx += direction;

    if(idx < 0) idx = visibleImages.length - 1;
    if(idx >= visibleImages.length) idx = 0;

    currentIndex = galleryImages.indexOf(visibleImages[idx]);
    lightboxImg.src = visibleImages[idx].src;
}
