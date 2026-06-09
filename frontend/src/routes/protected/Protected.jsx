import { useSelector } from "react-redux"
import {Navigate,Outlet } from "react-router"
import Loader from "../../components/Loader"

const Protected = () => {
 
  const user = useSelector((state)=>state.auth.user)
   const isLoading = useSelector((state)=>state.auth.isLoading)
    if(isLoading){

      return <Loader/>
    } 
   
  if(!user) return <Navigate to={"/"}/> 
 
    return (
  <Outlet/>
  )
}

export default Protected