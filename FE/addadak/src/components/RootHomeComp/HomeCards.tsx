interface CardsInfo {
    children: React.ReactNode;
    title: string;
    desc: string;
}

const HomeCards: React.FC<CardsInfo> = ({ children, title, desc }) => {
    return (
        <div className={`card 
         hover:border-electric-cyan 
         hover:border
         transition
         hover:scale-105
         duration-300
         flex flex-col 
         text-center 
         items-center
         w-full max-w-[340px] bg-white/40
         border shadow-lg
         border-secondary-purple
         rounded-2xl
         py-7 px-5 mb-2 gap-5`}>
            <div className="bgIcon rounded-full bg-secondary-purple w-32 h-32 sm:w-36 sm:h-36 flex justify-center items-center">
                {children}
            </div>
            <div className="text flex flex-col gap-2">
                <h2 className="font-bold text-lg sm:text-xl">{title}</h2>
                <p className="text-sm sm:text-base text-gray-800 leading-relaxed">{desc}</p>
            </div>
        </div>
    );
};

export default HomeCards;