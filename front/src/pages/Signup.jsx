import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';
import Input from '../components/Input';
import Button from '../components/Button';
import { validateEmail, validatePassword, isRequired } from '../utils/validators';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    department: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!isRequired(formData.name)) newErrors.name = 'Full name is required';
    
    if (!isRequired(formData.username)) newErrors.username = 'Username is required';
    
    if (!isRequired(formData.email)) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!isRequired(formData.password)) newErrors.password = 'Password is required';
    else {
      const pwCheck = validatePassword(formData.password);
      if (!pwCheck.isValid) {
        newErrors.password = pwCheck.errors[0]; // Show first error
      }
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!isRequired(formData.department)) newErrors.department = 'Department selection is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    if (!validate()) return;

    setLoading(true);
    try {
      await authService.register(formData);
      // Optional: Auto login or redirect to login
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (error) {
      console.error(error);
      setApiError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-mes-blue-800">
          Create Account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Join the MES platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {apiError && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded relative" role="alert">
              <span className="block sm:inline">{apiError}</span>
            </div>
          )}
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
            />
            
            <Input
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={errors.username}
            />

            <Input
              label="Email address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />
            
            <div className="mb-4">
               <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
                 Department
               </label>
               <select
                 name="department"
                 id="department"
                 value={formData.department}
                 onChange={handleChange}
                 className={`input-field ${errors.department ? 'border-red-500' : ''}`}
               >
                 <option value="">Select Department</option>
                 <option value="Production">Production</option>
                 <option value="Quality">Quality Control</option>
                 <option value="Maintenance">Maintenance</option>
                 <option value="Logistics">Logistics</option>
               </select>
               {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department}</p>}
            </div>

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Min 8 chars, 1 uppercase, 1 lowercase, 1 number"
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />

            <div className="pt-4">
              <Button
                type="submit"
                className="w-full"
                isLoading={loading}
              >
                Create Account
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-mes-blue-600 hover:text-mes-blue-500">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
