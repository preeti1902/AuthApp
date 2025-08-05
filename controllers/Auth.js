const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const user = require("../models/Users");

//Function to register 
exports.signup = async(req, res) => {
    try {
        const {name, email,  password, role} = req.body;

        //Check is user already exists
        const existingUser = await user.findOne({email});
        if (existingUser) {
            return res.status(400).json({message: "User already exists"});
        }

        //Hash the password
        const hashedPassword = await bcrypt.hash(password,10);

        //Create a new user
        const newUser = new user({
            name,
            email,
            password: hashedPassword,
            role: role || "visitor"
        });

        //Save the user too the database
        await newUser.save();
        res.status(201).json({message: "User registered successfully"});
    }
    catch (error)
    {
        console.error("Errror during signup:", error);
        res.status(500).json({message: "Internal server error"});
    }

}

//Function to login
exports.login = async(req, res) => {
    try {

        const {email, password} = req.body;

        //Check if user exists
        const existingUser = await user.findOne({ email });
       
        if(!existingUser) {
            return res.status(404).json({message: "User not found"});
        }

        //Check if password is correct
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if(!isPasswordValid) {
            return res.status(401).json({message: "Invalid password"});
        }

        //Generate JWT token
        const token = jwt.sign({ id: existingUser.id,role: existingUser.role}, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRATION
        });

       const options = {
          expires: new Date(Date.now() + 24 * 60 * 60 * 100),
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Strict'       
       }

       res.cookie('tokens',token, options). status(200).json(
        {
            sucess: true,
            message: "cookie is been created and Login Suceessfully",
            token,
            user: {
                id: existingUser.id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role
            }
       });

    }

    catch (error) {
        console.log("Error during login: ", error);
        res.status(500).json({message: "Internal server error"});
    }
}