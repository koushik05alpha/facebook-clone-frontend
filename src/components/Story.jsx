import React from 'react';

const Story = ({ image, profileSrc, title }) => {
    return (
        <div style={{ backgroundImage: `url(${image})` }} className="relative h-14 w-14 md:h-20 md:w-20 lg:h-56 lg:w-32 cursor-pointer overflow-x p-3 transition duration-200 transform ease-in hover:scale-105 hover:animate-pulse bg-cover bg-center rounded-full lg:rounded-3xl shadow-md border-2 border-white">
            <img 
                className="absolute opacity-0 lg:opacity-100 rounded-full z-50 top-4 h-10 w-10 border-4 border-facebook-blue object-cover"
                src={profileSrc}
                alt={title}
            />
            <p className="absolute opacity-0 lg:opacity-100 bottom-4 w-5/6 text-white text-sm font-bold truncate">
                {title}
            </p>
        </div>
    );
};

export default Story;
