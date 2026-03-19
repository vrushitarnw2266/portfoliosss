import React from 'react'


const Admission = () => {
const [form, setForm] = React.useState({childName:'',age:'',parentName:'',phone:'',email:'',notes:''})
const [submitted, setSubmitted] = React.useState(false)


const onSubmit = (e)=>{
e.preventDefault();
// Basic validation
if(!form.childName || !form.parentName || !form.phone) {
alert('Please fill required fields')
return;
}
setSubmitted(true)
// In a real app: send to server here
}


if(submitted) return (
<div className="py-16">
<div className="max-w-3xl mx-auto px-6 text-center bg-white roundy card-shadow p-8">
<h2 className="text-2xl font-bold text-primary">Thanks — Application received</h2>
<p className="mt-3 text-gray-600">We will contact you soon to confirm the next steps.</p>
</div>
</div>
)


return (
<section className="py-16">
<div className="max-w-3xl mx-auto px-6">
<h1 className="text-3xl font-extrabold text-primary">Admission Form</h1>
<p className="mt-2 text-gray-600">Fill the form and we will reach out to guide you.</p>


<form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
<input required placeholder="Child's name" value={form.childName} onChange={(e)=>setForm({...form,childName:e.target.value})} className="p-3 border roundy" />
<input required placeholder="Age" value={form.age} onChange={(e)=>setForm({...form,age:e.target.value})} className="p-3 border roundy" />
<input required placeholder="Parent name" value={form.parentName} onChange={(e)=>setForm({...form,parentName:e.target.value})} className="p-3 border roundy" />
<input required placeholder="Phone" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} className="p-3 border roundy" />
<input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} className="p-3 border roundy md:col-span-2" />
<textarea placeholder="Additional notes" value={form.notes} onChange={(e)=>setForm({...form,notes:e.target.value})} className="p-3 border roundy md:col-span-2" />


<button type="submit" className="md:col-span-2 px-6 py-3 bg-primary text-white roundy">Submit Application</button>
</form>
</div>
</section>
)
}


export default Admission