
const mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is mandatory"],
        minlength:[2,"Name must contain at least 2 characters"]
    },
    email:{
        type:String,
        required:[true,"Email Is mandatory"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password Is mandatory"],
        minlength:[6,"Password must contain at least 6 characters"]
    },
    phone:{
        type:String,
        required:[true,"Phone Number Is mandatory"],
        minlength:[10,"Phone number must contain at least 10 characters"]
    },
    address:{
        type:String,
        required:[true,"Address Is mandatory"]
    },
    role:{
        type:String,
        enum:["User","Admin"],
        default:"User"
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema)

module.exports = userModel;
