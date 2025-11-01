export default function LargeBtn({name}){
    return(
        <>
          <div className="flex justify-center sm:block">
            <button className=" w-80 h-20 bg-black text-white font-semibold text-2xl rounded-xl cursor-pointer">{name}</button>
          </div>
        </>
    )
}