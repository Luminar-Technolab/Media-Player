import api from "../api/axiosInstance"

export const getMedia = async ()=>{
    const response = await api.get("/photos",{
        params:{
            _limit:12
        }
    })
    return response.data.map(item=>({
        id:item.id,
        title:item.title,
        thumbnail:item.thumbnailUrl,
        image:item.url,
        type:"image"
    }))
}