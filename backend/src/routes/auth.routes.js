import express from "express";
import { registerController, loginController,getAccessTokenController } from "../controller/auth.controller.js"; 
import authMiddileware from "../middleware/auth.middleware.js";
const authRouter = express.Router();



authRouter.get("/me",authMiddileware,(req,res)=>{
    res.status(200).json({
        message:"currently logged In user",
        user:req.user
    })
})



authRouter.post("/register",registerController)
authRouter.post("/login",loginController)
authRouter.get("/get-accessToken",getAccessTokenController)



export default authRouter;