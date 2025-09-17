import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

const Inputs = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);
  const handleName = (e) => {
    e.preventDefault();

    if (!name) {
      setError(true);
    } else {
      setError(false);
      setName("");
      setData([...data, { name, id: Date.now() }]);
      console.log(name);
    }

    setTimeout(() => {
      setError(false);
    }, 3000);
  };

  useEffect(() => {
    if (name.length > 0) {
      setError(false);
    }
  }, [name]);

  const handleDelete = (id) => {
    let newData = data.filter((item) => {
      return item.id != id;
    });

    setData(newData);
  };

  return (
    <>
      <h1 className="container p-4 mx-auto fs-4">
        <b>Total Grids: {data.length}</b>
      </h1>
      <div className="container mx-auto mt-5 w-[90%] md:w-1/2 xl:w-[25%]">
        <form className="shadow p-5">
          <label htmlFor="" className="text-gray-500">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            className="w-full p-3 border rounded-md outline-0 focus:border-green-500 border-gray-200"
          />
          {error && (
            <p className="text-red-500 font-semibold">Please enter the value</p>
          )}
          <button
            onClick={handleName}
            className="w-full text-white rounded-md my-3 bg-green-500 p-2"
          >
            Add Data
          </button>
        </form>
      </div>

      <div className="container mt-5 mx-auto grid grid-cols-4 gap-3">
        {data.map((item) => {
          return (
            <div className="p-5 items-center flex justify-between shadow-2xl rounded-md">
              {item.name}
              <FaTrash
                onClick={() => handleDelete(item.id)}
                className="text-red-600"
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Inputs;
