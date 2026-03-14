const express = require("express");
const app = express();
const fs = require("fs");
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

// Home page
app.get("/", (req, res) => {
  res.render("index");
});


// Create note
app.post("/create", (req, res) => {
  const { title, content } = req.body;

  fs.writeFile(`./files/${title}.txt`, content, (err) => {
    if (err) return res.send("Error creating note");

    res.redirect("/notes");
  });
});


// Show all notes
app.get("/notes", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) return res.send("Error reading notes");

    res.render("notes", { files });
  });
});


// View single note
app.get("/note/:name", (req, res) => {

  fs.readFile(`./files/${req.params.name}`, "utf-8", (err, data) => {

    if (err) return res.send("Note not found");

    res.render("view", {
      title: req.params.name,
      content: data
    });

  });

});


// Edit page
app.get("/edit/:name", (req, res) => {

  fs.readFile(`./files/${req.params.name}`, "utf-8", (err, data) => {

    if (err) return res.send("Note not found");

    res.render("edit", {
      title: req.params.name,
      content: data
    });

  });

});


// Update note
app.post("/update/:name", (req, res) => {

  fs.writeFile(`./files/${req.params.name}`, req.body.content, (err) => {

    if (err) return res.send("Error updating note");

    res.redirect("/notes");

  });

});


// Delete note
app.get("/delete/:name", (req, res) => {

  fs.unlink(`./files/${req.params.name}`, (err) => {

    if (err) return res.send("Error deleting note");

    res.redirect("/notes");

  });

});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});