import connectDB from "./db/index.js";
import dotenv from "dotenv";
import { app } from "./app.js";

dotenv.config();

connectDB()        // This is a async function which returns a promise
.then(() => {
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on port: http://localhost:${process.env.PORT || 5000}`); 
    })
})
.catch((error) => {
    console.log("MongoDB connection failed :", error);
})