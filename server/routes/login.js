import { Router } from "express";
import usermodel from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const Login = Router()

Login.post("/login", async (req, res, next) => {

    let { email, password } = await req.body
    console.log("post req hit");
    try {

        let user = await usermodel.findOne({ email })

        if (!user) {
            return res.json({ message: "invalid credantial", succsess: false })

        }


        let result = await bcrypt.compare(password, user.password)




        if (result == true) {



            // If previous token window elapsed, force re-verification
            if (user.jwtexpiry && new Date(user.jwtexpiry).getTime() < Date.now()) {
                user.isverified = false;
            }

            // store an absolute expiry timestamp (24h) for server-side checks
            user.jwtexpiry = Date.now() + (24 * 60 * 60 * 1000)
            await user.save()

            const JWT_token = jwt.sign({ email: user.email, username: user.username, jwtexp: user.jwtexpiry, user_id: user._id ,verified:user.isverified},
                process.env.JWT_SECRET,
                { expiresIn: '1d' }

            )

            


             res.cookie("token", JWT_token, {
                httpOnly: true,
                secure: false,
                // align cookie with JWT lifetime (24h)
                maxAge: (24 * 60 * 60 * 1000)
            });

            return res.json({ message: "user logdin", succsess: true })
        }



        return res.json({ message: "invalid credantial", succsess: false })




    } catch (error) {
        console.log("error in login post req", error);

        return res.status(500).json({ message: "error try again later", succsess: false })


    }


})

export default Login