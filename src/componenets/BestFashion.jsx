import Timer from "./Timer"
export default function BestFashion() {
    return (
        <>
            <div className=" container mx-auto mt-20  md:grid md:grid-cols-2 lg:grid lg:grid-cols-2 md:relative lg:relative">
                <div className="">
                      <img className="w-8/9 lg:h-[700px] cover md:w-1/2  lg:w-1/2 mx-auto  sm:block  lg:absolute lg:top-15 lg:left-[5%] md:absolute md:top-30 lg:bottom-3.5 " src="./fashion.png" alt="" />
                </div>
                <div className="">
                    <div className="">
                        <img className="hidden sm:block " src="points.png" alt="" />
                    </div>
                    <div className="w-8/9 md:w-3/4 lg:w-2/3 flex flex-col gap-5 md:ml- lg:gap-10 justify-self-end mt-4 md:mt-1 lg:mt-10">
                        <h3 className="text-4xl md:text-4xl/tight lg:text-6xl/tight font-bold">Best Fashion
                            Since 2010</h3>
                            <p className="text-xl font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
                    </div>
                    <div className=" p-2 md:p-8 lg:p-16 bg-[#FEECC8] grid grid-cols-3 mt-12  md:mt-[50px] lg:mt-[170px] rounded-xl">
                       <Timer number={2010} text='Founded' ></Timer>
                       <Timer number={5000} text='Product Sold' sign='+'></Timer>
                       <Timer number={4500} text='Best Reviews' sign='+'></Timer>
                    </div>
                </div>
            </div>
        </>
    )
}