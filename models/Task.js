const mongoose = require('mongoose');

// Define the schema for a Task
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Title is mandatory
    trim: true      // Removes extra spaces
  },
  description: {
    type: String,
    trim: true      // Removes extra spaces
  },
  status: {
    type: String,
    enum: ['pending', 'completed'], // Only these values allowed
    default: 'pending'
  }
}, { timestamps: true }); // Adds createdAt and updatedAt fields automatically

// Create and export the Task model
module.exports = mongoose.model('Task', taskSchema);
