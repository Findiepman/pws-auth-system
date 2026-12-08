import express from "express";
import "dotenv/config"
import session from "express-session";
import router from "./routes/auth.routes"
const app = express()


const secret = process.env.SESSION_SECRET
if (!secret) {
    throw new Error("SESSION_SECRET is not set in .env!")
}

app.use(session({ secret: secret, resave: false, saveUninitialized: false }));


app.use(express.json());
app.use("/auth", router)
export default app;