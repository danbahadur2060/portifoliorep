import mongoose from "mongoose";
const SkillSchema = new mongoose.Schema({
    technical:{
        type:Array,
        required:[true,"Technical skills is required"],
        minlength:[1,"Technical skills must be at least 1"],
        maxlength:[100,"Technical skills must be at most 100"],
        trim:true,
    },
    languages:{
        type:Array,
        required:[true,"Languages is required"],
        minlength:[1,"Languages must be at least 1"],
        maxlength:[100,"Languages must be at most 100"],
        trim:true,
    },
    frameworks:{
        type:Array,
        required:[true,"Frameworks is required"],
        minlength:[1,"Frameworks must be at least 1"],
        maxlength:[100,"Frameworks must be at most 100"],
        trim:true,
    }
},{timestamps:true})
export const Skill = mongoose.model("Skill",SkillSchema);
