import jwt from "jsonwebtoken";

const identify = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.json({ status: false, loggedin: false, message: "No token" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("from middleware:",decoded);
        
        req.user = decoded;

        return next();

    } catch (err) {
        // Token invalid / expired
        return res.json({ status: false, loggedin: false, message: "Invalid token" });
    }
};

export default identify;
