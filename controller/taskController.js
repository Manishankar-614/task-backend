const Task = require('../models/Task');

//CRUD methods
//Listing all the tasks
const getTasks = async (req,res) => {
    const tasks = await Task.find();
    res.json(tasks);
};

//Create tasks
const createTask = async (req,res) => {
    const {title} = req.body;
    const task = new Task({title});
    await task.save();
    res.status(201).json(task);
};

//updating the task
const updateTask = async (req,res) => {
    const{id} = req.params;
    const{title,completed} = req.body;
    const work = await Task.findByIdAndUpdate(id, {title,completed},{new: true});
    if(!work){
        return res.status(404).json({message: 'Task not found'});
    }
    res.json({message: 'Task updated',work});
};


//Deleting the task
const deleteTask = async (req,res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message: 'Task deleted successfully'});

};


module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
    
};