import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const userschema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    isverified: {
        type: Boolean,
        default: false,
    },
    jwtToken: {
        type: String,
    },
    jwtexpiry: {
        type: Date,

    }
    ,
    otp: {
        type:String,
        default:null
    },
    otpexp:{
        type:Date,
        default:null
    }
}, { timestamps: true });



const usermodel = mongoose.model('user', userschema);

export default usermodel;