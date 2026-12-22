// Получение элементов страницы

const catalog = document.querySelector("#catalog-list");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const banner = document.querySelector("#banner");

const cartList = document.querySelector("#cart-list");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const clearCartBtn = document.querySelector("#clear-cart");

const orderForm = document.querySelector("#order-form");
const orderMessage = document.querySelector("#order-message");

const deliverySelect = document.querySelector("#delivery");
const deliveryMessage = document.querySelector("#delivery-message");

// Список букетов
const bouquets = [
    {
        title: "Розовые розы",
        category: "Розы",
        price: 3500,
        image: "assets/images/roseroses.jpg"
    },
    {
        title: "Белые тюльпаны",
        category: "Тюльпаны",
        price: 2800,
        image: "assets/images/whitetulips.jpg"
    },
    {
        title: "Розовые пионы",
        category: "Пионы",
        price: 3000,
        image: "assets/images/rosepeonies.jpg"
    },
    {
        title: "Нежное настроение",
        category: "Сборные",
        price: 4000,
        image: "assets/images/flower1.jpg"
    },
    {
        title: "Полевые цветы",
        category: "Сборные",
        price: 3200,
        image: "assets/images/flower2.jpg"
    },
    {
        title: "Авторский букет",
        category: "Сборные",
        price: 4200,
        image: "assets/images/flower3.jpg"
    }
];

// Корзина
let cart = [];

// Дополнительные товары
const extras = [
    { title: "Открытка к букету", price: 150 },
    { title: "Подарочная упаковка", price: 200 }
];

// Отображение букетов
function showBouquets() {

    catalog.innerHTML = "";

    bouquets.forEach((bouquet, index) => {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = bouquet.image;
        img.alt = bouquet.title;

        const name = document.createElement("h3");
        name.textContent = bouquet.title;

        const category = document.createElement("p");
        category.textContent = bouquet.category;

        const price = document.createElement("p");
        price.textContent = bouquet.price + " ₽";

        const addBtn = document.createElement("button");
        addBtn.textContent = "В корзину";

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(addBtn);

        catalog.appendChild(card);

        // Добавление букета в корзину

        addBtn.addEventListener("click", () => {
            cart.push(bouquet);
            showCart();

            banner.textContent = "Букет добавлен в корзину";
            banner.classList.remove("hidden");
        });

        // Подсветка карточки

        card.addEventListener("mouseover", () => {
            card.classList.add("highlight");
        });

        card.addEventListener("mouseout", () => {
            card.classList.remove("highlight");
        });

    });

}

// Поиск и фильтрация букетов
function filterBouquets() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;

    const cards = catalog.querySelectorAll(".card");

    cards.forEach((card, index) => {

        const title = bouquets[index].title.toLowerCase();
        const category = bouquets[index].category;

        if (
            (title.includes(searchText)) &&
            (selectedCategory === "all" || category === selectedCategory)
        ) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });

}

// Поиск при вводе текста

searchInput.addEventListener("input", () => {
    filterBouquets();
});

// Фильтрация по категории
categorySelect.addEventListener("change", () => {
    filterBouquets();
});

// Покупка товаров из таблицы
const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const title = button.dataset.title;

        let product = bouquets.find((item) => item.title === title);

        if (!product) {
            product = extras.find((item) => item.title === title);
        }

        if (product) {
            cart.push(product);
            showCart();

            banner.textContent = title + " добавлен в корзину";
            banner.classList.remove("hidden");
        }
    });
});

// Отображение корзины
function showCart() {

    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((bouquet, index) => {

        const line = document.createElement("div");
        line.classList.add("cart-line");

        const name = document.createElement("p");
        name.textContent = bouquet.title + " — " + bouquet.price + " ₽";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Удалить";
        deleteBtn.classList.add("delete-btn");

        line.appendChild(name);
        line.appendChild(deleteBtn);

        cartList.appendChild(line);

        total = total + bouquet.price;

        // Удаление букета из корзины

        deleteBtn.addEventListener("click", () => {
            cart.splice(index, 1);
            showCart();
        });

    });

    cartCount.textContent = cart.length;
    cartTotal.textContent = total;

}

// Очистка корзины
clearCartBtn.addEventListener("click", () => {

    cart = [];
    showCart();

    banner.textContent = "Корзина очищена";
    banner.classList.remove("hidden");

});

// Сообщение при выборе способа получения
deliverySelect.addEventListener("change", () => {
    if (deliverySelect.value === "Доставка") {
        deliveryMessage.textContent = "Наш менеджер позвонит вам для уточнения адреса доставки.";
    } else if (deliverySelect.value === "Самовывоз") {
        deliveryMessage.textContent = "Наш менеджер позвонит вам для уточнения адреса и времени получения заказа.";
    } else {
        deliveryMessage.textContent = "";
    }
});

// Оформление заказа
orderForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const phonePattern = /^\+?[0-9\s()-]{10,20}$/;
    const delivery = deliverySelect.value;
    const agreement = document.querySelector("#agreement").checked;

    // Проверка заполнения полей

    if (!name || !phone || !delivery || !agreement) {
        orderMessage.textContent = "Заполните обязательные поля";
        orderMessage.classList.add("error");
        orderMessage.classList.remove("success");
        return;
    }

    // Проверка формата телефона
    if (!phonePattern.test(phone)) {
        orderMessage.textContent = "Введите корректный номер телефона";
        orderMessage.classList.add("error");
        orderMessage.classList.remove("success");
        return;
    }

    // Проверка корзины

    if (cart.length === 0) {
        orderMessage.textContent = "Сначала добавьте букет в корзину";
        orderMessage.classList.add("error");
        orderMessage.classList.remove("success");
        return;
    }

    orderMessage.textContent = "Спасибо за заказ, " + name + "! Мы скоро с вами свяжемся.";
    orderMessage.classList.remove("error");
    orderMessage.classList.add("success");

    cart = [];
    showCart();

    orderForm.reset();
    deliveryMessage.textContent = "";

});

// Первоначальное отображение
showBouquets();
showCart();
