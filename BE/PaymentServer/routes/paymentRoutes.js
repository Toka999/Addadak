const express = require("express");

const router = express.Router();

const { payBill } = require("../controllers/paymentController");

router.post("/pay", payBill);

module.exports = router;