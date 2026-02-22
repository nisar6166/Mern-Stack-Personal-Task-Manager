import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskItem from '../components/TaskItem';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isEditing, setIsEditing] = useState(null); // to track edit mode
  const navigate = useNavigate();

  // fetch server tasks
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('https://mern-stack-personal-task-manager-api.onrender.com/api/tasks', {
        headers: { 'x-auth-token': token }
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  useEffect(() => {
    // (Protected Route Logic)
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, [navigate]);

  // to edit task
  const startEdit = (task) => {
    setIsEditing(task._id);
    // Added || '' to prevent React controlled input warnings
    setTitle(task.title || ''); 
    setDescription(task.description || ''); 
  };

  // function for add or update task
  const onSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
      if (isEditing) {
        // Update Task (PUT Request)
        await axios.put(`https://mern-stack-personal-task-manager-api.onrender.com/api/tasks/${isEditing}`, 
          { title, description }, 
          { headers: { 'x-auth-token': token } }
        );
        setIsEditing(null);
      } else {
        // Add New Task (POST Request)
        await axios.post('https://mern-stack-personal-task-manager-api.onrender.com/api/tasks', 
          { title, description }, 
          { headers: { 'x-auth-token': token } }
        );
      }
      
      setTitle('');
      setDescription('');
      fetchTasks();
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  // to delete task
  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const token = localStorage.getItem('token');
      try {
        await axios.delete(`https://mern-stack-personal-task-manager-api.onrender.com/api/tasks/${id}`, {
          headers: { 'x-auth-token': token }
        });
        fetchTasks();
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">My Tasks</h1>
        
        {/* Task Form */}
        <form onSubmit={onSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600">
          <h2 className="text-lg font-semibold mb-4 text-blue-600">
            {isEditing ? 'Edit Task' : 'Add New Task'}
          </h2>
          <div className="flex flex-col gap-3 mb-4">
            <input 
              type="text" 
              placeholder="What needs to be done?" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" 
              required 
            />
            <textarea 
              placeholder="Add some details..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-[100px]"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition font-medium">
              {isEditing ? 'Update Task' : 'Save Task'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                onClick={() => { setIsEditing(null); setTitle(''); setDescription(''); }}
                className="bg-gray-400 text-white px-6 py-2 rounded-md hover:bg-gray-500 transition font-medium"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Task List - TaskItem Component use */}
        <div className="grid gap-4">
          {tasks.length > 0 ? (
            tasks.map(task => (
              <TaskItem 
                key={task._id} 
                task={task} 
                onDelete={deleteTask} 
                onEdit={startEdit} 
              />
            ))
          ) : (
            <p className="text-center text-gray-500 mt-10">No tasks found. Start by adding one!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;