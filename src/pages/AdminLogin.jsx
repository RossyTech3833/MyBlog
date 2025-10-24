import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/AuthSlice';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Check Firestore to see if the email exists in the admins collection
      const adminDoc = await getDoc(doc(db, 'admin', user.email));
      if (adminDoc.exists()) {
        dispatch(loginSuccess({ email: user.email }));
        navigate('/AdminDashboard');
      } else {
        alert('Access denied. Not an admin.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert(error.message);
    }
  };

  return (
    <div className='flex justify-center mt-20 p-4 gap-4'>
      <form onSubmit={handleLogin} className='bg-white shadow-lg rounded p-6 space-y-4'>
        <input
          type='email'
          placeholder='Enter email'
          onChange={(e) => setEmail(e.target.value)}
          className='w-full border px-4 py-2 rounded outline-none'
        />
        <input
          type='password'
          placeholder='Password'
          onChange={(e) => setPassword(e.target.value)}
          className='w-full border px-4 py-2 rounded outline-none'
        />
        <button type='submit' className='w-full bg-red-700 text-white px-6 py-2 rounded cursor-pointer'>
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
