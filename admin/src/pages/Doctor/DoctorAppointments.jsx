import React, { useEffect } from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'

const DoctorAppointments = () => {

  const { dToken, appointments, getAppointments,complacentAppointment, cancelAppointment } = useContext(DoctorContext)

  const {calculateAge, slotDateFormat, currency} = useContext(AppContext)



  useEffect(() => {
    console.log("DOCTOR APPOINTMENTS COMPONENT LOADED...");
    if(dToken){
      getAppointments()
    }
  },[dToken])

  return (
    <div className='w-full max-w-6xl m-5'>

      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border border-zinc-300 rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll'>
  
        <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b border-b-zinc-300'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {
          appointments.map((item, index) => (
            <div className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 item-center text-gray-500 py-3 px-6 border-b border-b-zinc-300 hover:bg-gray-50' key={index}>

              <p className='max-sm:hidden'>{index+1}</p>
              
              <div className='flex items-center gap-2'>
                <img className='w-10 rounded' src={item.userData.image} alt="" />
                <p>{item.userData.name}</p>
              </div>

              <div>
                <p className='text-xs inline px-2 border border-[#5f6fff] rounded'>
                  {item.payment ? "Online" : 'CASH'}
                </p>
              </div>
              
              <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
              <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
              <p>{currency} {item.amount}</p>
              <div className='flex'>
                <img onClick={()=>cancelAppointment(item._id)} className='w-10 cursor-pointer' src="../../../public/assets_admin/cancel_icon.svg" alt="" />
                <img onClick={()=>complacentAppointment(item._id)} className='w-10 cursor-pointer' src="../../../public/assets_admin/tick_icon.svg" alt="" />
              </div>
            </div>
          ))
        }
         
      </div>

    </div>
  )
}

export default DoctorAppointments