const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
    try {
        const { email, password } = req.body;

        const isUserExist = await userModel.findOne({ email });

        if (isUserExist) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            email,
            password: hashedPassword,
        });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token);

        return res.status(201).json({
            message: "User Registered Successfully",
            user: {
                id: user._id,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("REGISTER ERROR =>", error);
        res.status(500).json({ message: "Server Error" });
    }
}

async function loginUser(req, res) {
    try {
        const { username, password } = req.body;

        const user = await userModel.findOne({ username });

        if (!user) {
            return res.status(400).json({
                message: "User not found",
            });
        }

        const passwordValid = await bcrypt.compare(password, user.password);

        if (!passwordValid) {
            return res.status(400).json({
                message: "Password incorrect",
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(200).json({
            message: "User logged in successfully",
            user: {
                username: user.username,
                id: user._id,
            },
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}

module.exports = {
    registerUser,
    loginUser,  // now loginUser exists, router loads correctly
};
