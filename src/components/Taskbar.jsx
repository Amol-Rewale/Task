import React from 'react'
export default function Taskbar({ activeTab, setActiveTab }) {
return (
<div className="bg-indigo-50 border-b">
<div className="mx-auto max-w-6xl px-4 py-3 flex gap-4">
<button
onClick={() => setActiveTab('events')}
className={`px-4 py-2 rounded-lg ${activeTab === 'events' ? 'bg-white shadow' : 'text-indigo-700/80'}`}>
All Events
</button>
<button
onClick={() => setActiveTab('participants')}
className={`px-4 py-2 rounded-lg ${activeTab === 'participants' ? 'bg-white shadow' : 'text-indigo-700/80'}`}>
All Participants
</button>
</div>
</div>
)
}