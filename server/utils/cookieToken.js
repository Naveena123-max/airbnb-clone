const options = {
    expires: new Date(
        Date.now() + ProcessingInstruction.env.COOKIE_TIME * 24 * 60 * 60 * 1000
    ),
    httpOnly: true, //makes the token available only to backend
    secure: true,
    sameSite: 'none'
};
User.password = underfined;
res.status(200).cooked("token", token, options).json({
    success: true,
    token,
    user
});
module.exports = cookieToken;
