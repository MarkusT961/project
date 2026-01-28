import express from "express";
import { Request, Response, NextFunction } from "express";
import { Authors } from "./models/author";
import { connectToDatabase } from "./libs/db";
import { router } from "./routes";
import bodyParser from "body-parser";
import { errorMiddleware } from "./middlewares/error-handlier";
import { NotImplemented } from "./errors/http-error";

const PORT = 3000;
const app = express()

connectToDatabase()

app.use(bodyParser.json());
app.use(bodyParser.urlencoded())

app.use('/',router)
app.use((req, res, next) => {
    next(new NotImplemented());
});

app.use(errorMiddleware)

app.listen(PORT,() => { console.log("Avviato") }) 