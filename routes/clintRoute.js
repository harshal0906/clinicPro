const express = require("express");
const {
  clintHomePage,
  clintaboutPage,
  clintdepartmentsPage,
  clintservicesPage,
  clintdoctorsPage,
  clintcontactPage,
  bookApPage,
  bookAp,
  errFild,
  thankYouAp,
  yourAp,
  yourApDetails,
  editApPage,
  editAp,
  deleteConfirmationPage,
  deleteAppointment,
} = require("../controller/clintController");

const router = express.Router();

router.get("/", clintHomePage);
router.get("/about", clintaboutPage);
router.get("/departments", clintdepartmentsPage);
router.get("/services", clintservicesPage);
router.get("/doctors", clintdoctorsPage);
router.get("/contact", clintcontactPage);
router.get("/errFild", errFild);
router.get("/thankYouAp", thankYouAp);
router.get("/yourAp", yourAp);
router.get("/searchAppointment", yourApDetails);


router.get("/bookAp/:id", bookApPage);
router.post("/bookAp/:id", bookAp);

router.get("/editAp/:id", editApPage);
router.post("/editAp/:id", editAp);

router.get("/deleteAp/:id", deleteConfirmationPage);
router.post("/deleteAp/:id", deleteAppointment);

module.exports = router;
