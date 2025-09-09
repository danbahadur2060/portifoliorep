import { app } from "./app.js";
import { connectDB } from "./Configs/DB.configs.js";


const port = process.env.PORT || 4000;

app.listen(port, () => {
   try {
     connectDB();
     console.log("==============================")
     console.log(`🔥Server is running on http://localhost:${port}`);
     console.log("==============================")
   } catch (error) {
     console.error("Error connecting to the database:", error);
   }
})
