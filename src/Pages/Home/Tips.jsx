import React from "react";
import useData from "../../Hooks/useData";
import TipsCard from "../../Components/Tips/TipsCard";

const Tips = () => {
  const { datas } = useData("/winterTips.json");

  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold my-7">Winter Tips</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 border border-primary rounded-lg bg-primary/50">
        {datas.map((data) => (
          <TipsCard key={data.tipId} data={data}></TipsCard>
        ))}
      </div>
    </div>
  );
};

export default Tips;
