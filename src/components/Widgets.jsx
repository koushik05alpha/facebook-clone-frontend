import React from 'react';
import { FaVideo, FaSearch, FaEllipsisH } from 'react-icons/fa';

const contacts = [
    { src: "https://links.papareact.com/f0p", name: "Jeff Bezos" },
    { src: "https://links.papareact.com/kxk", name: "Elon Musk" },
    { src: "https://links.papareact.com/zvy", name: "Bill Gates" },
    { src: "https://links.papareact.com/snf", name: "Mark Zuckerberg" },
    { src: "https://links.papareact.com/d0c", name: "Harry Potter" },
    { src: "https://links.papareact.com/6gg", name: "The Queen" },
    { src: "https://links.papareact.com/r57", name: "James Bond" },
];

const Contact = ({ src, name }) => {
    return (
        <div className="flex items-center space-x-3 mb-2 relative hover:bg-gray-200 cursor-pointer p-2 rounded-xl">
            <div className="relative">
                 <img 
                    className="rounded-full object-cover w-10 h-10"
                    src={src}
                    alt=""
                />
                <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <p className="font-medium text-gray-600 font-sm">{name}</p>
        </div>
    )
}

const Widgets = () => {
    return (
        <div className="hidden lg:flex flex-col w-60 p-2 mt-5">
            <div className="flex justify-between items-center text-gray-500 mb-5">
                <h2 className="text-xl font-semibold text-gray-500">Contacts</h2>
                <div className="flex space-x-2">
                    <FaVideo className="h-6" />
                    <FaSearch className="h-6" />
                    <FaEllipsisH className="h-6" />
                </div>
            </div>

            {contacts.map((contact) => (
                <Contact key={contact.src} src={contact.src} name={contact.name} />
            ))}
        </div>
    );
};

export default Widgets;
