import { useEffect, useState } from "react";

const ResetTimer = () => {
  const [time, setTime] = useState(10);

  useEffect(() => {
    const id =setInterval(()=>{
      setTime(prev => (prev===50?10:prev+1));
    },1000);

    return ()=>clearInterval(id);
  },[]);

  return (<>
  
  <h1 className="text-xl">ResetTime:{time}</h1>;</>)
};

export default ResetTimer;
