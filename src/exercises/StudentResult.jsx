import { useState } from "react";


function StudentResult() {

  const [hasPassed, setHasPassed] = useState(false)

  function checkResult() {
    setHasPassed(true);
  }


  let message;

  if (hasPassed) {
    message = <p>Congratulation! you have passed successfully</p>
  } else {
    message = <p>You have not passed</p>
  }

  return (
    <div>
      <h1>Student Result Checker</h1>
      {message}
      <button onClick={checkResult} >
        Check Result
      </button>
    </div>
  )
}
export default StudentResult;