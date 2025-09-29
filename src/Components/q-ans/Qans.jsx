import React, { useRef, useState } from 'react'
import './Qans.css'
import data from '../../assets/data';



const Qans = () => {

let [name,setName] = useState(false);
let [age,setAge] = useState(false);
let [index,setIndex] = useState(0);
let [question,setQuestion] = useState(data[index]);
let [lock,setLock] = useState(false);
let [score,setScore] = useState(0);
let [result,setResult] = useState(false);
let [isRegistered,setIsRegistered] = useState(false);

const registerHandle = ()=>{
  setQuestion(data[index])
  if (name && age){
    setIsRegistered(true);
    } else{
      alert("Please enter the name and age!");
  }
}

let Option1 = useRef(null);
let Option2 = useRef(null);
let Option3 = useRef(null);
let Option4 = useRef(null);

const option_array = [Option1,Option2,Option3,Option4];

const checkAns = (e,ans)=>{

  if(lock === false){
    if(question.ans===ans){
    e.target.classList.add("correct");
    setLock(true);
    setScore(prev=>prev+1)
  }
  else{
    e.target.classList.add("wrong")
    setLock(true);
    option_array [question.ans-1].current.classList.add("correct");
  }
  }

}

const next = ()=>{
  if(index === data.length -1){
    setResult(true);
    return(0);
  }
  if(lock === true){
    setIndex(++index);
    setQuestion(data[index]);
    setLock(false);
    option_array.map((option)=>{
      option.current.classList.remove("correct");
      option.current.classList.remove("wrong");
      return(null); 
    })

  }
}

const reset = ()=>{
  setIndex(0);
  setIsRegistered(false);
  setScore(0);
  setLock(false)
  setResult(false);
  setName(false);
  setAge(false);  
  
}

  return (
    <div className='container'>
      {!isRegistered? 
      <>
      <h1>Q-Ans App</h1>
      <hr /> 
       <div className='name'> Name  <input className='Name' placeholder='Name' type="text" onChange={(e)=>setName (e.target.value)} /> </div>
      <div className='age'> Age   <input className='Age' placeholder='Age' type="text" onChange={(e)=> setAge (e.target.value)} /> </div>
      <button className='button' onClick={registerHandle}>Register</button>
      </> : <>
       {result?<>
      <h3>{name} ({age}) Scored {score} out of {data.length}</h3>
      <button onClick={reset}>Reset</button>
      </>:<>

       <h2>{index+1}.{question.question}</h2>
      <ul>
        <li ref={Option1} onClick={(e)=>{checkAns(e,1)}} className='option1'>{question.option1}</li>
        <li ref={Option2} onClick={(e)=>{checkAns(e,2)}} className='option2'>{question.option2}</li>
        <li ref={Option3} onClick={(e)=>{checkAns(e,3)}} className='option3'>{question.option3}</li>
        <li ref={Option4} onClick={(e)=>{checkAns(e,4)}} className='option4'>{question.option4}</li>
      </ul>
      <button onClick={next}>Next</button>
      <div className='index'>{index+1} of {data.length} Questions</div>
      <div className='registeredname'>{name} ({age})</div>
      </>}
      </>}
      
       
     
     
      
     
    </div>
  )
}

export default Qans