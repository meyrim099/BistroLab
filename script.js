
const dishes = [
    {
        name: "Бургер",
        price: 1800,
        calories: 520,
        emoji: "🍔"
    },
    {
        name: "Цезарь салаты",
        price: 1500,
        calories: 320,
        emoji: "🥗"
    },
    {
        name: "Көкөніс сорпасы",
        price: 900,
        calories: 180,
        emoji: "🍲"
    },
    {
        name: "Пицца",
        price: 2500,
        calories: 650,
        emoji: "🍕"
    },
    {
        name: "Жеміс салаты",
        price: 1200,
        calories: 250,
        emoji: "🍓"
    }
];

function showMenu(filter) {
    const menu = document.getElementById("menuList");

    menu.innerHTML = "";

    dishes.forEach(dish => {
        if (filter === "light" && dish.calories >= 400) {
            return;
        }

        menu.innerHTML += `
            <div class="card">
                <div class="emoji">${dish.emoji}</div>
                <h3>${dish.name}</h3>
                <p>${dish.calories} ккал</p>
                <p class="price">${dish.price} тг</p>
                ${
                    dish.calories < 400
                    ? '<div class="tag">Жеңіл тағам</div>'
                    : ''
                }
            </div>
        `;
    });
}

showMenu("all");
