import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import AppHeader from './assets/components/AppHeader.jsx'
import Home from './pages/Home.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import AddProduct from './pages/AddProduct.jsx'
import { defaultProducts } from './data/products.js'

let nextId = defaultProducts.length + 1

function App() {
	const [products, setProducts] = useState(defaultProducts)
	const [cartItems, setCartItems] = useState([])
	const [isCartOpen, setIsCartOpen] = useState(false)
	const [selectedCategory, setSelectedCategory] = useState('All')

	const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
	const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.priceValue, 0)
	const canOpenCart = cartItems.length > 0
	const categories = ['All', ...new Set(products.map((item) => item.category))]
	const filteredItems = selectedCategory === 'All' ? products : products.filter((item) => item.category === selectedCategory)
	const overallTotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0)

	const handleAddToCart = (item) => {
		setCartItems((current) => {
			const existing = current.find((entry) => entry.name === item.name)
			if (existing) {
				return current.map((entry) => (entry.name === item.name ? { ...entry, quantity: entry.quantity + item.quantity } : entry))
			}
			return [...current, item]
		})
	}

	const handleAddProduct = (newProduct) => {
		setProducts((current) => [...current, { ...newProduct, id: nextId++ }])
	}

	const toggleCart = () => {
		if (!canOpenCart) return
		setIsCartOpen((current) => !current)
	}

	return (
		<main className="page-shell">
			<AppHeader title="Mamon Sari Sari Store" cartCount={cartCount} canOpenCart={canOpenCart} isCartOpen={isCartOpen} onToggleCart={toggleCart} />
			<div className="top-actions">
				<Link to="/add-product" className="add-product-link">+ Add New Product</Link>
			</div>

			<Routes>
				<Route
					path="/"
					element={
						<Home
							products={products}
							filteredItems={filteredItems}
							categories={categories}
							selectedCategory={selectedCategory}
							setSelectedCategory={setSelectedCategory}
							onAddToCart={handleAddToCart}
							cartItems={cartItems}
							subtotal={subtotal}
							isCartOpen={isCartOpen}
							canOpenCart={canOpenCart}
							overallTotal={overallTotal}
						/>
					}
				/>
				<Route path="/product/:id" element={<ProductDetail products={products} onAddToCart={handleAddToCart} />} />
				<Route path="/add-product" element={<AddProduct onAddProduct={handleAddProduct} />} />
			</Routes>
		</main>
	)
}

export default App
