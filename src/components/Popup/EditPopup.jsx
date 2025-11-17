import React, { useState, useEffect } from 'react'


export default function EditPopup({ data, mode = 'event', onClose, onSave }) {
const blank = mode === 'participant'
? { name: '', email: '', phone: '', address: { city: '', state: '', pincode: '' } }
: { title: '', date: '', location: '', description: '' }


const [form, setForm] = useState(data || blank)


useEffect(() => { setForm(data || blank) }, [data])


const change = (key, value) => setForm(f => ({ ...f, [key]: value }))
const changeAddress = (key, value) => setForm(f => ({ ...f, address: { ...(f.address || {}), [key]: value } }))


const submit = () => {
// small validation
if (mode === 'event' && !form.title) return alert('Enter event title')
if (mode === 'participant' && !form.name) return alert('Enter participant name')
onSave(form)
}


return (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-white rounded-2xl p-6 shadow-lg w-96 max-h-[80vh] overflow-y-auto">
<h3 className="text-xl font-semibold mb-4">{data ? 'Edit' : 'Create'} {mode === 'event' ? 'Event' : 'Participant'}</h3>


{mode === 'event' ? (
<div className="space-y-3">
<input className="border p-2 w-full" placeholder="Title" value={form.title || ''} onChange={e => change('title', e.target.value)} />
<input className="border p-2 w-full" type="date" value={form.date || ''} onChange={e => change('date', e.target.value)} />
<input className="border p-2 w-full" placeholder="Location" value={form.location || ''} onChange={e => change('location', e.target.value)} />
<textarea className="border p-2 w-full" placeholder="Description" value={form.description || ''} onChange={e => change('description', e.target.value)} />
</div>
) : (
<div className="space-y-3">
<input className="border p-2 w-full" placeholder="Name" value={form.name || ''} onChange={e => change('name', e.target.value)} />
<input className="border p-2 w-full" placeholder="Email" value={form.email || ''} onChange={e => change('email', e.target.value)} />
<input className="border p-2 w-full" placeholder="Phone" value={form.phone || ''} onChange={e => change('phone', e.target.value)} />
<input className="border p-2 w-full" placeholder="City" value={form.address?.city || ''} onChange={e => changeAddress('city', e.target.value)} />
<input className="border p-2 w-full" placeholder="State" value={form.address?.state || ''} onChange={e => changeAddress('state', e.target.value)} />
<input className="border p-2 w-full" placeholder="Pincode" value={form.address?.pincode || ''} onChange={e => changeAddress('pincode', e.target.value)} />
</div>
)}


<div className="flex gap-3 mt-4">
<button className="flex-1 bg-gray-200 py-2 rounded" onClick={onClose}>Cancel</button>
<button className="flex-1 bg-indigo-600 text-white py-2 rounded" onClick={submit}>Save</button>
</div>
</div>
</div>
)
}