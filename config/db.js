import mongoose from "mongoose";
// const mongoURL = 'mongodb+srv://adminUser:user@231@cluster0.vir4fbx.mongodb.net/'
// const mongoURL = process.env.MONGODB_URL_LOCAL; //replc mydtabse with your database name
const mongoURL = process.env.MONGODB_URL;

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