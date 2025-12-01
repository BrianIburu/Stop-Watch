import React,{useState, useEffect, useRef} from "react"

function StopWatch(){

    const [run,setRun] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalId = useRef(null);
    const startTime = useRef(0);

    useEffect(() => {
        if(run){
            intervalId.current = setInterval(() => {
                setElapsedTime(Date.now() - startTime.current)
            })
        }
        return() => {
            clearInterval(intervalId.current)
        }
    }, [run]);

    function start(){
        setRun(true);
        startTime.current = Date.now() - elapsedTime
    }

    function stop(){
        setRun(false)
    }

    function reset(){
        setElapsedTime(0)
        setRun(false)
    }

    function formatTime(){
        let hours = Math.floor(elapsedTime / (1000*60*60))
        let mins = Math.floor(elapsedTime / (1000*60) % 60)
        let secs = Math.floor(elapsedTime / (1000) % 60)
        let m = Math.floor(elapsedTime %1000 /10)

        hours = String(hours).padStart(2, "0");
        mins = String(mins).padStart(2, "0");
        secs = String(secs).padStart(2, "0");
        m = String(m).padStart(2, "0");
        
        return `${hours}:${mins}:${secs}:${m}`
    }

    return(

        <div className="container">

            <div className="display">
                {formatTime()}
            </div>

            <div className="controls">
                <button
                    className="start-btn"
                    onClick={start}
                >
                    Start
                </button>
                <button
                    className="stop-btn"
                    onClick={stop}
                >
                    Stop
                </button>
                <button
                    className="reset-btn"
                    onClick={reset}
                >
                    Reset
                </button>
            </div>

        </div>

    )

}

export default StopWatch