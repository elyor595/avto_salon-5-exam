const BaseError = require("../error/baseError");
const AuthSchema = require("../schema/auth.schema");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/email-service");
const { accessToken, refreshToken } = require("../utils/generate-token");

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const foundedUsername = await AuthSchema.findOne({ username });
    if (foundedUsername) {
      throw BaseError.UnAuthorized("Username already exists");
    }

    const foundedUser = await AuthSchema.findOne({ email });
    if (foundedUser) {
      throw BaseError.UnAuthorized("Email already exists");
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const otp = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");

    await AuthSchema.create({
      username,
      email,
      password: hashPassword,
      otp,
      otpTime: Date.now()
    });

    sendEmail(email, otp);

    res.status(201).json({ message: "Registered" });
  } catch (error) {
    next(error);
  }
};

const verify = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const foundedUser = await AuthSchema.findOne({ email });
    if (!foundedUser) {
      throw BaseError.UnAuthorized("User not found");
    }

    if ((Date.now() - foundedUser.otpTime) > 120000) {
      throw BaseError.BadRequest("Verification code was expired");
    }

    if (+otp === foundedUser.otp) {
      await foundedUser.updateOne({ isVerified: true, otp: null, otpTime: null });
    } else {
      throw BaseError.BadRequest("Verification code is wrong");
    }

    res.status(200).json({ message: "Verified" });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const foundedUser = await AuthSchema.findOne({ email });
    if (!foundedUser) {
      throw BaseError.UnAuthorized("User not found");
    }

    const decode = await bcrypt.compare(password, foundedUser.password);

    if (decode && foundedUser.isVerified) {
      const payload = { id: foundedUser._id, email: foundedUser.email, role: foundedUser.role };

      const access = accessToken(payload);
      const refresh = refreshToken(payload);

      res.cookie("accessToken", access, { httpOnly: true, maxAge: 1000 * 60 * 15 });
      res.cookie("refreshToken", refresh, { httpOnly: true, maxAge: 1000 * 3600 * 24 * 15 });

      res.status(200).json({ access, message: "success" });
    } else {
      throw BaseError.UnAuthorized("Wrong password or not verified");
    }
  } catch (error) {
    next(error);
  }
};

const profile = async (req, res, next) => {
  try {
    const { id } = req.user;

    const foundedUser = await authSchema.findById(id).select("-password -__v");

    if (!foundedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ userProfile: foundedUser, });
  } catch (error) {
    next(error);
  }
};

const resendCode = async (req, res, next) => {
  try {
    const { email } = req.body;

    const foundedUser = await AuthSchema.findOne({ email });
    if (!foundedUser) {
      throw BaseError.UnAuthorized("User not found");
    }

    const otp = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");
    await foundedUser.updateOne({ otp, otpTime: Date.now() });

    sendEmail(email, otp);

    res.status(200).json({ message: "Verification code sent" });
  } catch (error) {
    next(error);
  }
};


const logout = async (req, res, next) => {
  try {
    res.clearCookie("accessToken")
    res.clearCookie("refreshToken")

    res.json({ message: "Logget out" })
  } catch (error) {
    next(error)
  }
}

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const foundedUser = await AuthSchema.findOne({ email });
    if (!foundedUser) {
      throw BaseError.UnAuthorized("User not found");
    }

    const otp = +Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 10)
    ).join("");

    await foundedUser.updateOne({
      otp,
      otpTime: Date.now(),
    });

    sendEmail(email, otp);

    res.status(200).json({ message: "change pasword code sent" });
  } catch (error) {
    next(error);
  }
};

const forgotPasswordChange = async (req, res, next) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;

    if (newPassword !== confirmPassword) {
      throw BaseError.BadRequest("Passwords do not match");
    }

    const foundedUser = await AuthSchema.findOne({ email });
    if (!foundedUser) {
      throw BaseError.UnAuthorized("User not found");
    }

    if (Date.now() - foundedUser.otpTime > 120000) {
      throw BaseError.BadRequest("Verification code expired");
    }

    if (+otp !== foundedUser.otp) {
      throw BaseError.BadRequest("Verification code is wrong");
    }

    if (!newPassword) {
      return res.status(400).json({ message: "Password is required" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const hashPassword = await bcrypt.hash(newPassword, 12);

    await foundedUser.updateOne({
      password: hashPassword,
      otp: null,
      otpTime: null,
    });

    res.status(200).json({ message: "password sucsefully changed" });
  } catch (error) {
    next(error);
  }
};



module.exports = {
  register,
  verify,
  login,
  resendCode,
  logout,
  forgotPassword,
  forgotPasswordChange,
  profile
};
