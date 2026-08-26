import ElectricityBadge from "../Badges/ElectricityBadge";
import GasBadge from "../Badges/GasBadge";
import WaterBadge from "../Badges/WaterBadge";
import HomeCards from "../RootHomeComp/HomeCards";
import checkList from "../../assets/chechlistIcon.png";
import chart from "../../assets/chartIcon.png";
import credit from "../../assets/creditIcon.png";
import { Link } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation";

const RootBody = () => {
    const { t } = useTranslation();

    return (
        <section className="mt-8 sm:mt-12 md:mt-16 flex flex-col gap-8 md:gap-14 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">

            <div className="texts text-center flex flex-col gap-4 sm:gap-8">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight">{t("homeTitle")}</h1>
                <h5 className="text-base sm:text-lg md:text-xl text-gray-700">{t("homeSubtitle")}</h5>
            </div>

            <div className="badges flex flex-wrap justify-center gap-6 sm:gap-12 md:gap-20">
                <div className="elec flex flex-col items-center gap-3">
                    <ElectricityBadge />
                    <p className="font-semibold text-sm sm:text-base">{t("electricity")}</p>
                </div>
                <div className="gas flex flex-col items-center gap-3">
                    <GasBadge />
                    <p className="font-semibold text-sm sm:text-base">{t("gas")}</p>
                </div>

                <div className="water flex flex-col items-center gap-3">
                    <WaterBadge />
                    <p className="font-semibold text-sm sm:text-base">{t("water")}</p>
                </div>
            </div>

            <div className="getStarted flex justify-center">
                <Link
                    to="/user/register"
                    className="bg-blue
                         duration-300 py-3.5 px-6 sm:py-4 sm:px-8
                         rounded-xl
                         text-my-white 
                         border border-black 
                         font-bold text-sm sm:text-base
                         hover:bg-my-white 
                         hover:text-black 
                         hover:cursor-pointer shadow-lg text-center"
                >
                    {t("getStartedRegister")}
                </Link>
            </div>

            <div className="cards flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 lg:gap-10 max-w-6xl mx-auto w-full pb-10">
                <HomeCards children={<img src={checkList} width={90} alt="checklist" />} title={t("card1Title")} desc={t("card1Desc")} />
                <HomeCards children={<img src={chart} width={90} alt="chart" />} title={t("card2Title")} desc={t("card2Desc")} />
                <HomeCards children={<img src={credit} width={90} alt="credit" />} title={t("card3Title")} desc={t("card3Desc")} />
            </div>

        </section>
    );
};
export default RootBody;