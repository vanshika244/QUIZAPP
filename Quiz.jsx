import React from 'react'
import './Quiz.css'
import { data } from '../assets/data'
import { useState } from 'react'
import { useRef } from 'react'

 const Quiz = () => {
  let[index,setIndex]=useState(0);
  let[question,setquestion]=useState(data[index]);
  let[done,setdone]=useState(true);
  let[score,setscore]=useState(0);
  let[result,setresult]=useState(false);

let Option1=useRef(null);
let Option2=useRef(null);
let Option3=useRef(null);
let Option4=useRef(null);
let option_array=[Option1,Option2,Option3,Option4];



  const checkAnswer=(e,ans)=>{
    if(done){
    if(question.ans===ans){
      e.target.classList.add('correct');
      setdone(false);
      setscore(++score);
    }
    else{
      e.target.classList.add('wrong');
      setdone(false);
      option_array[question.ans-1].current.classList.add('correct');
   

    
    }
  }
}

const nextQuestion=()=>{
  if(index===data.length-1){
    setresult(true);

    return;
  }
  if(done===false){
  setIndex(++index);
  setquestion(data[index]);
  setdone(true);
  option_array.map((option)=>{
    option.current.classList.remove('correct');
    option.current.classList.remove('wrong');
  });
  }
 

}




  return (
   
    <div>
      {result ? <></>:<>
       <div className='first'>
        <h1>{index+1}.{question.question}</h1>
        <hr/>
    <ul>
      <li ref={Option1} onClick={(e)=>{checkAnswer(e,1)}}>{question.option1}</li>
      <li ref={Option2} onClick={(e)=>{checkAnswer(e,2)}}>{question.option2}</li>
      <li ref={Option3}onClick={(e)=>{checkAnswer(e,3)}}>{question.option3}</li>
      <li ref={Option4}onClick={(e)=>{checkAnswer(e,4)}}>{question.option4}</li>
    </ul>
 
    <button onClick={nextQuestion} >Next Question</button>
 
    <div className='progress'>
    <h4 >{index+1} out of {data.length} questions</h4>
    </div>
    </div>
      </>}
      {result?<>
      <h2>You Scored {score} out of {data.length}</h2></>:
      <></>}
       
    </div>
    
  )
}
export default Quiz;

