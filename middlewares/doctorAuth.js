const jwt = require("jsonwebtoken");
const doctorModel = require("../models/doctorModel");

const doctorAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.redirect("/doctor/login");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const doctor = await doctorModel
            .findById(decoded.doctorId)
            .select("-password");

        if (!doctor) {
            return res.redirect("/doctor/login");
        }

        req.doctor = doctor;

        next(); // allow access
    } catch (error) {
        console.log(error);
        return res.redirect("/doctor/login");
    }
};
module.exports = doctorAuth;
