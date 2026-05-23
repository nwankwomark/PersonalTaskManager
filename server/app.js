require("dotenv").config(); // Step 22: After installing dotenv, you import and configure it then create a dotenv file.

const express = require("express"); // Import Express framework after iinstallation(step 1)
const dns = require("dns");

const app = express(); // spining up/ running express server (step 2)

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose"); //  Import Mongoose after installation (step 9)

const cors = require("cors"); // Step 20: install and import cors

const port = 3010; // Define the port number for the server (step 3)

app.use(cors()); // Step 21: Activate CORS

const taskRouter = require("./routes/taskRouter"); // import taskRouter from routes folder ( Step 16)

app.use(express.json()); // Middleware acts as a middleman that converts all our requests to json (Step 17)

app.use("/api/task", taskRouter); // Middleware to mount taskRouter at api/task, all task-related routes starts with / api/task (Step 18)

// http/:/3010/api/task/create

// go to your package.json and create an object under script (step 4)
// Connect to Mongo DB (step 6)
// install mongoose to connect our mongoDB to our server(step 7)
// listen to both the server and the database in a function called "start"(step 8)

const start = async () => {
  // listen to mongoDB connection (step 10)
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Database Connected Successfully");

  // listen to the server after writing npm run dev in the terminal (step 5)
  app.listen(port, () => {
    console.log(`Server is running on PORT :${port}`);
  });
};

start();
// (step 11): create the model folder inside the server folder
// MODELS ARE USED TO DEFINE THE SHAPE OF YOUR DATA OBJECT THAT WILL ENTER  THE DATABASE

// username and password for thr mongoDb
// nellybourne79_db_user
// tKdD2z8v7c1V5HaY
//mongodb+srv://nellybourne79_db_user:tKdD2z8v7c1V5HaY@cluster0.rcg3tyh.mongodb.net/?appName=Cluster0

// next step
// using CORS: Cross-Origin Resource Sharing:The security guard at the house(Server side of your project)
// Scenaro: Your website is in one house and the server is in another house
// CORS CHECKS: Is this client allowed to ask for data from this server?
// if(yes){"open the gate"} else{"no entry"}

// AXIOS: is the delivery kid/messenger
// it helps the javascript code send a request to a server and brings data.
