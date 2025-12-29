import React from 'react';
import StoryReel from './StoryReel';
import MessageSender from './MessageSender';
import Post from './Post';

const Feed = () => {
    return (
        <div className="flex-grow h-screen pb-44 pt-6 mr-4 xl:mr-40 overflow-y-auto scrollbar-hide">
            <div className="mx-auto max-w-md md:max-w-lg lg:max-w-2xl">
                <StoryReel />
                <MessageSender />
                
                <Post 
                    profilePic="https://links.papareact.com/kxk"
                    message="I love creating things! This Facebook clone is coming along nicely."
                    timestamp="2h"
                    username="Elon Musk"
                    image="https://links.papareact.com/4zn"
                />
                 <Post 
                    profilePic="https://links.papareact.com/snf"
                    message="Metaverse is the future? Maybe. Building clones is definitely fun."
                    timestamp="5h"
                    username="Mark Zuckerberg"
                    image="https://links.papareact.com/k2j"
                />
            </div>
        </div>
    );
};

export default Feed;
