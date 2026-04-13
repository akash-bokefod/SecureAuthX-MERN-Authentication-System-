import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import cors from 'cors';
import authRouter from './router/auth.router.js';
import productsRouter from './router/products.router.js';



const port = process.env.PORT || 8080;
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("API WORKING");
});

app.use("/auth",authRouter);
app.use('/products',productsRouter);

// const startServer = async () => {
//   try {
//     await connectDB(); 
//     app.listen(8080, () => {
//       console.log(`Server running on port ${port}`);
//     });
//   } catch (error) {
//     console.error("DB connection failed", error);
//     process.exit(1);
//   }
// };

// startServer();
export default app;