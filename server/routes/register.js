import { Router } from "express"
import usermodel from "../models/user.model.js"
import bcrypt from "bcrypt"
const register = Router()


register.post("/register", async (req, res, next) => {

    try {

        console.log(req.body);
        
        let { name, password, email } = req.body;


        let result = await usermodel.findOne({ username:name })

        if (result) return res.json({ message: "username alrady exist" ,success:false})



        let result2 = await usermodel.findOne({ email })

        if (result2) return res.json({ message: "email alrady exist",success:false })

        let salt = await bcrypt.genSalt(10)

        const hash = await bcrypt.hash(password, salt)

        await usermodel.create({
            email, password: hash, username:name
        })

        return res.json({ message: "user created", success: true })


    } catch (error) {
        console.log("error in register post req", error);

        return res.status(500).json({ message: "try again later",success:false })

    }

})

register.get("/register",(req,res,next)=>{
    res.send("at register✅")
})

export default register