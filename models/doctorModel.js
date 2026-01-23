const mongoose = require("mongoose");

const doctorschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    specialization: {
      type: String,
      require: true,
    },
    password: {
      type: String,
      required: true,
    },
    forgotPasswordOTP: {
      type: String,
    },
    forgotPasswordOTPExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Doctor", doctorschema);
