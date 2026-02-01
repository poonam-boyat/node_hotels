import express, { response } from "express";
// import bodyParser from "body-parser";
 import connectDB from "./config/db.js";
 import dotenv from "dotenv";
 dotenv.config();
//  import Person from "./models/Person.js";
//  import menuItem from "./models/menuitem.js";
//  import personRoutes from "./routes/personRoutes.js" ;


// app.use('/person', personRoutes);

const app = express();
const PORT = process.env || 5000;
//body-parser middleware
app.use(express.json());
// app.use(express.urlencoded({ extended: true}));
app.use("/person", personRoutes);
app.use("/menu", personRoutes);
app.use("/api", personRoutes);

connectDB();
//post methoud use to save data in database
app.get("/", (req, res) =>{
    res.send("welcom to my hotel"); 
});

//menu post methoud
// app.post('/menu', async (req,res)=>{
//     try{
      
//         const newMenu = new menuItem(req.body);
//         const savedMenu = await newMenu.save();

//         res.status(201).json({
//             sucess: true,
//             message: "Menu Created Succefully",
//             data: savedMenu,
//         });
//     } catch(error){
//      res.status(400).json({
//         success: false,
//         message: error.message
//      });
//     }

// });
    

// app.get('/menu', async (req,res)=>{
//     try{
//         const data = await menuItem.find();
//         console.log("data fetched")
//         res.status(201).json(data);

//     }catch(err){
//   console.log(err);
//   res.status(500).json({error: "Internal Server Error"});
//     }
// })


import personRoutes from "./routes/personRoutes.js" 
import menuItem from "./models/Menuitem.js";

 app.use('/person', personRoutes);
 app.use('/menu',menuItem);


 

app.listen(5000,()=>{
    console.log("server ruuning on port 5000");
});
