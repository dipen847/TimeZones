import React, { useState } from 'react'
import getTimeZones from '../../Functions/GetTime';
import verify from '../../Functions/Verify';

const MeetingReminder = ({ onAddAlarm }) => {
  const [place, setPlace] = useState("");
  const [hour, setHour] = useState();
  const [minute, setMinute] = useState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    setIsSubmitting(true);
    const interval = setInterval(() => {
      setIsSubmitting(false);
    }, 1000);


    if (await verify(place) === true) {
      const utcHour = new Date().getUTCHours();
      const utcMinute = new Date().getUTCMinutes();
      const utcSecond = new Date().getUTCSeconds();
      const time = await getTimeZones(place);
      let hourLeft = 0;
      let minutesLeft = 0;
      let es = "";

      let currentHour = utcHour + parseInt(time.slice(0, 3), 10) < 0 ? 24 + utcHour + parseInt(time.slice(0, 3), 10) : utcHour + parseInt(time.slice(0, 3), 10) ;
      let currentMinute = utcMinute + parseInt(time.slice(3, 5), 10);
      if(currentMinute>59){
        currentMinute-=60;
        currentHour+=1;
      }

      const stringHour = hour<10?`0${hour}`:`${hour}`;
      const stringMinute = minute<10?`0${minute}`:`${minute}`;

      es = `${stringHour}:${stringMinute}`

      if (minute - currentMinute < 0) {
        minutesLeft = minute - (currentMinute) + 60;
        hourLeft = hour - (currentHour) - 1;
        
      } else {
        hourLeft = hour - (currentHour);
        minutesLeft = minute - (currentMinute);
      }

      if(hourLeft < 0){
        if(!(hourLeft==0 && minutesLeft>0)){
          hourLeft+=24;
        }
      }

      const myObject = {
        "place": place,
        "timeZone": time,
        "hour": hourLeft,
        "minute": minutesLeft,
        "seconds": utcSecond,
        "time": es
      }
      onAddAlarm(myObject)
    }
  }

  return (
    <div className='w-100 h-120 absolute top-1/2 left-1/2 transform
    -translate-1/2 flex flex-col items-center'>
      <div className='pr-67 text-[#858585] poppins'>From:</div>

      <input type="text" className='bg-[#404040] w-80 h-12 border border-[#282828]
      rounded-[4px] shadow-2xl shadow-black p-4 focus:outline-none'
        placeholder='Enter City Name' onChange={(e) => setPlace(e.target.value)} />

      <div className='flex w-60 justify-center gap-4 items-center mt-4'>
        <div className='text-[#858585] poppins flex justify-center
        text-center items-center w-[14vh] h-[4vh] '>Time:</div>
        <input onChange={(e) => setHour(parseInt(e.target.value, 10))} placeholder="Hours" type="number" className='select shadow-black' min="0" max="24" step="1" />
        <input placeholder="Minutes" onChange={(e) => setMinute(parseInt(e.target.value, 10))} type="number" className='select shadow-black' min="0" max="59" step="1" />
      </div>
      <button className={`bg-[#3b83f6af] w-20 h-8 rounded-[2px]poppins mt-4 hover:bg-[#3b83f6e8] cursor-pointer
      ${isSubmitting? "bg-[#3b83f674]" :"bg-[#3b83f6af]"}`}
       onClick={submit} disabled={isSubmitting}>Submit</button>
    </div>
  )
}

export default MeetingReminder
