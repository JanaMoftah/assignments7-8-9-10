import { Router } from "express";
import { createNote, deleteSingleNote, delNote, get7Note, getNoteAggregation, getNoteAllWithUser, getNoteByContent, getPagination, replaceNote, updateAllNote, updateNote } from "./note.service.js";
const noteRouter=Router();

noteRouter.post("/",createNote)
noteRouter.delete("/",delNote)
noteRouter.get("/aggregate",getNoteAggregation)
noteRouter.patch("/all",updateAllNote)
noteRouter.patch("/:noteId",updateNote)
noteRouter.get("/note-by-content",getNoteByContent)
noteRouter.get("/note-with-user",getNoteAllWithUser)
noteRouter.put("/replace/:noteId",replaceNote)
noteRouter.delete("/:noteId",deleteSingleNote)
noteRouter.get("/paginate-sort",getPagination)
noteRouter.get("/:noteId",get7Note)
noteRouter.get("/note-by-content",getNoteByContent)


export default noteRouter;