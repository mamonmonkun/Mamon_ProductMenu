import MenuCard from './card_menu.jsx'

function MenuGrid(props) {
	const { menuItems, onAddToCart } = props

	return (
		<section className="sketch-stage" aria-label="Menu card sketch">
			{menuItems.map((item) => (
				<MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
			))}
		</section>
	)
}

export default MenuGrid
