const {v4: uuidv4}= require('uuid') 
const User= require("../models/user")
const {setUser} = require("../service/auth");
async function handleUserSignup(req, res){
    const {name, email, password}= req.body;
    await User.create({
        name, 
        email,
        password,
    });
    return res.render("/");
}
async function handleUserLogin(req, res){
    const { email, password}= req.body;
    const user=await User.findOne({email, password});
    console.log("User", user);
    if(!user)
        return res.render("login",{error:
        "Invalid User or Password ", });  
        
        const token = setUser(user);
        return res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
        }).redirect("/");
}

module.exports= {handleUserSignup, handleUserLogin}