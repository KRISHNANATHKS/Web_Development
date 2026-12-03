import React from 'react'
import { removeuser } from '../Redux/Slices/userSlice'
import { useDispatch, useSelector } from 'react-redux'

function Saved() {
    const dispatch=useDispatch()
    const { savedusers}=useSelector(state=>state.users)
  return (
    <div>
        
        <div className='text-2xl font-bold text-center mt-5 mb-5'>SAVED USERS</div>
        
       <div className='grid grid-cols-3 max-w-7xl mx-auto gap-3 mt-10 '>
                   {
                    savedusers.length === 0 ? (
                        <div className='text-center text-gray-500 text-xl font-semibold mt-10'>
                            No users saved yet!
                        </div>
                    ) : (
                        savedusers.map(data => (
                            <div key={data.login.uuid} className='border p-4 rounded-xl shadow-md '>
                                <img
                                    src={data.picture.large}
                                    alt="Profile"
                                    className='w-24 h-24 rounded-full mx-auto'
                                />
                                <h2 className='text-xl font-bold text-center'>
                                    {data.login.username}
                                </h2>
                                <p>Email: {data.email}</p>
                                <p>Gender: {data.gender}</p>
                                <p>Country: {data.location.country}</p>

                                <button
                                    className='bg-blue-500 text-white px-4 py-2 rounded-lg mt-3'
                                    onClick={() => dispatch(removeuser(data.login.uuid))}
                                >
                                    Remove User
                                </button>

                            </div>
                        ))
                    )
                }
                </div>
    </div>
  )
}

export default Saved
