import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { username, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('https://mern-stack-personal-task-manager-api.onrender.com/api/auth/register', formData);
      console.log('Success:', res.data);
      alert('Registration Successful');
      navigate('/login');
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.msg || 'Registration Failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-4">

      <form
        onSubmit={onSubmit}
        className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/20"
      >
        <h2 className="text-4xl font-extrabold mb-8 text-center text-white tracking-tight">
          Create Account
        </h2>

        <div className="mb-6">
          <label className="block text-purple-200 text-sm font-semibold mb-2 ml-1">Username</label>
          <input
            type="text"
            name="username"
            placeholder="Choose a username"
            className="w-full p-4 bg-white/5 border border-purple-500/30 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            value={username}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-8 relative"> 
          <label className="block text-purple-200 text-sm font-semibold mb-2 ml-1">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            className="w-full p-4 bg-white/5 border border-purple-500/30 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all pr-12" 
            onChange={onChange}
            required
          />

          {/* toggle button */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[45px] text-purple-300 hover:text-white transition-colors"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 rounded-xl font-bold hover:from-cyan-600 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300 shadow-xl"
        >
          REGISTER
        </button>

        <p className="mt-8 text-center text-purple-100">
          Already have an account?
          <Link to="/login" className="ml-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors">
            Login Here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;