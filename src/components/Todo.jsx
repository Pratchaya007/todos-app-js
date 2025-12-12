import { useEffect, useRef, useState } from "react"
import DisplayTodo from "./DisplayTodo"


const Todo = () => {
  const [todolist,setTodolist] = useState(() => {
    const savetodo = localStorage.getItem('todos')
    return savetodo ? JSON.parse(savetodo):[]
  })

  const inputText = useRef();

  const add = (e) => {
    e.preventDefault();
    // เก็บค่าจากการส่งข้อมูลมาของ input
    const datainput = inputText.current.value.trim();
    if (!datainput) return; //เงื่อนไขนี้ผ่านก็มาทำงานข่้างล่าง

    const newTodo = {
      id:Date.now(),
      text:datainput,
      isComplere:false,
    }

    setTodolist((item) => [...item,newTodo])
    inputText.current.value = "" ;
  }

  // fn การ delet โดยการไปเช็ค loop หา id ไหนที่ตรงกันไหม
  const deletetodo = (id) => {
    setTodolist((item) => item.filter((todo) => todo.id !== id))
  }
  //fn การสลับค่าในการทำงาน
  const toggle = (id) => {
    setTodolist((item)=>
    item.map((todo)=>
      todo.id === id ? {...todo,isComplere : !todo.isComplere} : todo
      )
    )
  }
  //บันทึกข้อมูลลงใน Local เมื่อมีการเปลี่ยน state
  useEffect(()=>{
    localStorage.setItem('todos',JSON.stringify(todolist))
  },[todolist])

  return (
    <div className="max-w-xl bg-amber-300 px-30  py-10 mt-20 rounded-2xl">
      {/* title */}
      <h1 className="text-center text-shadow-2xs text-2xl font-bold text-white">Todo List</h1>
      {/* input box */}
      <form className="border border-neutral-300  flex justify-between  mt-2 rounded-2xl" onSubmit={add}>
        <input ref={inputText} type="text" placeholder="Enter todo " className="px-5 py-1 outline-none"/>
        <button className="bg-green-300  rounded-r-2xl px-3 text-white font-semibold">Add</button>
      </form>
      {/* todo list */}
      <div>
        {
          todolist.map((item)=>(
            <DisplayTodo
            key={item.id}
            id={item.id}
            text={item.text}
            isComplere={item.isComplere}
            deletetodo={deletetodo}
            toggle={toggle}
            />
          ))
        }
      </div>
    </div>
  )
}
export default Todo