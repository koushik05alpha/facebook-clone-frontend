import React from 'react';
import SidebarRow from './SidebarRow';
import { FaUserFriends, FaUsers, FaStore, FaHistory, FaChevronDown, FaUserCircle } from 'react-icons/fa';
import { MdOndemandVideo } from 'react-icons/md';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="p-2 mt-5 max-w-[600px] xl:min-w-[300px] hidden md:block overflow-y-auto h-screen sticky top-16">
            <Link to="/profile">
                <SidebarRow Icon={FaUserCircle} title="Elon Musk" />
            </Link>
            <SidebarRow Icon={FaUserFriends} title="Friends" />
            <SidebarRow Icon={FaUsers} title="Groups" />
            <SidebarRow Icon={FaStore} title="Marketplace" />
            <SidebarRow Icon={MdOndemandVideo} title="Watch" />
            <SidebarRow Icon={FaHistory} title="Memories" />
            <SidebarRow Icon={FaChevronDown} title="See More" />
        </div>
    );
};

export default Sidebar;
