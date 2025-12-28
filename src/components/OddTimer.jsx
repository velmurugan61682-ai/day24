import { useEffect, useState } from "react";

const OddTimer = () => {
  const [num, setNum] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setNum(prev =>prev+1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h1 className="text-xl">{num}</h1>
      {num %2!==0&&(
        <p className="text-red-500">Its Odd Number</p>
      )}
    </div>
  );
};

export default OddTimer;
