import React, { useState, useRef } from "react"
import Clocks from "./pages/Clocks/Clocks"
import FindDifference from "./pages/Find Difference/FindDifference"
import MeetingReminder from "./pages/Meeting Reminder/MeetingReminder"
import TimeFinder from "./pages/Time Finder/TimeFinder"
import { createBrowserRouter, Form, RouterProvider } from "react-router-dom"
import Navbar from "./UI Components/Navbar"
import ErrorPage from "./pages/ErrorPage"
import sound from "./assets/alarm.mp3"


function App() {
    const [cities, setCities] = useState([]);
    const [alarm, setAlarm] = useState(false);
    const audioRef = useRef(new Audio(sound));
    const [palce, setPlace] = useState("");
    const [time, setTime] = useState("");

    function saveCities(cityObj) {
        const cityName = Object.keys(cityObj)[0];
        const offset = cityObj[cityName];

        const newCity = {
            id: Date.now(),
            data: { [cityName]: offset },
        };

        setCities(prev => [newCity, ...prev]);
    }

    const addAlarm = (myObject) => {
        const delayMs = (myObject['hour'] * 60 + myObject['minute']) * 60 * 1000 - myObject['seconds'] * 1000;
        console.log("set")
        setTimeout(() => {
            ringAlarm(myObject)
        }, delayMs);
    }

    const ringAlarm = (myObject) => {
        setPlace(myObject['place'])
        setTime(myObject['time'])
        setAlarm(true)
        playAlarm();
    }

    function playAlarm() {
        audioRef.current.play();
    }

    function stopAlarm() {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setAlarm(false);
    }


    const router = createBrowserRouter([
        {
            path: "/",
            element: <><Navbar /><Clocks saveCity={saveCities} finalCity={cities} /></>
        },
        {
            path: "/FindDifference",
            element: <><Navbar /><FindDifference /></>
        },
        {
            path: "/MeetingReminder",
            element: <><Navbar /><MeetingReminder onAddAlarm={addAlarm} /></>
        },
        {
            path: "/TimeFinder",
            element: <><Navbar /><TimeFinder /></>
        },
        {
            path: "*",
            element: <ErrorPage />
        }

    ])
    return (<>
        <RouterProvider router={router}></RouterProvider>
        <div className="w-65 absolute right-2 top-10">
            <div className={`bg-[#272626]  h-10 flex items-center rounded-[4px] shadow-2xl
            shadow-black ${alarm ? "" : "hideDisplay"}`}>
                <div onClick={stopAlarm} className="bg-[#6c6c6c] w-6 h-6 flex justify-center
                items-center absolute right-2 rounded-[1px]
                cursor-pointer hover:bg-[#6ca05e]"><i className="fa-solid fa-check"></i></div>
                <i className="fa-solid fa-alarm-clock absolute left-2 text-[#868686]"></i>
                <div className="absolute right-28 w-30  poppins h-8 flex justify-center items-center
                ">{palce}</div>
                <div className="poppins flex justify-center items-center
                absolute right-10 w-15 font-semibold ">{time}</div>
            </div>
        </div>
    </>)
}

export default App
