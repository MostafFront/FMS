import React from 'react'
import secondLogo from '../../assets/secondLogo.png'
import firstLogo from '../../assets/firstLogo.png'
import Station from '../Station/Station';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LogIn() {


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === 'user@example.com' && password === 'password123') {
      navigate('/Station');
    } else {
      setError('Invalid email or password');
    }

    login();
  };


  return (
    <>


      <div className="h-screen w-full">
        <div className="h-full  flex flex-col-reverse lg:flex-row lg:h-screen w-full bg-[#F9F5F3]">
          <div className="relative h-1/2 lg:h-full lg:w-[70%] w-full flex justify-center items-center px-4 py-10">
            <img
              src={firstLogo}
              alt="First Logo"
              className="w-[60%] absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-0 opacity-20 pointer-events-none"
            />
            <div className="w-full max-w-md z-10 text-center space-y-5">
              <h1 className="font-bold text-3xl text-[#3D5161]">WELCOME TO FMS</h1>
              <p className="font-medium text-lg text-[#3D5161]">
                Ask the admin to create an account for you to start viewing our Dashboards.
              </p>
              <Link
                to={'/not'}
                className="inline-block text-[#3D5161] font-medium text-lg border-[#3D5161] px-5 py-2 border-2 rounded-3xl transition-all hover:bg-[#FF7F5C] hover:text-white hover:border-[#FF7F5C]"
              >
                Request Account
              </Link>
            </div>
          </div>
          <div className="h-1/2 lg:h-full lg:w-[30%] w-full flex justify-center items-center bg-[#FF7F5C] px-4 py-10">
            <form
              onSubmit={handleLogin}
              className="w-full max-w-md flex flex-col items-center space-y-6"
            >
              <img src={secondLogo} alt="Second Logo" />
              <input
                type="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="bg-[#FFFFFF99] border border-[#FF7F5C] text-gray-900 text-sm rounded-3xl focus:ring-[#FF7F5C] focus:border-[#FF7F5C] w-full p-2.5 text-center"
                placeholder="mostafa@gmail.com"
                required
              />
              <input
                type="password"
                id="password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="bg-[#FFFFFF99] border border-[#FF7F5C] text-gray-900 text-sm rounded-3xl focus:ring-[#FF7F5C] focus:border-[#FF7F5C] w-full p-2.5 text-center"
                placeholder="Password"
                required
              />
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <button
                type="submit"
                className="text-[#3D5161] font-medium text-lg border-[#FFFFFF] px-5 py-2 border-2 bg-[#FFFFFF] rounded-3xl w-[60%] transition-all hover:bg-white hover:text-[#FF7F5C] hover:border-[#FF7F5C] uppercase"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>

    </>
  )
}
