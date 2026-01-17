
    const logo =[
  { name: "Logoipsum", icon: "◯" },
  { name: "Logoipsum", icon: "⬡" },
  { name: "Logoipsum", icon: "✳" },
  { name: "Logoipsum", icon: "⬢" },
  { name: "Logoipsum", icon: "◉" }];

const LogoMarquee =()=>{
return(
<div className="relative overflow-hidden w-full py-8 pb-16 border-b shadow-2xs ">
<div className="flex gap-16 whitespace-nowrap animate-marquee  ">
{[...logo ,...logo].map((item , i)=>{
  
   return <div key={i}
   className="flex items-center gap-3 text-2xl font-bold text-black/60"
   >
    <span className="flex bg-gray-300 justify-center items-center w-10 h-10 rounded-full border border-black/70 ">{item.icon}</span>
    <span>{item.name}</span>
    
    </div>
})}
</div>
</div>
)

}

export default LogoMarquee;