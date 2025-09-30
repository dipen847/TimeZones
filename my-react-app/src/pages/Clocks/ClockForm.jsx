import React, { useState, useEffect } from 'react'
import getTimeZones from '../../Functions/GetTime';

const ClockForm = ({ onAddCity }) => {


    const [isSubmitting, setIsSubmitting] = useState(false);

    const [city, setCity] = useState("");

    const [isVisible, setIsVisible] = useState(false);

    function openForm() {
        setIsVisible(true);
    }
    function closeForm() {
        setIsVisible(false);
    }

    function getCity() {
        const getTime = async () => {
            try {
                const trimmed = city.trim();
                if (!trimmed) return;

                setIsSubmitting(true);

                const timeZone = await getTimeZones(trimmed);
                onAddCity({ [trimmed]: timeZone });
                setCity("");
                closeForm();
            }
            catch (error) {
                console.error(error)
                setCity("");
            } finally {
                setIsSubmitting(false);
            }
        }
        getTime();
    }
    return (
        <div>
            <button className="hover:cursor-pointer color-[#FFFFFF] border
       border-[#2C2C2C] bg-[#1e1e1e] w-6 h-6 rounded-[4px] flex
        justify-around items-center fixed top-2 right-2 hover:bg-[#505050]"
                onClick={openForm}>
                +
            </button>

            {isVisible && (
                <div>
                    <div className='background w-screen h-screen z-800 '></div>
                    <div className={`bg-[#272727] w-78 h-22 rounded-[4px] 
         absolute top-2/5 left-1/2 transform -translate-x-1/2 
         -translate-y-1/2 border border-[#363636] flex flex-col
          justify-center items-center z-70`}>
                        <div className='text-white absolute top-3 left-3
                font-semibold '>Add Clock</div>
                        <div onClick={closeForm} className='w-6 h-6 flex justify-center items-center absolute top-3 right-3 hover:text-[#CF6679] bg'>
                            <i className="fa-solid fa-xmark"></i></div>
                        <div className='flex absolute bottom-0'>
                            <input type="text" className='bg-[#404040] w-60 h-10
              p-4 rounded-[3px] outline-none rounded-tr-[0] rounded-br-[0]'
                                placeholder='Enter City Name' onChange={(e) => setCity(e.target.value)} />
                            <button onClick={getCity} className={`h-10 w-17 bg-[#333] rounded-[3px]
                     p-2 rounded-tl-[0] rounded-bl-[0] hover:bg-[#5c5d5d] shadow-xl`}>Search</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ClockForm
