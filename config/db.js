import mongoose from "mongoose";
const  connectDB = async () =>{
try{
    await 
    mongoose.connect("mongodb://localhost:27017/");
    console.log("MongoDb connected")
} catch(error){
   console.error("MondoDb connection Error:", error);
}


}


export default connectDB;