import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeftIcon, WarningIcon } from '../assets/components/icons.jsx'
import './pages.css'

const emptyForm = {
	name: '',
	category: '',
	description: '',
	specification: '',
	rating: '',
	price: '',
	quantity: '',
	imageFile: null,
}

function AddProduct(props) {
	const { onAddProduct } = props
	const navigate = useNavigate()
	const [form, setForm] = useState(emptyForm)
	const [imagePreview, setImagePreview] = useState(null)
	const [errors, setErrors] = useState({})

	const handleChange = (field) => (event) => {
		setForm((current) => ({ ...current, [field]: event.target.value }))
	}

	const handleImageChange = (event) => {
		const file = event.target.files?.[0] ?? null
		setForm((current) => ({ ...current, imageFile: file }))
		if (file) {
			setImagePreview(URL.createObjectURL(file))
		} else {
			setImagePreview(null)
		}
	}

	const validate = () => {
		const nextErrors = {}
		if (!form.imageFile) nextErrors.imageFile = 'Please choose a feature image.'
		if (!form.name.trim()) nextErrors.name = 'Product name is required.'
		if (!form.category.trim()) nextErrors.category = 'Product category is required.'
		if (!form.description.trim()) nextErrors.description = 'Description is required.'
		if (!form.specification.trim()) nextErrors.specification = 'Product specification is required.'
		if (form.rating === '' || Number(form.rating) < 0 || Number(form.rating) > 5) nextErrors.rating = 'Rating must be between 0 and 5.'
		if (form.price === '' || Number(form.price) <= 0) nextErrors.price = 'Price must be a positive number.'
		if (form.quantity === '' || Number(form.quantity) < 0) nextErrors.quantity = 'Quantity must be zero or more.'
		setErrors(nextErrors)
		return Object.keys(nextErrors).length === 0
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		if (!validate()) return

		onAddProduct({
			name: form.name.trim(),
			category: form.category.trim().toLowerCase(),
			description: form.description.trim(),
			specification: form.specification.trim(),
			rating: Number(form.rating),
			price: Number(form.price),
			quantity: Number(form.quantity),
			image: imagePreview,
		})

		navigate('/')
	}

	return (
		<main className="page-shell">
			<Link to="/" className="detail-back-link"><ArrowLeftIcon /> Back to products</Link>

			<form className="product-form" onSubmit={handleSubmit} noValidate>
				<h1 className="product-form__title">Add New Product</h1>

				<label className="product-form__field">
					<span>Feature Image</span>
					<input type="file" accept="image/*" onChange={handleImageChange} />
					{errors.imageFile && <span className="product-form__error"><WarningIcon />{errors.imageFile}</span>}
					{imagePreview && <img className="product-form__preview" src={imagePreview} alt="Preview" />}
				</label>

				<label className="product-form__field">
					<span>Product Name</span>
					<input type="text" value={form.name} onChange={handleChange('name')} placeholder="e.g. Nachos" />
					{errors.name && <span className="product-form__error"><WarningIcon />{errors.name}</span>}
				</label>

				<label className="product-form__field">
					<span>Product Category</span>
					<input type="text" value={form.category} onChange={handleChange('category')} placeholder="e.g. food or drinks" />
					{errors.category && <span className="product-form__error"><WarningIcon />{errors.category}</span>}
				</label>

				<label className="product-form__field">
					<span>Description</span>
					<textarea value={form.description} onChange={handleChange('description')} rows={3} placeholder="Short description shown on the product card" />
					{errors.description && <span className="product-form__error"><WarningIcon />{errors.description}</span>}
				</label>

				<label className="product-form__field">
					<span>Product Specification</span>
					<textarea value={form.specification} onChange={handleChange('specification')} rows={2} placeholder="Size, ingredients, materials, etc." />
					{errors.specification && <span className="product-form__error"><WarningIcon />{errors.specification}</span>}
				</label>

				<div className="product-form__row">
					<label className="product-form__field">
						<span>Rating (0-5)</span>
						<input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={handleChange('rating')} />
						{errors.rating && <span className="product-form__error"><WarningIcon />{errors.rating}</span>}
					</label>

					<label className="product-form__field">
						<span>Price ($)</span>
						<input type="number" min="0" step="0.01" value={form.price} onChange={handleChange('price')} />
						{errors.price && <span className="product-form__error"><WarningIcon />{errors.price}</span>}
					</label>

					<label className="product-form__field">
						<span>Quantity</span>
						<input type="number" min="0" step="1" value={form.quantity} onChange={handleChange('quantity')} />
						{errors.quantity && <span className="product-form__error"><WarningIcon />{errors.quantity}</span>}
					</label>
				</div>

				<button type="submit" className="add-to-cart-button product-form__submit">Add Product</button>
			</form>
		</main>
	)
}

export default AddProduct
