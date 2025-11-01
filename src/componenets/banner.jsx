import LargeBtn from "./LargeBtn";

export default function Banner() {
    return (
        <>
            <div className=" grid md:grid-cols-2 lg:grid-cols-2  gap-8 md:gap-40 lg:gap-50 container mx-auto md:mt-10">
                <div>
                    <h1 className="text-4xl md:text-5xl/tight lg:text-7xl/tight font-semibold ">Find The Best Fashion Style
                        For You</h1>
                    <p className="text-2xl mt-2 md:mt-7 lg:mt-9 mb-10 md:mb-14 lg:mb-20">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
                    <LargeBtn name='SHOP NOW'></LargeBtn>
                </div>
                <div className="flex sm:block justify-center">
                    <img className="w-8/9 md:w-full  lg:w-full" src="./banner.png" alt="" />
                </div>
            </div>
        </>
    )
}