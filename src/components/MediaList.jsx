import React from 'react'
import MediaCard from './MediaCard'

function MediaList({media,currentMedia,onPlay}) {
  // console.log(media);
  if(media.length===0){
    return (
      <div className="text-center py-20">
        <h3 className="text-xl font-semibold">
          No Media found
        </h3>
      </div>
    )
  }
  
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 '>
        {
          media.map(item=>(
            <MediaCard key={item.id} 
            media={item}
            onPlay={onPlay}
            isActive={currentMedia?.id===item.id}
            />
          ))
        }
    </div>
  )
}

export default MediaList