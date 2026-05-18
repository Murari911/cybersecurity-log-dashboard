const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
    ipAddress: String,
    attackType: String,
    severity: String,
    status: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Log", logSchema);