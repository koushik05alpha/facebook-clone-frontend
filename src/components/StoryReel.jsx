import React from 'react';
import Story from './Story';

const stories = [
    {
        name: "Sonny Sangha",
        src: "https://links.papareact.com/zof",
        profile: "https://links.papareact.com/l4v",
    },
    {
        name: "Elon Musk",
        src: "https://links.papareact.com/4zn",
        profile: "https://links.papareact.com/kxk",
    },
    {
        name: "Jeff Bezos",
        src: "https://links.papareact.com/k2j",
        profile: "https://links.papareact.com/f0p",
    },
    {
        name: "Mark Zuckerberg",
        src: "https://links.papareact.com/xql",
        profile: "https://links.papareact.com/snf",
    },
    {
        name: "Bill Gates",
        src: "https://links.papareact.com/4u4",
        profile: "https://links.papareact.com/zvy",
    },
];

const StoryReel = () => {
    return (
        <div className="flex justify-center space-x-3 mx-auto">
            {stories.map((story) => (
                <Story 
                    key={story.src}
                    image={story.src}
                    profileSrc={story.profile}
                    title={story.name}
                />
            ))}
        </div>
    );
};

export default StoryReel;
