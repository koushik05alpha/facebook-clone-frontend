import React from 'react';

const SidebarRow = ({ src, Icon, title }) => {
    return (
        <div className="flex items-center space-x-2 p-4 hover:bg-gray-200 rounded-xl cursor-pointer">
            {src && (
                <img 
                    className="rounded-full w-8 h-8"
                    src={src}
                    alt=""
                />
            )}
            {Icon && (
                <Icon className="text-facebook-blue text-2xl" />
            )}
            <p className="hidden sm:inline-flex font-medium">{title}</p>
        </div>
    );
};

export default SidebarRow;
