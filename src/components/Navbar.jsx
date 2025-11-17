import React from 'react'
export default function Navbar() {
return (
<header className="bg-white shadow">
<div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">MD</div>
<div>
<h1 className="text-lg font-bold">Events Manager</h1>
<p className="text-xs text-gray-500">React + Tailwind CRUD Demo</p>
</div>
</div>
<nav className="flex items-center gap-6">
<a className="text-gray-700 hover:text-indigo-600">Home</a>
<a className="text-gray-700 hover:text-indigo-600">Contact</a>
<button className="rounded-md border border-indigo-500 px-3 py-1 text-indigo-600">Login</button>
</nav>
</div>
</header>
)
}