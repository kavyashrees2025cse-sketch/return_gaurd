const mongoose = require("mongoose");

const mongoose = require("mongoose");

let returnSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "User ID is required"]
    },
    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "orders",
        required: [true, "Order ID is required"]
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
        required: [true, "Product ID is required"]
    },
    reason: {
        type: String,
        required: [true, "Return reason is required"],
        minlength: [3, "Return reason must contain at least 3 characters"]
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        minlength: [5, "Description must contain at least 5 characters"]
    },
    quantity: {
        type: Number,
        required: [true, "Quantity is required"],
        min: [1, "Quantity must be at least 1"]
    },
    refundAmount: {
        type: Number,
        required: [true, "Refund amount is required"],
        min: [0, "Refund amount cannot be negative"]
    },
    status: {
        type: String,
        required: true,
        enum: ["Pending", "Approved", "Rejected", "Completed"],
        default: "Pending"
    },
    returnDate: {
        type: Date,
        default: Date.now
    }
});

let returnModel = mongoose.model("returns", returnSchema);

module.exports = returnModel;
