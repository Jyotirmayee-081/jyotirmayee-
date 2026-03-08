import express from        "express";
import cors from           "cors";
import authRoutes from     "./routes/authRoutes.js";


const app = express();

app.use(cors());
app.use(express.json());

//Auth
app.use("/api/v1/auth", authRoutes);



export default app;