"use client"
import React, { useState } from 'react'

const page = () => {

  const [title, settitle] = useState("")
  const [desc, setdesc] = useState("")
  const [mainTask, setmainTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    setmainTask([...mainTask, { title, desc }])
    setdesc("")
    settitle("")
    console.log(mainTask)
  }

  const deleteHandler = (idx) => {
    let copytask = [...mainTask]
    copytask.splice(idx, 1)
    setmainTask(copytask)
  }

  let renderTask = <h1>No tasks available</h1>

  if (mainTask.length > 0) {
    renderTask = mainTask.map((e, idx) => {
      return <li key={idx} className='flex justify-between items-center mb-8'>
        <div className='flex justify-between items-center w-2/3'>
          <h5 className='text-2xl font-semibold'>{e.title}</h5>
          <h6 className='text-xl font-semibold'>{e.desc}</h6>
        </div>

        <button onClick={() => {
          deleteHandler(idx)
        }} className='bg-red-500 font-bold p-2 flex rounded text-white active:scale-95'>Delete</button>
      </li>
    })
  }

  return (
    <>
      <h1 className='bg-black text-white text-5xl p-5 flex justify-center'>Aryan's TodoList</h1>

      <form onSubmit={submitHandler}>
        <input onChange={(e) => {
          settitle(e.target.value)
        }} className='border bg-gray-800 m-7 text-4xl p-5 rounded text-white' placeholder='Enter title' type='text' value={title}></input>

        <input onChange={(e) => {
          setdesc(e.target.value)
        }} className='border bg-gray-800 m-7 text-4xl p-5 rounded text-white' placeholder='Enter description' type='text' value={desc}></input>

        <button className='border bg-emerald-950 p-3 text-3xl text-green-500 rounded active:scale-95'>Add Task</button>
      </form>
      <hr></hr>

      <div className='bg-sky-200 p-8 m-3'>
      <h1>
        aryannnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnngit add 
      </h1>
        <ul>{renderTask}</ul>
      </div>


    </>
  )
}

export default page
