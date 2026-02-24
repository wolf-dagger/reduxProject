import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <>
      <div className="flex gap-10 justify-center mt-5">
        {tabs.map((elem, idx) => {
          return (
            <button
              onClick={() => {
                dispatch(setActiveTabs(elem));
              }}
              className={`${activeTab === elem ? "bg-red-600" : "bg-green-700"} bg-green-700 px-4 py-2 rounded-lg active:scale-95 hover:bg-green-600 transition cursor-pointer uppercase`}
              key={idx}
            >
              {elem}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Tabs;
