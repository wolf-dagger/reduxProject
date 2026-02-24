import React from "react";
import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();
  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };
  return (
    <>
      <div className="w-[20vw] h-80 bg-white relative rounded-xl overflow-hidden">
        <a target="_blank" className="h-full" href={item.url}>
          {item.type === "photo" ? (
            <img
              className="h-full w-full object-cover object-center"
              src={item.src}
              alt=""
            />
          ) : (
            ""
          )}
          {item.type === "video" ? (
            <video
              className="h-full w-full object-cover object-center"
              autoPlay
              loop
              muted
              src={item.src}
            />
          ) : (
            ""
          )}
        </a>

        <div
          id="bottom"
          className="bg-linear-gradient-to-t from-black text-white absolute bottom-0 w-full p-4 flex justify-between items-center align-middle"
        >
          <h2 className="font-bold text-sm">
            {item.title.split(" ").slice(0, 2).join(" ")}
            <button
              className="bg-red-600 px-2 py-1 rounded-lg text-white cursor-pointer active:scale-95"
              onClick={() => {
                addToCollection(item);
              }}
            >
              Save
            </button>
          </h2>
        </div>
      </div>
    </>
  );
};

export default ResultCard;
