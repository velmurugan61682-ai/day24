import { useEffect, useState } from "react";

const EvenTimer = () => {
  const [num, setNum] = useState(0);

  useEffect(()=>{
    const id = setInterval(() => {
      setNum(prev => prev+1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded">
      <h1 className="text-2xl font-bold">{num}</h1>
      {num%2===0&&(
        <p className="text-green-600">Its Even Number</p>
      )}
    </div>
  );
};

export default EvenTimer;
