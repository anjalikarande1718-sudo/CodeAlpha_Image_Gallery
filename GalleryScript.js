// JavaScript source code
document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const searchInput = document.getElementById("searchInput");
    const noResults = document.getElementById("noResults");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");

    const closeButton = document.getElementById("closeLightbox");
    const prevButton = document.getElementById("prevImage");
    const nextButton = document.getElementById("nextImage");

    let currentFilter = "all";
    let visibleItems = [];
    let currentIndex = 0;

    // FILTER AND SEARCH
    function filterGallery() {
        const searchText = searchInput.value.toLowerCase().trim();

        visibleItems = [];

        galleryItems.forEach(item => {
            const category = item.dataset.category;
            const title = item.dataset.title.toLowerCase();

            const matchesFilter =
                currentFilter === "all" || category === currentFilter;

            const matchesSearch = title.includes(searchText);

            if (matchesFilter && matchesSearch) {
                item.style.display = "";
                visibleItems.push(item);
            } else {
                item.style.display = "none";
            }
        });

        noResults.style.display =
            visibleItems.length === 0 ? "block" : "none";
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");
            currentFilter = button.dataset.filter;

            filterGallery();
        });
    });

    searchInput.addEventListener("input", filterGallery);

    // OPEN LIGHTBOX
    function openLightbox(index) {
        if (visibleItems.length === 0) return;

        currentIndex = index;

        const item = visibleItems[currentIndex];
        const image = item.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = item.dataset.title;

        lightbox.classList.add("active");
    }

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const index = visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // NEXT IMAGE
    function nextImage() {
        if (visibleItems.length === 0) return;

        currentIndex = (currentIndex + 1) % visibleItems.length;
        openLightbox(currentIndex);
    }

    // PREVIOUS IMAGE
    function previousImage() {
        if (visibleItems.length === 0) return;

        currentIndex =
            (currentIndex - 1 + visibleItems.length) % visibleItems.length;

        openLightbox(currentIndex);
    }

    nextButton.addEventListener("click", nextImage);
    prevButton.addEventListener("click", previousImage);

    // CLOSE LIGHTBOX
    function closeLightbox() {
        lightbox.classList.remove("active");
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // KEYBOARD CONTROLS
    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") nextImage();
        if (event.key === "ArrowLeft") previousImage();
    });

    // INITIAL GALLERY
    filterGallery();

});