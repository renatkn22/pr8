const Task = require('../models/Task');

// CREATE
async function createTask(data) {
    const task = new Task(data);
    return await task.save();
}

// READ: все задачи
async function getAllTasks() {
    return await Task.find().sort({ createdAt: -1 });
}

// READ: задача по ID
async function getTaskById(id) {
    return await Task.findById(id);
}

// READ: задачи по статусу
async function getTasksByStatus(status) {
    return await Task.find({ status });
}

// UPDATE
async function updateTask(id, updateData) {
    return await Task.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
    );
}

// UPDATE: завершение задачи
async function markAsCompleted(id) {
    return await Task.findByIdAndUpdate(
        id,
        { status: 'completed' },
        { new: true, runValidators: true }
    );
}

// DELETE
async function deleteTask(id) {
    return await Task.findByIdAndDelete(id);
}

// AGGREGATION
async function getTasksSummary() {
    const result = await Task.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    const summary = {
        pending: 0,
        completed: 0,
        total: 0
    };

    result.forEach(item => {
        summary[item._id] = item.count;
        summary.total += item.count;
    });

    return summary;
}

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    getTasksByStatus,
    updateTask,
    markAsCompleted,
    deleteTask,
    getTasksSummary
};