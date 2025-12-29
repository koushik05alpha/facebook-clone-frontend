import React from 'react';

const Register = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500 bg-opacity-75">
            <div className="bg-white rounded-lg shadow-xl w-[432px]">
                <div className="flex justify-between items-center p-4 border-b">
                    <div>
                         <h2 className="text-3xl font-bold">Sign Up</h2>
                         <p className="text-gray-600 text-sm">It's quick and easy.</p>
                    </div>
                    <button onClick={onClose} className="text-2xl font-bold text-gray-500 hover:text-gray-700">&times;</button>
                </div>
                <div className="p-4 space-y-3">
                    <div className="flex gap-3">
                        <input className="bg-gray-100 border border-gray-300 p-2 rounded-md w-1/2 outline-none focus:border-facebook-blue" type="text" placeholder="First name" />
                        <input className="bg-gray-100 border border-gray-300 p-2 rounded-md w-1/2 outline-none focus:border-facebook-blue" type="text" placeholder="Surname" />
                    </div>
                    <input className="bg-gray-100 border border-gray-300 p-2 rounded-md w-full outline-none focus:border-facebook-blue" type="text" placeholder="Mobile number or email address" />
                    <input className="bg-gray-100 border border-gray-300 p-2 rounded-md w-full outline-none focus:border-facebook-blue" type="password" placeholder="New password" />
                    
                    <div className="text-xs text-gray-500">
                        Date of birth
                        <div className="flex gap-2">
                             <select className="border border-gray-300 p-1 rounded w-1/3"><option>1</option></select>
                             <select className="border border-gray-300 p-1 rounded w-1/3"><option>Jan</option></select>
                             <select className="border border-gray-300 p-1 rounded w-1/3"><option>2024</option></select>
                        </div>
                    </div>

                    <div className="text-xs text-gray-500">
                        Gender
                        <div className="flex gap-2 justify-between">
                            <label className="border p-2 rounded w-1/3 flex justify-between">Female <input type="radio" name="gender" /></label>
                            <label className="border p-2 rounded w-1/3 flex justify-between">Male <input type="radio" name="gender" /></label>
                            <label className="border p-2 rounded w-1/3 flex justify-between">Custom <input type="radio" name="gender" /></label>
                        </div>
                    </div>
                    
                    <p className="text-[10px] text-gray-500">
                        People who use our service may have uploaded your contact information to Facebook. Learn more. <br />
                        By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy.
                    </p>

                    <div className="flex justify-center mt-4">
                        <button className="bg-[#42b72a] text-white font-bold text-lg px-8 py-1 rounded shadow-md hover:bg-green-600">Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
