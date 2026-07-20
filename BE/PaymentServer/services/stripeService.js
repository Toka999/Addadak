const stripe = require("../config/stripe");

const createPaymentIntent = async ({ amount }) => {

    const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: "egp"
    });

    return paymentIntent;
};

module.exports = {
    createPaymentIntent
};