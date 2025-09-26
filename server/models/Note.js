import mongoose, { Schema } from "mongoose";

const NoteSchema = new Schema({
    title: {
        type: String,
        required: [true, "Title Can't Be Empty"],
        min: [10, "Title Can't Be Less Than 10 Characters"],
        max: [50, "Title Can't Be More Than 50 Characters"],
    },
    content: {
        type: String,
        required: [true, "Content Can't Be Empty"],
        min: [10, "Content Can't Be Less Than 10 Characters"],
        max: [500, "Content Can't Be More Than 500 Characters"],
    }
    
}, { timestamps: true })


export default mongoose.model("Note", NoteSchema);