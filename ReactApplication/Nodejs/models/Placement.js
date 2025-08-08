const mongoose = require('mongoose');

const placementcell = new mongoose.Schema({
    studentname:  {type: String, required: true},
    age:  {type: Number, required: true},
    email:  {type: String, required: true},
    course:  {type: String, required: true},
    enrollmentdate:  {type: String, required: true},
    isActive:  {type: Boolean, required: true},
});

const placement = mongoose.model('placement', placementcell);
module.exports = mongoose.model('placement', placementcell);

