import FooterCard from "./FooterCard";
import LargeBtn from "./LargeBtn";
export default function Footer(){
    return(
        <>
         <div className=" mt-12 lg:mt-24  bg-[#CFA485] pt-9 lg:pr-14 pb-2 md:pb-25 lg:pl-28 grid md:grid-cols-2 px-2 md:px-10  lg:grid-cols-3 gap-10 md:gap-20">
           <div>
            <h3 className="text-3xl md:text-6xl font-bold text-white">Best Seller Product</h3>
            <p className="text-xl font-bold text-white mt-5 md:mt-10 mb-10">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. Nisl, parturient at morbi morbi sit arcu. At integer maecenas tortor non lectus.</p>
           <div className="">
             <LargeBtn name='SEE MORE'></LargeBtn>
           </div>
           </div>
            <FooterCard url='./footer_1.png' tittle='Sweater Shirt' price1={45.99} price2={35.99}></FooterCard>
             <FooterCard url='./footer_2.png' tittle='Pants fashion' price1={55} price2={44.99}></FooterCard>
         </div>
        </>
    )
}