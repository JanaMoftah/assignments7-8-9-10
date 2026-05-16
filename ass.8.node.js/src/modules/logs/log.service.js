import { db } from "../../DB/connectionDB.js"
import logModel from "../../models/log.model.js"


export const CreateLogCollection=async(req,res,next)=>
{
    try {
        await db.createCollection("logs",{capped:true,size:1024*1024})
        return res.status(201).json({message:"done"})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const insertLogCollection=async(req,res,next)=>
{
    const data=req.body
    try {
        const user= await logModel.insertOne(data)
        return res.status(201).json({message:"done",user})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}