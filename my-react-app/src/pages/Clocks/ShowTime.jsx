import React, { useEffect, useState } from 'react'
// Object.keys(t.data)[0]
// t.data[Object.keys(t.data)]

const ShowTime = ({ times }) => {
    const [currentTimes, setCurrentTimes] = useState([]);
    function giveNewTime(offset) {
        const sign = offset[0] == "+" ? +1 : -1;
        let returnHours = parseInt(offset.slice(1, 3), 10);
        let returnMinutes = parseInt(offset.slice(3, 5), 10);

        const hours = new Date().getUTCHours();
        const minutes = new Date().getUTCMinutes();
        const seconds = new Date().getUTCSeconds();

        let newHours = hours + sign * returnHours;
        let newMinutes = minutes + sign * returnMinutes;
        let newSeconds = seconds;

        if (newMinutes > 59) {
            newMinutes -= 60;
            newHours += 1;
        } else if (newMinutes < 0) {
            newMinutes += 60;
            newHours -= 1;
        }
        if (newHours > 23) newHours -= 24;
        if (newHours < 0) newHours += 24;
        return `${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}:${newSeconds.toString().padStart(2, '0')}`
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTimes(
                (times || []).map((t) => {
                    const key = Object.keys(t.data)[0];
                    const offset = t.data[key];
                    return {
                        id: t.id,
                        name: key,
                        time: giveNewTime(offset),
                    };
                })
            );
        }, 1000);

        return () => clearInterval(interval);
    }, [times]);

    function splitCityName(name) {
        const mid = Math.ceil(name.length / 2);
        if(name.length>12){
            return name.slice(0, 6) + "\n" + name.slice(6,12) + "\n...";
        }else{
            return name.slice(0, mid) + "\n" + name.slice(mid);
        }
    }

    return (
        <div>
            <div className='content-center flex flex-wrap gap-x-10 gap-y-10 justify-center items-center w-[60%] h-130 absolute top-1/2 left-1/2
       transform -translate-x-1/2 -translate-y-1/2'>
                {currentTimes.map(t => {
                    return (
                        <div key={t.id}
                            className='text-[#b3b3b3] border border-[#333] relative w-78 min-w-78 h-22 rounded-[4px] z-100  bg-[#1E2019]'>
                            <div className='break-words text-center top-1/2 left-0
                         -translate-y-1/2 h-15 w-20 absolute bottom-10 rotate-div
                          city uppercase font-semibold tracking-widest leading-none'>{splitCityName(t.name)}</div>
                            <div className='bg-[#9e3d3d] h-15 w-1 absolute top-3.5 left-15'></div>
                            <div className='text-right changeFont absolute right-3 bottom-2 text-[50px]
                        '>{t.time}</div>
                        </div>)
                })}
            </div>

        </div>
    )
}

export default ShowTime
