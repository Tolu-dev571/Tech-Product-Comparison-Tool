const product =   [
    {
        name: "Asus ZenBook 14",
        price: 1200,
        ram: 8,
        storage: 256,
        battery: 18,
        Image: "images/asus.jpg"
    },
    {
        name: "Dell XPS 13",
        price: 1100,
        ram: 16,
        storage: 512,
        battery: 14,
        image: "images/dell.jpg"
    },
    {
        name: "HP Spectre x360",
        price: 1150,
        ram: 16,
        storage: 512,
        battery: 15,
        image: "images/hp.jpg"
    }
];

const select1 = document.getElementById("product1");
const select2 = document.getElementById("product2");
const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");

function populateDropdowns() {
    product.forEach((product, index) => {
        select1.add(new Option(product.name, index));
        select2.add(new Option(product.name, index));
    });
}

function renderCard(product, other, container) {
    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image"/>
        <h2>${product.name}</h2>
        <div class="price">$${product.price}</div>
        
        <div class="feature ${product.price < other.price ? 'highlight' : ''}">
            Price <span>$${product.price}</span>
        </div>
        
        <div class="feature ${product.ram < other.ram ? 'highlight' : ''}">
            RAM <span>${product.ram}GB</span>
        </div>    
        
        <div class="feature ${product.storage <other.storage ? 'highlight' : ''}">
            Storage <span>${product.storage}GB</span>
        </div>
        
        <div class="feature ${product.battery > other.battery ? 'highlight' : ''}"
            Battery <span>${product.battery} hrs</span>
        </div>
        `;
}

function compareProducts() {
    const p1 = product[select1.value];
    const p2 = product[select2.value];

    if (!p1 || !p2) return;

    renderCard(p1, p2, card1);
    renderCard(p2, p1, card2);

    localStorage.setItem("product1", select1.value);
    localStorage.setItem("product2", select2.value);
}

function loadSaved() {
    const saved1 = localStorage.getItem("product1");
    const saved2 = localStorage.getItem("product2");

    if (saved1 !== null) select1.value = saved1;
    if (saved2 !== null) select2.value = saved2;

    compareProducts();
}

select1.addEventListener("change", compareProducts);
select2.addEventListener("change", compareProducts);

populateDropdowns();
loadSaved();
