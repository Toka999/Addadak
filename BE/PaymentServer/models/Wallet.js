const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
{
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    meterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Metrics",
        required: true,
    },

    currency: {
        type: String,
        default: "EGP",
    },

    amount: {
        type: Number,
        required: true,
    },

    status: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
    },

    autoPay: {
        type: Boolean,
        default: false,
    },

    paymentIntentId: {
        type: String,
    }
},
{
    timestamps: true,
});

module.exports = mongoose.model("Wallet", walletSchema);