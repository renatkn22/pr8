const express = require('express');
const router = express.Router();

const TaskController = require('../controllers/TaskController');

// CREATE
router.post('/', async (req, res) => {
    try {
        const task = await TaskController.createTask(req.body);
        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// READ: все задачи
router.get('/', async (req, res) => {
    try {
        const tasks = await TaskController.getAllTasks();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// READ: статистика
router.get('/summary', async (req, res) => {
    try {
        const summary = await TaskController.getTasksSummary();
        res.json(summary);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// READ: по статусу
router.get('/status/:status', async (req, res) => {
    try {
        const tasks = await TaskController.getTasksByStatus(req.params.status);
        res.json(tasks);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE: завершить задачу
router.patch('/:id/complete', async (req, res) => {
    try {
        const task = await TaskController.markAsCompleted(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Задачу не знайдено' });
        }

        res.json(task);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// READ: по ID
router.get('/:id', async (req, res) => {
    try {
        const task = await TaskController.getTaskById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Задачу не знайдено' });
        }

        res.json(task);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE
router.put('/:id', async (req, res) => {
    try {
        const task = await TaskController.updateTask(req.params.id, req.body);

        if (!task) {
            return res.status(404).json({ message: 'Задачу не знайдено' });
        }

        res.json(task);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const task = await TaskController.deleteTask(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Задачу не знайдено' });
        }

        res.json({ message: 'Задачу видалено', task });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;