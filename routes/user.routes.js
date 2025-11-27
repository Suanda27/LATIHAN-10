const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controllers');


// Routing Standar REST API
router.get('/', userController.getAllUsers);       //get all
router.get('/:id', userController.getUserById);   //search by id
router.post('/', userController.createUser);       //New Data
router.put('/:id', userController.updateUser);     //Update by id
router.delete('/:id', userController.deleteUser);  //Delete

module.exports = router;