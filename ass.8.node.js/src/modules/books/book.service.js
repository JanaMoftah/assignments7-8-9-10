import { db } from "../../DB/connectionDB.js";
import bookModel from "../../models/book.model.js";
import logModel from "../../models/log.model.js";



export const CreateCollection_1=async(req,res,next)=>
{
    try {
        await db.createCollection("books",{validator:{$jsonSchema:{required:["title"]}}})
        return res.status(201).json({message:"done"})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const CreateIndexBooks=async(req,res,next)=>
{
    try {
        const index=await bookModel.createIndex({title:1})
        return res.status(201).json({message:"done",index})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const InsertOneBook=async(req,res,next)=>
{
    const {title,author,year,genres}=req.body;
    try {
        const user=await bookModel.insertOne({title:title,author:author,year:year,genres:genres})
        return res.status(201).json({message:"inserted done",user})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const InsertMulBooks=async(req,res,next)=>
{
    
    try {
        const users=await bookModel.insertMany(req.body)
        return res.status(201).json({message:"inserted done",users})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const updateBook=async(req,res,next)=>
{
    const {year,title}=req.body;
    try {
        const user=await bookModel.updateOne({title:title},{$set:{year:year}})
        return res.status(201).json({message:"updated done",user})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findBookWithTitle=async(req,res,next)=>
{
    const {title}=req.query;
    try {
        const user=await bookModel.find({title:title}).toArray();
        res.status(201).json(user)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findBookByYear=async(req,res,next)=>
{
    const {from,to}=req.query;
    try {
        const user=await bookModel.find({ year: { $gte: Number(from), $lte: Number(to)} }).toArray();
        res.status(201).json(user)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findBookByGeners=async(req,res,next)=>
{
    const {genre}=req.query;
    try {
        const users=await bookModel.find({genres:{$elemMatch:{$eq:genre}}}).toArray();
        res.status(201).json(users)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}


export const findBookByskip=async(req,res,next)=>
{
    
    try {
        const users=await bookModel.find().sort({ year: -1 }).skip(2).limit(3).toArray();
        res.status(201).json(users)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const findBookByYearInt=async(req,res,next)=>
{
    
    try {
        const users=await bookModel.find({year:{$type:"int"}}).toArray();
        res.status(201).json(users)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findBookExcludeGenres=async(req,res,next)=>
{
    
    try {
        const users=await bookModel.find({genres:{$nin:["Science Fiction","Horror"]}}).toArray();
        res.status(201).json(users)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const deleteAllBook=async(req,res,next)=>
{
    const {year}=req.query;
    try {
        const users=await bookModel.deleteMany({year:{$lt:Number(year)}})
        res.status(201).json(users)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findAggregate1=async(req,res,next)=>
{
        try {
            const users=await bookModel.aggregate([
    {$match:{year:{$gt:2000}}},
    {$sort:{year:-1}}
    ]).toArray()
            res.status(201).json(users)
        } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findAggregate2=async(req,res,next)=>
{
            try {
                const users=await bookModel.aggregate([
  {$match:{year:{$gt:2000}}},
  {$project:{year:1,author:1,_id:0,title:1}}
]).toArray();
                res.status(201).json(users)
            } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const findAggregate3=async(req,res,next)=>
{
    const user=await bookModel.aggregate([
  { $unwind: "$genres" },
  { $project: { _id: 0, title: 1, author: 1, genre: "$genres" } }
]).toArray();
    try {
        res.status(201).json(user)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const findAggregate4=async(req,res,next)=>
{
    try {
        const user=await logModel.aggregate([
  {
    $lookup: {
      from: "books",
      localField: "book_id",
      foreignField: "_id",
      as: "book_details"
    }
  },
  {
    $project: {
      _id: 0,
      action: 1,
      book_details: {
        title: 1,
        author: 1,
        year: 1
      }
    }
  }
]).toArray();
        res.status(201).json(user)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
