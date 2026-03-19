import React, { useState } from 'react'
import { loadProducts, saveProducts } from '../data/products'
import AdminProductForm from '../components/AdminProductForm'
import ProductCard from '../components/ProductCard'


const Admin = () => {
	const [products, setProducts] = useState(() => loadProducts())


const save = (product)=>{
let list = loadProducts()
if(product.id){
list = list.map(p=> p.id===product.id ? product : p)
} else {
const nextId = Math.max(0, ...list.map(p=>p.id)) + 1
list.push({ ...product, id: nextId })
}
saveProducts(list)
setProducts(list)
}


const remove = (id)=>{
const list = loadProducts().filter(p=>p.id!==id)
saveProducts(list)
setProducts(list)
}


return (
<div className="pt-28 max-w-7xl mx-auto px-4 py-8">
<h1 className="text-2xl font-bold mb-4">Admin — Products</h1>
<div className="grid md:grid-cols-3 gap-6">
<div className="md:col-span-1">
<AdminProductForm onSave={save} />
</div>
<div className="md:col-span-2">
<div className="grid sm:grid-cols-2 gap-4">
{products.map(p=> (
<div key={p.id} className="relative">
<ProductCard product={p} />
<div className="flex gap-2 mt-2">
<button onClick={()=>{
// simple inline edit: populate the form by triggering a custom event - for brevity, open browser prompt
const name = prompt('Edit name', p.name)
if(name===null) return
const price = prompt('Price', p.price)
if(price===null) return
const image = prompt('Image URL', p.image)
if(image===null) return
const updated = {...p, name, price: Number(price), image}
save(updated)
}} className="px-3 py-1 border rounded">Edit</button>


<button onClick={()=>{ if(confirm('Remove product?')) remove(p.id) }} className="px-3 py-1 border rounded text-red-600">Remove</button>
</div>
</div>
))}
</div>
</div>
</div>
</div>
)
}


export default Admin