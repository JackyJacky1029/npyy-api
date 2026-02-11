const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let state = {};

app.get("/", (req, res) => {
    res.send("API is running");
});

app.get("/state", (req, res) => {
    res.json(state);
});

app.post("/investigate", (req, res) => {
    const {id} = req.body;
    if (!id) return res.status(400).json({error: "missing id"});
    state[id] = true;
    res.json({ok:true});
})

app.post("/reset", (req, res) => {
    state = {};
    res.json({ok:true});
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running");
});