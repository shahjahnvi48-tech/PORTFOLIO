const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(__dirname));

// Home Route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Contact Form Route
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    const newMessage = {
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };

    let messages = [];

    if (fs.existsSync("messages.json")) {
        messages = JSON.parse(fs.readFileSync("messages.json"));
    }

    messages.push(newMessage);

    fs.writeFileSync("messages.json", JSON.stringify(messages, null, 2));

    res.json({
        success: true,
        message: "Message received successfully!"
    });

});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});