import User from "../model/User.js";

export const signup = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // Let the User model pre('save') hook hash the password once
        const newUser = new User({ username, email, password });
        await newUser.save();
        req.session.userId = newUser._id;
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: newUser._id
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
