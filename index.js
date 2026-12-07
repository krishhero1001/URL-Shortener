const express= require("express");
const path= require("path");
const cookieParser= require("cookie-parser");
const connectToMongoDB= require("./connect");
const{checkForAuthentication, restrictTo} = require("./middlewares/auth")
const URL= require("./models/url");
const PORT= 8001;
const app= express();

const urlRoute= require("./routes/url");
const staticRoute= require("./routes/staticRouter" );
const userRoute = require("./routes/user");

connectToMongoDB("mongodb://127.0.0.1:27017/shorten-url")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log("Error connecting to MongoDB", err);
});
app.set("view engine" ,"ejs");
app.set("views", path.resolve("./views"));
// app.get("/test", async (req, res)=>{
//     const allUrls= await URL.find({});
//     return res.render('home',
//          { urls: allUrls });
// })

app.use(express.json());
app.use(express.urlencoded({extended:true})); 
app.use(cookieParser());
app.use(checkForAuthentication);
app.use("/user", userRoute);
app.use("/url", restrictTo(["NORMAL","ADMIN"]), urlRoute);
app.use("/", staticRoute);
app.get("/:shortId", async (req,res)=>{
    try{
    const shortId= req.params.shortId;
    const entry= await URL.findOneAndUpdate({
        shortId,
    },
    {$push:{
        visitHistory:{timestamp:Date.now()}
    }},
    {returnDocument: "after"});
    if(!entry) return res.status(404).json({error: "Short URL not found"});
    res.redirect(entry.redirectURL);}
    catch(err){ 
        console.error("Error handling redirect:", err);
    res.status(500).send("Internal Server Error");
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
 