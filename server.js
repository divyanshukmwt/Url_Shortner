const express = require("express");
const ConnectToDB = require("./src/db/db");
const authRouter = require("./src/routes/auth.routes");
const cookieParser = require("cookie-parser");
const urlRouter = require("./src/routes/url.routes")

const app = express();

// connect db
ConnectToDB();

// middleware
app.use(express.json());
app.use(cookieParser());   // ✅ HERE

// routes
app.use("/auth", authRouter);
app.use("/url",urlRouter)

app.listen(3000, () => console.log("Server Started"));
