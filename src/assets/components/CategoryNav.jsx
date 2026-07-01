function CategoryNav({ categories, selectedCategory, onSelectCategory }) {
	return (
		<nav className="category-nav" aria-label="Product categories">
			{categories.map((category) => (
				<button
					key={category}
					type="button"
					className={`category-nav__button ${selectedCategory === category ? 'is-active' : ''}`}
					onClick={() => onSelectCategory(category)}
					aria-pressed={selectedCategory === category}
				>
					{category}
				</button>
			))}
		</nav>
	)
}

export default CategoryNav
