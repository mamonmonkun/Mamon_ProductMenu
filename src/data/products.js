import pizzaImage from '../assets/pictures/pizza.webp'
import burgerImage from '../assets/pictures/burger.webp'
import saladImage from '../assets/pictures/salad.webp'
import soupImage from '../assets/pictures/Soup.jfif'
import lemonTeaImage from '../assets/pictures/LemonTea.jfif'
import friesImage from '../assets/pictures/fries.jfif'
import cookiesImage from '../assets/pictures/cookies.jfif'
import icedCoffeeImage from '../assets/pictures/iced coffee.jfif'
import juiceImage from '../assets/pictures/juice.jfif'
import hotdogImage from '../assets/pictures/hotdog.jfif'

// Each product carries everything the Pre-Final Exam spec asks for:
// image, name, category, description, specification, rating, price, and
// a stock quantity used to compute the per-product subtotal
// (price x quantity) and to trigger the "Low Stock" highlight (< 5).
export const defaultProducts = [
	{ id: 1, name: 'Pizza', category: 'food', price: 12, quantity: 12, rating: 4.4, description: 'Classic cheese pizza with a crisp crust.', specification: '12-inch, thin crust, mozzarella & tomato sauce', image: pizzaImage },
	{ id: 2, name: 'Burger', category: 'food', price: 10, quantity: 3, rating: 4.5, description: 'Juicy grilled burger with fresh toppings.', specification: 'Beef patty, lettuce, tomato, cheese, brioche bun', image: burgerImage },
	{ id: 3, name: 'Salad', category: 'food', price: 20, quantity: 20, rating: 4.7, description: 'Fresh greens with crunchy vegetables.', specification: 'Mixed greens, cherry tomato, cucumber, vinaigrette', image: saladImage },
	{ id: 4, name: 'Soup', category: 'food', price: 9, quantity: 2, rating: 4.6, description: 'Warm and comforting soup of the day.', specification: '350ml serving, served hot', image: soupImage },
	{ id: 5, name: 'Lemon Tea', category: 'drinks', price: 4, quantity: 30, rating: 4.8, description: 'Refreshing citrus tea served chilled.', specification: '16oz cup, served over ice', image: lemonTeaImage },
	{ id: 6, name: 'Fries', category: 'food', price: 5, quantity: 4, rating: 4.3, description: 'Golden crispy fries with sea salt.', specification: 'Regular serving, sea salt seasoning', image: friesImage },
	{ id: 7, name: 'Cookies', category: 'food', price: 3, quantity: 25, rating: 4.6, description: 'Soft baked cookies with chocolate chips.', specification: 'Pack of 2, chocolate chip', image: cookiesImage },
	{ id: 8, name: 'Iced Coffee', category: 'drinks', price: 6, quantity: 18, rating: 4.7, description: 'Cool and creamy iced coffee.', specification: '16oz cup, whole milk', image: icedCoffeeImage },
	{ id: 9, name: 'Juice', category: 'drinks', price: 4, quantity: 0, rating: 4.5, description: 'Freshly squeezed fruit juice.', specification: '12oz cup, seasonal fruit', image: juiceImage },
	{ id: 10, name: 'Hotdog', category: 'food', price: 7, quantity: 15, rating: 4.4, description: 'Classic hotdog with mustard and ketchup.', specification: 'All-beef frank, mustard, ketchup', image: hotdogImage },
]

export const LOW_STOCK_THRESHOLD = 5

// Single source of truth for stock badges so every page (card, detail)
// agrees on what counts as "out" vs "low" vs normal stock.
export function getStockStatus(quantity) {
	if (quantity <= 0) return { level: 'out', label: 'Out of Stock' }
	if (quantity < LOW_STOCK_THRESHOLD) return { level: 'low', label: 'Low Stock' }
	return { level: 'ok', label: null }
}

