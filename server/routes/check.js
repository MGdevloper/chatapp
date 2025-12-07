import usermodel from "../models/user.model.js";
import identify from "../middlewares/identify.js";
import bcrypt from "bcrypt";
import { Router } from "express";

const check = Router();

check.post("/check", identify, async (req, res) => {
    try {
        const { otp } = req.body;

        if (!otp) {
            return res.json({ success: false, message: "OTP is required" });
        }

        // user injected from identify middleware
        let user = await usermodel.findById(req.user.user_id);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // check otp expiration
        console.log("from check.js:-",user);
        
        if (new Date(user.otpexp).getTime() < Date.now()) {
            return res.json({
                otpexp: true,
                success: false,
                message: "OTP expired"
            });
        }

        // compare otp with bcrypt
        const validOtp = await bcrypt.compare(otp, user.otp);

        if (!validOtp) {
            return res.json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // OTP is correct -> update user
        user.isverified = true;
        
        user.otp = undefined;        // (optional) remove OTP from DB
        user.otpexp = undefined;     // (optional) remove expiry
        await user.save();
        console.log("after otp submitted:",user);
        
        return res.json({
            otpexp: false,
            success: true,
            message: "OTP verified"
        });

    } catch (err) {
        console.error(err);
        return res.json({ success: false, message: "Server error" });
    }
});

export default check;
