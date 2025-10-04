import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
    {
        userName: {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
            index : true
        },
        email: {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
        },
        fullName: {
            type : String,
            required : true,
            lowercase : true,
            trim : true,
            index : true
        },
        avatar: {
            type : String,  // Cloudinary URL
            required : true,
        },
        coverImage:{
            type : String, // Cloudinary URL
        },
        watchHistory: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Video"
        }],
        password : {
            type : String,
            required : [true, "Password is required"]
        },
        refereshToken :{
            type : String,
        }

    },{timestamps : true}
)


userSchema.pre("save", async function (next) {            // pre hook
    if(!this.isModified("password")){
        return next();
    }
    this.password = bcrypt.hash(this.password, 10);
    next();
})

userSchema.methods.isPasswordCorrect = async function (password){        //methods hook (middle ware)
   return await bcrypt.compare(password, this.password);
    }

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(                                  //jwt.sign(payload, secretOrPrivateKey, expiresIn)
        {
            _id : this._id,
            email : this.email,                  
            userName : this.userName,                  // Payload
            fullName : this.fullName,
        },
        process.env.ACCESS_TOKEN_SECRET,            // Secret Key
        {
            expiresIn : process.env.ACCESS_TOKEN_EXPIRY            // Expiry Time
        }        
    )
}

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(                                  //jwt.sign(payload, secretOrPrivateKey, expiresIn)
        {
            _id : this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,            // Secret Key
        {
            expiresIn : process.env.REFRESH_TOKEN_EXPIRY            // Expiry Time
        }        
    )
}

export const User =  mongoose.model("User", userSchema);