import { CartIcon } from './icons.jsx'

function CartSidebar(props) {
	const { cartItems, subtotal } = props

	return (
		<aside className="cart-sidebar" aria-label="Shopping cart">
			<h2 className="cart-sidebar__title">
				<CartIcon /> Your cart
			</h2>
			{cartItems.length === 0 ? (
				<p className="cart-sidebar__empty">No items added yet.</p>
			) : (
				<>
					<ul className="cart-sidebar__list">
						{cartItems.map((item) => (
							<li key={item.name} className="cart-sidebar__item">
								<div className="cart-sidebar__details">
									<strong>{item.name}</strong>
									<div className="cart-sidebar__meta">Qty: {item.quantity} &times; ${item.priceValue.toFixed(2)}</div>
								</div>
								<span className="cart-sidebar__total">${(item.quantity * item.priceValue).toFixed(2)}</span>
							</li>
						))}
					</ul>
					<div className="cart-sidebar__footer">
						<div className="cart-sidebar__row">
							<span>Subtotal</span>
							<strong>${subtotal.toFixed(2)}</strong>
						</div>
						<button type="button" className="checkout-button">Checkout</button>
					</div>
				</>
			)}
		</aside>
	)
}

export default CartSidebar
