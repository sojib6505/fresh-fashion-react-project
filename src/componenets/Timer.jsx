export default function Timer({number, text,sign}){
  return(
    <>
     <div className="flex flex-col gap-2 items-center border-r md::border-r-2 border-black">
        <p className="text-2xl lg:text-4xl font-bold">{number}{sign}</p>
        <p className="lg:text-xl font-semibold">{text}</p>
     </div>
    </>
  )
}