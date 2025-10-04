import { v2 as cloudinary} from "cloudinary";
import fs from "fs";

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// uploading files from localserver to cloudinary...
const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;
        
        // Upload file to Cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type : "auto"
        })

        //File Uploaded Successfully...
        console.log("File uploaded on Cloudinary successfully :", response.url);
        return response;
    } catch (error) {
        fs.unlinkSync(localFilePath);  // Delete the file from local uploads folder if error occurs...
        return null
    }
} 

export default uploadOnCloudinary;