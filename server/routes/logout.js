import { Router } from "express";
import usermodel from "../models/user.model.js";
import jwt from "jsonwebtoken"
const logout=Router()

logout.post("/logout",async(req,res,next)=>{

    const token=req.cookies.token
    
    let decode=jwt.verify(token,process.env.JWT_SECRET)
    console.log(decode);
    
    await usermodel.findByIdAndUpdate(decode.user_id,{isverified:false})  
    res.clearCookie("token")

   res.json({success:true})  
    
})

export default logout