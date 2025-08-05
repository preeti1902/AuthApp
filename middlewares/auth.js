//auth, isStudent, isAdmin middleware functions

const JWT = require('jsonwebtoken');
require('dotenv').config();
const cookieParser = require('cookie-parser');

exports.auth = (req, res, next) => {
    try {
            //Extract JWT token from request body
            //const token = req.body.token;

            //Extarct JWT token from the cookie
            const token = req.cookies.token || req.body.token || req.header('Authorization').replace("Bearer", "");
            console.log("Token from the cookie:", token);

            //If token not found, return an error response
            if(!token) {
                return res.status(401). json({message: "Acess Denied:No token provided"});
            }

            //Verify the token 
            try{

                const decoded = JWT.verify(token, process.env.JWT_SECRET);
                req.user = decoded; //Attach user info to request object(payload)
                console.log(decoded);
                next(); //Proceed to the next middleware or route handler

            } catch(error){
                res.status(400).json({message: "Invalid token"});
            }

} catch (error) {
    console.log("Error in auth middleware:", error);
}

}


exports.isStudent = (req, res, next) => {

    if(req.user.role === "Student") {
        next(); //If user is a student proceed to the next middleware
    }
    else {
        res.status(403).json({
            success: false,
            message: "Student Access denied"
        })
    }
}

exports.isAdmin = (req, res, next) => {
    if(req.user.role === "Admin") {
        next();
    }
    else
    {
        res.status(403).json ({
            sucess: false, 
            message: "Acess denied" 
        });
    }
}