let EmployeeModal = require('../modals/employeeDetailsModal');

let allEmployeeDetails = () => {
        return EmployeeModal.find({}).exec();
};


let getEmployeeDetailsByID = (id) => {
        return EmployeeModal.findById({_id: id}).exec();
};

let deleteUser = (id) => {
        return EmployeeModal.findByIdAndDelete({_id: id}).exec();
};

let addNewEmployDetails = (employee) => {
        let newEmployee = {
            employee_name: employee.name,
            employee_email: employee.email,
            employee_age: parseInt(employee.age),
        }

        let employeeModal = new EmployeeModal(newEmployee);
        return employeeModal.save();
}

let updateEmployDetails = (id, employee) => {
    let newEmployee = {
        employee_name: employee.name,
        employee_email: employee.email,
        employee_age: parseInt(employee.age),
    }
    return EmployeeModal.findByIdAndUpdate(
        id,
        { $set: newEmployee },
        { returnDocument: 'after', runValidators: true }
    )
}


module.exports = {
    allEmployeeDetails: allEmployeeDetails,
    addNewEmployDetails: addNewEmployDetails,
    getEmployeeDetailsByID: getEmployeeDetailsByID,
    updateEmployDetails: updateEmployDetails,
    deleteUser: deleteUser,
}