import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getStockStatus } from '../data/products.js'
import { ArrowLeftIcon, MinusIcon, PlusIcon, CartIcon, WarningIcon } from '../assets/components/icons.jsx'
import StarRating from '../assets/components/StarRating.jsx'
import './pages.css'

function ProductDetail(props) {
	const { products, onAddToCart } = props
	const { id } = useParams()
	const navigate = useNavigate()
	const product = products.find((item) => String(item.id) === id)
	const [cartQty, setCartQty] = useState(1)

	if (!product) {
		return (
			<main className="page-shell">
				<div className="detail-not-found">
					<h1>Product not found</h1>
					<p>We couldn't find a product with that id.</p>
					<Link to="/" className="detail-back-link"><ArrowLeftIcon /> Back to products</Link>
				</div>
			</main>
		)
	}

	const stock = getStockStatus(product.quantity)
	const isOutOfStock = stock.level === 'out'
	const subtotal = product.price * product.quantity

	const handleAddToCart = () => {
		if (cartQty <= 0 || isOutOfStock) return
		onAddToCart?.({ ...product, quantity: cartQty, priceValue: product.price })
		navigate('/')
	}

	return (
		<main className="page-shell">
			<Link to="/" className="detail-back-link"><ArrowLeftIcon /> Back to products</Link>

			<article className="product-detail">
				<div className="product-detail__image">
					<img src={product.image} alt={`${product.name} preview`} />
					{stock.label && (
						<span className={`stock-badge stock-badge--${stock.level}`}>
							<WarningIcon /> {stock.label}
						</span>
					)}
				</div>

				<div className="product-detail__info">
					<span className="product-detail__category">{product.category}</span>
					<h1 className="product-detail__name">{product.name}</h1>
					<StarRating rating={product.rating} />
					<p className="product-detail__description">{product.description}</p>

					<dl className="product-detail__specs">
						<div className="product-detail__spec-row">
							<dt>Specification</dt>
							<dd>{product.specification}</dd>
						</div>
						<div className="product-detail__spec-row">
							<dt>Price</dt>
							<dd>${product.price.toFixed(2)}</dd>
						</div>
						<div className="product-detail__spec-row">
							<dt>Quantity in stock</dt>
							<dd className={stock.level !== 'ok' ? `is-${stock.level}` : ''}>
								{product.quantity}{stock.label ? ` (${stock.label})` : ''}
							</dd>
						</div>
						<div className="product-detail__spec-row">
							<dt>Subtotal</dt>
							<dd>${subtotal.toFixed(2)}</dd>
						</div>
					</dl>

					<div className="product-detail__cart-controls">
						<div className="menu-card__actions">
							<button type="button" className="counter-button" onClick={() => setCartQty((q) => Math.max(0, q - 1))} disabled={cartQty === 0 || isOutOfStock} aria-label="Decrease quantity">
								<MinusIcon />
							</button>
							<span className="menu-card__quantity" aria-live="polite">{cartQty}</span>
							<button type="button" className="counter-button" onClick={() => setCartQty((q) => q + 1)} disabled={isOutOfStock} aria-label="Increase quantity">
								<PlusIcon />
							</button>
						</div>
						<button type="button" className="add-to-cart-button" onClick={handleAddToCart} disabled={cartQty === 0 || isOutOfStock}>
							<CartIcon /> {isOutOfStock ? 'Out of stock' : 'Add to cart'}
						</button>
					</div>
				</div>
			</article>
		</main>
	)
}

export default ProductDetail
