import mongoose from "mongoose";

export const dbConnect=async(url)=>{
       try{
         await mongoose.connect(url);
       }catch(error){
         console.log("db error",error.message);
       }
}