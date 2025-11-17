import React, { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getEvents, createEvent, updateEvent, deleteEvent } from '../services/api'
import EventCard from '../components/cards/EventCard'
import ViewPopup from '../components/Popup/ViewPopup'
import EditPopup from '../components/Popup/EditPopup'


export default function Events() {
const { data, loading, setData } = useFetch(getEvents)
const [selected, setSelected] = useState(null)
const [editData, setEditData] = useState(null)
const [creating, setCreating] = useState(false)


const handleCreate = async (payload) => {
const item = await createEvent(payload)
setData(prev => [item, ...prev])
setCreating(false)
}


const handleUpdate = async (id, payload) => {
const updated = await updateEvent(id, payload)
setData(prev => prev.map(p => p.id === id ? updated : p))
setEditData(null)
}


const handleDelete = async (id) => {
if (!confirm('Delete this event?')) return
await deleteEvent(id)
setData(prev => prev.filter(p => p.id !== id))
}


return (
<div className="mx-auto max-w-6xl p-6">
<div className="flex items-center justify-between mb-6">
<h2 className="text-2xl font-bold">All Events</h2>
<button onClick={() => setCreating(true)} className="bg-indigo-600 text-white px-4 py-2 rounded">Add Event</button>
</div>


{loading ? <p>Loading events...</p> : (
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{data.map(ev => (
<EventCard key={ev.id} item={ev} onView={() => setSelected(ev)} onEdit={() => setEditData(ev)} onDelete={() => handleDelete(ev.id)} />
))}
</div>
)}


{selected && <ViewPopup data={selected} onClose={() => setSelected(null)} />}
{creating && <EditPopup data={null} mode="event" onClose={() => setCreating(false)} onSave={handleCreate} />}
{editData && <EditPopup data={editData} mode="event" onClose={() => setEditData(null)} onSave={(payload) => handleUpdate(editData.id, payload)} />}
</div>
)
}