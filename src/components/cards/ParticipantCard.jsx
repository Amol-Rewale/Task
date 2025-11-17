import React from 'react'
export default function ParticipantCard({ item, onView, onEdit, onDelete }) {
return (
<div className="p-4 shadow bg-white rounded flex flex-col justify-between">
<div>
<h3 className="font-semibold text-lg">{item.name}</h3>
<p className="text-sm text-gray-600">{item.email} • {item.phone}</p>
<p className="mt-2 text-gray-700 text-sm">{item.address?.city}, {item.address?.state} - {item.address?.pincode}</p>
</div>
<div className="flex gap-2 mt-4">
<button className="text-blue-600" onClick={onView}>View</button>
<button className="text-green-600" onClick={onEdit}>Edit</button>
<button className="text-red-600" onClick={onDelete}>Delete</button>
</div>
</div>
)
}