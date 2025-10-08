import Experience from "../Models/experience.models.js";
export const createExperience = async (req, res) => {
    try {
        const {title,company,location,start_date,end_date,description} = req.body;
        if(!title || !company || !location || !start_date || !end_date || !description){
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields",
            })
        }
        const experience = await Experience.create({
            title,
            company,
            location,
            start_date,
            end_date,
            description,
        })
        await experience.save();
        res.status(200).json({
            success: true,
            message: "Experience updated successfully",
            experience,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
}
export const getExperience = async (req, res) => {
    try {
        const experience = await Experience.find();
        res.status(200).json({
            success: true,
            message: "Experience fetched successfully",
            experience,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
}
export const deleteExperience = async (req, res) => {
    try {
        const {id} = req.params;
        await Experience.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "Experience deleted successfully",
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
}
export const updateExperience = async (req, res) => {
    try {
        const {id} = req.params;
        const {title,company,location,start_date,end_date,description} = req.body;
        if(!title || !company || !location || !start_date || !end_date || !description){
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields",
            })
        }
        const experience = await Experience.findByIdAndUpdate(id,{
            title,
            company,
            location,
            start_date,
            end_date,
            description,
        }, { new: true, runValidators: true })
        await experience.save();
        res.status(200).json({
            success: true,
            message: "Experience updated successfully",
            experience,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
}
