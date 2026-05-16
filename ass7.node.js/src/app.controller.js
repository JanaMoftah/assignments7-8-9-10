import express from"express";
import { check_connectionDB, check_sync } from "./DB/connectionDB.js";
import UserRouter from "./modules/users/user.controller.js";
import PostRouter from "./modules/posts/post.controller.js";
import CommentsRouter from "./modules/comments/comment.controller.js";
const port=5000;
const app=express();



const bootstrap=()=>
{
    app.use(express.json());
    check_connectionDB();
    check_sync();
    app.get("/",(req,res,next)=>
    {
        res.status(201).json({message:"hello my app"})
    })



    app.use("/users",UserRouter)
    app.use("/user",UserRouter)

    app.use("/posts",PostRouter)


    app.use("/comments",CommentsRouter)

    
    app.all("{/*dumy}",(req,res,next)=>
    {
        res.status(201).json({message:"not found this app"})
    })
    app.listen(port,()=>
    {
        console.log(`server is running on port${port}`);
    })
}

export default bootstrap;