const express = require("express");
const my_engine = express();
const path = require("path");
const fs = require("fs");

my_engine.use(express.json());
my_engine.use(express.static(path.join(__dirname, "public")));

my_engine.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

my_engine.post("/moods", (req, res) => {
    const { date, mood, reason } = req.body;
    const filepath = path.join(__dirname, "data.json");
    let data = [];

    if (fs.existsSync(filepath)) {
        data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    }

    data.push({ date, mood, reason });
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    res.send("Data saved!");
});

my_engine.get("/moods", (req, res) =>{
    const filepath = path.join(__dirname,"data.json");
    let data = [];

    if(fs.existsSync(filepath)){
        data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    }
    res.json(data)
});

my_engine.delete("/moods/:index", (req,res) =>{
    const filepath = path.join(__dirname ,'data.json');
    let data = [];

    if(fs.existsSync(filepath)){
        data = JSON.parse(fs.readFileSync(filepath, 'utf-8'));
    }
    const index = parseInt(req.params.index);
    if (index >= 0 && index < data.length) {
        data.splice(index ,1);
        fs.writeFileSync(filepath, JSON.stringify(data, null,2));
        res.json({ message:"Deleted sucessfully"});
    }else{
        res.status(404).json({error :"index not found"});
    }
});

const PORT = 4000;
my_engine.listen(PORT, () => {
    console.log(`Engine is running on: http://localhost:${PORT}/`);
});
