import { useEffect, useState } from "react";

const TIMER=3000;
const TIMER2=3000;
export default function DeleteConfirmation({ onConfirm, onCancel }) {
  const [progressBar,setProgressBar]=useState(TIMER);
  useEffect(
    ()=>{
      const timer = setTimeout(()=>{
      onConfirm();
      },TIMER)
      const timer2= setInterval(()=>{
        setProgressBar(time => time-30);
      },30)
      return (() => {clearTimeout(timer); clearInterval(timer2)})
    },[])
  
  


  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <progress value = {progressBar} max={TIMER}/>
    </div>
  );
}
