import { Router } from "express";
import { createPost, deletePost, getAll, getAllAndCount } from "./post.service.js";
const PostRouter=Router();


PostRouter.post("/",createPost)
PostRouter.delete("/:postId",deletePost)
PostRouter.get("/details",getAll)
PostRouter.get("/comment-count",getAllAndCount)










export default PostRouter;