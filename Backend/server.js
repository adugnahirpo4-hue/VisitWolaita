const db = require("./db");


const express = require("express");
const app = express();
const PORT = 8000;

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("api is running");
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const sql =
        "SELECT * FROM users WHERE user = ? AND password = ?";

    db.query(sql, [username, password], (err, results) => {
        if (err) {
    console.log(err);
    return res.status(500).json({
        message: err.message
    });
}

        if (results.length > 0) {
            return res.json({
                message: `Welcome ${username}!`
            });
        }
        
        res.status(401).json({
            message: "Invalid username or password"
        });
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});



