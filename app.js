const express = require('express');
const app = express();
const path = require('path');
const UserModel = require('./models/user');
const user = require('./models/user');
const usermodel = require('../MongoDb_CRUD/usermodel');


app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));


app.get("/", (req,res)=>{
    res.render("index");
});


app.post("/create", async(req,res)=>{
    let{name , email , image} = req.body;

   let createdUser = await UserModel.create({
        name : name,
        email : email,
        image : image
    });

    // res.send(createdUser);
    res.redirect("/read");
})

app.get("/read", async(req,res)=>{

    let allusers = await UserModel.find();
    res.render("read", {Users: allusers});
})


app.get("/delete/:id", async(req,res)=>{
    let deletedUser = await UserModel.findOneAndDelete({
        _id: req.params.id
    });
    res.redirect("/read");
})

app.get("/edit/:id" ,async (req, res)=>{
    let user = await UserModel.findById(req.params.id);
    res.render("edit",{user});
})

app.post("/update/:id", async(req,res)=>{
    let {name , email , image} = req.body;

    let user = await UserModel.findOneAndUpdate({_id: req.params.id},{name, email ,image},{new:true});
    res.redirect("/read");

})

app.listen(3000, ()=>{
    console.log("Server is running ");
})