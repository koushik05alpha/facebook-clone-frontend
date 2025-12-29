import React, { useState } from 'react';
import Register from './Register';

const Login = () => {
    const [showRegister, setShowRegister] = useState(false);

    return (
        <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-100 p-4 md:p-0">
            <div className="md:w-1/2 md:max-w-md lg:max-w-lg md:mr-10 text-center md:text-left mb-10 md:mb-0">
                <h1 className="text-facebook-blue text-6xl font-bold mb-4">facebook</h1>
                <p className="text-2xl lg:text-3xl leading-normal">
                    Facebook helps you connect and share with the people in your life.
                </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-xl w-full max-w-md flex flex-col items-center">
                <input 
                    className="w-full border border-gray-300 p-4 rounded-lg mb-4 text-lg focus:outline-none focus:border-facebook-blue"
                    type="text" 
                    placeholder="Email address or phone number" 
                />
                 <input 
                    className="w-full border border-gray-300 p-4 rounded-lg mb-4 text-lg focus:outline-none focus:border-facebook-blue"
                    type="password" 
                    placeholder="Password" 
                />
                
                <button className="w-full bg-facebook-blue text-white text-xl font-bold py-3 rounded-md mb-4 hover:bg-blue-600">
                    Log In
                </button>
                
                <a href="#" className="text-facebook-blue text-sm mb-6 hover:underline">Forgotten password?</a>
                
                <div className="border-b w-full mb-6"></div>
                
                <button 
                    onClick={() => setShowRegister(true)}
                    className="bg-[#42b72a] text-white font-bold text-lg px-4 py-3 rounded-md hover:bg-green-600"
                >
                    Create new account
                </button>
            </div>

            {showRegister && (
                <Register onClose={() => setShowRegister(false)} />
            )}
        </div>
    );
};

export default Login;
