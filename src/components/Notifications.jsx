import React, { useState } from 'react';
import { BsThreeDots } from 'react-icons/bs';

const Notifications = () => {
    const [filter, setFilter] = useState('All');

    const notifications = [
        { id: 1, type: "like", text: "Elon Musk liked your post.", time: "2 hours ago", read: false, avatar: "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg" },
        { id: 2, type: "comment", text: "Jeff Bezos commented on your photo: 'Rocket science!'", time: "5 hours ago", read: true, avatar: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg" },
        { id: 3, type: "friend", text: "Bill Gates sent you a friend request.", time: "1 day ago", read: false, avatar: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bill_Gates_2018.jpg" },
        { id: 4, type: "group", text: "New post in 'Space Enthusiasts': Mars Colonization Plans", time: "2 days ago", read: true, avatar: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
        { id: 5, type: "memory", text: "You have memories with Mark Zuckerberg to look back on today.", time: "3 days ago", read: true, avatar: "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg" },
        { id: 6, type: "like", text: "Sundar Pichai reacted to your story.", time: "4 days ago", read: true, avatar: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Sundar_pichai.png" },
    ];

    return (
        <div className="bg-gray-100 min-h-screen pt-4 pb-10 flex justify-center">
            <div className="w-full max-w-[600px] bg-white rounded-lg shadow-sm p-4">
                <div className="flex items-center justify-between mb-4 px-2">
                    <h1 className="text-2xl font-bold">Notifications</h1>
                    <div className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center cursor-pointer">
                        <BsThreeDots size={20} />
                    </div>
                </div>

                <div className="flex gap-2 mb-4 px-2">
                    <button 
                        onClick={() => setFilter('All')}
                        className={`px-4 py-2 rounded-full font-semibold text-[15px] ${filter === 'All' ? 'bg-blue-50 text-blue-600' : 'bg-gray-200 text-black hover:bg-gray-300'}`}
                    >
                        All
                    </button>
                    <button 
                        onClick={() => setFilter('Unread')}
                        className={`px-4 py-2 rounded-full font-semibold text-[15px] ${filter === 'Unread' ? 'bg-blue-50 text-blue-600' : 'bg-gray-200 text-black hover:bg-gray-300'}`}
                    >
                        Unread
                    </button>
                </div>

                <div className="space-y-1">
                    <div className="flex items-center justify-between px-2 mb-2">
                         <h4 className="font-semibold text-[17px]">New</h4>
                         <span className="text-blue-500 text-sm cursor-pointer hover:underline">See all</span>
                    </div>
                    {notifications.slice(0, 3).map((notif) => (
                         <div key={notif.id} className={`flex items-center p-2 rounded-lg cursor-pointer relative ${notif.read ? 'hover:bg-gray-100' : 'bg-blue-50 hover:bg-blue-100'}`}>
                             <div className="relative">
                                 <img src={notif.avatar} alt="avatar" className="w-14 h-14 rounded-full object-cover border border-gray-200" />
                                 <div className="absolute bottom-0 right-0 bg-blue-500 p-1 rounded-full border-2 border-white">
                                    {/* Icon based on type could go here */}
                                 </div>
                             </div>
                             <div className="ml-3 flex-1">
                                 <p className="text-[15px] leading-snug">
                                     <span className="font-semibold">{notif.text.split(' ').slice(0, 2).join(' ')}</span> {notif.text.split(' ').slice(2).join(' ')}
                                 </p>
                                 <p className={`text-[13px] ${notif.read ? 'text-gray-500' : 'text-blue-600 font-semibold'}`}>{notif.time}</p>
                             </div>
                             {!notif.read && <div className="w-3 h-3 bg-blue-600 rounded-full ml-2"></div>}
                         </div>
                    ))}

                    <div className="flex items-center justify-between px-2 mt-4 mb-2">
                         <h4 className="font-semibold text-[17px]">Earlier</h4>
                    </div>
                    {notifications.slice(3).map((notif) => (
                         <div key={notif.id} className={`flex items-center p-2 rounded-lg cursor-pointer relative ${notif.read ? 'hover:bg-gray-100' : 'bg-blue-50 hover:bg-blue-100'}`}>
                             <div className="relative">
                                 <img src={notif.avatar} alt="avatar" className="w-14 h-14 rounded-full object-cover border border-gray-200" />
                             </div>
                             <div className="ml-3 flex-1">
                                 <p className="text-[15px] leading-snug">
                                      <span className="font-semibold">{notif.text.split(' ').slice(0, 2).join(' ')}</span> {notif.text.split(' ').slice(2).join(' ')}
                                 </p>
                                 <p className="text-[13px] text-gray-500">{notif.time}</p>
                             </div>
                         </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Notifications;
