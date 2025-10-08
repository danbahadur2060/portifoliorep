import mongoose from "mongoose";
const SkillSchema = new mongoose.Schema({
    technical:{
        type: [String],
        required:[true,"Technical skills is required"],
        minlength:[1,"Technical skills must be at least 1"],
        maxlength:[100,"Technical skills must be at most 100"],
    },
    languages:{
        type: [String],
        required:[true,"Languages is required"],
        minlength:[1,"Languages must be at least 1"],
        maxlength:[100,"Languages must be at most 100"],
    },
    frameworks:{
        type: [String],
        required:[true,"Frameworks is required"],
        minlength:[1,"Frameworks must be at least 1"],
        maxlength:[100,"Frameworks must be at most 100"],
    }
},{timestamps:true})
export const Skill = mongoose.model("Skill",SkillSchema);
