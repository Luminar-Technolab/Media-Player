import { Plus } from 'lucide-react'
import './App.css'
import Header from './components/Header'
import MediaList from './components/MediaList'
import MediaPlayer from './components/MediaPlayer'
import { useState } from 'react'
import MediaForm from './components/MediaForm'

function App() {

  const [showForm,setShowForm] = useState(false)

  return (
    <div className='min-h-screen pb-32'>
      <div className='max-w-7xl mx-auto p-6'>
        {/* header */}
        <Header/>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold">Your Media Library</h2>
            <p className="text-gray-400 text-sm mt-1"> 10 media items</p>
          </div>
          <button onClick={()=>setShowForm(true)} className="bg-purple-600 focus:bg-purple-500 px-4 py-3 rounded-lg flex items-center gap-2">
          <Plus size={18}/>
          Add Media
          </button>
        </div>
        {/* media list */}
        <MediaList/>
        {
          showForm && (
            <MediaForm onClose={()=>setShowForm(false)}/>
          )
        }
      </div>
      <MediaPlayer/>
    </div>
  )
}

export default App
