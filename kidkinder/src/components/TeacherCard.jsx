import React from 'react'


const TeacherCard = ({name, role, bio, img}) => {
return (
<div className="p-4 bg-white roundy card-shadow text-center">
<div className="w-32 h-32 mx-auto roundy overflow-hidden">
<img src={img} alt={name} className="w-full h-full object-cover" />
</div>
<h4 className="mt-4 font-bold text-primary">{name}</h4>
<p className="text-sm text-gray-600">{role}</p>
<p className="mt-2 text-gray-500 text-sm">{bio}</p>
</div>
)
}


export default TeacherCard