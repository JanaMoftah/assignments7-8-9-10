import { Model, Op, where } from "sequelize"
import { commentModel } from "../../models/comment.model.js"
import { postModel } from "../../models/post.model.js"
import UserModel from "../../models/user.model.js"




export const createBulkComments=async(req,res,next)=>
{
    const {content,postId,userId}=req.body
    try {
            const comments=await commentModel.bulkCreate(req.body)
            res.status(201).json({message:"comments created"})
        
    } catch (error) {
        if (error.name === "SequelizeForeignKeyConstraintError"){
             return res.status(409).json({ message: "user or post not found." });}
         res.status(500).json({ message: "server error" })
    }
}

export const updateComment=async(req,res,next)=>
{
    const{commentId}=req.params;
    const {content,userId}=req.body;
    try {
        const comment=await commentModel.findByPk(commentId)
        if(!comment)
        {
            return res.status(409).json({message:"comment not found"})
        }
        else
        {
            if(comment.userId!=userId)
            {
                return res.status(409).json({message:"you are not authorized to delete this comment"})
            }
            else
            {
                await comment.update({content:content})
                return res.status(409).json({message:"comment updated"})
            }
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const findOrCreteComment=async(req,res,next)=>
{
    const {content,postId,userId}=req.body
    try {
        const comment=await commentModel.findOrCreate({where:{content:content,postId:postId,userId:userId},defaults:
        {
            content,postId,userId
        }})
        comment[1]?res.status(201).json({created:"true"}):
        res.status(201).json({comment,created:"false"})
    } catch (error) {
         res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const findAndCountComment=async(req,res,next)=>
{
    const {word}=req.query;
    try {
        const comment=await commentModel.findAndCountAll({where:{content:{[Op.like]:`%${word}%`}}})
        if(comment.count==0)
        {
            return res.status(404).json({ message: "no comments found." });
        }
        else
        {
            return res.status(201).json({count:comment.count,comments:comment.rows});
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const find3newest=async(req,res,next)=>
{
    const {postId}=req.params;
    try {
        const comments=await commentModel.findAll({where:{postId:postId},attributes:["id","content","createdAt"],order:[["createdAt","DESC"]],limit:3})
        if(comments.length===0)
        {
            return res.status(409).json({message:"no comments because postId not found"})
        }
        else
        {
            res.status(201).json(comments)
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}
export const findDetails=async(req,res,next)=>
{
    const {id}=req.params;
    try {
        const comments = await commentModel.findByPk(id, {
            attributes: ["id", "content"],
            include: [
                { model: UserModel, attributes: ["id", "name", "email"] },
                { model: postModel, attributes: ["id", "title", "content"] }
            ]
        });
        if(!comments)
        {
            return res.status(409).json({message:"no comment found"})
        }
        else
        {
            return res.status(201).json({comments})
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}