// Minimal inline SVG icon set — used instead of emoji so icons stay
// crisp, themeable, and consistent (per UI/UX Pro Max: no-emoji-icons).

export function StarIcon({ filled = true, className = '' }) {
	return (
		<svg
			className={`icon icon-star ${filled ? 'icon-star--filled' : ''} ${className}`}
			viewBox="0 0 20 20"
			width="16"
			height="16"
			aria-hidden="true"
			focusable="false"
		>
			<path
				d="M10 1.6l2.5 5.1 5.6.8-4 4 1 5.6L10 14.5l-5.1 2.6 1-5.6-4-4 5.6-.8L10 1.6z"
				fill={filled ? 'currentColor' : 'none'}
				stroke="currentColor"
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

export function CartIcon({ className = '' }) {
	return (
		<svg className={`icon icon-cart ${className}`} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
			<path
				d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20.5 8H6.2"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
			<circle cx="17" cy="20" r="1.4" fill="currentColor" />
		</svg>
	)
}

export function WarningIcon({ className = '' }) {
	return (
		<svg className={`icon icon-warning ${className}`} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
			<path
				d="M10 2.5l8 14H2l8-14z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.6"
				strokeLinejoin="round"
			/>
			<line x1="10" y1="8" x2="10" y2="11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
			<circle cx="10" cy="14" r="0.9" fill="currentColor" />
		</svg>
	)
}

export function PlusIcon({ className = '' }) {
	return (
		<svg className={`icon ${className}`} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
			<line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
			<line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
		</svg>
	)
}

export function MinusIcon({ className = '' }) {
	return (
		<svg className={`icon ${className}`} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
			<line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
		</svg>
	)
}

export function ArrowLeftIcon({ className = '' }) {
	return (
		<svg className={`icon ${className}`} viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
			<line x1="17" y1="10" x2="4" y2="10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
			<polyline points="9,4 4,10 9,16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	)
}
