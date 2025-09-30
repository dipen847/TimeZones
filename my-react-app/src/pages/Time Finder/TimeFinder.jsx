import React, { useState } from 'react'
import getTimeZones from '../../Functions/GetTime';

const TimeFinder = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [timeDifferences, setTimeDifferences] = useState("");
  const [names, setNames] = useState("");
  const [time, setTime] = useState("");
  const [newTime, setNewTime] = useState("");
  const [meridiem, setMeridiem] = useState("");
  const [chooseHours, setChooseHours] = useState();
  const [chooseMinutes, setChooseMinutes] = useState();
  const [display, setDisplay] = useState("");

  const getDifference = async () => {
    const fromTime = await getTimeZones(from);
    const toTime = await getTimeZones(to);

    const parseOffset = (offset) =>
      (offset[0] === "+" ? 1 : -1) *
      (parseInt(offset.slice(1, 3), 10) + parseInt(offset.slice(3, 5), 10) / 60);

    const fromOffset = parseOffset(fromTime);
    const toOffset = parseOffset(toTime);

    const diff = toOffset - fromOffset;
    const hoursDiff = Math.floor(Math.abs(diff));
    const minutesDiff = Math.round((Math.abs(diff) % 1) * 60);

    let finalHour = Number(chooseHours) + (diff >= 0 ? hoursDiff : -hoursDiff);
    let finalMinutes = Number(chooseMinutes) + (diff >= 0 ? minutesDiff : -minutesDiff);

    if (finalMinutes >= 60) {
      finalMinutes -= 60;
      finalHour += 1;
    }
    if (finalMinutes < 0) {
      finalMinutes += 60;
      finalHour -= 1;
    }

    if (finalHour >= 24) finalHour -= 24;
    if (finalHour < 0) finalHour += 24;

    const hh = finalHour.toString().padStart(2, "0");
    const mm = finalMinutes.toString().padStart(2, "0");

    setDisplay(`${from} ${" -> "} ${to}`)
    setNewTime(`${hh}:${mm}`);
  };



  return (
    <div>
      <div className=' w-120 h-120 absolute top-1/2 left-1/2
     transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center'>
        <div className='pr-67 text-[#858585] poppins'>From:</div>
        <input type="text" className='bg-[#404040] w-80 h-12 border border-[#282828]
      rounded-[4px] shadow-2xl shadow-black p-4 focus:outline-none'
          onChange={e => setFrom(e.target.value)} placeholder='Enter City Name' />
        <div className='pr-71 text-[#858585] poppins mt-5'>To:</div>
        <input type="text" className='bg-[#404040] w-80 h-12 border border-[#282828]
      rounded-[4px] shadow-2xl shadow-black p-4 focus:outline-none' placeholder='Enter City Name
      ' onChange={e => setTo(e.target.value)} />
        {/* Change Starts Here */}
        <div className='pr-67 text-[#858585] poppins mt-5'>Time:</div>
        <div className='flex w-60 justify-center gap-4 items-center mt-5'>
          <select onChange={(e) => setMeridiem(e.target.value)} name='Meridiem' placeholder=""
            className="select shadow-black">
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
          <input onChange={(e) => {
            const val = parseInt(e.target.value, 10) || 0;
            if (meridiem === "AM") {
              setChooseHours(val);
            } else {
              setChooseHours(val + 12);
            }
          }} placeholder="Hours" type="number" className='select shadow-black' min="0" max="12" step="1" />
          <input placeholder="Minutes" onChange={(e) => setChooseMinutes(parseInt(e.target.value, 10) || 0)} type="number" className='select shadow-black' min="0" max="59" step="1" />
        </div>

        {/* Change Ends Here */}
        <div className='w-80 flex  mt-8'>
          <button className='bg-[#3b83f6af] w-20 h-9 rounded-[2px]
      poppins' onClick={getDifference}> Search</button>
          <div className='capitalize poppins p-1 w-52 h-10 ml-7 flex justify-center items-center
      '>{display}</div>
        </div>
        <div className='w-60 h-15 mt-5 flex justify-center items-center
      poppins text-2xl'>{newTime}</div>
      </div>
    </div>
  )
}

export default TimeFinder
