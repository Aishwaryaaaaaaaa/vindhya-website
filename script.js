const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
});
/*=========================
        VISION
=========================*/

const items = document.querySelectorAll(".vision-item");

const image = document.getElementById("visionImage");

const title = document.getElementById("visionTitle");

const text = document.getElementById("visionText");

items.forEach(item=>{

    function update(){

        items.forEach(i=>i.classList.remove("active"));

        item.classList.add("active");

        image.style.opacity=0;

        setTimeout(()=>{

            image.src=item.dataset.image;

            title.textContent=item.dataset.title;

            text.textContent=item.dataset.text;

            image.style.opacity=1;

        },220);

    }

    item.addEventListener("mouseenter",update);

    item.addEventListener("click",update);

});