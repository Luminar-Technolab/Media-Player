import { AlertCircle, Plus } from 'lucide-react'
import './App.css'
import Header from './components/Header'
import MediaList from './components/MediaList'
import MediaPlayer from './components/MediaPlayer'
import { useEffect, useState } from 'react'
import MediaForm from './components/MediaForm'
import Loading from './components/Loading'
import { getMedia } from './services/mediaSevices'

function App() {

  const [showForm,setShowForm] = useState(false)
  const [media,setMedia] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState("")
  const [currentMedia,setCurrentMedia] = useState(null)


  const fetchMedia = async()=>{
    try{
      setLoading(true)
      setError("")
      const data = await getMedia()
      setMedia(data)
    }catch(error){
      if(error.code !== "ERR_CANCELED"){
        setError(
          error.message?.data?.message ||
          error.message ||
          "Unable to load Media"
        )
      }
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchMedia()
  },[])

  // console.log(loading,error,media);
  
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
        {/* loading */}
        {loading && <Loading/> }
        {/* error */}
        {
          !loading && error && (
            <div className="bg-red-950/40 border border-red-800 rounded-xl p-8 text-center">
              <AlertCircle size={40} className='text-red-400 mx-auto mb-3'/>
              <h3 className="font-bold text-lg">
                Something went wrong
              </h3>
              <p className="text-gray-400 mt-2">
                {error}
              </p>
            </div>
          )
        }
        {/* success */}
        {!loading && !error && (
         <MediaList media={media} currentMedia={currentMedia} onPlay={item=>setCurrentMedia(item)}/>
        )
        }
        {
          showForm && (
            <MediaForm onClose={()=>setShowForm(false)}/>
          )
        }
      </div>
      <MediaPlayer media={currentMedia}/>
    </div>
  )
}

export default App
