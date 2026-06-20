const products = [
    {
        id: 1,
        name: "Laptop",
        price: 750,
        vendor: "Tech Store",
        image: "https://via.placeholder.com/300x200?text=Laptop"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 500,
        vendor: "Tech Store",
        image: "https://via.placeholder.com/300x200?text=Phone"
    },
    {
        id: 3,
        name: "T-Shirt",
        price: 25,
        vendor: "Fashion Hub",
        image: "https://via.placeholder.com/300x200?text=T-Shirt"
    },
    {
        id: 4,
        name: "Sneakers",
        price: 60,
        vendor: "Fashion Hub",
        image: "https://via.placeholder.com/300x200?text=Shoes"
    },
    {
        id: 5,
        name: "Wall Clock",
        price: 40,
        vendor: "Home Decor",
        image: "https://via.placeholder.com/300x200?text=Clock"
    },
    {
        id: 6,
        name: "Table Lamp",
        price: 35,
        vendor: "Home Decor",
        image: "https://via.placeholder.com/300x200?text=Lamp"
    }
];

let cartCount = 0;

const productContainer = document.getElementById("product-container");
const searchInput = document.getElementById("search");
const cartCounter = document.getElementById("cart-count");

function displayProducts(productList) {
    productContainer.innerHTML = "";

    productList.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="vendor">${product.vendor}</p>
                    <p class="price">$${product.price}</p>
                    <button class="add-cart" onclick="addToCart()">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart() {
    cartCount++;
    cartCounter.textContent = cartCount;
}

displayProducts(products);

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        const vendor = button.dataset.vendor;

        if (vendor === "all") {
            displayProducts(products);
        } else {
            const filtered = products.filter(
                product => product.vendor === vendor
            );
            displayProducts(filtered);
        }
    });
});