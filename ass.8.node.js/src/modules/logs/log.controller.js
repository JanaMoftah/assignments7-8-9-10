import { Router } from "express";
import { CreateLogCollection, insertLogCollection } from "./log.service.js";
const logRouter=Router();

logRouter.post("/logs/capped",CreateLogCollection)
logRouter.post("/",insertLogCollection)

export default logRouter;