export default function Button({name}){
    return(
        <>
          <button className="hidden sm:block p-2  lg:py-3 lg:px-7  lg:text-2xl font-semibold border-amber-200 border-2 rounded-xl hover:bg-[#FDBB57] ">{name}</button>
        </>
    )
}