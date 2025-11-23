import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const MUMBAI_RPC = "https://polygon-mumbai.infura.io/v3/8f8598588d1c4f4b8ea84cef1e918b32";

app.post("/", async (req, res) => {
  try {
    const { data } = await axios.post(MUMBAI_RPC, req.body, {
      headers: { "Content-Type": "application/json" },
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.toString() });
  }
});

app.get("/", (_, res) => res.send("🔥 Mumbai Relay Active"));
app.listen(process.env.PORT || 3000, () => console.log("🚀 Relay Running…"));
