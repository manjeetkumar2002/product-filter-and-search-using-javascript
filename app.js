const clothingData = [
  // Topwear
  {
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    name: "Classic White T-Shirt",
    price: 24.99,
    category: "topwear"
  },
  {
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
    name: "Striped Cotton Shirt",
    price: 45.50,
    category: "topwear"
  },
  {
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
    name: "Premium Polo Shirt",
    price: 39.99,
    category: "topwear"
  },
  {
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990",
    name: "Casual Hoodie",
    price: 65.00,
    category: "topwear"
  },

  // Bottomwear
  {
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    name: "Slim Fit Jeans",
    price: 79.99,
    category: "bottomwear"
  },
  {
    image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09",
    name: "Chino Pants",
    price: 55.00,
    category: "bottomwear"
  },
  {
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80",
    name: "Cargo Shorts",
    price: 42.50,
    category: "bottomwear"
  },
  {
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a",
    name: "Classic Denim Shorts",
    price: 35.99,
    category: "bottomwear"
  },

  // Jackets
  {
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    name: "Leather Biker Jacket",
    price: 199.99,
    category: "jacket"
  },
  {
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    name: "Denim Jacket",
    price: 89.50,
    category: "jacket"
  },
  {
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105",
    name: "Winter Parka",
    price: 149.99,
    category: "jacket"
  },
  {
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3",
    name: "Bomber Jacket",
    price: 120.00,
    category: "jacket"
  },

  // Watches
  {
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    name: "Classic Leather Watch",
    price: 159.99,
    category: "watch"
  },
  {
    image: "https://images.unsplash.com/photo-1547996160-81dfd58739ec",
    name: "Sport Digital Watch",
    price: 89.99,
    category: "watch"
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    name: "Luxury Gold Watch",
    price: 299.99,
    category: "watch"
  },
  {
    image: "https://images.unsplash.com/photo-1526045431048-f857369baa09",
    name: "Minimalist Silver Watch",
    price: 125.50,
    category: "watch"
  }
];

const cardContainer = document.getElementById("card-container");
const allBtn = document.getElementById("all");
const topwearBtn = document.getElementById("topwear");
const bottomwearBtn = document.getElementById("bottomwear");
const jacketBtn = document.getElementById("jacket"); // Added jacket button
const watchBtn = document.getElementById("watch");
const searchBtn = document.getElementById("search")

function generateCard(cloth){
    return `<div class="card mt-3">
  <img src="${cloth.image}" class="card-img-top" alt="${cloth.name}" height="260px">
  <div class="card-body">
    <h5 class="card-title">${cloth.name}</h5>
    <p class="card-text">$${cloth.price}</p>
    <span class="badge bg-secondary">${cloth.category}</span>
  </div>
</div>`;
}

function renderCards(data) {
    cardContainer.innerHTML = "";
    data.forEach(cloth => {
        const cardElement = document.createElement('div');
        cardElement.className="col-12 col-sm-6 col-md-4"
        cardElement.innerHTML = generateCard(cloth);
        cardContainer.appendChild(cardElement);
    });
}

// Initial render
renderCards(clothingData);

// Get all filter buttons
const filterButtons = [allBtn, topwearBtn, bottomwearBtn, jacketBtn, watchBtn];

function setActiveButton(activeButton) {
    // Remove active styles from all buttons
    filterButtons.forEach(button => {
        button.classList.remove("bg-primary", "text-white", "btn-primary");
        button.classList.add("btn-outline-primary");
    });   
    // Add active styles to clicked button
    activeButton.classList.remove("btn-outline-primary");
    activeButton.classList.add("bg-primary", "text-white", "btn-primary");
}

// Event listeners with active state management
allBtn.addEventListener('click', () => {
    setActiveButton(allBtn);
    renderCards(clothingData);
});

topwearBtn.addEventListener('click', () => {
    setActiveButton(topwearBtn);
    const filteredData = clothingData.filter(cloth => cloth.category === "topwear");
    renderCards(filteredData);
});

bottomwearBtn.addEventListener('click', () => {
    setActiveButton(bottomwearBtn);
    const filteredData = clothingData.filter(cloth => cloth.category === "bottomwear");
    renderCards(filteredData);
});

jacketBtn.addEventListener('click', () => {
    setActiveButton(jacketBtn);
    const filteredData = clothingData.filter(cloth => cloth.category === "jacket");
    renderCards(filteredData);
});

watchBtn.addEventListener('click', () => {
    setActiveButton(watchBtn);
    const filteredData = clothingData.filter(cloth => cloth.category === "watch");
    renderCards(filteredData);
});

// Set initial active state
setActiveButton(allBtn);

searchBtn.addEventListener("click",()=>{
    const inputText = document.getElementById("input").value
    console.log(inputText)

    const filterData = clothingData.filter(cloth=>cloth.name.toLowerCase().includes(inputText.toLowerCase()))
    renderCards(filterData)
})