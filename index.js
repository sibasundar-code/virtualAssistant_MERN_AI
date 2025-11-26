import express from 'express';
import dotenv from 'dotenv';
import { dbConnect } from './src/config/db.connection.js';
import { userRoute } from './src/routes/user.Route.js';
import cookieParser from "cookie-parser";



dotenv.config();

const app = express();
const port = process.env.PORT || 8000;
const db_url = process.env.DB_URL;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use('/api/user',userRoute);


(async()=>{
try {
    await dbConnect(db_url);
    console.log("Database connected successfully...");
    app.listen(port, () => {
      console.log(`Server started on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
})();

