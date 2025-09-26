import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import mongoose from "mongoose";
import NoteRoute from './routes/notes.js'
import path from "path";

const app = express();
dotenv.config();

app.use(express.json())
app.use(cors())

try {
    mongoose.connect(process.env.DB_URL)
    console.log("Connected Successfully")
} catch (err) {
    console.log("Error Connecting to DB")
}

app.use("/", express.static(path.join(import.meta.dirname, "../client/dist")))
app.use("/api/notes", NoteRoute)
 

// Error Handling Middleware
app.use((err, req, res, next) => {
    const status = err.status ? err.status : 500;
    res.status(status).json({
        message: err.message || "Something Went Wrong",
        status
    })
})

app.listen(process.env.PORT, () => {
    console.log(`Server is Running on Port ${process.env.PORT}`)
})