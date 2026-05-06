import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', category: '' });

  const fetchTasks = async () => {
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.category) params.category = filters.category;
      const res = await API.get('/tasks', { params });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await API.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      await API.put(`/tasks/${id}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === id ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error(err);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;

  return (
    <div className="container mt-4">

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-primary shadow">
            <div className="card-body text-center">
              <h2>{totalTasks}</h2>
              <p className="mb-0">Total Tasks</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-success shadow">
            <div className="card-body text-center">
              <h2>{completedTasks}</h2>
              <p className="mb-0">Completed</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-warning shadow">
            <div className="card-body text-center">
              <h2>{pendingTasks}</h2>
              <p className="mb-0">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Header + Quick Add */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">My Tasks</h5>
        <Link to="/tasks/create" className="btn btn-primary btn-sm">
          + Add Task
        </Link>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4 mb-2">
          <button
            className="btn btn-outline-secondary w-100"
            onClick={() => setFilters({ status: '', category: '' })}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Tasks Grid */}
      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center mt-5">
          <h5 className="text-muted">No tasks found</h5>
          <Link to="/tasks/create" className="btn btn-primary mt-2">
            Create your first task
          </Link>
        </div>
      ) : (
        <div className="row">
          {tasks.map(task => (
            <div className="col-md-4 mb-4" key={task._id}>
              <TaskCard
                task={task}
                onDelete={handleDelete}
                onStatusToggle={handleStatusToggle}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;