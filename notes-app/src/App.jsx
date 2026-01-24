import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submithandler = (e) => {
     e.preventDefault();
    if (title.trim() === "" || details.trim() === "") {
    return;
  }

   

    const copyTask = [...task];
    copyTask.push({ title: title, details: details });
    setTask(copyTask);

    setTitle("");
    setDetails("");
  };




  const deletenote= (idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
    console.log("Note Deleted",idx);
  }

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submithandler(e);
        }}
        className="flex flex-col gap-4 w-full lg:w-1/2 p-10 items-start"
      >
        <h1 className="text-4xl mb-2 font-bold ">Add Notes</h1>

        <input
          className="p-5 w-full font-medium border-2 rounded outline-none text-black bg-white"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          className="p-5 w-full max-h-40 border-2 rounded m-0.5 outline-none text-black bg-white"
          placeholder="Enter Notes Description"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className="bg-white font-medium w-full outline-none text-black px-5 py-2 rounded cursor-pointer active:scale-95">
          Add Note
        </button>
      </form>

      <div className="w-full lg:w-1/2 bg-gray-900 p-10">
        <h1 className="text-xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-y-auto">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4"
                style={{ backgroundColor: "#F9E79F" }}  
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-3 leading-tight font-medium text-gray-500">
                    {elem.details}
                  </p>
                </div>

                <button onClick={() => 
                  deletenote(idx)} className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
