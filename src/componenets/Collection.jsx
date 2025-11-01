import CollectionCart from "./CollectionCart"
export default function Collection(){
    return(
        <>
         <div className="container mx-auto">
               <div className="flex flex-col gap-5 items-center mt-8 md:mt-14 lg:mt-[100px] mb-10 ">
            <h2 className="text-3xl md:text-6xl font-bold">New Collection</h2>
            <p className="text-2xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
         </div>
         <div className="grid  md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-20 lg:gap-24">
            <CollectionCart url='./collection_1.png' tittle='Sweater'></CollectionCart>
            <CollectionCart url='./collection_2.png' tittle='Jeans'></CollectionCart>
            <CollectionCart url='./collection_3.png' tittle='Baskets'></CollectionCart>
         </div>
         </div>
        </>
    )
}