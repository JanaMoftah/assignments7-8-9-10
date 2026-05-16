import { Router } from "express";
import { CreateAuthorCollection } from "./author.service.js";
const authorRouter=Router();



authorRouter.post("/authors",CreateAuthorCollection)

export default authorRouter;