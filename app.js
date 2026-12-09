import route from "./routes/userRoute.js"
import express from "express";
import dotenv from "dotenv";
import "./Backend/mongo.js";
dotenv.config();

const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

app.use("/api/user", route)