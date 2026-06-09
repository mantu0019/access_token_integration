import { useForm } from "react-hook-form";
import { axiosInstance } from "../config/axiosInstance";
import { useDispatch } from "react-redux";
import { addUser } from "../state/AuthReducer";

export const useAuth = () => {
  
   const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const inLoggin = async (data) => {
    try {
      const response = await axiosInstance.post("/api/auth/login", data);

      console.log("these data form login api", response.data.user);
        

      dispatch(addUser(response.data.user))
       

       

    } catch (error) {
      console.log("Some Error From Login api", error);
      
    }
  };

  const inRegister = async (data) => {
    try {
      const response = await axiosInstance.post("/api/auth/register", data);

      console.log("these data from register api", response);
        dispatch(addUser(response.data.user))
    } catch (error) {
      console.log("some error from register api", error);
       
   


    }
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    inLoggin,
    inRegister,
  };
};
