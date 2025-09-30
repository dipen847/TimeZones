import React, { useEffect, useState } from 'react'
import ClockForm from './ClockForm'
import ShowTime from './ShowTime';

const MultiClock = ({ saveCity, finalCity }) => {
  return (
    <div>
      <ClockForm onAddCity={saveCity} />
      <ShowTime times={finalCity} />
    </div>
  )
}

export default MultiClock
