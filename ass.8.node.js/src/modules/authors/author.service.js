import { db } from "../../DB/connectionDB.js"
import authorModel from "../../models/author.model.js";

export const CreateAuthorCollection=async(req,res,next)=>
{
    const {name,nationality}=req.body;
   try {
     const user= await authorModel.insertOne({name:name,nationality:nationality})
     return res.status(201).json({message:"done",user})
   } catch (error) {
    res.status(409).json({message:error.message,stack:error.stack})
   }
}