import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Taskbar from './components/Taskbar'
import Events from './pages/Events'
import Participants from './pages/Participants'


export default function App() {
const [activeTab, setActiveTab] = useState('events')


return (
<div className="min-h-screen bg-gray-100">
<Navbar />
<Taskbar activeTab={activeTab} setActiveTab={setActiveTab} />


<main>
{activeTab === 'events' ? <Events /> : <Participants />}
</main>
</div>
)
}