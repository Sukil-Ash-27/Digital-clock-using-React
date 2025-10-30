import react,{useEffect, useState} from 'react';
function Clock(){
    const[time,setTime]=useState(new Date());
    useEffect(()=>{
       const intervalId = setInterval(()=>{
          setTime(new Date());
       },1000);

       return ()=>{
        clearInterval(intervalId);
       }
    },[]);

    function formateTime(){
        let hours=time.getHours();
        const minutes=time.getMinutes();
        const seconds=time.getSeconds();
        const meridian= hours>=12?"PM":"AM";
        hours=hours%12||12;
        return `${padTime(hours)}:${padTime(minutes)}:${padTime(seconds)} ${meridian}`;
    }
    function padTime(number){
        return(number<10?"0":"")+number;
    }
    return(
        <div className='clockContainer'>
            <div className='clock'>
                <span>{formateTime()}</span>
            </div>
        </div>
    )
}
export default Clock;