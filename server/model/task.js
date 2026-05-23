//  continuatoion of step 11: creating model folder

// In backend development, a model is like a blueprint for the data in your application. it defines the structure of your data and how it interacts with the database
// STEP 12
const mongoose = require("mongoose"); // Import Mongoose

const schema = mongoose.Schema; // Access the Schema key in mongoose

// Define the sructure for task input based on tthe UI
const taskSchema = new schema({
  title: String, // Title of the task
  description: String, // Description of the task
  tag: String, // Title of the task
});

module.exports = mongoose.model("task", taskSchema); // Export the model to be used for request operation in the controller.

// Step 13: Create a new folder inside server and call it controller

