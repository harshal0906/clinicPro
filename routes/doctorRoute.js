const express = require("express");
const route = express.Router();
const {
    doctorSignUpPage,
    doctorSignUp,
    doctorLoginPage,
    doctorLogin,
    doctorDashbord,
    patient,
    logout,
    profile,
    editAcc,
    updateAcc,
    deleteAcc,
    deleteAccount
} = require("../controller/doctorController");
const doctorAuth = require("../middlewares/doctorAuth");

// PUBLIC ROUTES
route.get("/signup", doctorSignUpPage);
route.post("/signup", doctorSignUp);

route.get("/login", doctorLoginPage);
route.post("/login", doctorLogin);

route.get("/doctorDashbord",doctorAuth, doctorDashbord);
route.get("/patient", patient);
route.get("/logout", logout);
route.get("/profile", profile);

route.get("/editAcc/:id", editAcc);
route.post("/editAcc/:id", updateAcc);

route.get("/deleteAcc/:id", deleteAcc);
route.post("/deleteAcc/:id", deleteAccount);

module.exports = route;
