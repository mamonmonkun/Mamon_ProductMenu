import { StarIcon } from './icons.jsx'

function StarRating({ rating }) {
	const rounded = Math.round(rating)

	return (
		<span className="star-rating" role="img" aria-label={`Rated ${rating} out of 5`}>
			<span className="star-rating__stars" aria-hidden="true">
				{Array.from({ length: 5 }, (_, index) => (
					<StarIcon key={index} filled={index < rounded} />
				))}
			</span>
			<span className="star-rating__value">{rating.toFixed(1)}</span>
		</span>
	)
}

export default StarRating
