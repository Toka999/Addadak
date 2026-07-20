const Wallet = require("../models/Wallet");
const { getBillData } = require("../services/metricsService");
const { createPaymentIntent } = require("../services/stripeService");


// Start Payment Process
const payBill = async (req, res) => {

    try {

        const { userId, meterId } = req.body;


        // Get last paid bill for this meter
        const lastBill = await Wallet.findOne({
            meterId,
            status: "paid"
        }).sort({
            createdAt: -1
        });



        // Check payment cycle
        if (lastBill && new Date() < lastBill.nextDueDate) {

            return res.status(400).json({

                success: false,

                message: "Payment date has not arrived yet"

            });

        }



        // Get consumption data from Metrics Server
        const bill = await getBillData(meterId);



        // Calculate bill amount
        const amount =
            bill.consumptionInMonth * bill.rate;



        // Create Stripe PaymentIntent
        const paymentIntent =
            await createPaymentIntent({
                amount
            });



        res.status(200).json({

            success: true,

            message: "Payment initialized successfully",

            amount,

            paymentIntentId: paymentIntent.id,

            clientSecret: paymentIntent.client_secret,

            userId,

            meterId

        });



    } catch (error) {


        console.error(error);


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};





// Called after successful payment (better from Stripe webhook)
const paymentSuccess = async (req, res) => {


    try {


        const {
            userId,
            meterId,
            amount,
            paymentIntentId
        } = req.body;



        const today = new Date();



        // Create wallet after successful payment
        const wallet = await Wallet.create({

            userId,

            meterId,

            amount,

            paymentIntentId,

            status: "paid",


            billingStartDate: today,


            nextDueDate: new Date(
                today.getTime() +
                30 * 24 * 60 * 60 * 1000
            )

        });



        res.status(200).json({

            success: true,

            message: "Payment completed successfully",

            wallet

        });



    } catch(error) {


        console.error(error);


        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};






// Payment Failed
const paymentFailed = async (req,res)=>{


    try {


        const {
            paymentIntentId
        } = req.body;



        res.status(200).json({

            success:false,

            message:"Payment failed",

            paymentIntentId

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};




module.exports = {

    payBill,

    paymentSuccess,

    paymentFailed

};