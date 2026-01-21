const express = require ("express"); 
const Router = express.Router; 
const {
    getAlluser,createUser
} = require ("../controllers/userController");
Router.get  = ("/",getAlluser);
Router.post  = ("/:userId",createUser);

module.exports = Router;
 