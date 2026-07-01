import MenuCard from './card_menu.jsx'

function MenuGrid(props) {
	const { menuItems, onAddToCart } = props

	if (menuItems.length === 0) {
		return (
			<section className="sketch-stage sketch-stage--empty" aria-label="Menu card sketch">
				<p className="empty-state">No products in this category yet.</p>
			</section>
		)
	}

	return (
		<section className="sketch-stage" aria-label="Menu card sketch">
			{menuItems.map((item) => (
				<MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
			))}
		</section>
	)
}

export default MenuGrid
