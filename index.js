const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

app.use(express.static(path.join(__dirname,"public/js")));
app.use(express.static(path.join(__dirname,"public/css")));
app.set("view engine", "ejs");

//  app.get("/",(req,res)=>{
//    res.render("home.ejs");
//  })


app.set("views",path.join(__dirname,"/views"));

// app.get("/ig/:username",(req,res)=>{
//   const follower = ["patil","manya","king","sir"];
//   let { username } = req.params;
//  app.render("instagram.ejs", {username,follower});
// });
app.get("/ig/:username",(req,res)=>{
  const { username } = req.params;
  const instadata = require("./data.json");
  
  const data = instadata[username];
  if (data) {
    res.render("instagram.ejs", {data});
  }else{
    res.render("error.ejs");
  }
  
  });
app.get("/hello",(req,res)=>{
  res.send("hello");
})

app.get("/home", (req, res) => {
  res.render("home.ejs");
})

app.get("/rolldice",(req,res)=>{
  let dicval = Math.floor(Math.random()*6)+1;
  res.render("rolldice.ejs", {dicval});
})

app.listen(port,()=>{
    console.log(`server is runnning ${port}`);
});
