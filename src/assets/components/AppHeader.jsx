function AppHeader(props) {
	const { title, cartCount, canOpenCart, isCartOpen, onToggleCart } = props

	return (
		<header className="app-header">
			<h1 className="app-title">{title}</h1>
			<button type="button" className="cart-pill" aria-live="polite" aria-expanded={isCartOpen} disabled={!canOpenCart} onClick={onToggleCart}>
				Cart: {cartCount}
			</button>
		</header>
	)
}

export default AppHeader
