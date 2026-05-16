import { Sequelize } from "sequelize";
import { commentModel } from "../../models/comment.model.js";
import { postModel } from "../../models/post.model.js";
import UserModel from "../../models/user.model.js";



export const createPost=async(req,res,next)=>
{
    const {title,content,userId}=req.body;
    try {
        const user=await UserModel.findByPk(userId)
        if(!user)
        {
            return res.status(409).json({message:"user not found"})
        }
        const post=new postModel({title,content,userId})
        await post.save()
        res.status(201).json({message:"post created successfully"})
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const deletePost=async(req,res,next)=>
{
    const{postId}=req.params;
    const {userId}=req.body;
    try {
        const post=await postModel.findByPk(postId);
        if(!post)
        {
            return res.status(409).json({message:"post not found"})
        }
        else
        {
            if(post.userId!=userId)
            {
                return res.status(409).json({message:"you are not authorized to delete this post"})
            }
            else
            {
                await post.destroy()
                return res.status(409).json({message:"post deleted"})
            }
        }
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }

}


export const getAll=async(req,res,next)=>
{
    try {
        const posts=await postModel.findAll({attributes:["id","title"],include:[
            {
                model:UserModel,
                attributes:["id","name"]
            },
            {
                model:commentModel,
                attributes:["id","content"]
            }
        ]})
        res.status(201).json(posts)
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}


export const getAllAndCount=async(req,res,body)=>
{
    try {
           const posts = await postModel.findAll();

    const result = await Promise.all(
      posts.map(async (post) => {
        const count = await commentModel.count({
          where: { postId: post.id }
        });

        return {
          id: post.id,
          title: post.title,
          content: post.content,
          commentCount: count
        };
      })
    );

    res.status(200).json(result);
    } catch (error) {
        res.status(409).json({message:error.message,stack:error.stack})
    }
}