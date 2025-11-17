// In-memory CRUD API (simulated async)
let eventsStore = [
{ id: 1, title: 'Marathon Event', date: '2025-01-15', location: 'Mumbai, Maharashtra', description: 'A long-distance running event in Mumbai.' },
{ id: 2, title: 'Cycling Championship', date: '2025-02-11', location: 'Pune, Maharashtra', description: 'Professional cycling race.' }
]


let participantsStore = [
{ id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@example.com', phone: '+91 9876543210', address: { city: 'Mumbai', state: 'Maharashtra', pincode: '400001' } },
{ id: 2, name: 'Sneha Patil', email: 'sneha.patil@example.com', phone: '+91 9123456780', address: { city: 'Pune', state: 'Maharashtra', pincode: '411001' } }
]


const wait = (ms = 250) => new Promise((res) => setTimeout(res, ms))


// Events
export const getEvents = async () => { await wait(); return [...eventsStore] }
export const createEvent = async (payload) => { await wait(); const id = Date.now(); const item = { id, ...payload }; eventsStore = [item, ...eventsStore]; return item }
export const updateEvent = async (id, payload) => { await wait(); eventsStore = eventsStore.map(e => e.id === id ? { ...e, ...payload } : e); return eventsStore.find(e => e.id === id) }
export const deleteEvent = async (id) => { await wait(); eventsStore = eventsStore.filter(e => e.id !== id); return true }


// Participants
export const getParticipants = async () => { await wait(); return [...participantsStore] }
export const createParticipant = async (payload) => { await wait(); const id = Date.now(); const item = { id, ...payload }; participantsStore = [item, ...participantsStore]; return item }
export const updateParticipant = async (id, payload) => { await wait(); participantsStore = participantsStore.map(p => p.id === id ? { ...p, ...payload } : p); return participantsStore.find(p => p.id === id) }
export const deleteParticipant = async (id) => { await wait(); participantsStore = participantsStore.filter(p => p.id !== id); return true }