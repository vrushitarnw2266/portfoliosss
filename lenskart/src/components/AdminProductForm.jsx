import React, { useState } from 'react'


const AdminProductForm = ({ initial = {}, onSave }) => {
const [form, setForm] = useState({
id: initial.id || null,
name: initial.name || '',
price: initial.price || '',
category: initial.category || 'eyeglasses',
image: initial.image || '',
rating: initial.rating || 4,
description: initial.description || ''
})


const handle = (k,v) => setForm(s=>({...s, [k]: v}))


const submit = e => {
e.preventDefault()
if(!form.name || !form.price) return alert('Please enter name and price')
onSave({ ...form, price: Number(form.price), rating: Number(form.rating) })
setForm({ name: '', price: '', category: 'eyeglasses', image: '', rating: 4, description: '' })
}


return (
<form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
<div>
<label className="block text-sm">Name</label>
<input value={form.name} onChange={e=>handle('name', e.target.value)} className="w-full border px-2 py-2 rounded" />
</div>


<div className="grid grid-cols-2 gap-3">
<div>
<label className="block text-sm">Price</label>
<input value={form.price} onChange={e=>handle('price', e.target.value)} className="w-full border px-2 py-2 rounded" />
</div>
<div>
<label className="block text-sm">Category</label>
<select value={form.category} onChange={e=>handle('category', e.target.value)} className="w-full border px-2 py-2 rounded">
<option value="eyeglasses">Eyeglasses</option>
<option value="sunglasses">Sunglasses</option>
<option value="accessory">Accessory</option>
</select>
</div>
</div>


<div>
<label className="block text-sm">Image URL</label>
<input value={form.image} onChange={e=>handle('image', e.target.value)} className="w-full border px-2 py-2 rounded" placeholder="https://..." />
</div>


<div>
<label className="block text-sm">Rating</label>
<input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={e=>handle('rating', e.target.value)} className="w-24 border px-2 py-2 rounded" />
</div>


<div>
<label className="block text-sm">Description</label>
<textarea value={form.description} onChange={e=>handle('description', e.target.value)} className="w-full border px-2 py-2 rounded" rows={3} />
</div>


<div className="flex gap-2">
<button className="bg-brand text-white px-4 py-2 rounded">Save Product</button>
</div>
</form>
)
}


export default AdminProductForm