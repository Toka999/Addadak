const axios = require("axios");

const getBillData = async (nationalID, meterNumber) => {
    const response = await axios.get(
        `http://localhost:5003/tier/${nationalID}/${meterNumber}`
    );

    return response.data;
};

module.exports = { getBillData };