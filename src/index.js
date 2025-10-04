import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config();

connectDB()        // This is a async function which returns a promise
.then(() => {
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on port ${process.env.PORT || 5000}`); 
    })
})
.catch((error) => {
    console.log("MongoDB connection failed :", error);
})