// utils is the short for utilities which refers to a collection of helper functions or modules designed to perform common tasks on multiple functions
// These tasks often includes things like data validation, formatting or orther repettive operations that are used across different parts of the application.

const mongoose = require("mongoose");

// Utility function to validate MongoDBObjectIDS
const validateID = (id) => {
  const isValid = mongoose.Types.ObjectId.isValid(id); //  check if the iD is a valid MongoDB ObjectID
  return isValid;
};

module.exports = validateID;
