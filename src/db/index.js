import mongoose from "mongoose";
import { db_name} from "../constants.js";

const connectDB = async () => {
    try {
       const connectionInstance =  await mongoose.connect(`${process.env.MongoDB_URI}/${db_name}`)

       console.log(`MongoDB connected successfully || DB_HOST : ${connectionInstance.connection.host}`);

    } catch (error) {
        console.log("Error while connecting to MongoDB : ", error);
        process.exit(1)
    }
}

export default connectDB;