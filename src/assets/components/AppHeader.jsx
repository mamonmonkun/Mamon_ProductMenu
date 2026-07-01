import { CartIcon } from './icons.jsx'
import mascotLogo from '../mascot-logo.svg'

function AppHeader(props) {
	const { title, cartCount, canOpenCart, isCartOpen, onToggleCart } = props

	return (
		<header className="app-header">
			<div className="app-brand">
				<img src={mascotLogo} alt="Mamon Sari-Sari Store mascot" className="app-logo" />
				<h1 className="app-title">{title}</h1>
			</div>
			<button
				type="button"
				className="cart-pill"
				aria-live="polite"
				aria-expanded={isCartOpen}
				disabled={!canOpenCart}
				onClick={onToggleCart}
			>
				<CartIcon />
				<span>Cart</span>
				{cartCount > 0 && <span className="cart-pill__count">{cartCount}</span>}
			</button>
		</header>
	)
}

export default AppHeader
