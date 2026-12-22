// Custom middleware #2: checks the login token (Lecture 25).
// Put it before a route to make that route protected.
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
    // The client sends:  Authorization: Bearer <token>
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];   // take the part after "Bearer "

    if (!token) {
        return res.status(401).json({ error: "No token provided. Please log in." });
    }

    try {
        // verify() checks the signature and the expiry time. It throws if anything is wrong.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;   // save who the user is for the route that comes next
        next();                        // token is good -> continue to the route
    } catch (error) {
        return res.status(401).json({ error: "Invalid or expired token. Please log in again." });
    }
}

module.exports = verifyToken;
