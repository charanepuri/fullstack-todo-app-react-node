const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// GET
app.get("/api/users", (req, res) => {
    res.json(users);
});

app.get("/", (req, res) => {
    res.send("🚀 Backend is running successfully!");
});

// POST
app.post("/api/users", (req, res) => {
    const user = {
        id: Date.now(),
        ...req.body
    };
    users.push(user);
    res.json(user);
});

// DELETE
app.delete("/api/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json({ message: "User deleted" });
});

// PUT
app.put("/api/users/:id", (req, res) => {
    users = users.map(u =>
        u.id == req.params.id ? { ...u, ...req.body } : u
    );
    res.json({ message: "User updated" });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at: http://localhost:${PORT}`);
});
