const profilePicture =
    document.getElementById("profile-picture");

const imageModal =
    document.getElementById("image-modal");

const closeModal =
    document.getElementById("close-modal");


profilePicture.addEventListener("click", function () {

    imageModal.style.display = "flex";

});


closeModal.addEventListener("click", function () {

    imageModal.style.display = "none";

});


imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {

        imageModal.style.display = "none";

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        imageModal.style.display = "none";

    }

});
