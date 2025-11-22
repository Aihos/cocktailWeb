import Image from "next/image";


export default function CardCocktailPresentation(){

    return(
        <div className="w-full h-full min-h-screen p-2  bg-gray-300/50 backdrop-blur-xs rounded-2xl flex flex-col justify-between gap-8">
            <div>
              <Image className="w-full h-90" width={100} height={100} alt="" src={"/planBlueCocktail.png"}  />
            <h3 className="uppercase  text-[#154678] text-center font-bold text-4xl mt-6">Blue Lagoon</h3>
            <p className="font-medium text-lg mt-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur nihil explicabo rem tempore dolore. Facilis porro excepturi quis culpa quaerat.</p>
            </div>
            <div className="flex flex-col gap-2">
                <button className="py-4 border rounded-xl">Plus d&apos;information</button>
                <button className="py-4 border-black bg-gray-900 text-white rounded-xl">Ajouter au panier</button>
                lorem ipsus
            </div>
            
        </div>
    )
}