let express = require('express');
let router = express.Router();
const EmployeeOperation = require('../operations/employeeDetailsOperations');


router.get('/', (req, res) => {
    EmployeeOperation.allEmployeeDetails().then((employList) => {
        if(employList){
            res.status(200).json({
                MSG: "Successfully fetched the employee details",
                employList: employList
            });
        } else {
            res.status(401).json({
                MSG: "Employ details not found",
                employList: employList
            });
        }
    }).catch((err) => {
        res.status(401).json({
            MSG:"Error in fetching employ details",
            Error: err
        });
    });
});

router.delete('/deleteUser/:id', (req, res) => {
    let id = req.params.id
    EmployeeOperation.deleteUser(id).then((employList) => {
        if(employList){
            res.status(200).json({
                MSG: "Successfully deleted the employee details",
                employList: employList
            });
        } else {
            res.status(401).json({
                MSG: "Employ details not found",
                employList: employList
            });
        }
    }).catch((err) => {
        res.status(401).json({
            MSG:"Error in fetching employ details",
            Error: err
        });
    });
});


router.get('/getUser/:id', (req, res) => {
    let id = req.params.id
    EmployeeOperation.getEmployeeDetailsByID(id).then((employeeDetail) => {
        if(employeeDetail){
            res.status(200).json({
                MSG: "Successfully fetched the employee details",
                employeeDetail: employeeDetail
            });
        } else {
            res.status(401).json({
                MSG: "Employ details not found",
                employeeDetail: employeeDetail
            });
        }
    }).catch((err) => {
        res.status(401).json({
            MSG:"Error in fetching employ details",
            Error: err
        });
    });
});

router.post('/createEmployee', (req, res) => {
    if(req.body){
        EmployeeOperation.addNewEmployDetails(req.body).then((result) => {
            if(result){
                res.status(200).json({
                    MSG: "Employee added successfully",
                    employ: result
                });
            } else {
                res.status(401).json({
                    MSG: "Error in saving new employee record"
                });
            }
        }).catch((err) => {
            res.status(401).json({
                MSG: "Error occur during saving new employee record",
                Error: err
            });
        });
    } else {
        res.status(401).json({
            MSG: "Please send the required details"
        });
    }
});


router.put('/updateEmployee/:id', (req, res) => {
    let id = req.params.id;
    if(req.body){
        EmployeeOperation.updateEmployDetails(id, req.body).then((result) => {
            if(result){
                res.status(200).json({
                    MSG: "Employee updated successfully",
                    employ: result
                });
            } else {
                res.status(401).json({
                    MSG: "Error in updating employee record"
                });
            }
        }).catch((err) => {
            res.status(401).json({
                MSG: "Error occur during updating employee record",
                Error: err
            });
        });
    } else {
        res.status(401).json({
            MSG: "Please send the required details"
        });
    }
});

module.exports = router;