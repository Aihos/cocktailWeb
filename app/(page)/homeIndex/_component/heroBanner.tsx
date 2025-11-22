import CardCocktailPresentation from "./cardCocktailPresentation";

export default function HeroBanner(){

    return(
        <div>
             <div 
            className="min-h-screen bg-[url('/CocktailCentral.png')] bg-cover bg-no-repeat px-6"
            style={{ backgroundPosition: 'center 20%' }}
        >
            <div className="flex flex-row h-full gap-5 pb-5">
                <div className="w-4/12 h-full">
                   <CardCocktailPresentation />
                </div>
                <div className="w-3/12 h-full">
                   
                </div>
                <div className="w-5/12 h-full bg-[url('/texture/textureBleu.png')] bg-cover bg-no-repeat flex flex-col justify-center gap-2 pt-25">
                   <p className="font-medium text-lg mt-2">Lorem ipsum dolor</p>
                  <h2 className="font-bold text-6xl uppercase">Trouvez la fraîcheur auprès de nos cocktails</h2>
                  <h1 className="font-bold text-5xl">HGA</h1>
                </div>
            </div>
        </div>
        </div>
    )
}