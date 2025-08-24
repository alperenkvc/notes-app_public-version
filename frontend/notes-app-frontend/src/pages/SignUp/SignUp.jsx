import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import { validateEmail } from '../../utils/helper.js';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance.js';

const SignUp = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if(!name){
      setError("Please enter your name!");
      return;
    }
    if(!validateEmail(email)){
      setError("Please enter a valid email address!");
      return;
    }
    if(!password){
      setError("Please enter your password!");
      return;
    }
    if(!confirmedPassword){
      setError("Please confirm your password!");
      return;
    }
    if(password !== confirmedPassword){
      setError("Passwords do not match!");
      return;
    }

    setError(null);

    //Sign up API call
    try{
      const response = await axiosInstance.post("/create-account", {
        fullName: name,
        email: email,
        password: password
      });
      
      //Handle failed registration response
      if(response.data && response.data.error){
        setError(response.data.message);
        return;
      }

      //Handle successful registration response
      if(response.data && response.data.accessToken){
        localStorage.setItem("token", response.data.accessToken);
        navigate("/dashboard");
      }

    }catch(error){
      //Handle registration error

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

      <div className='flex items-center justify-center mt-20'>
        <div className='w-96 border rounded bg-white px-7 py-10'>
          <form onSubmit={handleSignUp}>
            <h4 className='text-2xl mb-7'>Sign Up</h4>

            <label>Full Name</label>
            <input 
              type="text" 
              placeholder='John Doe' 
              className='input-box'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>E-mail</label>
            <input 
              type="text" 
              placeholder='john@example.com' 
              className='input-box'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input 
              type="password" 
              placeholder='Min 8 characters' 
              className='input-box'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <label>Confirm password</label>
            <input 
              type="password" 
              placeholder='Write your password again' 
              className='input-box'
              value={confirmedPassword}
              onChange={(e) => setConfirmedPassword(e.target.value)}
            />

            {error && (
              <p className='text-red-500 text-sm mb-3'>{error}</p>
            )}

            <button type='submit' className='btn-secondary'>Sign Up</button>

            <p className='text-sm text-center mt-4'>
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
