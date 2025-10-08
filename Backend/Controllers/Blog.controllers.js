import cloudinary from "../Configs/cloudinary.configs.js";
import { Blog } from "../Models/Blog.models.js";

export const createBlog = async (req, res) => {
    try {
        const { title, Featured, content, tags } = req.body;
        const image = req.file ? req.file.path : null;
        if (!title || !content || !image) {
            return res.status(400).json({ message: "Title, content, and image are required" });
        }
        const savedImage = await cloudinary.uploader.upload(image, { folder: "blogs" });
        if (!savedImage || !savedImage.secure_url) {
            return res.status(500).json({ message: "Image upload failed" });
        }

        const newBlog = new Blog({ title, Featured, content, image:savedImage.secure_url, tags });
        await newBlog.save();
        res.status(201).json({ message: "Blog created successfully", blog: newBlog });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json({ blogs });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};