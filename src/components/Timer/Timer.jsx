import './Timer.css';
import useTimer from '../../hooks/useTimer';

function Timer() {
    const { count, start, pause, reset } = useTimer(0);
   
    const minutes = String(Math.floor(count / 60)).padStart(2, '0');
    const seconds = String(count % 60).padStart(2, '0');

    return(
        <>
            <div className="timer">{minutes}:{seconds}</div>
            <div className="timer-btn-container">
                <button className="btn-start" onClick={start}></button>
                <button className="btn-pause" onClick={pause}></button>
                <button className="btn-reset" onClick={reset}></button>
            </div>
        </>
    );   
}

export default Timer;