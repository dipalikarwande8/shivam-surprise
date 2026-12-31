
/* =====================================
   1. PHOTO GALLERY
===================================== */

const photos = document.querySelectorAll(".photo-card img");

const photoViewer = document.getElementById("photoViewer");

const expandedPhoto = document.getElementById("expandedPhoto");

const closePhotoBtn = document.getElementById("closePhotoBtn");


// OPEN PHOTO

photos.forEach(function(photo) {

    photo.addEventListener("click", function() {

        expandedPhoto.src = photo.src;
        expandedPhoto.alt = photo.alt;

        photoViewer.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// CLOSE PHOTO

function closePhoto() {

    photoViewer.classList.remove("active");

    expandedPhoto.src = "";

    document.body.style.overflow = "";

}


closePhotoBtn.addEventListener("click", closePhoto);


// CLOSE PHOTO BY CLICKING OUTSIDE

photoViewer.addEventListener("click", function(event) {

    if (event.target === photoViewer) {
        closePhoto();
    }

});


/* =====================================
   2. SECRET LETTER
===================================== */

const openLetterBtn = document.getElementById("openLetterBtn");

const closeLetterBtn = document.getElementById("closeLetterBtn");

const letterOverlay = document.getElementById("letterOverlay");


// OPEN LETTER

openLetterBtn.addEventListener("click", function() {

    letterOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

    closeLetterBtn.focus();

});


// CLOSE LETTER FUNCTION

function closeLetter() {

    letterOverlay.classList.remove("active");

    document.body.style.overflow = "";

    openLetterBtn.focus();

}


// CLOSE USING X BUTTON

closeLetterBtn.addEventListener("click", closeLetter);


// CLOSE WHEN CLICKING OUTSIDE THE LETTER

letterOverlay.addEventListener("click", function(event) {

    if (event.target === letterOverlay) {
        closeLetter();
    }

});


/* =====================================
   3. ESCAPE KEY
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        if (letterOverlay.classList.contains("active")) {

            closeLetter();

        } else if (photoViewer.classList.contains("active")) {

            closePhoto();

        }

    }

});


/* =====================================
   4. FINAL SURPRISE BUTTON
===================================== */

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");


surpriseBtn.addEventListener("click", function() {

    const isHidden = surpriseMessage.hidden;

    surpriseMessage.hidden = !isHidden;

    if (isHidden) {

        surpriseBtn.textContent = "Close Surprise 🎀";

    } else {

        surpriseBtn.textContent = "Unwrap Your Surprise 💗";

    }

});
