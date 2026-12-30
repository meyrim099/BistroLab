
from models import Dish

menu = [
    Dish("Бургер", 1800, 520),
    Dish("Цезарь салаты", 1500, 320),
    Dish("Көкөніс сорпасы", 900, 180),
    Dish("Пицца", 2500, 650),
    Dish("Жеміс салаты", 1200, 250)
]

print("=" * 40)
print("          BISTROLAB")
print("          КАФЕ МӘЗІРІ")
print("=" * 40)

for dish in menu:
    print(dish)

    if dish.is_light():
        print("  Жеңіл тағам")

    print("-" * 40)

print("Мәзірдегі тағам саны:", len(menu))
