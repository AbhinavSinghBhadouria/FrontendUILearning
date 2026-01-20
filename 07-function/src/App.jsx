import React from 'react'

const App = () => {
  function buttonclicked(){
  console.log("first click in done");
}
  return (
    <div>
      <button onClick={buttonclicked}>Change user</button>
    </div>
  )
}

export default App