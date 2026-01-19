export default function Card(content) {
    let colour = "";

    {content.mood == "Underbanked" ? colour="#72c124ff" : ""}
    return (
        <>
            <div id="cards" className="h-[600px] w-75 m-2 overflow-hidden relative rounded-[25px]">
                <img className="h-full w-full object-cover rounded-[25px]" src={content.src} alt="" />
                <div className="h-full w-full p-8  absolute top-0 left-0 flex flex-col justify-between">
                    <h2 className="  bg-white rounded-full h-10 w-10 flex justify-center items-center font-semibold ">{content.no}</h2>
                    <div className=" flex flex-col justify-between items-center">
                        <p className="text-gray-200 font-bold mb-5 leading-relaxed">{content.text}</p>
                        <div className="pt-5">
                            <button className="group relative flex items-center text-lg bg-blue-500 text-white px-10 py-2 pr-16 rounded-full" style={content.mood == "Underbanked" ? {backgroundColor:colour}: {}}>
                                {content.mood}
                                <span className="absolute right-1 flex h-9 w-9 items-center justify-center bg-blue-800 rounded-full transition-transform group-hover:scale-110" style={content.mood == "Underbanked" ? {backgroundColor: "green"} : {}}>
                                    <i className="ri-arrow-right-line"></i>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}