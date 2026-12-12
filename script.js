// EXPLORE SERVICES BUTTON
const exploreButton = document.querySelector("#home button");

exploreButton.addEventListener("click", function() {
    document.querySelector("#services").scrollIntoView({
        behavior: "smooth"
    });
});


// CONTACT BUTTON
const contactButton = document.querySelector("#contactButton");

contactButton.addEventListener("click", function() {
    window.location.href = "mailto:preciousonyekachukwu478@gmail.com";
});


// WEBSITE LOADED MESSAGE
console.log("Nexora Technologies website loaded successfully!");