import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.post("/upload", (req, res) => {
  res.json({ message: "Excel qabul qilindi" });
});

app.listen(5000, () => {
  console.log("Server 5000 portda ishlayapti");
});