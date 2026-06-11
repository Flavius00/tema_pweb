import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

const UpdateUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    id: '',
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    role: 'doctor',
    color: '#FE5D26',
    department: 'Pulmonology',
  });

  // Calculăm dinamic dacă este doctor care își editează propriul profil
  // Se va updata automat imediat ce formData se populează din backend
  const isDoctorSelfEditing = JSON.parse(localStorage.getItem('user')).role === 'doctor' || id == JSON.parse(localStorage.getItem('user')).id;
  console.log('isDoctorSelfEditing:', isDoctorSelfEditing); // Debug log pentru a verifica valoarea

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Restaurat endpoint-ul dinamic pentru a nu crăpa când id este undefined
        const endpoint = `/user/${id}`;
        const userData = await apiFetch(endpoint, { method: 'GET' });

        setFormData({
          id: userData.id || '',
          first_name: userData.first_name || '',
          last_name: userData.last_name || '',
          username: userData.username || '',
          email: userData.email || '',
          password: '',
          role: userData.role || 'doctor',
          color: userData.color || '#FE5D26',
          department: userData.department || 'Pulmonology',
        });
      } catch (error) {
        console.error('Eroare la preluarea datelor:', error);
        alert('Nu am putut încărca datele utilizatorului.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    setFormData((prev) => ({ ...prev, color }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form with data:', formData); // Debug log pentru a verifica datele trimise

    try {
      const endpoint = `/user/${id}`;
      const payload = { ...formData };

      if (!payload.password) {
        delete payload.password;
      }

      await apiFetch(endpoint, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });

      alert('Account updated successfully!');
      navigate(id ? '/users' : '/');

    } catch (error) {
      console.error('Eroare la actualizarea contului:', error);
      alert('Eroare: ' + error.message);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center font-sans text-white">
        <p className="text-[#FE5D26] animate-pulse">Loading user data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-6 font-sans text-white">
      <div className="max-w-2xl w-full bg-[#1e1e1e] rounded-2xl shadow-2xl border border-white/5 p-10 mt-10 mb-10">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-[#FE5D26]">
            {id ? 'Update Staff Account' : 'My Profile'}
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            {id ? 'Modify existing user details and permissions.' : 'Manage your personal account settings.'}
          </p>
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
            />
          </div>

          {/* Password */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Password</label>
              <span className="text-[10px] text-gray-500 uppercase tracking-tight">Leave blank to keep current</span>
            </div>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] transition-all placeholder:text-gray-600"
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
              disabled={isDoctorSelfEditing}
              className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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
              disabled={isDoctorSelfEditing}
              className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white outline-none focus:border-[#FE5D26] appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <option value="Pulmonology">Pulmonology</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
            </select>
          </div>

          {/* Avatar Color Picker */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Profile Accent Color</label>
              <button
                type="button"
                onClick={generateRandomColor}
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
                <span className="text-[10px] text-gray-500">This color represents the user in clinical tables.</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="md:col-span-2 w-full bg-[#FE5D26] hover:bg-[#e45222] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#FE5D26]/10 mt-4 cursor-pointer"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
