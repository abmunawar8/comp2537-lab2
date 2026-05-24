require('dotenv').config(); 

const express = require('express');
const { func } = require('joi');
const app = express();
const PORT = process.env.PORT || 3040;

app.set('view engine', 'ejs');

const navLinks = [
    { name: "Home", url: "/", },
    { name: "Blue Pages", url: "/blue" },
    { name: "Red Pages", url: "/red" },
    { name: "Green Pages", url: "/green" }
];

const allowedColors = ["red", "blue", "green"];
const allowedSizes = ["20", "30", "40"];

function toTitleCase(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

app.use(express.static(__dirname + "/public"));

app.use((req, res, next) => {
    const pathFolders = req.path.split("/").slice(1);
    const folder = "/" + pathFolders[0];
    app.locals.folder = folder;
    app.locals.navLinks = navLinks;
    next();
});

app.get('/', (req, res) => {
    res.render("index", { 
        title: "Home", 
        cssFiles: ["index.css"], 
        jsFile: "index.js" 
    });
});

app.get('/:color', (req, res, next) => {
    const color = req.params.color;

    if (!allowedColors.includes(color)) {
        return next();
    }
    
    res.render("colourIndex", { 
        title: toTitleCase(color) + " Pages",
        color: color,
        cssFiles: [color + ".css", color + "-index.css"]
    });
});

app.get('/:color/:size', (req, res, next) => {
    const color = req.params.color;
    const size = req.params.size;

    if (!allowedColors.includes(color)) {
        return next();
    }

    if (!allowedSizes.includes(size)) {
        return next();
    }

    res.render("colourSize", { 
        title: "Example App",
        color: color,
        size: size,
        cssFiles: [color + ".css", "font" + size + ".css", "button.css"],
        jsFile: color + ".js" 
    });
});

app.use((req, res) => {
    res.status(404)
    res.send("Page not found - 404");
});

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});