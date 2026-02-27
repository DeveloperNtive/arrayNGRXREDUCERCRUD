import { tasksMock, usersMock } from './db.js';


const getAllTasks = () => {
    return tasksMock.map(task => {
        const user = usersMock.find(u => u.id === task.created_by);
        return { ...task, created_by: user ? user.name : 'Unknown' };
    });
}

const getTaskById = (id) => {
    const task = tasksMock.find(t => t.id === id);
    if (!task) return null;
    const user = usersMock.find(u => u.id === task.created_by);
    return { ...task, created_by: user ? user.name : 'Unknown' };
}

const updateTasksId = (id, task) => {
    const index = tasksMock.findIndex(t => t.id === id);
    if (index !== -1) {
        tasksMock[index] = { ...tasksMock[index], ...task };
    }
    return tasksMock[index];
}

const deleteTaskById = (id) => {
    const index = tasksMock.findIndex(t => t.id === id);
    changeTaskStatus(id, 'DELETED');
    return tasksMock[index];
}
const addTask = (task) => {
    tasksMock.push(task);
    return tasksMock[tasksMock.length - 1];
}

const changeTaskStatus = (id, status) => {
    console.log(tasksMock.find((task) => id == task.id).status);
    const index = tasksMock.findIndex(t => t.id === id);
    if (index !== -1) {
        tasksMock[index].status = status;
    }
    console.log(tasksMock.find((task) => id == task.id).status);
}

const posponeTask = (id, days) => {
    const index = tasksMock.findIndex(t => t.id === id);
    if (index !== -1) {
        const newDueDate = new Date(tasksMock[index].due_date);
        newDueDate.setDate(newDueDate.getDate() + days);
        tasksMock[index].due_date = newDueDate;
    }
    return tasksMock[index];
}

const getTaskByNextDueDate = () => {
    const pendingTasks = tasksMock.filter(task => task.status === 'PENDING' && task.due_date);
    if (pendingTasks.length === 0) return null;
    pendingTasks.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    return pendingTasks;
}

console.log(getTaskById('2'));