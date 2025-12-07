import mongoose from "mongoose";

export async function dbconnect() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongodb connected successfully");
    }
    catch(err){
        console.log("error while connectiong Database",err);
        
    }
}