import axios from "axios";

const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com",
    timeout:10000,
    headers:{
        "Content-Type":"application/json"
    }
})

api.interceptors.response.use(
    response=>{
    console.log("Response recieved:",response);
    return response
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status===401){
                console.log("Unauthorised access");                
            }else if(status===403){
                console.log("Forbidden request");                
            }else if(status>=500){
                console.log("Internal server error");                
            }
        }else if(error.request){
            console.log("API Call failed.. Network issue!!");
        }
        return Promise.reject(error)
    }
)

export default api