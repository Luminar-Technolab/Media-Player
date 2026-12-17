import React from 'react'
import MediaCard from './MediaCard'

function MediaList() {
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 '>
        <MediaCard/>
    </div>
  )
}

export default MediaList