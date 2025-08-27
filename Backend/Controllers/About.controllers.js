import cloudinary from "../Configs/cloudinary.configs.js";
import { About } from "../Models/About.models.js";

export const createAbout = async (req, res) => {
    try {
        const { name, email, title, bio } = req.body;
        const profile_pic = req.file.path;
        if(!name || !email || !title || !bio) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields",
            })
        }
        if(!profile_pic) {
            return res.status(400).json({
                success: false,
                message: "Please upload a profile picture",
            })
        }
       const image_save = await cloudinary.uploader.upload(profile_pic, {
            folder: "PortifolioWebsite",
            width: 200,
            height: 200,
            crop: "fill",
        }, async (error, result) => {
            if(error) {
                return res.status(400).json({
                    success: false,
                    message: "Profile picture upload failed",
                    error: error.message,
                })
            }
        })
        const about = await About.create({
            name,
            email,
            title,
            bio,
            profileImage: image_save.secure_url,
        });
        res.status(201).json({
            success: true,
            message: "About created successfully",
            about,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const getAbout = async (req, res) => {
    try {
        const about = await About.find();
        res.status(200).json({
            success: true,
            message: "About fetched successfully",
            about,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const updateAbout = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, title, bio } = req.body;
        const profile_pic = req.file.path;
        if(!name || !email || !title || !bio) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields",
            })
        }
        if(!profile_pic) {
            return res.status(400).json({
                success: false,
                message: "Please upload a profile picture",
            })
        }
        const image_save =  cloudinary.uploader.upload(profile_pic, {
            folder: "PortifolioWebsite",
            width: 200,
            height: 200,
            crop: "fill",
        }, async (error, result) => {
            if(error) {
                return res.status(400).json({
                    success: false,
                    message: "Profile picture upload failed",
                    error: error.message,
                })
            }
        })
        const about = await About.findByIdAndUpdate(id, {
            name,
            email,
            title,
            bio,
            profileImage: image_save.secure_url,
        }, {
            new: true,
            runValidators: false,
        });
        res.status(200).json({
            success: true,
            message: "About updated successfully",
            about,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
};

export const deleteAbout = async (req, res) => {
    try {
        const { id } = req.params;
        const about = await About.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "About deleted successfully",
            about,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
};