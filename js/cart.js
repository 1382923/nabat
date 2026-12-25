
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("nabat-cart")) || [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("nabat-cart", JSON.stringify(cart));
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // نمایش تعداد و مبلغ در صفحه محصولات
    const countElement = document.getElementById("cart-count");
    const totalElement = document.getElementById("cart-total");

    if (countElement) {
        countElement.textContent = count.toLocaleString("fa-IR");
    }

    if (totalElement) {
        totalElement.textContent = total.toLocaleString("fa-IR");
    }

    // نمایش تعداد در هدر و منوی پایین
    document.querySelectorAll(".cart-count-badge").forEach(element => {
        element.textContent = count.toLocaleString("fa-IR");
        element.style.display = count > 0 ? "inline-flex" : "none";
    });
}

// افزودن محصول به سبد خرید
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function() {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        button.textContent = "اضافه شد ✓";

        setTimeout(() => {
            button.textContent = "افزودن به سبد خرید";
        }, 1000);
    });
});

// نمایش اطلاعات سبد خرید هنگام باز شدن هر صفحه
updateCart();
