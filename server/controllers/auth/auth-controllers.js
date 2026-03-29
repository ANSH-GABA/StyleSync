import bcrypt from "bcrypt";
import User from "../../models/User.js";

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: "Registration successful",
        });
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Some error occurred while registering user",
        });
    }
};

