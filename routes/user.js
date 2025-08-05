const express = require('express');
const router = express.Router();

const {login, signup} = require('../controllers/Auth');
const{auth, isStudent, isAdmin, } = require("../middlewares/auth");

router.post("/login", login);
router.post("/signup", signup);

//Protected routes
//Student
router.get("/student", auth, isStudent, (req, res)=> {
    res.status(200).json({
        sucess: true,
        message: "Welcome Student"})
});

//Admin
router.get("/admin", auth, isAdmin, (req, res)=> {
    res.status(200).json({
        sucess: true,
        message: "Admin Acess Granted"
    })
});

//Export the router to use it in other files
module.exports = router;