import { Router } from "express";
import { CreateCollection_1, CreateIndexBooks, deleteAllBook, findAggregate1, findAggregate2, findAggregate3, findAggregate4, findBookByGeners, findBookByskip, findBookByYear, findBookByYearInt, findBookExcludeGenres, findBookWithTitle, InsertMulBooks, InsertOneBook, updateBook } from "./book.service.js";
const bookRouter=Router();



bookRouter.post("/books",CreateCollection_1)
bookRouter.post("/books/index",CreateIndexBooks)
bookRouter.post("/",InsertOneBook)
bookRouter.post("/batch",InsertMulBooks)
bookRouter.patch("/Future",updateBook)
bookRouter.get("/title",findBookWithTitle)
bookRouter.get("/year",findBookByYear)
bookRouter.get("/skip_limit",findBookByskip)
bookRouter.get("/year-integer",findBookByYearInt)
bookRouter.get("/exclude-genres",findBookExcludeGenres)
bookRouter.delete("/before-year",deleteAllBook)
bookRouter.get("/aggregate1",findAggregate1)
bookRouter.get("/aggregate2",findAggregate2)
bookRouter.get("/aggregate3",findAggregate3)
bookRouter.get("/aggregate4",findAggregate4)

export default bookRouter;