import express from"express";
import check_Connection from "./DB/DB.connection.js";
import userRouter from "./modules/users/user.controller.js";
const app=express();
const port=3000;



const bootStrap=()=>
{
    app.use(express.json());
    check_Connection();


    app.get("/",(req,res,next)=>
    {
        res.status(201).json({message:"Hello Sarahaa_App❤️❤️❤️"});
    })



    app.use("/users",userRouter)




    app.use("{/*demo}",(req,res,next)=>
    {
        throw new Error("Invalid Routing")
    })


    app.use((error,req,res,next)=>
    {
        res.status(409).json({message:error.message,stack:error.stack})
    })
    app.listen(port,()=>
    {
        console.log(`server is running on port ${port}`);
    })   
}


export default bootStrap;