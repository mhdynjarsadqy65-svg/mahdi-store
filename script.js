file:///data/user/0/com.foxdebug.acodefree/files/public/Mahdi/Script.js
 producconstts = [
    {
        id: 1,
        name: "هدفون بی‌سیم",
        description: "هدفون باکیفیت و مدرن",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "ساعت هوشمند",
        description: "طراحی زیبا و کاربردی",
        price: 3800000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "کفش اسپرت",
        description: "مناسب استفاده روزانه",
        price: 1900000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "دوربین دیجیتال",
        description: "ثبت لحظه‌های زیبا",
        price: 5200000,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 5,
        name: "عینک آفتابی",
        description: "طراحی شیک و مدرن",
        price: 850000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 6,
        name: "کوله پشتی",
        description: "مناسب دانشگاه و سفر",
        price: 1200000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 7,
        name: "کیبورد مکانیکی",
        description: "مناسب بازی و کار",
        price: 2100000,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 8,
        name: "موس بی‌سیم",
        description: "دقت و سرعت بالا",
        price: 750000,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 9,
        name: "اسپیکر",
        description: "صدای شفاف و قدرتمند",
        price: 1600000,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 10,
        name: "عطر مردانه",
        description: "رایحه‌ای خاص و ماندگار",
        price: 1750000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
    },
    {
        id: 11,
        name: "کیف دستی",
        description: "زیبا و کاربردی",
        price: 1350000,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 12,
        name: "عینک طبی",
        description: "فریم سبک و زیبا",
        price: 950000,
        image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600"
    },
    {
        id: 13,
        name: "کنترلر بازی",
        description: "تجربه بهتر بازی",
        price: 2300000,
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },
    {
        id: 14,
        name: "تبلت",
        description: "مناسب مطالعه و سرگرمی",
        price: 8500000,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
    },
    {
        id: 15,
        name: "کفش روزمره",
        description: "راحت و سبک",
        price: 2200000,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },
    {
        id: 16,
        name: "هدفون گیمینگ",
        description: "مناسب بازی و مکالمه",
        price: 2900000,
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600"
    }
];

// SHOPPING CART

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("mahdiCart")) || [];
} catch (error) {
    cart = [];
}

const productList = document.getElementById("product-list");

function showProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-price">
                    ${product.price.toLocaleString("fa-IR")} تومان
                </div>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    افزودن به سبد خرید
                </button>

            </div>
        </div>
    `).join("");
}

function saveCart() {
    localStorage.setItem("mahdiCart", JSON.stringify(cart));
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    alert("محصول به سبد خرید اضافه شد!");
}

function toggleCart() {
    document.getElementById("cart-modal")
        .classList.toggle("active");

    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function updateCart() {
    saveCart();

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cart-count").textContent =
        count.toLocaleString("fa-IR");

    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cart.length === 0) {
        container.innerHTML = "<p>سبد خرید شما خالی است.</p>";
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>

                    <p>
                        ${(item.price * item.quantity)
                        .toLocaleString("fa-IR")} تومان
                    </p>

                    <div class="quantity-buttons">

                        <button onclick="changeQuantity(${item.id}, 1)">+</button>

                        ${item.quantity}

                        <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    </div>
                </div>

                <button class="remove-button"
                    onclick="removeItem(${item.id})">
                    حذف
                </button>

            </div>
        `).join("");
    }

    document.getElementById("cart-total").textContent =
        total.toLocaleString("fa-IR") + " تومان";
}
showProducts();
updateCart();
