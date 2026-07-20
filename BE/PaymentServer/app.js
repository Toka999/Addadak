const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/payment", paymentRoutes);

const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log(`Payment Server running on port ${PORT}`);
});