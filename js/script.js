"use strict";

// Datastruktur for vores OOUX-model respræsentationeret med Javascript
const products = [
    {name: "iPhone 17", price: 13.999, color: "Midnight Blue"},
    {name: "Samsung Fe 20", price: 3000, color: "Cherry Red"},
    {name: "Samsung Fe 21", price: 4000, color: "Lavender"},
    {name: "Nokia", price: 100, color: "Deep Black"}
];

// Henter DOM-elementer og tildeler dem et variabel navn
const displayDataBtn = document.getElementById("displayData");
const resetDataBtn = document.getElementById("resetData");

displayDataBtn.addEventListener("click", function() {
    let productDetails = "";

    products.forEach(item => {
        productDetails += `
            <div class="generate-card">
                <p>Name: ${item.name}</p>
                <p>Price: ${item.price}</p>
                <p>Color: ${item.color}</p>
            </div>
        `
    });
    document.getElementById("container").innerHTML = productDetails;
});
