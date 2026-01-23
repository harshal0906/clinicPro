const clintModel = require("../models/clintModel");
const doctorModel = require("../models/doctorModel");

const clintHomePage = (req, res) => {
  return res.render("clintHomePage");
};
const yourAp = async (req, res) => {
  const clients = await clintModel.find({});

  return res.render("yourAp", {
    clients,
    data: null,
    message: null,
  });
};
const yourApDetails = async (req, res) => {
  try {
    const { email } = req.query;
    const clients = await clintModel.find({});

    const appointment = await clintModel
      .findOne({ email })
      .populate("doctor", "name");

    if (!appointment) {
      return res.render("notAp");
    }

    res.render("yourAp", { data: appointment, clients });
  } catch (error) {
    console.log(error);
  }
};

const clintaboutPage = (req, res) => {
  return res.render("clintAboutPage");
};

const clintdepartmentsPage = (req, res) => {
  return res.render("clintdepartmentsPage");
};

const clintservicesPage = (req, res) => {
  return res.render("clintservicesPage");
};

const clintdoctorsPage = async (req, res) => {
  const doctors = await doctorModel.find({});
  console.log(doctors);

  return res.render("clintdoctorsPage", { doctors });
};

const clintcontactPage = (req, res) => {
  return res.render("clintcontactPage");
};
const thankYouAp = (req, res) => {
  return res.render("thankYouAp");
};

const errFild = (req, res) => {
  res.render("errFild");
};

const bookApPage = async (req, res) => {
  const doctorId = req.params.id;
  return res.render("bookAp", { doctorId });
};

const bookAp = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const { name, age, number, doctor, email, address, gender } = req.body;

    if (!name || !age || !number || !gender || !email || !address) {
      return res.status(400).render("errFild");
    }

    await clintModel.create({
      name,
      age,
      number,
      email,
      address,
      gender,
      doctor: doctorId,
    });

    res.redirect("/thankYouAp");
  } catch (error) {
    console.log(error);
  }
};

const editApPage = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await clintModel
      .findById(id)
      .populate("doctor", "name specialization");

    const doctors = await doctorModel.find({});

    if (!appointment) {
      return res.render("notAp");
    }

    return res.render("editApPage", { data: appointment, doctors });
  } catch (error) {
    console.log(error);
  }
};

const editAp = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, age, number, email, gender, address, doctor } = req.body;

    await clintModel.findByIdAndUpdate(id, {
      name,
      age,
      number,
      email,
      gender,
      address,
      doctor,
    });

    res.redirect("/yourAp");
  } catch (error) {
    console.log(error);
  }
};

const deleteConfirmationPage = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await clintModel
      .findById(id)
      .populate("doctor", "name specialization");

    if (!appointment) {
      return res.render("errPage");
    }

    return res.render("deleteConfirmation", { data: appointment });
  } catch (error) {
    console.log(error);
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    await clintModel.findByIdAndDelete(id);
    return res.redirect("/yourAp");
    
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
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
};
