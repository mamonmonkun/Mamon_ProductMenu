import { useState } from 'react'
import './App.css'
import AppHeader from './assets/components/AppHeader.jsx'
import MenuGrid from './assets/components/MenuGrid.jsx'
import CartSidebar from './assets/components/CartSidebar.jsx'
import pizzaImage from './assets/pictures/pizza.webp'
import burgerImage from './assets/pictures/burger.webp'
import saladImage from './assets/pictures/salad.webp'
import soupImage from './assets/pictures/Soup.jfif'
import lemonTeaImage from './assets/pictures/LemonTea.jfif'
import friesImage from './assets/pictures/fries.jfif'
import cookiesImage from './assets/pictures/cookies.jfif'
import icedCoffeeImage from './assets/pictures/iced coffee.jfif'
import juiceImage from './assets/pictures/juice.jfif'
import hotdogImage from './assets/pictures/hotdog.jfif'

const menuItems = [
	{ id: 1, name: 'Pizza', price: '$12', priceValue: 12, rating: '⭐ 4.4', description: 'Classic cheese pizza with a crisp crust.', category: 'food', variant: 'pizza', image: pizzaImage, initialQuantity: 0 },
	{ id: 2, name: 'Burger', price: '$10', priceValue: 10, rating: '⭐ 4.5', description: 'Juicy grilled burger with fresh toppings.', category: 'food', variant: 'burger', image: burgerImage, initialQuantity: 0 },
	{ id: 3, name: 'Salad', price: '$20', priceValue: 20, rating: '⭐ 4.7', description: 'Fresh greens with crunchy vegetables.', category: 'food', variant: 'salad', image: saladImage, initialQuantity: 0 },
	{ id: 4, name: 'Soup', price: '$9', priceValue: 9, rating: '⭐ 4.6', description: 'Warm and comforting soup of the day.', category: 'food', variant: 'soup', image: soupImage, initialQuantity: 0 },
	{ id: 5, name: 'Lemon Tea', price: '$4', priceValue: 4, rating: '⭐ 4.8', description: 'Refreshing citrus tea served chilled.', category: 'drinks', variant: 'lemontea', image: lemonTeaImage, initialQuantity: 0 },
	{ id: 6, name: 'Fries', price: '$5', priceValue: 5, rating: '⭐ 4.3', description: 'Golden crispy fries with sea salt.', category: 'food', variant: 'fries', image: friesImage, initialQuantity: 0 },
	{ id: 7, name: 'Cookies', price: '$3', priceValue: 3, rating: '⭐ 4.6', description: 'Soft baked cookies with chocolate chips.', category: 'food', variant: 'cookies', image: cookiesImage, initialQuantity: 0 },
	{ id: 8, name: 'Iced Coffee', price: '$6', priceValue: 6, rating: '⭐ 4.7', description: 'Cool and creamy iced coffee.', category: 'drinks', variant: 'icedcoffee', image: icedCoffeeImage, initialQuantity: 0 },
	{ id: 9, name: 'Juice', price: '$4', priceValue: 4, rating: '⭐ 4.5', description: 'Freshly squeezed fruit juice.', category: 'drinks', variant: 'juice', image: juiceImage, initialQuantity: 0 },
	{ id: 10, name: 'Hotdog', price: '$7', priceValue: 7, rating: '⭐ 4.4', description: 'Classic hotdog with mustard and ketchup.', category: 'food', variant: 'hotdog', image: hotdogImage, initialQuantity: 0 },
]

function App() {
	const [cartItems, setCartItems] = useState([])
	const [isCartOpen, setIsCartOpen] = useState(false)
	const [selectedCategory, setSelectedCategory] = useState('All')
	const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
	const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.priceValue, 0)
	const canOpenCart = cartItems.length > 0
	const categories = ['All', ...new Set(menuItems.map((item) => item.category))]
	const filteredItems = selectedCategory === 'All' ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

	const handleAddToCart = (item) => {
		setCartItems((current) => {
			const existing = current.find((entry) => entry.name === item.name)
			if (existing) {
				return current.map((entry) => (entry.name === item.name ? { ...entry, quantity: entry.quantity + item.quantity } : entry))
			}
			return [...current, item]
		})
	}

	const toggleCart = () => {
		if (!canOpenCart) return
		setIsCartOpen((current) => !current)
	}

	return (
		<main className="page-shell">
			<AppHeader title="Mamon Sari Sari Store" cartCount={cartCount} canOpenCart={canOpenCart} isCartOpen={isCartOpen} onToggleCart={toggleCart} />
			<nav className="category-nav" aria-label="Product categories">
				{categories.map((category) => (
					<button
						key={category}
						type="button"
						className={`category-nav__button ${selectedCategory === category ? 'is-active' : ''}`}
						onClick={() => setSelectedCategory(category)}
						aria-pressed={selectedCategory === category}
					>
						{category.charAt(0).toUpperCase() + category.slice(1)}
					</button>
				))}
			</nav>
			<div className="content-layout">
				<MenuGrid menuItems={filteredItems} onAddToCart={handleAddToCart} />
				{isCartOpen && canOpenCart ? <CartSidebar cartItems={cartItems} subtotal={subtotal} /> : null}
			</div>
		</main>
	)
}

export default App
