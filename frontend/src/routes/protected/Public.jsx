import { useSelector } from "react-redux"
import { Outlet,Navigate } from "react-router"
import Loader from "../../components/Loader";


const Public = () => {

  const user = useSelector((state)=> state.auth.user);
  const isLoading = useSelector((state)=>state.auth.isLoading);
  if(isLoading){
     return <Loader/>
  }  

  if(user) return <Navigate to={"/home"}/>

  return (
   <Outlet/> 

)
}

export default Public