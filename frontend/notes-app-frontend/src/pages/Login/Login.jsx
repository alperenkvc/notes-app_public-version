import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import { Link, useNavigate } from "react-router-dom";
import PasswordInput from '../../components/Input/PasswordInput.jsx';
import { validateEmail } from '../../utils/helper.js';
import axiosInstance from "../../utils/axiosInstance.js"



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address!");
      return;
    }

    if (!password){
      setError("Please enter the password!");
      return;
    }

    setError(null);

    //Login API call
    try{
      const response = await axiosInstance.post("/login", {
        email: email,
        password: password
      });
      
      //Handle successful login response
      if(response.data && response.data.accessToken){
        localStorage.setItem("token", response.data.accessToken);
        navigate("/dashboard");
      }
    }catch(error){
      //Handle login error

      if(error.response && error.response.data && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("An unexpected error occured. Please try again.");
      }
    }

  };

  return (
    <div>
      <Navbar />

      <div className='flex items-center justify-center mt-28'>
        <div className='w-96 border rounded bg-white px-7 py-10'>
          <form onSubmit={handleLogin}>
            <h4 className='text-2xl mb-7'>Login</h4>

            <label>E-mail</label>
            <input 
              type="text" 
              placeholder='john@example.com' 
              className='input-box' 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && (
              <p className='text-red-500 text-sm mb-3'>{error}</p>
            )}

            <button type='submit' className='btn-primary'>Log in</button>

            <p className='text-sm text-center mt-4'>
              Not registered yet?{" "}
              <Link to="/signup" className="font-medium text-secondary underline">
                Create account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
