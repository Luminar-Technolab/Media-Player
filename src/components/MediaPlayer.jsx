import { Music, Pause, Play, Volume, Volume2 } from 'lucide-react'
import React, { useState } from 'react'

function MediaPlayer({media}) {
    const [playing,setPlaying] = useState(false)

    const togglePlay = ()=>{
        setPlaying(!playing)
    }

  return (
    <div className='fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-4 z-40'>
        <div className='max-w-6xl  mx-auto flex items-center gap-4'>
            <div className="hidden sm:flex items-center gap-3 flex-1 min-w-0">
                <Music className='text-purple-400'/>
                <div className="min-w-0">
                    <p className="font-semibold truncate">
                        { media?.title || "Demo Audio"}
                    </p>
                    <p className="text-sm text-gray-400">
                        Now Playing
                    </p>
                </div>
            </div>
            <div className="flex flex-col items-center flex-1">
                <button onClick={togglePlay} className="bg-purple-600 p-3 rounded-full">
                    {
                        playing ?(
                            <Pause fill='white'/>
                        ):
                          (  <Play fill='white'/>
                        )
                    }
                </button>
                <div className="flex items-center gap-2 w-full mt-3">
                    <span className="text-sm text-gray-400">0:00</span>
                    <input type="range" className='flex-1 accent-purple-500' />
                    <span className="text-sm text-gray-400">6:00</span>
                </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 flex-1 justify-end">
                <Volume2 size={18}/>
                 <input type="range" className='w-25 accent-purple-500' />
            </div>
        </div>
    </div>
  )
}

export default MediaPlayer