const clintModel = require("../models/clintModel");
const doctorModel = require("../models/doctorModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const doctorSignUpPage = (req, res) => {
  return res.render("doctorSignUp");
};
const doctorSignUp = async (req, res) => {
  try {
    const { name, email, password, specialization } = req.body;

    const existingUser = await doctorModel.findOne({ email });

    if (existingUser) {
      return res.render("emaiExist");
    }

    if (!name || !email || !password) {
      return res.status(400).redirect("/doctor/signup");
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const newDoctor = await doctorModel.create({
      name,
      email,
      password: hashedpassword,
      specialization,
    });

    await newDoctor.save();

    res.redirect("/doctor/login");
  } catch (error) {
    console.log(error);
  }
};

const doctorLoginPage = (req, res) => {
  res.render("doctorLogin");
};

const doctorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render("errFild");
    }

    const doctor = await doctorModel.findOne({ email });

    if (!doctor) {
      return res.render("doctorNotFound");
    }

    const isValid = await bcrypt.compare(password, doctor.password);

    if (!isValid) {
      return res.render("errPage");
    }

    const token = jwt.sign(
      {
        doctorId: doctor._id,
        email: doctor.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1 * 60 * 60 * 1000,
    });

    res.redirect("/doctor/doctorDashbord");
  } catch (error) {
    console.log(error);
  }
};

const doctorDashbord = async (req, res) => {
  const clients = await clintModel.find({});
  // console.log(req.session);
  return res.render("doctorDashbord", { clients });
};

const patient = async (req, res) => {
  const dToken = req.cookies.token;

  if (!dToken) {
    return res.redirect("/doctor/login");
  }

  const decoded = jwt.verify(dToken, process.env.JWT_SECRET);
  const doctor = await doctorModel
    .findById(decoded.doctorId)
    .select("-password");

  const id = doctor._id.toString();

  // console.log(id);
  const patient = await clintModel.find({ doctor: id });

  // console.log(patient);
  return res.render("doctorPatient", { patient });
};

const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
};

const profile = async (req, res) => {
  try {
    const dToken = req.cookies.token;

    if (!dToken) {
      return res.redirect("/doctor/login");
    }

    const decoded = jwt.verify(dToken, process.env.JWT_SECRET);
    const doctor = await doctorModel
      .findById(decoded.doctorId)
      .select("-password");

    const id = doctor._id.toString();

    const doctors = await doctorModel.findById(id);

    if (!doctor) {
      return res.send("Doctor not found");
    }

    res.render("doctorProfile", { doctors });
  } catch (error) {
    console.log(error);
    res.send("Error loading doctor profile");
  }
};

const editAcc = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await doctorModel.findById(id).select("-password");

    if (!doctor) {
      return res.send("Doctor not found");
    }

    res.render("editAccPage", { doctor });
  } catch (error) {
    console.log(error);
  }
};

const updateAcc = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, specialization } = req.body;

    const updateData = { name, email, specialization };

    await doctorModel.findByIdAndUpdate(id, updateData);

    res.redirect("/doctor/profile");
  } catch (error) {
    console.log(error);
    res.send("Error updating account");
  }
};

const deleteAcc = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await doctorModel.findById(id);

    if (!doctor) {
      return res.send("Doctor not found");
    }

    res.render("deleteAccConfirmation", { doctor });
  } catch (error) {
    console.log(error);
  }
};

const deleteAccount = async (req, res) => {
  try {
    const { id } = req.params;

    await doctorModel.findByIdAndDelete(id);

    await clintModel.deleteMany({ doctor: id });

    res.clearCookie("token");
    res.redirect("/");
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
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
  deleteAccount,
};
