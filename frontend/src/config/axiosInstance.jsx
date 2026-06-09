import axios from "axios";


export const axiosInstance = axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
    
    
   
 })



axiosInstance.interceptors.response.use(
    (response)=> response
    ,async(error)=>{
       
         let originalReq = error.config;

        console.log("error in intercepter ",error)
        if(error.response.status == 401  || !originalReq.retry){
               originalReq.retry = true
                 
             try {
                 
           const res   =   await axiosInstance.get("/api/auth/get-accessToken")      
                
             console.log("mantu",res)
           return axiosInstance(originalReq)

             } catch (error) {
                
               window.location.href = "/";
               return Promise((reject)=>reject(error))


             }

        }
    }
)














// axiosInstance.interceptors.response.use(

//     (response)=>{
//         console.log("axios instance response",response)
//          return response
//     },
//     (error)=>{
//         console.log("error in instance",error)
//     }
// );