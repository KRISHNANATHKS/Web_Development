import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearusers, fetchuserdata, saveuser } from '../Redux/Slices/userSlice'
import { useNavigate } from 'react-router-dom'

function Home() {
    const dispatch=useDispatch()
    const {allusers,loading}=useSelector(state=>state.users)
    const navigate=useNavigate()
   
    console.log(allusers)

  return (
    <div>
        {
            loading?(
                <div className='flex item-center justify-center mx-auto mt-50 text-2xl font-bold '>Loading</div>
            ):(
                <>
                <div className='max-w-7xl p-5 flex items-center justify-around mx-auto text-2xl '>
                    <button onClick={() => dispatch(fetchuserdata())}
                        className='bg-amber-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 mb-5'>
                        Generate Users
                    </button>
                <button onClick={() => dispatch(clearusers())}
                        className='bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 mb-5'>
                        Clear Users
                    </button>
                <button onClick={() => navigate("/savedusers")}
                        className='bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 mb-5'>
                        View Saved Users
                    </button>

                </div>
                <div>
                   {
                        allusers.length === 0 && (
                            <p id="generate-info" className='text-center text-gray-500 text-lg mt-3 mb-5'>
                                Click the Generate Users button to generate random users and explore their details.
                            </p>)
                    }
                </div>


                <div className='grid grid-cols-3 max-w-7xl mx-auto gap-3 mt-3'>
                    {
                        allusers.map(data=>(
                             <div key={data.login.uuid} className='border p-4 rounded-xl shadow-md'>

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
                                    onClick={() => dispatch(saveuser(data))}
                                >
                                    Save
                                </button>

                            </div>
                        ))
                    }
                </div>
                </>
            )
        }
    </div>
  )
}

export default Home
