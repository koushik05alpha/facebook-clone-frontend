import React, { useState } from "react";
import {
  FaEdit,
  FaSearch,
  FaPhone,
  FaVideo,
  FaInfoCircle,
} from "react-icons/fa";
import { IoMdSend } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(0);

  const contacts = [
    {
      id: 0,
      name: "Elon Musk",
      avatar:
        "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg",
      online: true,
      lastMsg: "See you on Mars!",
      time: "2h",
    },
    {
      id: 1,
      name: "Jeff Bezos",
      avatar:
        "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg",
      online: false,
      lastMsg: "How's the rocket coming along?",
      time: "5h",
    },
    {
      id: 2,
      name: "Mark Zuckerberg",
      avatar:
        "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg",
      online: true,
      lastMsg: "Metaverse sounds cool.",
      time: "1d",
    },
    {
      id: 3,
      name: "Bill Gates",
      avatar:
        "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bill_Gates_2018.jpg",
      online: true,
      lastMsg: "Windows 12 is ready.",
      time: "2d",
    },
  ];

  const messages = [
    { id: 1, senderId: 0, text: "Hey! How are you doing?", isMe: false },
    {
      id: 2,
      senderId: 99,
      text: "I'm doing great, just working on the new Facebook clone.",
      isMe: true,
    },
    {
      id: 3,
      senderId: 0,
      text: "That sounds awesome! Can't wait to see it.",
      isMe: false,
    },
    {
      id: 4,
      senderId: 99,
      text: "It's going to be pixel perfect.",
      isMe: true,
    },
    { id: 5, senderId: 0, text: "See you on Mars!", isMe: false },
  ];

  return (
    <div className="flex h-[calc(100vh-56px)] bg-gray-50 overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-full md:w-[360px] bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black">Chats</h1>
          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 cursor-pointer">
            <FaEdit size={18} />
          </div>
        </div>

        <div className="px-4 pb-2">
          <div className="bg-gray-100 rounded-full flex items-center px-3 py-2">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search Messenger"
              className="bg-transparent outline-none flex-1 placeholder-gray-500 text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedChat(contact.id)}
              className={`flex items-center p-3 cursor-pointer hover:bg-gray-100 mx-2 rounded-lg transition-colors ${
                selectedChat === contact.id ? "bg-blue-50 hover:bg-blue-50" : ""
              }`}
            >
              <div className="relative">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="w-14 h-14 rounded-full object-cover border border-gray-200"
                />
                {contact.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="ml-3 flex-1">
                <h3 className="font-semibold text-[15px]">{contact.name}</h3>
                <div className="flex items-center text-gray-500 text-[13px]">
                  <p className="truncate max-w-[180px]">{contact.lastMsg}</p>
                  <span className="mx-1">·</span>
                  <span>{contact.time}</span>
                </div>
              </div>
              {selectedChat === contact.id && (
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-white">
        {/* Chat Header */}
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-4">
          <div className="flex items-center cursor-pointer p-1 rounded-lg hover:bg-gray-50">
            <img
              src={contacts[selectedChat].avatar}
              alt={contacts[selectedChat].name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="ml-3">
              <h2 className="font-semibold text-[17px]">
                {contacts[selectedChat].name}
              </h2>
              {contacts[selectedChat].online && (
                <p className="text-xs text-green-600">Active now</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 text-blue-500">
            <FaPhone
              size={20}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded-full w-10 h-10"
            />
            <FaVideo
              size={20}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded-full w-10 h-10"
            />
            <FaInfoCircle
              size={20}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded-full w-10 h-10"
            />
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
            >
              {!msg.isMe && (
                <img
                  src={contacts[selectedChat].avatar}
                  alt={contacts[selectedChat].name}
                  className="w-8 h-8 rounded-full object-cover mr-2 self-end mb-1"
                />
              )}
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl text-[15px] ${
                  msg.isMe
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-200 text-black rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-3 border-t border-gray-200 flex items-center gap-2">
          <div className="flex items-center text-blue-500 gap-2">
            <BsThreeDots
              size={24}
              className="cursor-pointer p-1 hover:bg-gray-100 rounded-full"
            />
          </div>
          <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-2">
            <input
              type="text"
              placeholder="Aa"
              className="bg-transparent flex-1 outline-none text-[15px]"
            />
            <div className="text-blue-500 cursor-pointer">
              <span role="img" aria-label="emoji" className="text-xl">
                😊
              </span>
            </div>
          </div>
          <div className="text-blue-500 p-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <IoMdSend size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
