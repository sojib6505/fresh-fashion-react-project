import NavItems from "./NavItems"
import Button from "./Button"
export default function Navbar(){
      const items = ['Men','Woman','Kids','Collection','Trends']
    return(
        <>
         <nav className="py-14 container mx-auto hidden sm:block ">
             <div className="flex justify-between items-center">
            <div>
                <img className="w-25 lg:w-48" src="logo.png" alt="" />
            </div>
            <div className=" lg:text-2xl font-semibold flex gap-6 lg:gap-10 ">
                      {items.map(item => <NavItems item={item}></NavItems>)}
            </div>
            <div className="flex gap-4">
                <Button name='Login'></Button>
                <Button name='Sign up'></Button>
            </div>
         </div>
         </nav>
        </>
    )
}