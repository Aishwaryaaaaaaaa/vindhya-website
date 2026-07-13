// =============================
// VISION SECTION
// =============================

const items = document.querySelectorAll(".vision-item");

const image = document.getElementById("visionImage");
const title = document.getElementById("visionTitle");
const text = document.getElementById("visionText");

items.forEach(item => {

    function changeVision() {

        items.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        image.style.opacity = "0";

        setTimeout(() => {

            image.src = item.dataset.image;
            title.textContent = item.dataset.title;
            text.textContent = item.dataset.text;

            image.style.opacity = "1";

        }, 250);

    }

    item.addEventListener("mouseenter", changeVision);
    item.addEventListener("click", changeVision);

});