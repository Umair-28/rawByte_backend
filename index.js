import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "./routes/index.js";


const app = express();

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("HEllo");
});

app.use("/api/v1", router);

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
