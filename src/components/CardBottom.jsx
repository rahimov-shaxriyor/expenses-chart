import React from 'react'

const data = [
  { id: 1, day: "mon", amount: 14.45 },
  { id: 2, day: "tue", amount: 31.91 },
  { id: 3, day: "wed", amount: 52.36 },
  { id: 4, day: "thu", amount: 31.07 },
  { id: 5, day: "fri", amount: 20.39 },
  { id: 6, day: "sat", amount: 36.28 },
  { id: 7, day: "sun", amount: 22.48 },
];
const maxAmount = [...data].sort((a, b) => b.amount - a.amount)

const getHeight = (amount) => {
    return (amount / maxAmount[0].amount) * 100
  };


const CardBottom = () => {
  return (
      <div className='bg-card-white rounded-[1.25rem] px-[2.5rem] py-[2.1875rem]'>
          <p className='font-bold text-[2rem] text-dark-brown mb-[4.125rem]'>Spending - Last 7 days</p>
          <ul className='flex justify-between mb-[2rem] min-h-[11.125rem]'>
              {data.map(d => (
                  <li key={d.id} className='flex flex-col justify-end gap-[.5rem]'>
                      <div className={`chart w-[3.125rem] rounded-[.3125rem] cursor-pointer relative ${d.amount == maxAmount[0].amount ? "bg-cyan" : "bg-red"}`} style={{ height: `${getHeight(d.amount)}%` }}>
                          <span className='absolute -top-[.5rem] left-[50%] -translate-x-[50%] -translate-y-[100%] text-card-white bg-dark-brown p-[.5rem] rounded-[.3125rem]'>${d.amount}</span>
                      </div>
                      <p className='text-center'>{d.day}</p>
                  </li>
              ))}
          </ul>
          <div className='w-full min-h-[.125rem] bg-cream rounded-[.0625rem] mb-[2rem]'></div>
          <div className='flex justify-between'>
              <section>
                  <p>Total this month</p>
                  <p className='font-bold text-[3rem] text-dark-brown'>$478.33</p>
              </section>
              <section className='flex flex-col items-end mt-[1.9375rem]'>
                  <p className='font-bold text-dark-brown'>+2.4%</p>
                  <p>from last month</p>
              </section>
          </div>
          
      </div>
  )
}

export default CardBottom