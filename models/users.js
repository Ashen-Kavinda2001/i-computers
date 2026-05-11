import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type : String,
            required : true
        },
        lastName: {
            type : String,
            required : true
        },  
        email : {
            type : String,
            unique : true,
            required : true 
        },
        password : {
            type : String,
            required : true
        },
        role : {
            type : String,
            required : true,
            enum : ['user', 'admin','customer'],
            default : 'customer'
        },
        isBlocked : {
            type : Boolean,
            default : false,
            required : true

        },
        isemailVerified : {
            type : Boolean,
            default : false,
            required : true
        },
        image : {
            type : String,
            default : null
        }
    }
);


const User = mongoose.model('User', userSchema);

export default User;