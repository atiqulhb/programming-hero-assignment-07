'use client'

import { useState, useEffect} from 'react'

interface TodayDateProp {
  className: string
}

export default function TodayDate({ className }: TodayDateProp) {
  const [today, setToday] = useState("")

  useEffect(() => {
     const todaysDate = new Date()
    const todaysDateInBengali = todaysDate.toLocaleDateString("bn-BD", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    })

    setToday(todaysDateInBengali)

    
  },[])

   
  return (
    <span className={className}>{today}</span>
  )
}
