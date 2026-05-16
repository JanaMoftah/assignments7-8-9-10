import jwt from "jsonwebtoken"
import noteModel from "../../models/note.model.js"
import userModel from "../../models/user.model.js"
import { Types } from "mongoose"


export const createNote=async(req,res,next)=>
{
    const {title,content}=req.body
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, "secretKey");

        const userId = decoded.userId;
        const userExist=await userModel.findById(userId);
        if(!userExist)
        {
            return res.status(401).json({ message: "user not found" });
        }
        else
        {
            const note=await noteModel.create({title,content,userId})
            return res.status(201).json({ message: "note created" });
            
        }
    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const updateNote=async(req,res,next)=>
{
    const {noteId}=req.params;
    const {title,content}=req.body
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");

        const userId = decoded.userId;

        const noteExist=await noteModel.findById(noteId);
        if(!noteExist)
        {
             return res.status(404).json({ message: "Note not found" });
        }
        else
        {
            if (noteExist.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: "You are not the owner of this note" });}
            else
            {
                const note=await noteModel.findByIdAndUpdate(noteId,{title,content},{runValidators:true,new:true})
                return res.status(201).json({message:"updated",note}) 

            }
        }

    } catch (error) {
        return res.status(409).json({message:error.message,stack:error.stack})
    }
}

export const replaceNote = async (req, res, next) => {
    const { noteId } = req.params;
    const { title, content, userId: newUserId } = req.body; 
    
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;

        const noteExist = await noteModel.findById(noteId);
        if (!noteExist) {
            return res.status(404).json({ message: "Note not found" });
        }

        if (noteExist.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: "You are not the owner of this note" });
        }

        const note = await noteModel.findOneAndReplace(
            { _id: noteId, userId }, 
            { title, content, userId: newUserId || userId }, 
            { new: true, runValidators: true }
        );

        return res.status(200).json({
            message: "Note replaced successfully",
            note
        });

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
};
export const updateAllNote = async (req, res, next) => {
    
    const { title } = req.body; 

    try {
          const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");

        const userId = decoded.userId;
        const result=await noteModel.updateMany({userId},{title:title},{runValidators:true})
        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: "No notes found" });
        }
        else
        {
            return res.status(201).json({ message: "all notes updated" });
        }

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
};

export const deleteSingleNote = async (req, res, next) => {
    
    const {noteId}=req.params;
    try {
          const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");

        const userId = decoded.userId;
        
        const noteExist=await noteModel.findById(noteId)
        if(!noteExist)
        {
            return res.status(404).json({ message: "Note not found" });
        }
        else
        {
            if(noteExist.userId.toString()!==userId.toString())
            {
                return res.status(403).json({ message: "You are not the owner of this note" });
            }
            else
            {
                const note=await noteModel.findByIdAndDelete(noteId)   
                return res.status(201).json({ message: "deleted",note });
            }
        }

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
};

export const getPagination = async (req, res, next) => {
    
    let {page,limit}=req.query;
    try {

        if (!page || !limit) {
            return res.status(400).json({ message: "Please provide both page and limit query parameters" });
        }

        page = Number(page);
        limit = Number(limit);

        if (isNaN(page) || page < 1 || isNaN(limit) || limit < 1) {
            return res.status(400).json({ message: "Page and limit must be numbers greater than 0" });
        }

        const skip = (page - 1) * limit;

        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;

        const notes = await noteModel
            .find({ userId })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        if (notes.length === 0) {
            return res.status(404).json({ message: "No notes found for this page" });
        }

        return res.status(200).json({
            notes
        });
        

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
};

export const get7Note = async (req, res, next) => {
    
    const {noteId}=req.params;
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;

        

        const noteExist = await noteModel.findById(noteId);

        if (!noteExist) {
            return res.status(404).json({ message: "Note not found" });
        }

        if (noteExist.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: "You are not the owner of this note" });
        }

        return res.status(200).json({ note: noteExist });
        

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
};

export const getNoteByContent=async(req,res,next)=>
{
    const {content}=req.query;
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;


        const noteExist=await noteModel.findOne({content:content,userId:userId});
        if(!noteExist)
        {
            return res.status(404).json({ message: "Note not found" });
        }
        else
        {
    
                return res.status(201).json(noteExist);
        }

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
}

export const getNoteAllWithUser=async(req,res,next)=>
{
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;


        const noteExist=await noteModel.find({userId },{title:1,userId:1,createdAt:1}).populate([{path:"userId",select:'email -_id'}]);
        res.status(201).json(noteExist);

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
}
export const getNoteAggregation=async(req,res,next)=>
{
     const { title } = req.query
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;
        const notes = await noteModel.aggregate([

            {
                $match: {
                    userId: new Types.ObjectId(userId),
                    ...(title && { title: { $regex: title, $options: "i" } })
                }
            },

            {
                $lookup: {
                    from: "users", // اسم collection
                    localField: "userId",
                    foreignField: "_id",
                    as: "user"
                }
            },

            {
                $unwind: "$user"
            },

            {
                $project: {
                    title: 1,
                    userId: 1,
                    createdAt: 1,
                    "user.name": 1,
                    "user.email": 1
                }
            }

        ]);

        return res.status(200).json(notes);
    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
}



export const delNote=async(req,res,next)=>
{
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, "secretKey");
        const userId = decoded.userId;


        const delNotes=await noteModel.deleteMany({userId:new Types.ObjectId(userId)})
        res.status(201).json({message:"delete all"})

    } catch (error) {
        return res.status(409).json({ message: error.message, stack: error.stack });
    }
}

