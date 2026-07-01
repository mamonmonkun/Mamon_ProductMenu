import { useState } from 'react'
import { Link } from 'react-router-dom'
import './menu.css'
import { getStockStatus } from '../../data/products.js'
import { MinusIcon, PlusIcon, WarningIcon, CartIcon } from './icons.jsx'
import StarRating from './StarRating.jsx'

function MenuCard(props) {
	const { item, onAddToCart } = props
	const [cartQty, setCartQty] = useState(0)
	const stock = getStockStatus(item.quantity)
	const isOutOfStock = stock.level === 'out'
	const subtotal = item.price * item.quantity

	const addToCart = () => {
		if (cartQty <= 0 || isOutOfStock) return
		onAddToCart?.({ ...item, quantity: cartQty, priceValue: item.price })
		setCartQty(0)
	}

	return (
		<article className={`menu-card ${stock.level !== 'ok' ? `menu-card--${stock.level}` : ''}`}>
			<Link to={`/product/${item.id}`} className="menu-card__image">
				<img className="menu-card__image-frame" src={item.image} alt={`${item.name} preview`} loading="lazy" />
				{stock.label && (
					<span className={`stock-badge stock-badge--${stock.level}`}>
						<WarningIcon /> {stock.label}
					</span>
				)}
				<span className="menu-card__category-tag">{item.category}</span>
			</Link>

			<div className="menu-card__details" aria-label="Menu details">
				<Link to={`/product/${item.id}`} className="menu-card__name-link">
					<span className="menu-card__name">{item.name}</span>
				</Link>
				<span className="menu-card__price">${item.price.toFixed(2)}</span>
				<p className="menu-card__description">{item.description}</p>
				<StarRating rating={item.rating} />
				<div className="menu-card__stats">
					<span className={`menu-card__stock menu-card__stock--${stock.level}`}>
						Qty: {item.quantity}
					</span>
					<span className="menu-card__subtotal">Subtotal: ${subtotal.toFixed(2)}</span>
				</div>
			</div>

			<div className="menu-card__actions">
				<button type="button" className="counter-button" onClick={() => setCartQty((q) => Math.max(0, q - 1))} disabled={cartQty === 0 || isOutOfStock} aria-label={`Decrease ${item.name} quantity`}>
					<MinusIcon />
				</button>
				<span className="menu-card__quantity" aria-live="polite">
					{cartQty}
				</span>
				<button type="button" className="counter-button" onClick={() => setCartQty((q) => q + 1)} disabled={isOutOfStock} aria-label={`Increase ${item.name} quantity`}>
					<PlusIcon />
				</button>
			</div>

			<button type="button" className="add-to-cart-button" onClick={addToCart} disabled={cartQty === 0 || isOutOfStock}>
				<CartIcon /> {isOutOfStock ? 'Out of stock' : 'Add to cart'}
			</button>
		</article>
	)
}

export default MenuCard
