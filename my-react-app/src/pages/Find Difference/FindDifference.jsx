import React, { useState } from 'react'
import getTimeZones from '../../Functions/GetTime';

const FindDifference = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [timeDifferences, setTimeDifferences] = useState("");
  const[names, setNames] = useState("");

  const getDifference = async () => {
    const fromTime = await getTimeZones(from);
    const toTime = await getTimeZones(to);

    let fromOffset = fromTime[0] === "+"? parseInt(fromTime.slice(1, 3), 10) + parseInt(fromTime.slice(3, 5), 10)/60 :
     -1*(parseInt(fromTime.slice(1, 3), 10) + parseInt(fromTime.slice(3, 5), 10)/60);
    let toOffset = toTime[0] === "+"? parseInt(toTime.slice(1, 3), 10) + parseInt(toTime.slice(3, 5), 10)/60 :
    -1*(parseInt(toTime.slice(1, 3), 10) + parseInt(toTime.slice(3, 5), 10)/60);

    const timeDifference = toOffset - fromOffset
    const sign = timeDifference>=0?"+" : "-";
    const positiveTime = timeDifference>0?timeDifference:-1*timeDifference;
    const hours = Math.floor(positiveTime)<10?`0${Math.floor(positiveTime)}`:Math.floor(positiveTime);
    const minutes = Math.abs(positiveTime%1)*60<10?`0${Math.abs(positiveTime%1)*60}`:Math.abs(positiveTime%1)*60;

    setTimeDifferences(`${sign}${hours}:${minutes}`);
    setNames(<>{from} {"  "} {<i className="fa-solid fa-arrow-right-long"></i>} {"  "} {to}</>)
  }

  return (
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
      <div className='w-80 flex  mt-8'>
        <button className='bg-[#3b83f6af] w-20 h-10 rounded-[2px]
      poppins' onClick={getDifference}> Search</button>
        <div className='capitalize poppins p-1 w-52 h-10 ml-7 flex justify-center items-center
      '>{names}</div>
      </div>
      <div className='w-60 h-15 mt-5 flex justify-center items-center
      poppins text-2xl'>{timeDifferences}</div>
    </div>
  )
}

export default FindDifference
