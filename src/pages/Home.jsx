import MenuGrid from '../assets/components/MenuGrid.jsx'
import CartSidebar from '../assets/components/CartSidebar.jsx'

function Home(props) {
	const {
		products,
		filteredItems,
		categories,
		selectedCategory,
		setSelectedCategory,
		onAddToCart,
		cartItems,
		subtotal,
		isCartOpen,
		canOpenCart,
		overallTotal,
	} = props

	return (
		<>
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

			<div className="overall-total-bar">
				<span>Total products: {products.length}</span>
				<span>Overall inventory value: ${overallTotal.toFixed(2)}</span>
			</div>

			<div className="content-layout">
				<MenuGrid menuItems={filteredItems} onAddToCart={onAddToCart} />
				{isCartOpen && canOpenCart ? <CartSidebar cartItems={cartItems} subtotal={subtotal} /> : null}
			</div>
		</>
	)
}

export default Home
