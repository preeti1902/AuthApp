const express = require('express');
const app = express();

const bodyParser = require('body-parser');
app.use(bodyParser.json());

require('dotenv').config();
const PORT = process.env.PORT || 4000;
console.log(PORT);

const dbConnect = require('./config/database');
dbConnect();
console.log(process.env.DATABASE_URL);

//Activating server
app.listen(PORT, () => {
    console.log("Server is running on port 4000");
});

//route import and mount
const user = require("./routes/user");
app.use("/api/user", user);