const Wallet = require("../models/Wallet");
const { getBillData } = require("../services/metricsService");
const { createPaymentIntent } = require("../services/stripeService");

const payBill = async (req, res) => {
    try {

        const { userId, meterId, nationalID, meterNumber } = req.body;

        // Get bill data from Metrics Server
        const bill = await getBillData(nationalID, meterNumber);

        // Calculate bill amount
        const amount = bill.consumptionInMonth * bill.rate;

        // Create Wallet record
        const wallet = await Wallet.create({
            userId,
            meterId,
            amount,
            status: "pending"
        });

        // Create Stripe PaymentIntent
        const paymentIntent = await createPaymentIntent({
            amount
        });

        // Save Stripe PaymentIntent ID
        wallet.paymentIntentId = paymentIntent.id;
        await wallet.save();

        res.status(200).json({
            success: true,
            message: "Payment initialized successfully",
            walletId: wallet._id,
            amount,
            clientSecret: paymentIntent.client_secret
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const paymentSuccess = async (req, res) => {

    try {

        const { walletId } = req.body;

        const wallet = await Wallet.findById(walletId);

        if (!wallet) {
            return res.status(404).json({
                message: "Wallet not found"
            });
        }

        wallet.status = "paid";
        await wallet.save();

        res.status(200).json({
            success: true,
            message: "Payment completed successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const paymentFailed = async (req, res) => {

    try {

        const { walletId } = req.body;

        const wallet = await Wallet.findById(walletId);

        if (!wallet) {
            return res.status(404).json({
                message: "Wallet not found"
            });
        }

        wallet.status = "failed";
        await wallet.save();

        res.status(200).json({
            success: true,
            message: "Payment failed"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    payBill,
    paymentSuccess,
    paymentFailed
};