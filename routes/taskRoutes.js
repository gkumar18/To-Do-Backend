const express = require('express');
const {
  createTask, getTasks, updateTask, deleteTask, markTaskComplete
} = require('../controllers/taskController');
const protect = require('../middleware/authMiddleware.js');

const router = express.Router();

router.use(protect);

router.post('/', createTask);
router.get('/', getTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/complete', markTaskComplete);

module.exports = router;
