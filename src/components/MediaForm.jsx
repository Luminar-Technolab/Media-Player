import { Plus, X } from 'lucide-react'
import React from 'react'

function MediaForm({onClose}) {
  return (
    <div className='fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4'>
        <form className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg">
            <div className="flex justify-between mb-6">
                <h1 className="text-xl font-bold">
                    Add New Media
                </h1>
                <button onClick={onClose}>
                    <X/>
                </button>
            </div>
            {/* title */}
            <label className="form-label">Media Title</label>
            <input type="text" className="form-input" />
            {/* thumbnail */}
            <label className="form-label">Thumbnail URL</label>
            <input type="text" className="form-input" />
            {/* audio url */}
            <label className="form-label">Audio URL</label>
            <input type="text" className="form-input" />
            <button className="w-full bg-purple-600 hover:bg-purple-500 rounded-lg mt-5 p-3 flex justify-center gap-2">
                <Plus/>
                Add Media
            </button>
        </form>
    </div>
  )
}

export default MediaForm