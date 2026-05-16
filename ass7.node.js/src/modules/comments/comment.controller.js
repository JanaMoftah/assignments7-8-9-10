import { Router } from "express";
import { createBulkComments, find3newest, findAndCountComment, findDetails, findOrCreteComment, updateComment } from "./comment.service.js";
const CommentsRouter=Router();


CommentsRouter.post("/",createBulkComments)

CommentsRouter.patch("/:commentId",updateComment)
CommentsRouter.post("/find-or-create",findOrCreteComment)
CommentsRouter.get("/search",findAndCountComment)
CommentsRouter.get("/newest/:postId",find3newest)
CommentsRouter.get("/details/:id",findDetails)









export default CommentsRouter;