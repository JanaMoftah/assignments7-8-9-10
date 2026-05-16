import express from "express"
import { check_connection } from "./DB/connectionDB.js";
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logRouter from "./modules/logs/log.controller.js";
const app=express();
const port=5000;

const bootStrap=async()=>
{
    app.use(express.json());
    await check_connection();
    app.get("/",(req,res,next)=>
    {
        res.status(201).json(`hello my  app`)
    })

    app.use("/collection",bookRouter)
    app.use("/collection",authorRouter)
    app.use("/collection",logRouter)


    app.use("/books",bookRouter)


    app.use("/logs",logRouter)



    app.use("{/*dumy}",(req,res,next)=>
    {
        res.status(404).json(`invalid routing`) 
    })
    app.listen(port,()=>
    {
        console.log(`server is running on port ${port}`);
    })
}
export default bootStrap;