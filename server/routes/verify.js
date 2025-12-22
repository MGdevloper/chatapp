import { Router } from "express";
import jwt from "jsonwebtoken";
import usermodel from "../models/user.model.js";
import sendMail from "../utils/mailservises/transporter.js";
import bcrypt from "bcrypt"
const verify = Router()

verify.post("/verify", async (req, res, next) => {


    const token = (req.cookies.token);

    if (!token) {
        return res.json({ message: "user not lodgin", success: false })
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.json({ message: "token expired or invalid", success: false, verified: false })
    }


    let user = await usermodel.findById(payload.user_id)


    if (user) {
        console.log("user after submit otp in protected.jsx", user);
        console.log(new Date(user.jwtexpiry).getTime(), Date.now());

        if (new Date(user.jwtexpiry).getTime() <Date.now()) {

            user.isverified = false;
            await user.save();
        }
        if (user.isverified == true) {
            
            return res.json({ verified: true, data: user })
        }
        return res.json({ verified: false, email: payload.email })

    }


})

verify.post("/verify/:email", async (req, res, next) => {
    let token = req.cookies.token;
    console.log(token);

    if (!token) {
        return res.json({ status: false, loggedin: false })
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.json({ status: false, loggedin: false, message: "token expired or invalid" })
    }
    let email = req.params.email


    if (email) {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExp = Date.now() + 5 * 60 * 1000;


        let user = await usermodel.findOne({ email: payload.email })

        const hashotp = await bcrypt.hash(otp, 10)


        user.otp = hashotp;
        user.otpexp = otpExp

        await user.save()
        console.log("verify.js:-", user);

        try {

            let result = await sendMail(email, "verify email", "enter this code in verify page", otp)


            console.log(result);

            return res.json({ status: true })
        }
        catch (err) {
            console.log("error in transfering mail in verify.js", err);

            return res.json({ status: false, message: "server error" })

        }
    }

})
export default verify