import React from 'react';
import { FaCamera, FaPen, FaPlusCircle } from 'react-icons/fa';
import Header from './Header';
import MessageSender from './MessageSender';
import Post from './Post';

const Profile = () => {
    return (
        <div className="bg-facebook-gray min-h-screen flex-grow pb-10 overflow-y-auto scrollbar-hide">
            {/* Header / Hero */}
            <div className="shadow-sm bg-white pb-4">
                <div className="max-w-5xl mx-auto pl-4 pr-4">
                    {/* Cover Photo */}
                    <div className="relative h-60 md:h-96 w-full rounded-b-lg bg-gray-300 bg-cover bg-center" style={{backgroundImage: 'url(https://links.papareact.com/4zn)'}}>
                         <div className="absolute bottom-4 right-4 bg-white p-2 rounded-md font-semibold flex items-center space-x-2 cursor-pointer hover:bg-gray-100">
                            <FaCamera />
                            <span className="hidden md:inline-flex">Edit Cover Photo</span>
                         </div>
                    </div>

                    {/* Profile Info */}
                    <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 md:-mt-8 px-4 md:px-8 pb-4 border-b border-gray-300">
                         {/* Profile Pic */}
                        <div className="relative">
                             <img 
                                className="h-40 w-40 rounded-full border-4 border-white object-cover"
                                src="https://links.papareact.com/kxk" 
                                alt="" 
                             />
                             <div className="absolute bottom-2 right-2 bg-gray-200 rounded-full p-2 cursor-pointer hover:bg-gray-300">
                                 <FaCamera />
                             </div>
                        </div>

                        {/* Name & Friends */}
                        <div className="flex-1 md:ml-6 text-center md:text-left mt-4 md:mt-0">
                            <h1 className="text-3xl font-bold">Elon Musk</h1>
                            <p className="text-gray-500 font-semibold mb-2">1.2K Friends</p>
                            <div className="flex -space-x-2 justify-center md:justify-start mb-4">
                                <img className="w-8 h-8 rounded-full border-2 border-white" src="https://links.papareact.com/snf" alt="" />
                                <img className="w-8 h-8 rounded-full border-2 border-white" src="https://links.papareact.com/zvy" alt="" />
                                <img className="w-8 h-8 rounded-full border-2 border-white" src="https://links.papareact.com/f0p" alt="" />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-3 mt-4 md:mt-0 mb-4">
                            <button className="bg-facebook-blue text-white px-4 py-2 rounded-md font-bold flex items-center space-x-2 hover:bg-blue-600">
                                <FaPlusCircle />
                                <span>Add to Story</span>
                            </button>
                             <button className="bg-gray-200 text-black px-4 py-2 rounded-md font-bold flex items-center space-x-2 hover:bg-gray-300">
                                <FaPen />
                                <span>Edit Profile</span>
                            </button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center space-x-2 p-2 max-w-2xl text-gray-500 font-semibold">
                        <p className="p-3 text-facebook-blue border-b-4 border-facebook-blue cursor-pointer">Posts</p>
                        <p className="p-3 hover:bg-gray-100 rounded-md cursor-pointer">About</p>
                        <p className="p-3 hover:bg-gray-100 rounded-md cursor-pointer">Friends</p>
                        <p className="p-3 hover:bg-gray-100 rounded-md cursor-pointer">Photos</p>
                        <p className="p-3 hover:bg-gray-100 rounded-md cursor-pointer">Videos</p>
                    </div>
                </div>
            </div>
            
            {/* Bottom Content */}
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row pt-4 gap-4 px-4 bg-transparent justify-center">
                {/* Intro / Left Col */}
                <div className="w-full md:w-[40%] flex flex-col space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold mb-3">Intro</h2>
                        <button className="w-full bg-gray-200 font-semibold py-2 rounded-md mb-3 hover:bg-gray-300">Add Bio</button>
                        <div className="space-y-3 text-gray-800">
                             <div className="flex items-center space-x-2">
                                 <span>💼</span>
                                 <p>CEO at <span className="font-bold hover:underline cursor-pointer">Tesla</span></p>
                             </div>
                             <div className="flex items-center space-x-2">
                                 <span>🎓</span>
                                 <p>Studied at <span className="font-bold hover:underline cursor-pointer">University of Pennsylvania</span></p>
                             </div>
                             <div className="flex items-center space-x-2">
                                 <span>🏠</span>
                                 <p>Lives in <span className="font-bold hover:underline cursor-pointer">Boca Chica, Texas</span></p>
                             </div>
                             <div className="flex items-center space-x-2">
                                 <span>📍</span>
                                 <p>From <span className="font-bold hover:underline cursor-pointer">Pretoria, South Africa</span></p>
                             </div>
                        </div>
                        <button className="w-full bg-gray-200 font-semibold py-2 rounded-md mt-4 hover:bg-gray-300">Edit Details</button>
                        <button className="w-full bg-gray-200 font-semibold py-2 rounded-md mt-4 hover:bg-gray-300">Add Hobbies</button>
                        <button className="w-full bg-gray-200 font-semibold py-2 rounded-md mt-4 hover:bg-gray-300">Add Featured</button>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-md">
                         <div className="flex justify-between items-center mb-3">
                             <h2 className="text-xl font-bold">Photos</h2>
                             <p className="text-facebook-blue cursor-pointer">See All Photos</p>
                         </div>
                         <div className="grid grid-cols-3 gap-2">
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/4zn" alt=""/>
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/kxk" alt=""/>
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/snf" alt=""/>
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/zvy" alt=""/>
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/f0p" alt=""/>
                             <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/l4v" alt=""/>
                         </div>
                    </div>
                     <div className="bg-white p-4 rounded-lg shadow-md">
                         <div className="flex justify-between items-center mb-3">
                             <h2 className="text-xl font-bold">Friends</h2>
                             <p className="text-facebook-blue cursor-pointer">See All Friends</p>
                         </div>
                         <div className="grid grid-cols-3 gap-2">
                             <div className="flex flex-col">
                                <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/snf" alt=""/>
                                <p className="text-xs font-semibold mt-1">Mark</p>
                             </div>
                             <div className="flex flex-col">
                                <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/zvy" alt=""/>
                                <p className="text-xs font-semibold mt-1">Bill</p>
                             </div>
                             <div className="flex flex-col">
                                <img className="rounded-lg object-cover h-24 w-full" src="https://links.papareact.com/f0p" alt=""/>
                                <p className="text-xs font-semibold mt-1">Jeff</p>
                             </div>
                         </div>
                    </div>
                </div>

                {/* Right Col */}
                <div className="w-full md:w-[60%]">
                    <MessageSender />
                    <h2 className="font-bold text-xl mb-2 mt-4 ml-4">Posts</h2>
                    <Post 
                        profilePic="https://links.papareact.com/kxk"
                        message="I love creating things! This Facebook clone is coming along nicely."
                        timestamp="2h"
                        username="Elon Musk"
                        image="https://links.papareact.com/4zn"
                    />
                     <Post 
                        profilePic="https://links.papareact.com/kxk"
                        message="Just testing out the new profile page layout. It looks great!"
                        timestamp="3h"
                        username="Elon Musk"
                    />
                </div>
            </div>
        </div>
    );
};

export default Profile;
