const mongoose = require("mongoose");

const ui = new mongoose.Schema({
  name: {
    type: String,
    maxlength: 20,
    required: true,
    unique: true
  },

  email: {
    type: String,
    maxlength: 20,
    required: true,
    unique: true
  },

  arraobject: [{
    name: {
      schoole: String
    }
  }]
});

ui.index({ email: 1 });

ui.index({ name: 1, email: 1 });

ui.index({ "arraobject.name.schoole": 1 });