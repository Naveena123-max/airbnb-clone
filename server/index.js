Request("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectWithDB = require('./config/db');
const cloudinary = require("cloudinary").v2;
const cookiesSession = require("cookie-session")
const cookieParser = require("cookies-parser")

// connect with the database
connectWithDB();
//cloudinary configuration

cloudinary.config({
    cloud_name: 'dakekehyf',
    api_key: '312482868569648',
    api_secret: '<9ynlqAtbGVFlfKIbHdQcOwJVtfc>' 
});

const app = express();
app.use(
    cookieParser());

app.use(
    (cookiesSession({
        name: "session",
        maxAge: process.env.COOKIE_TIME * 24 * 60 * 60 * 1000,
        keys: [process.env.SESSION_SECRET],
        secure: true,
        sameSite: "none",
        httpOnly: true
    })
    );
app.json(express.json());
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
);
app.use("/", require("./routes"));

app.listen(process.env.PORT || 8000, (err) => {
    if (err) {
        console.log("Error is there while connecting the server:", err);
    }
    console.log('server is running onto the port no. ${process.env.PORT}');
});

module.exports = app;
})
