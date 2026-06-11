  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { apiFetch } from '../../utils/api'; // Adăugăm importul pentru apelurile API

  const CreateUser = () => {
    const navigate = useNavigate();

    const generateRandomColor = () => {
      const letters = '0123456789ABCDEF';
      let color = '#';
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    };

    const [formData, setFormData] = useState({
      first_name: '',
      last_name: '',
      username: '',
      email: '',
      password: '',
      role: 'doctor',
      color: generateRandomColor(), // Aceasta va fi trimisă direct la backend
      department: 'Pulmonology',
      verified: false
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      try {
        // Trimitem datele către backend
        await apiFetch('/user', {
          method: 'POST',
          body: JSON.stringify(formData),
        });

        alert('Staff account created successfully!');
        navigate('/users'); // Ne întoarcem la lista de utilizatori

      } catch (error) {
        console.error('Eroare la crearea contului:', error);
        alert('Eroare: ' + error.message);
      }
    };

    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center p-6 font-sans text-white">
        <div className="max-w-2xl w-full bg-[#1e1e1e] rounded-2xl shadow-2xl border border-white/5 p-10 mt-10 mb-10">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-[#FE5D26]">Staff Registration</h1>
            <p className="text-gray-400 mt-2 text-sm">Create a new user account with a unique identity.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* First Name */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">First Name</label>
              <input
                required
                name="first_name"
                type="text"
                value={formData.first_name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all"
                placeholder="Elena"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Last Name</label>
              <input
                required
                name="last_name"
                type="text"
                value={formData.last_name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all"
                placeholder="Sterling"
              />
            </div>

            {/* Username */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Username</label>
              <input
                required
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all"
                placeholder="e.sterling_md"
              />
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
              <input
                required
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all"
                placeholder="elena.sterling@clinical-curator.com"
              />
            </div>

            {/* Password */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
              <input
                required
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all"
                placeholder="••••••••"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">System Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] appearance-none cursor-pointer"
              >
                <option value="doctor">Doctor</option>
                <option value="admin">System Admin</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] appearance-none cursor-pointer"
              >
                <option value="Pulmonology">Pulmonology</option>
              </select>
            </div>

            {/* Avatar color Picker with Random Default */}
            <div className="md:col-span-2">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Profile Accent color</label>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, color: generateRandomColor() }))}
                  className="text-[10px] font-bold text-[#FE5D26] hover:text-white transition-colors uppercase tracking-tight"
                >
                  Generate New
                </button>
              </div>
              <div className="flex gap-4 items-center bg-[#262626] p-3 rounded-xl border border-white/10 transition-all">
                <input
                  name="color"
                  type="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="w-12 h-12 bg-transparent border-none cursor-pointer rounded-lg overflow-hidden"
                />
                <div className="flex flex-col">
                  <span className="text-xs text-white font-mono font-bold tracking-wider">{formData.color.toUpperCase()}</span>
                  <span className="text-[10px] text-gray-500">This color will represent the user in clinical tables.</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="md:col-span-2 w-full bg-[#FE5D26] hover:bg-[#e45222] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#FE5D26]/10 mt-4 cursor-pointer"
            >
              Create Staff Account
            </button>
          </form>

        </div>
      </div>
    );
  };

  export default CreateUser;
