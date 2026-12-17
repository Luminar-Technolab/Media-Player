import { Image, Play } from 'lucide-react'
import React from 'react'

function MediaCard({media,isActive,onPlay}) {
  return (
    <div className={`bg-gray-800 rounded-xl p-3 border tarnsition hover:-trnslate-y-1 ${
        isActive?
        "border-purple-500"
        : "border-gray-700"
    }`}>
        <div className="relative group">
            <img src={media.thumbnail} alt={media.title}  className='w-full h-40 object-cover rounded-lg'/>
            <button onClick={()=>onPlay(media)} className="absolute inset-0 m-auto w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center opacity-90 hover:bg-purple-500">
                <Play size={22} fill='white'/>
            </button>
        </div>
        <h3 className="font-semibold mt-3 capitalize line-clamp-3">
            {media.title}
        </h3>
        <p className="text-gray-400 text-sm mt-2 flex items-center gap-2">
            <Image size={14} />
            {media.type}
        </p>
    </div>
  )
}

export default MediaCard