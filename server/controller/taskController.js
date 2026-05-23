// STEP 14: Controllers is like a manager that handles thhe logic for specific parts of your application. it decides what should happen whena request comes in and coordinates between the request and response.

const Task = require("../model/task");
const validateID = require("../UTILS/validateID");

// ========= CONTROLLER TO CREATE/POST A NEW TASK =======
const createTask = async (req, res) => {
  const { title, description, tag } = req.body; // destructur ethe request fields from the request body

  if (!title) {
    return res.status(400).json({ message: "Please provide a title" });
  }

  if (!description) {
    return res.status(400).json({ message: "Please provide a description" });
  }

  if (!tag) {
    return res.status(400).json({ message: "Please provide a tag" });
  }

  const task = await Task.create(req.body);
  res.status(201).json({ message: "Task created Succesfully" });
};

// ==========CONTROLLER TO GET ALL TASK =========
const getAllTask = async (req, res) => {
  const tasks = await Task.find({});
  res.status(200).json({ tasks });
};

//============ EDIT TASK CONTROLLER=================

const editTask = async (req, res) => {
  const { id } = req.params; // Get the task ID from the request parameters

  if (!validateID(id)) {
    return res.status(400).json({ message: `ID:${id} is not valid` });
  }
  const task = await Task.findOneAndUpdate({ _id: id }, { ...req.body }); // Update the task with the newly provided data
  res.status(200).json({ message: "Task Updated Sucessfully" });
};

// ========DELETE A TASK BY ID  CONTROLLER =======
const deleteTask = async (req, res) => {
  const { id } = req.params; // Get the task ID from the request parameters
  if (!validateID(id)) {
    return res.status(400).json({ message: `ID:${id} is not valid` });
  }
  const task = await Task.findOneAndDelete({ _id: id });
  res.status(200).json({ message: "Task Deleted" });
};

// CONTROLLER TO GET EACH TASK========
const eachTask = async (req, res) => {
  const { id } = req.params; // Get the task ID from the request parameters
  if (!validateID(id)) {
    return res.status(400).json({ message: `ID:${id} is not valid` });
  }
  const task = await Task.findOne({ _id: id });
  res.status(200).json({ task });
};

// STEP 19: BECAUSE EDIT & DELETE WORKS WITH ID WE HAVE TO MAKE SURE THAT THE ID TASKS WE WANT TO DELETE OR EDIT IS A VALID ID.
// WE HAVE TO DO A FUNCTION TO MAKE SURE THE IDS AARE VALID IN A FOLDER CALLED UTILITIES
module.exports = { createTask, getAllTask, editTask, deleteTask, eachTask };

// STEP 15: CREATE ROUTEES FOLDER IN SERVER FOLDER
