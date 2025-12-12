import { useState, useEffect } from 'react';

export const useTypewriter = (text, speed = 50) => {
    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        setDisplayText('');
        let index = 0;
        const intervalId = setInterval(() => {
            if (index < text.length) {
                // Use functional update to ensure we're appending to the latest state
                // although with index variable in closure it's also fine, but let's be safe
                // Actually, we need to be careful about the closure capturing 'text'
                // Since 'text' is in dependency array, effect restarts if text changes.
                // So 'text' is constant for the duration of this effect.
                setDisplayText((prev) => prev + text.charAt(index));
                index++;
            } else {
                clearInterval(intervalId);
            }
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed]);

    return displayText;
};
