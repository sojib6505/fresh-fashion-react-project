export default function CollectionCart({url,tittle}){
    return(
        <>
          <div className="relative mx-auto w-8/9 md:w-full lg:w-full  sm:block">
                <img className="w-full" src={url} alt="" />
                <p className="w-8/9 p-2 bg-white absolute bottom-11 left-1/2 transform -translate-1/2 text-center rounded-xl  text-2xl ">{tittle}</p>
             </div>
        </>
    )
}