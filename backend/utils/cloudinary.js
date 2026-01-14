const cloudinary = require('cloudinary').v2;
const fs = require('fs');

// Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});


const uploadOnCloudinary = async (localFile) => {
    try {
        if (!localFile) return null;
        // upload file on cloudinary
        const response = await cloudinary.uploader.upload(localFile, {
            resource_type: "auto",
        });
        console.log("file finally uploaded on cloudinary ", response);
        // Delete local file after upload
        await fs.promises.unlink(localFile);
        return response.url;
    } catch (err) {
        // Try to delete the file if upload fails
        try {
            if (localFile) {
                // Check if file exists before trying to delete
                await fs.promises.access(localFile);
                await fs.promises.unlink(localFile);
            }
        } catch (delErr) {
            console.error("Error/Info deleting file after failed upload:", delErr.message);
        }
        console.error("err while uploading on cloudinary", err);
        return null;
    }
};

module.exports = { uploadOnCloudinary };