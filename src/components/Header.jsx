import React, { useState } from 'react';
import { FaFacebook, FaHome, FaStore, FaUsers, FaGamepad, FaSearch } from 'react-icons/fa';
import { MdOndemandVideo } from 'react-icons/md';
import { CgMenuGridO } from 'react-icons/cg';
import { FaFacebookMessenger, FaBell, FaUserCircle } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Header = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [isMessengerOpen, setIsMessengerOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

    const tabs = [
        { id: 'home', icon: <FaHome size={28} />, path: '/' },
        { id: 'watch', icon: <MdOndemandVideo size={28} />, path: '/watch' },
        { id: 'marketplace', icon: <FaStore size={28} />, path: '/marketplace' },
        { id: 'groups', icon: <FaUsers size={28} />, path: '/groups' },
        { id: 'gaming', icon: <FaGamepad size={28} />, path: '/gaming' },
    ];

    const messengerPreview = [
        { id: 1, name: "Elon Musk", msg: "See you on Mars!", time: "2h", img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg" },
        { id: 2, name: "Jeff Bezos", msg: "How's the rocket coming along?", time: "5h", img: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg" },
    ];

    const notificationsPreview = [
        { id: 1, text: "Elon Musk liked your post.", time: "2 hours ago", img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg", read: false },
        { id: 2, text: "Bill Gates sent you a friend request.", time: "1 day ago", img: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bill_Gates_2018.jpg", read: false },
        { id: 3, text: "Mark Zuckerberg commented on your photo.", time: "2 days ago", img: "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg", read: true },
    ];

    return (
        <div className="sticky top-0 z-50 bg-white h-14 shadow-md flex items-center justify-between px-4">
            {/* Left */}
            <div className="flex items-center gap-2">
                <FaFacebook className="text-facebook-blue text-[40px]" />
                <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 w-60 hidden md:flex">
                    <FaSearch className="text-gray-500 mr-2" />
                    <input 
                        type="text" 
                        placeholder="Search Facebook" 
                        className="bg-transparent outline-none flex-1 placeholder-gray-500"
                    />
                </div>
            </div>

            {/* Middle */}
            <div className="flex items-center justify-center flex-1 mx-4">
                <div className="flex items-center space-x-1 sm:space-x-4 md:space-x-8 lg:space-x-10">
                    {tabs.map((tab) => (
                        <NavLink 
                            key={tab.id}
                            to={tab.path}
                            className={({ isActive }) => `flex items-center justify-center h-12 w-12 md:w-28 rounded-lg cursor-pointer transition-all relative group 
                                ${isActive ? 'border-b-[3px] border-facebook-blue' : 'hover:bg-gray-100'}
                            `}
                        >
                            {({ isActive }) => (
                                <span className={`${isActive ? 'text-facebook-blue' : 'text-gray-500 group-hover:text-facebook-blue'}`}>
                                    {tab.icon}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2 md:gap-3 relative">
                <div className="flex items-center justify-center w-10 h-10 bg-gray-200 rounded-full cursor-pointer hover:bg-gray-300">
                    <CgMenuGridO size={20} className="text-black" />
                </div>
                
                {/* Messenger Icon & Dropdown */}
                <div className="relative">
                    <div 
                        className={`flex items-center justify-center w-10 h-10 rounded-full cursor-pointer ${isMessengerOpen ? 'bg-blue-100 text-blue-500' : 'bg-gray-200 hover:bg-gray-300 text-black'}`}
                        onClick={() => {
                            setIsMessengerOpen(!isMessengerOpen);
                            setIsNotificationsOpen(false);
                        }}
                    >
                        <FaFacebookMessenger size={20} />
                    </div>

                    {isMessengerOpen && (
                        <div className="absolute top-12 right-0 w-[360px] bg-white rounded-xl shadow-xl p-4 border border-gray-100 z-50">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold">Chats</h2>
                                <div className="text-gray-500 hover:bg-gray-100 p-1 rounded-full cursor-pointer">
                                    <CgMenuGridO size={20} />
                                </div>
                            </div>
                            <div className="bg-gray-100 rounded-full flex items-center px-3 py-2 mb-4">
                                <FaSearch className="text-gray-500 mr-2" />
                                <input 
                                    type="text" 
                                    placeholder="Search Messenger" 
                                    className="bg-transparent outline-none flex-1 placeholder-gray-500"
                                />
                            </div>
                            <div className="space-y-2">
                                {messengerPreview.map((msg) => (
                                    <div key={msg.id} className="flex items-center p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                                        <div className="relative">
                                            <img src={msg.img} alt={msg.name} className="w-14 h-14 rounded-full object-cover" />
                                            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                                        </div>
                                        <div className="ml-3 flex-1">
                                            <h4 className="font-semibold text-[15px]">{msg.name}</h4>
                                            <div className="flex items-center text-gray-500 text-[13px]">
                                                <p className="truncate max-w-[170px]">{msg.msg}</p>
                                                <span className="mx-1">·</span>
                                                <span>{msg.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-200 mt-4 pt-3 text-center">
                                <NavLink 
                                    to="/messages" 
                                    className="text-blue-500 font-semibold hover:underline"
                                    onClick={() => setIsMessengerOpen(false)}
                                >
                                    See all in Messenger
                                </NavLink>
                            </div>
                        </div>
                    )}
                </div>

                {/* Notifications Icon & Dropdown */}
                <div className="relative">
                    <div 
                        className={`flex items-center justify-center w-10 h-10 rounded-full cursor-pointer ${isNotificationsOpen ? 'bg-blue-100 text-blue-500' : 'bg-gray-200 hover:bg-gray-300 text-black'}`}
                        onClick={() => {
                            setIsNotificationsOpen(!isNotificationsOpen);
                            setIsMessengerOpen(false);
                        }}
                    >
                        <FaBell size={20} />
                    </div>

                    {isNotificationsOpen && (
                        <div className="absolute top-12 right-0 w-[360px] bg-white rounded-xl shadow-xl p-4 border border-gray-100 z-50">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold">Notifications</h2>
                                <div className="text-gray-500 hover:bg-gray-100 p-1 rounded-full cursor-pointer">
                                    <CgMenuGridO size={20} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold text-[17px] mb-2">New</h4>
                                {notificationsPreview.map((notif) => (
                                    <div key={notif.id} className={`flex items-center p-2 rounded-lg cursor-pointer relative ${notif.read ? 'hover:bg-gray-100' : 'bg-blue-50 hover:bg-blue-100'}`}>
                                        <div className="relative">
                                            <img src={notif.img} alt="avatar" className="w-14 h-14 rounded-full object-cover border border-gray-200" />
                                            {!notif.read && (
                                                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-blue-500 rounded-full border-2 border-white"></div>
                                            )}
                                        </div>
                                        <div className="ml-3 flex-1">
                                            <p className="text-[14px] leading-snug">
                                                <span className="font-semibold">{notif.text.split(' ').slice(0, 2).join(' ')}</span> {notif.text.split(' ').slice(2).join(' ')}
                                            </p>
                                            <p className={`text-[12px] ${notif.read ? 'text-gray-500' : 'text-blue-600 font-semibold'}`}>{notif.time}</p>
                                        </div>
                                        {!notif.read && <div className="w-3 h-3 bg-blue-600 rounded-full ml-2"></div>}
                                    </div>
                                ))}
                            </div>
                             <div className="border-t border-gray-200 mt-4 pt-3 text-center">
                                <NavLink 
                                    to="/notifications" 
                                    className="text-blue-500 font-semibold hover:underline"
                                    onClick={() => setIsNotificationsOpen(false)}
                                >
                                    See all Notifications
                                </NavLink>
                            </div>
                        </div>
                    )}
                </div>
                <NavLink to="/profile" className="cursor-pointer">
                    <FaUserCircle size={40} className="text-gray-400" />
                </NavLink>
            </div>
        </div>
    );
};

export default Header;
