const express = require("express");
const path = require("path");
const app = express();
const fs = require("fs");


app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(express.urlencoded({extended:true}));



app.get("/", (req, res)=>{
    fs.readdir("./hisab", "utf8", function(err, files){
        if(err){
            res.send(err.message);
        }
        else{
            res.render("index", {files});
        }
    })
})

app.get("/create", (req, res)=>{
    res.render("create");
})


app.get("/details/:date", (req, res)=>{
    fs.readFile(`./hisab/${req.params.date}`, "utf8", function(err, data){
        if(err){
            return res.status(500).send(err.message);
        }
        res.send(data);
    })
})
app.post("/create", (req, res)=>{
    let date = new Date();
    let day = String(date.getDate()).padStart(2, "0");
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();

    let currentDate = `${day}-${month}-${year}`;

    fs.writeFile(`./hisab/${currentDate}.txt`, req.body.textfiled, function(err){
        if(err){
            res.send(err.message);
        }
        else{
            res.redirect("/");
        }
    })
})

app.get("/edit/:date", function(req, res){
    fs.readFile(`./hisab/${req.params.date}`, "utf8", function(err, data){
        if(err){
            return res.status(500).send(err.message);
        }
        // res.send(data);
        res.render("edit", {date : req.params.date, data});
    })
})
 
app.post("/update/:date", function(req, res){
    fs.writeFile(`./hisab/${req.params.date}`, req.body.edittext2, function(err){
        if(err){
            res.send(err.message);
        }
        else{
            res.redirect("/");
        }
    })
})
 
app.get("/delete/:date", function(req, res){
    // console.log(req.params.date);
    fs.unlink(`./hisab/${req.params.date}`, function(err){
        if(err){
            res.send(err.message);
        }
        else{
            res.redirect("/");
        }
    })
})

app.listen(3000);