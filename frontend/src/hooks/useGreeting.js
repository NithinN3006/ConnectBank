import { useState, useEffect } from 'react';

const getGreetingMessage = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
        return 'Good morning';
    } else if (hour >= 12 && hour < 17) {
        return 'Good afternoon';
    } else if (hour >= 17 && hour < 21) {
        return 'Good evening';
    } else {
        return 'Good night';
    }
};

export const useGreeting = () => {
    const [greeting, setGreeting] = useState(getGreetingMessage());

    useEffect(() => {
        // Check every minute if the greeting boundary is crossed
        const intervalId = setInterval(() => {
            setGreeting(getGreetingMessage());
        }, 60000);

        return () => clearInterval(intervalId);
    }, []);

    return greeting;
};
