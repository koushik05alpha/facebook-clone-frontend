import React from 'react';
import { FaThumbsUp, FaCommentAlt, FaShare } from 'react-icons/fa';

const Post = ({ profilePic, image, username, timestamp, message }) => {
    return (
        <div className="flex flex-col w-full bg-white shadow-md rounded-2xl mt-5">
            <div className="p-5">
                <div className="flex items-center space-x-2">
                    <img 
                        className="rounded-full w-10 h-10 object-cover"
                        src={profilePic}
                        alt=""
                    />
                    <div>
                        <p className="font-medium">{username}</p>
                        <p className="text-xs text-gray-400">{timestamp}</p>
                    </div>
                </div>
                
                <p className="pt-4 pb-4 font-normal">{message}</p>
            </div>

            {image && (
                <div className="relative h-56 md:h-96 bg-gray-100 w-full">
                    <img src={image} alt="" className="object-cover w-full h-full" />
                </div>
            )}

            <div className="flex justify-between items-center text-gray-400 border-t border-gray-100 shadow-md px-5 py-3 rounded-b-2xl">
                <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer transition">
                    <FaThumbsUp className="h-4" />
                    <p className="text-xs sm:text-base font-medium">Like</p>
                </div>
                <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer transition">
                    <FaCommentAlt className="h-4" />
                    <p className="text-xs sm:text-base font-medium">Comment</p>
                </div>
                 <div className="flex items-center space-x-1 hover:bg-gray-100 flex-grow justify-center p-2 rounded-xl cursor-pointer transition">
                    <FaShare className="h-4" />
                    <p className="text-xs sm:text-base font-medium">Share</p>
                </div>
            </div>
        </div>
    );
};

export default Post;
