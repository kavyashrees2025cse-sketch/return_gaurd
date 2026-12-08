
const mongoose = require('mongoose');

let orderSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,"UserId Is mandatory"]
    },
    products:[{
        productId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"products",
            required:[true,"Product Is mandatory"]
        },
        quantity:{
            type:Number,
            required:[true,"Quantity Is mandatory"],
            min:[1,"Quantity must be at least 1"]
        },
        price:{
            type:Number,
            required:[true,"Price Is mandatory"],
            min:[0,"Price cannot be negative"]
        }
    }],
    totalAmount:{
        type:Number,
        required:[true,"Total Amount Is mandatory"],
        min:[0,"Total Amount cannot be negative"]
    },
    status:{
        type:String,
        enum:["Placed","Shipped","Delivered","Cancelled"],
        default:"Placed"
    },
    paymentStatus:{
        type:String,
        enum:["Pending","Paid","Failed","Refunded"],
        default:"Pending"
    },
    orderDate:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})

let orderModel = mongoose.model("orders",orderSchema)

module.exports = orderModel;
