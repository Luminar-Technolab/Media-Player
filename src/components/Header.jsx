import { Music2, Search } from 'lucide-react'
import React from 'react'

function Header() {
  return (
    <header className='flex flex-col md:flex-row justify-between gap-4 mb-8' >
        <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
                <Music2 size={22} className='text-purple-400'/>
                Media Player
            </h1>
            <p className="text-gray-400 mt-2">
                Discover and manage your media
            </p>
        </div>
        <div className="relative">
            <Search className='absolute left-3 top-3 text-gray-400'/>
            <input type="text" className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 w-full outline-none md:w-72 focus:border-purple-500" />
        </div>
    </header>
  )
}

export default Header