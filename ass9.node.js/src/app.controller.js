import express from"express";
import check_connection from "./DB/DB.connection.js";
import userRouter from "./modules/users/user.controller.js";
import noteRouter from "./modules/notes/note.controller.js";
const app=express();
const port=3000;

const bootStrap=()=>
{
    app.use(express.json());
    check_connection();
    app.get("/",(req,res,next)=>
    {
        res.status(201).json({message:"hello  my app❤️❤️"})
    })


    app.use("/users",userRouter)
    app.use("/notes",noteRouter)

    app.use("{/*demo}",(req,res,next)=>
    {
        res.status(409).json({message:"invalid routing"})
    })
    app.listen(port,()=>
    {
        console.log(`server is running on port${port}`);
    })
}
export default bootStrap;