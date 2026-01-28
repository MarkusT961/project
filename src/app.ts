import express from "express";
import { Request, Response, NextFunction } from "express";
import { Authors } from "./models/author";
import { connectToDatabase } from "./lib/db";
import { router } from "./routes";
import bodyParser from "body-parser";

const PORT = 3000;
const app = express()

connectToDatabase()

app.use(bodyParser.json());
app.use(bodyParser.urlencoded())

app.use('/',router)

app.use('', (req,res,next)=> res.send('Not FOUND'))

app.listen(PORT,() => { console.log("Avviato") }) 