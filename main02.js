const pics = document.getElementById("pics");
const favourites = document.getElementById("favorites");
const actions = document.getElementById("actions");
const message = document.getElementById("message");
const counter = document.getElementById("counter");

let selectedCount = 0;
const images = document.querySelectorAll("#pics img");

images.forEach(function(img, index) {
    img.addEventListener("click", function() {
        if (!img.classList.contains("selected")) {
            img.classList.add("selected");
            img.style.border = "3px solid green";
            favourites.appendChild(img);
            selectedCount++;
            message.textContent = "Image " + (index + 1) + 
            " selected as favorite number " + selectedCount;
            addAction("Moved " + img.src + " to favorites");

        } else {
            img.classList.remove("selected");
            img.style.border = "";
            pics.appendChild(img);
            selectedCount--;
            addAction("Reverted " + img.src + " back to main list");
        }

        if (selectedCount === images.length) {
            message.textContent = "All images have been selected!";
        }
        counter.textContent = "Remaining images: " + (images.length - selectedCount);
    });
    img.title = img.alt;
});

function addAction(text) {
    const li = document.createElement("li");
    li.textContent = text;
    actions.appendChild(li);
}