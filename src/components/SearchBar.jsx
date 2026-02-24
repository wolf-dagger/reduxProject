import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    console.log(text);
    setText("");
  };

  return (
    <>
      <div className="flex justify-around bg-green-950 p-2 rounded-lg">
        <form
          className="p-2 flex gap-5 sm:flex-row flex-col"
          onSubmit={(e) => submitHandler(e)}
        >
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
            className="border-2 rounded-lg px-4 py-2 outline-none w-96"
            type="text"
            placeholder="Search anythying..."
            required
          />
          <button
            className="bg-green-300 px-4 py-2 rounded-lg text-black font-bold hover:bg-green-600 transition-colors cursor-pointer active:scale-95"
            type="submit"
          >
            Search
          </button>
        </form>
      </div>
    </>
  );
};

export default SearchBar;
