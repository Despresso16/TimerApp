import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [isActive, setIsActive] = useState(false)
  const [milliseconds, setMilliseconds] = useState(0);
  const [seconds, setSeconds] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [savedTimes, setSavedTimes] = useState([])
  const [timeFormat, setTimeFormat] = useState("00:00:0000")

  const timeFormattter = (minutesFormat = `${minutes}`,secondsFormat = `${seconds}`, millisecondsFormat = `${milliseconds/100}`) =>{
    if(minutesFormat.length < 2) minutesFormat = `0${minutesFormat}`;
    if(secondsFormat.length < 2) secondsFormat = `0${secondsFormat}`;
    if(millisecondsFormat.length < 2) millisecondsFormat = `0${millisecondsFormat}`
    return `${minutesFormat}:${secondsFormat}:${millisecondsFormat}`
  }
  useEffect(() => {
        let interval = null
        if(isActive){
            interval = setInterval(() =>{
                setMilliseconds(prevMilliseconds => prevMilliseconds + 100)
            }, 100)
        }
        return () => clearInterval(interval)
    }, [isActive])

  useEffect(() =>{
    if(milliseconds >= 1000){
      setMilliseconds(0);
      setSeconds(prevSeconds => prevSeconds + 1)
    }
  }, [milliseconds])

  useEffect(() =>{
    if(seconds >= 60){
      setSeconds(0);
      setMinutes(prevMinutes => prevMinutes + 1)
    }
  }, [seconds])

  useEffect(() =>{
    setTimeFormat(timeFormattter())
  }, [milliseconds, seconds, minutes])

  const toggleActivity = () =>{
    setIsActive(!isActive)
  }
  const resetTimer = () =>{
    setIsActive(false)
    setMilliseconds(0)
    setSeconds(0)
    setMinutes(0)
  }
  const saveTime = () =>{
    setSavedTimes(prevState => [...prevState, [minutes, seconds, milliseconds]]);
    console.log(savedTimes)
  }
  const deleteTime = (index) =>{
    const newSavedTimes = []
    for(let i =0; i< savedTimes.length; i++){
      if(i !== index) newSavedTimes.push(savedTimes[i])
    }
    setSavedTimes(newSavedTimes)
  }

  return (
    <>
      <div className="app-container">
        <div className="left">
          <h1>Zapisane czasy:</h1>
        {savedTimes.map((time, index) =>{
          return(
            <div className="savedTime" key={index}>
              <p>{timeFormattter(time[0].toString(), time[1].toString(), time[2].toString())}</p>
              <button className='redBtn' onClick={() => deleteTime(index)}>Usun</button>
            </div>
          )
        })}
      </div>
      <div className="right">
        <div className="timer-container">
          <div className="timer-outside">
            <div className="timer-inside">
              <div className="counter-container">
                <h4>{timeFormat}</h4>
              </div>
              <div className="buttons-container">
                <button className={isActive ? 'redBtn':'greenBtn'} onClick={toggleActivity}>{isActive ? "Stop":"Start"}</button>
                <button className='yellowBtn' onClick={resetTimer}>Reset</button>
                <button className='greenBtn' onClick={saveTime}>Zapisz</button>
              </div>
            </div>
          </div>
      </div>
      </div>
      </div>
    </>
  )
}

export default App
