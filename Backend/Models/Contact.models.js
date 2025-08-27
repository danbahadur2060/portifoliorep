import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        trim:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
    },
    phone:{
        type:String,
        required:[true,"Phone is required"],
        unique:true,
        trim:true,
        match:[/^[0-9]{10}$/, 'Please fill a valid phone number'],
    },
    linkedin_profile:{
        type:String,
        trim:true,
    },
    twitter_profile:{
        type:String,
        trim:true,
    },
    github_profile:{
        type:String,
        trim:true,
    },
    personal_website:{
        type:String,
        trim:true,
    },
    message:{
        type:String,
        required:[true,"Message is required"],
        minlength:[10,"Message must be at least 10 characters"],
        maxlength:[200,"Message must be at most 200 characters"],
        trim:true,
    },
}, {timestamps: true})

export const Contact = mongoose.models.Contact || mongoose.model("Contact",ContactSchema);
