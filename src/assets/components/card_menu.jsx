import { useState } from 'react'
import './menu.css'
import pizzaImage from '../pictures/pizza.webp'
import burgerImage from '../pictures/burger.webp'
import saladImage from '../pictures/salad.webp'
import soupImage from '../pictures/Soup.jfif'
import lemonTeaImage from '../pictures/LemonTea.jfif'

const cardImages = {
	pizza: pizzaImage,
	burger: burgerImage,
	salad: saladImage,
	soup: soupImage,
	lemontea: lemonTeaImage,
	lemonTea: lemonTeaImage,
}

function MenuCard(props) {
	const { item, onAddToCart } = props
	const [quantity, setQuantity] = useState(item.initialQuantity ?? 0)
	const imageSrc = item.image ?? cardImages[item.variant] ?? pizzaImage

	const addToCart = () => {
		if (quantity <= 0) return
		onAddToCart?.({ ...item, quantity })
		setQuantity(0)
	}

	return (
		<article className="menu-card">
			<div className="menu-card__image">
				<img className="menu-card__image-frame" src={imageSrc} alt={`${item.name} preview`} />
			</div>

			<div className="menu-card__details" aria-label="Menu details">
				<span className="menu-card__name">{item.name}</span>
				<span className="menu-card__price">{item.price}</span>
				<p className="menu-card__description">{item.description}</p>
				<span className="menu-card__rating">{item.rating}</span>
			</div>

			<div className="menu-card__actions">
				<button type="button" className="counter-button" onClick={() => setQuantity((q) => Math.max(0, q - 1))} disabled={quantity === 0}>
					-
				</button>
				<span className="menu-card__quantity" aria-live="polite">
					{quantity}
				</span>
				<button type="button" className="counter-button" onClick={() => setQuantity((q) => q + 1)}>
					+
				</button>
			</div>

			<button type="button" className="add-to-cart-button" onClick={addToCart} disabled={quantity === 0}>
				Add to cart
			</button>
		</article>
	)
}

export default MenuCard
