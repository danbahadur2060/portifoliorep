import cloudinary from "../Configs/cloudinary.configs.js";
import { User } from "../Models/User.models.js";

export const Createaccount = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const profile_pic = req.file.path;
        
        
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }
        if(!name || !email || !password || !role){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        if(password.length < 4){
            return res.status(400).json({
                success: false,
                message: "Password must be at least 4 characters"
            });
        }
       const cloud_save =  await cloudinary.uploader.upload(profile_pic)


        const newuser = await User.create({
            name,
            email,
            password,
            role,
            profile_pic:cloud_save.secure_url
        });
       await newuser.save();
       return res.status(201).json({
            success: true,
            user:newuser,
            message:"Account created successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Login = async (req, res) => {
    try {
        const {email, password } = req.body;
        
        const user = await User.findOne({email}).select("+password");
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        if(!password){
            return res.status(400).json({
                success: false,
                message: "Password is required"
            });
        }
        if(!await user.comparePassword(password)){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });
        }
        if(!email){
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }
        const token = user.getJWTToken();
        res.cookie("token",token,{
            httpOnly:true,
            secure:true,
            sameSite:"none",
            expires:new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            maxAge:10 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            success: true,
            token,
            user,
            message:"Login successful"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Logout = async (req, res) => {
    try {
        res.cookie("token","",{
            httpOnly:true,
            secure:true,
            sameSite:"none",
            expires:new Date(Date.now()),
            maxAge:0
        })
        return res.status(200).json({
            success: true,
            message:"Logout successful"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Updateaccount = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const {id} = req.user;
        if(req.file.path){
            const profile_pic = req.file.path;
            var cloud_save =  await cloudinary.uploader.upload(profile_pic)
        }
        const user = await User.findById(id);
        user.name = name || user.name;
        user.email = email || user.email;
        user.password = password || user.password;
        user.role = role || user.role;
        user.profile_pic = cloud_save.secure_url || user.profile_pic;
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
       
        await user.save();
        return res.status(200).json({
            success: true,
            user,
            message:"Account updated successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Getaccount = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).json({
            success: true,
            user,
            message:"Account retrieved successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Getallaccounts = async (req, res) => {
    try {
        const users = await User.find();
        if(!users){
            return res.status(400).json({
                success: false,
                message: "Users not found"
            });
        }
        return res.status(200).json({
            success: true,
            users,
            message:"Accounts retrieved successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Deleteaccount = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        await user.remove();
        return res.status(200).json({
            success: true,
            user,
            message:"Account deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Deleteallaccounts = async (req, res) => {
    try {
        await User.deleteMany();
        return res.status(200).json({
            success: true,
            message:"Accounts deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
