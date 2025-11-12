import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO)
        console.log("connected to MongoDB")
    }catch(error){
        console.error("MongoDB connection error:",error)
        process.exit(1);  //exit process with failure
    }
}

export default connectDB;

//mongoose- library
//mongoDB - database