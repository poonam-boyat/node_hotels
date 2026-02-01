import express from "express";
const router = express.Router();
 import Person from "../models/Person.js";
 import menuItem from "../models/Menuitem.js";

router.post("/",async (req,res) =>{
    console.log ("REQ BODY =>", req.body);
    try{
const data = req.body;    //

const newPerson = new Person(data);

 const response = await
  newPerson.save();
 console.log("data saved");
 res.status(201).json(response);
    }catch(err){
       console.log("ERROR =>", err.message);
       res.status(400).json({error: 'Internal Server Error'});
    }
    })

router.get('/', async (req,res)=>{
    try{
         
        const data = await Person.find();
        console.log("data fetched success");
        res.status(200).json(data);

    
    } catch(err){
          res.status(400).json({error: 'Internal Server Error'});

    }

});


//peramitriised url for prson chef maanger waiter
// /workType
router.get('/:workType', async(req,res) =>{
    try{

        const workType = req.params.workType;

        if(workType == 'chef'|| workType == 'manager' || workType =='waiter'){
            
           const response =  await Person.find({work: workType});
           console.log('response fetched');
           res.status(200).json(response);

        }else{
            res.status(404).json({error: 'Invalid work type'});
        }

    } catch(error){
        res.json(500).json({error: error.message});
    }

    
});

router.post
//menu post methoud
router.post('/menu', async (req,res)=>{
    try{
      
        const newMenu = new menuItem(req.body);
        const savedMenu = await newMenu.save();

        res.status(201).json({
            sucess: true,
            message: "Menu Created Succefully",
            data: savedMenu,
        });
    } catch(error){
     res.status(400).json({
        success: false,
        message: error.message
     });
    }

});
    

router.get('/menu', async (req,res)=>{
    try{
        const data = await menuItem.find();
        console.log("data fetched")
        res.status(201).json(data);

    }catch(err){
  console.log(err);
  res.status(500).json({error: "Internal Server Error"});
    }
})

export default router;