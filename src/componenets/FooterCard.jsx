export default function FooterCard({url,tittle,price1,price2}){
    return(
        <>
         <div className="">
            <div>
                <img className="w-full" src={url} alt="" />
            </div>
            <div className="bg-white pl-5 pt-5 pb-5">
                <p className="text-xl font-semibold">{tittle}</p>
                <span className="flex gap-2">
                    <p className="text-[#C4C4C4]">${price1}</p>
                    <p>${price2}</p>
                </span>
            </div>
         </div>
        </>
    )
}