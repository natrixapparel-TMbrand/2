const products = [
  {
    name: "VAPEPIE Mega 70000 Puffs",
    category: "Disposable",
    puffCount: "70,000",
    capacity: "High capacity",
    price: "EUR €45.00",
    image: "https://img.shopshop.cloud/uploader/846/70000_7d947a.jpg",
    description: "Large-capacity disposable with a bold display look and long-lasting flavor options.",
    specs: {
      Puffs: "Up to 70,000",
      Type: "Disposable",
      Charging: "Type-C",
      Style: "Big puff"
    },
    flavors: ["Blue Razz Ice", "Watermelon Ice", "Strawberry Kiwi", "Peach Mango", "Grape Ice", "Lemon Lime", "Sour Apple Ice", "Fresh Mint"]
  },
  {
    name: "VAPEPIE Matrix 50000 Puffs",
    category: "Disposable",
    puffCount: "50,000",
    capacity: "Smart display",
    price: "EUR €35.00",
    image: "https://img.shopshop.cloud/uploader/846/7fac6619575dc31adc990063f135a282.jpg",
    description: "A bold device style with a modern screen feel and a strong flavor lineup.",
    specs: {
      Puffs: "Up to 50,000",
      Type: "Disposable",
      Charging: "Type-C",
      Feature: "Display style"
    },
    flavors: ["Blueberry Raspberry", "Strawberry Watermelon", "Cherry Cola", "Mango Ice", "Pink Lemonade", "Grape", "Mint", "Random Mix"]
  },
  {
    name: "VAPEPIE Pro 40000 Puffs",
    category: "Disposable",
    puffCount: "40,000",
    capacity: "Rechargeable",
    price: "EUR €25.50",
    image: "https://img.shopshop.cloud/uploader/846/40000pro.jpg",
    description: "Compact everyday disposable with a rechargeable battery and smooth draw feel.",
    specs: {
      Puffs: "Up to 40,000",
      Battery: "Rechargeable",
      Charging: "Type-C",
      Design: "Portable"
    },
    flavors: ["Blue Razz Ice", "Sakura Mint", "Apple Peach", "Strawberry Punch", "Watermelon Lemon", "Banana Ice", "Mr. Blue", "Yummy Bear"]
  },
  {
    name: "VAPEPIE Max 40000 Puffs",
    category: "Disposable",
    puffCount: "40,000",
    capacity: "25 mL",
    price: "EUR €25.50",
    image: "https://img.shopshop.cloud/uploader/846/400001.jpg",
    description: "Visible e-liquid window, rechargeable power, and a wide selection of fruit and ice flavors.",
    specs: {
      Puffs: "Up to 40,000",
      Capacity: "25 mL",
      Battery: "900 mAh",
      Coil: "1.2 ohm mesh"
    },
    flavors: ["Blue Razz Ice", "Sakura Mint", "Sour Apple Ice", "Cranberry Grape", "Apple Peach", "Cherry Cola", "Strawberry Kiwi", "Watermelon Ice", "Blueberry Raspberry Lemonade", "Banana Ice", "Mango Pineapple Peach Ice", "Strawberry Punch", "Watermelon Lemon Sparkling Water", "Lemon Lime", "Pink Lemonade", "Fresh Mint"]
  },
  {
    name: "VAPEPIE Galactic Gleam 35000 Puffs",
    category: "Disposable",
    puffCount: "35,000",
    capacity: "Crystal style",
    price: "EUR €25.00",
    image: "https://img.shopshop.cloud/uploader/846/35000_af7768.jpg",
    description: "A bright, polished device style made for customers who want a standout look.",
    specs: {
      Puffs: "Up to 35,000",
      Type: "Disposable",
      Charging: "Type-C",
      Style: "Gloss finish"
    },
    flavors: ["Blue Razz", "Lush Ice", "Kiwi Passionfruit", "Peach Ice", "Strawberry Ice", "Cola Ice", "Mint", "Mixed Berry"]
  },
  {
    name: "VAPEPIE GhostAir 40000 Puffs",
    category: "Disposable",
    puffCount: "40,000",
    capacity: "Air draw",
    price: "EUR €25.50",
    image: "https://img.shopshop.cloud/uploader/846/40000_ed4c50.jpg",
    description: "Smooth, clean-looking disposable device with long puff life and familiar flavor picks.",
    specs: {
      Puffs: "Up to 40,000",
      Type: "Disposable",
      Charging: "Type-C",
      Profile: "Smooth draw"
    },
    flavors: ["Blue Ice", "Sour Apple", "Watermelon", "Strawberry Banana", "Grape", "Mango Peach", "Lemon Mint", "Random"]
  },
  {
    name: "VAPEPIE Ultra Phantom 30000 Puffs",
    category: "Disposable",
    puffCount: "30,000",
    capacity: "Phantom design",
    price: "EUR €22.00",
    image: "https://img.shopshop.cloud/uploader/846/212_924cc1.jpg",
    description: "A dark, sharp device look with an easy-to-browse flavor range.",
    specs: {
      Puffs: "Up to 30,000",
      Type: "Disposable",
      Charging: "Type-C",
      Design: "Phantom"
    },
    flavors: ["Blue Razz Cherry", "Grape Ice", "Pineapple Peach", "Watermelon Bubblegum", "Mint Ice", "Strawberry Kiwi", "Lemon Lime", "Cola"]
  },
  {
    name: "VAPEPIE FlexSwitch Pod 10000 Puffs",
    category: "Pod System",
    puffCount: "10,000",
    capacity: "Refill pod",
    price: "Sold out",
    image: "https://img.shopshop.cloud/uploader/846/10000_435b56.jpg",
    description: "Pod-based Vapepie option for visitors who want to compare replaceable flavors.",
    specs: {
      Puffs: "Up to 10,000",
      Type: "Pod system",
      Use: "Replaceable pod",
      Format: "Flavor pod"
    },
    flavors: ["Blueberry Ice", "Cool Mint", "Peach Mango", "Strawberry Kiwi", "Watermelon Ice", "Grape", "Apple Ice", "Mixed Fruit"]
  },
  {
    name: "VAPEPIE Ultra X Refill Pod 15000 Puffs",
    category: "Pod System",
    puffCount: "15,000",
    capacity: "Single pack",
    price: "Sold out",
    image: "https://img.shopshop.cloud/uploader/846/15000_a2f7f1.jpg",
    description: "Single refill pod listing with flavor details and no purchase controls.",
    specs: {
      Puffs: "Up to 15,000",
      Type: "Refill pod",
      Pack: "1 pod",
      Use: "Ultra X system"
    },
    flavors: ["Blue Razz Ice", "Strawberry Ice", "Mango Ice", "Mint", "Grape", "Watermelon", "Peach", "Sour Apple"]
  },
  {
    name: "VAPEPIE Ultra X Starter Kit",
    category: "Bundle",
    puffCount: "7 pods",
    capacity: "Device + pods",
    price: "EUR €55.99",
    image: "https://img.shopshop.cloud/uploader/846/15000_e529bd.jpg",
    description: "Starter kit catalog listing for showing the full device and pod set together.",
    specs: {
      Kit: "1 device + 7 pods",
      Type: "Starter kit",
      System: "Ultra X",
      Display: "Bundle"
    },
    flavors: ["Blue Razz Ice", "Mint", "Grape", "Mango Ice", "Watermelon Ice", "Strawberry Kiwi", "Lemon Lime"]
  }
];

const productGrid = document.querySelector("#productGrid");
const flavorCloud = document.querySelector("#flavorCloud");
const modal = document.querySelector("#productModal");
const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalDescription = document.querySelector("#modalDescription");
const modalSpecs = document.querySelector("#modalSpecs");
const modalPrice = document.querySelector("#modalPrice");
const modalFlavors = document.querySelector("#modalFlavors");
const ageGate = document.querySelector("#ageGate");

function renderProducts(filter = "all") {
  const visibleProducts = filter === "all" ? products : products.filter((product) => product.category === filter);

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <span class="badge">${product.category}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-meta">
          <span>${product.puffCount}</span>
          <span>${product.capacity}</span>
        </div>
        <div class="price-row">
          <span>Display price</span>
          <strong>${product.price}</strong>
        </div>
        <button class="view-button" type="button" data-product-index="${products.indexOf(product)}">View flavors</button>
      </div>
    </article>
  `).join("");
}

function renderFlavorCloud() {
  const allFlavors = [...new Set(products.flatMap((product) => product.flavors))].sort();
  flavorCloud.innerHTML = allFlavors.map((flavor) => `<span class="flavor-pill">${flavor}</span>`).join("");
}

function openProduct(index) {
  const product = products[index];
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalCategory.textContent = `${product.category} / ${product.puffCount}`;
  modalDescription.textContent = product.description;
  modalPrice.textContent = product.price;
  modalSpecs.innerHTML = Object.entries(product.specs).map(([label, value]) => `
    <div class="spec">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
  modalFlavors.innerHTML = product.flavors.map((flavor) => `<span class="flavor-pill">${flavor}</span>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProduct() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-index]");
  if (!button) return;
  openProduct(Number(button.dataset.productIndex));
});

document.querySelectorAll("[data-close-modal]").forEach((item) => {
  item.addEventListener("click", closeProduct);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProduct();
  }
});

document.querySelector("#enterSite").addEventListener("click", () => {
  ageGate.classList.add("hidden");
  document.body.classList.remove("age-locked");
  sessionStorage.setItem("vapepieAgeConfirmed", "true");
});

if (sessionStorage.getItem("vapepieAgeConfirmed") === "true") {
  ageGate.classList.add("hidden");
} else {
  document.body.classList.add("age-locked");
}

renderProducts();
renderFlavorCloud();
