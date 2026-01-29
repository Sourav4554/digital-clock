const clock=document.querySelector('.clock')

const showTime=()=>{
    const time=new Date()
    let hours=time.getHours()
    let minutes=time.getMinutes()
    let seconds=time.getSeconds()
    const CurrTime=`${hours}:${minutes}:${seconds}`
    clock.textContent=CurrTime
}
setInterval(showTime,1000)
showTime();