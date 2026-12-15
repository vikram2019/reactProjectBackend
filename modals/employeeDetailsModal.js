let mongoose = require('mongoose');
let EmployeeSchema = mongoose.Schema({
    employee_name: {
        type: String,
        required: true,
        unique: false
    },
    employee_email: {
        type: String,
        required: true,
        unique: true
    },
    employee_age: {
        type: Number,
        required: true,
        unique: false
    }
});


let employee = module.exports = mongoose.model('Employee', EmployeeSchema);
