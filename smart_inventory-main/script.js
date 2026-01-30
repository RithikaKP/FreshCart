let inventory = JSON.parse(localStorage.getItem("inventory")) || [];
let editId = null;

const addItemBtn = document.getElementById("add-item-btn");
const nameInput = document.getElementById("item-name");
const qtyInput = document.getElementById("item-qty");
const categoryInput = document.getElementById("item-category");
const expiryInput = document.getElementById("item-expiry");
const inventoryGrid = document.getElementById("inventory-grid");
const shoppingListDiv = document.getElementById("shopping-list");
const searchInput = document.getElementById("search-input");

// Check expired
function isExpired(dateString) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(dateString);
    expiry.setHours(0, 0, 0, 0);
    return expiry <= today;
}

// Check low stock
function isLowStock(qtyString) {
    const num = parseFloat(qtyString);
    return !isNaN(num) && num <= 1;
}

// Navigation
function showPage(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    if (id === "inventory") renderInventory();
    if (id === "shopping") renderShoppingList();
}

// Save
function saveInventory() {
    localStorage.setItem("inventory", JSON.stringify(inventory));
}

// Render inventory
function renderInventory(sortBy = null) {
    inventoryGrid.innerHTML = "";

    let filtered = inventory.filter(item =>
        item.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
        item.category.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    if (sortBy === 'expiry') filtered.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
    if (sortBy === 'quantity') filtered.sort((a, b) => parseFloat(a.quantity) - parseFloat(b.quantity));

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        setTimeout(() => card.classList.add("show"), 50);

        let icon = "🛒";
        if (item.category === "Dairy") icon = "🥛";
        if (item.category === "Vegetables") icon = "🥦";
        if (item.category === "Fruits") icon = "🍎";
        if (item.category === "Grains") icon = "🌾";

        if (isLowStock(item.quantity)) {
            card.classList.add("low-stock");
        } else if (isExpired(item.expiry)) {
            card.classList.add("expired");
        } else {
            card.classList.add("good");
        }

        card.innerHTML = `
            <h3>${icon} ${item.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>Category: ${item.category}</p>
            <p>Expiry: ${item.expiry}</p>

            <div class="actions">
                <button class="btn-edit" onclick="editItem(${item.id})">Edit</button>
                <button class="btn-delete" onclick="deleteItem(${item.id}, this)">Delete</button>
            </div>
        `;

        inventoryGrid.appendChild(card);
    });
}

function deleteItem(id, btn) {
    const card = btn.closest(".card");
    card.style.opacity = 0;

    setTimeout(() => {
        inventory = inventory.filter(i => i.id !== id);
        saveInventory();
        renderInventory();
    }, 300);
}

// Shopping List
function renderShoppingList() {
    const listItems = inventory.filter(item =>
        isLowStock(item.quantity) || isExpired(item.expiry)
    );

    if (listItems.length === 0) {
        shoppingListDiv.innerHTML = "<p>Everything is stocked and fresh!</p>";
        return;
    }

    shoppingListDiv.innerHTML =
        "<ul>" +
        listItems.map(item =>
            `<li>${item.name} (${item.quantity}) - ${item.category} - Expires: ${item.expiry}</li>`
        ).join('') +
        "</ul>";
}

// Add or Edit
function addItem() {
    const name = nameInput.value.trim();
    const qty = qtyInput.value.trim();
    const category = categoryInput.value;
    const expiry = expiryInput.value;

    if (!name) {
        alert("Please enter an item name!");
        return;
    }
    if (!qty) {
        alert("Please enter a quantity!");
        return;
    }
    if (!expiry) {
        alert("Please enter a valid expiry date! (Note: Dates like Feb 30th are invalid)");
        return;
    }

    if (editId !== null) {
        const item = inventory.find(i => i.id === editId);
        item.name = name;
        item.quantity = qty;
        item.category = category;
        item.expiry = expiry;
        editId = null;
    } else {
        const id = inventory.length ? inventory[inventory.length - 1].id + 1 : 1;
        inventory.push({ id, name, quantity: qty, category, expiry });
    }

    nameInput.value = "";
    qtyInput.value = "";
    categoryInput.value = "Dairy";
    expiryInput.value = "";

    saveInventory();
    renderInventory();
    showPage("inventory");
}

function editItem(id) {
    const item = inventory.find(i => i.id === id);
    nameInput.value = item.name;
    qtyInput.value = item.quantity;
    categoryInput.value = item.category;
    expiryInput.value = item.expiry;
    editId = id;
    showPage("add");
}

function sortInventory(criteria) {
    renderInventory(criteria);
}

addItemBtn.addEventListener("click", addItem);
renderInventory();
