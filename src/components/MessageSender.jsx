import React, { useState } from 'react';
import { FaUserCircle, FaVideo, FaPhotoVideo, FaSmile } from 'react-icons/fa';

const MessageSender = () => {
    const [input, setInput] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Mock submission
        setInput('');
        setImageUrl('');
    }

    return (
        <div className="flex flex-col p-4 m-5 bg-white shadow-md text-gray-500 rounded-2xl w-full mt-6">
            <div className="flex space-x-4 items-center border-b-2 border-gray-100 pb-4">
                 <FaUserCircle className="h-10 w-10 text-gray-400" />
                 <form className="flex flex-1">
                     <input 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="rounded-full h-12 bg-gray-100 flex-grow px-5 outline-none"
                        type="text"
                        placeholder="What's on your mind?"
                     />
                     <input 
                        value={imageUrl}
                         onChange={(e) => setImageUrl(e.target.value)}
                        className="hidden"
                        type="text"
                        placeholder="Image URL (Optional)"
                     />
                     <button onClick={handleSubmit} type="submit" className="hidden">
                         Hidden Submit
                     </button>
                 </form>
            </div>

            <div className="flex justify-evenly pt-3 border-t">
                <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer">
                    <FaVideo className="h-6 text-red-500" />
                    <p className="text-xs sm:text-sm font-semibold text-gray-500">Live Video</p>
                </div>

                <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer">
                    <FaPhotoVideo className="h-6 text-green-500" />
                    <p className="text-xs sm:text-sm font-semibold text-gray-500">Photo/Video</p>
                </div>

                <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer">
                    <FaSmile className="h-6 text-yellow-500" />
                    <p className="text-xs sm:text-sm font-semibold text-gray-500">Feeling/Activity</p>
                </div>
            </div>
        </div>
    );
};

export default MessageSender;
