import express from "express"
import loginRouter from "./routes/login.js"
import signupRouter from "./routes/signup.js";
import connectDB from "./db.js";
import User from "./model/User.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import dotenv from "dotenv";
dotenv.config();

const app = express()
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(session({
    name: 'session',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: { secure: false, httpOnly: true, sameSite: 'lax' }
}));

app.use('/login', loginRouter);
app.use('/signup', signupRouter);

app.get('/', async (req, res) => {
    try {
        const userId = req.session.userId;
        if (!userId) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const { password, ...userData } = user.toObject(); // remove password
        return res.status(200).json(userData);

    } catch (error) {
        return res.status(500).json({ message: error.message || "Server error" });
    }
});

app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: "Logout failed" });
        }
        res.clearCookie('connect.sid');
        return res.status(200).json({ message: "Logout successful" });
    });
});

app.listen(3001, () => {
    console.log("Server is running on port http://localhost:3001")
})