import React, {useState} from 'react'


export default function FAQItem({item}){
const [open,setOpen] = useState(false)
return (
<div className="border-b py-3">
<button onClick={()=>setOpen(!open)} className="w-full flex justify-between items-center">
<span className="text-left font-medium">{item.q}</span>
<span>{open ? '−' : '+'}</span>
</button>
{open && <div className="mt-2 text-gray-600">{item.a}</div>}
</div>
)
}