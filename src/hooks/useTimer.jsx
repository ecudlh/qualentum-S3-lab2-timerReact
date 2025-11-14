import { useState, useEffect } from 'react';

function useTimer(initialTime) {
    // guardo el tiempo actual
    const [count, setCount] = useState(initialTime);
    // saber si está corriendo o no 
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return; 

        const interval = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning]);

    const start = () => setIsRunning(true);
    const pause = () => setIsRunning(false);
    const reset = () => {setIsRunning(false), setCount(initialTime) };

    return { count, isRunning, start, pause, reset }
}

export default useTimer;