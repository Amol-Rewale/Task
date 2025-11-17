import React, { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getParticipants, createParticipant, updateParticipant, deleteParticipant } from '../services/api'
import ParticipantCard from '../components/cards/ParticipantCard'
import ViewPopup from '../components/Popup/ViewPopup'
import EditPopup from '../components/Popup/EditPopup'


export default function Participants() {
const { data, loading, setData } = useFetch(getParticipants)
const [selected, setSelected] = useState(null)
const [editData, setEditData] = useState(null)
const [creating, setCreating] = useState(false)


const handleCreate = async (payload) => {
const item = await createParticipant(payload)
setData(prev => [item, ...prev])
setCreating(false)
}


const handleUpdate = async (id, payload) => {
const updated = await updateParticipant(id, payload)
setData(prev => prev.map(p => p.id === id ? updated : p))
setEditData(null)
}


const handleDelete = async (id) => {
if (!confirm('Delete this participant?')) return
await deleteParticipant(id)
setData(prev => prev.filter(p => p.id !== id))
}


return (
<div className="mx-auto max-w-6xl p-6">
<div className="flex items-center justify-between mb-6">
<h2 className="text-2xl font-bold">All Participants</h2>
<button onClick={() => setCreating(true)} className="bg-indigo-600 text-white px-4 py-2 rounded">Add Participant</button>
</div>


{loading ? <p>Loading participants...</p> : (
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{data.map(p => (
<ParticipantCard key={p.id} item={p} onView={() => setSelected(p)} onEdit={() => setEditData(p)} onDelete={() => handleDelete(p.id)} />
))}
</div>
)}


{selected && <ViewPopup data={selected} onClose={() => setSelected(null)} />}
{creating && <EditPopup data={null} mode="participant" onClose={() => setCreating(false)} onSave={handleCreate} />}
{editData && <EditPopup data={editData} mode="participant" onClose={() => setEditData(null)} onSave={(payload) => handleUpdate(editData.id, payload)} />}
</div>
)
}