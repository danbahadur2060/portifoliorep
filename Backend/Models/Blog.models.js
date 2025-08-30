import mongoose from "mongoose";
import { type } from "os";

const BlogModels = new mongoose.Schema({
    title:{
        type:String,
        required:[true,"title is required"],
        trim:true,
    },
    Featured:{
        type:Boolean,
        default:false,
    },
    content:{
        type:String,
        required:[true,"Content is required"],

    },
    image:{
        type:String,
        required:[true,"Image is required"],
    },
    tags:{
        type:[String],
        default:[],
    },
}, {timestamps: true})

export const Contact = mongoose.models.Contact || mongoose.model("Contact",ContactSchema);
