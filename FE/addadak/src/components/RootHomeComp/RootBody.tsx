import ElectricityBadge from "../Badges/ElectricityBadge";
import GasBadge from "../Badges/GasBadge";
import WaterBadge from "../Badges/WaterBadge";
import HomeCards from "../RootHomeComp/HomeCards";
import checkList from "../../assets/chechlistIcon.png"
import chart from "../../assets/chartIcon.png"
import credit from "../../assets/creditIcon.png"
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const RootBody = () => {
    const { t } = useTranslation();

    return (
        <section className="mt-12 flex flex-col gap-10 px-4 md:mt-20 md:gap-16 md:px-8">

            <div className="texts flex flex-col gap-6 text-center sm:gap-10">
                <h1 className="text-3xl font-bold sm:text-5xl">{t("home.title")}</h1>
                <h5 className="text-base sm:text-xl">{t("home.subtitle")}</h5>
                <h5 className="text-base text-red-500 sm:text-xl">{t("home.demoHint")}</h5>
            </div>

            <div className="badges flex flex-wrap justify-center gap-8 md:flex-row md:gap-20">
                <div className="elec flex flex-col items-center gap-5">
                    <ElectricityBadge></ElectricityBadge>
                    <p>{t("nav.electricity")}</p>
                </div>
                <div className="gas flex flex-col items-center gap-5">
                    <GasBadge></GasBadge>
                    <p>{t("nav.gas")}</p>
                </div>

                <div className="water flex flex-col items-center gap-5">
                    <WaterBadge></WaterBadge>
                    <p>{t("nav.water")}</p>
                </div>
            </div>

            <div className="getStarted flex justify-center">
                <button className="rounded rounded-20 border border-black bg-blue px-5 py-5 font-bold text-my-white transition-all duration-300 hover:cursor-pointer hover:bg-my-white hover:text-black">
                    <Link to="/user/register">{t("home.getStarted")}</Link>
                </button>
            </div>

            <div className="cards mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8 lg:flex-row lg:items-stretch lg:gap-12">
                <HomeCards children={<img src={checkList} width={100}></img>} title={t("home.card1Title")} desc={t("home.card1Desc")}></HomeCards>
                <HomeCards children={<img src={chart} width={100}></img>} title={t("home.card2Title")} desc={t("home.card2Desc")}></HomeCards>
                <HomeCards children={<img src={credit} width={100}></img>} title={t("home.card3Title")} desc={t("home.card3Desc")}></HomeCards>
            </div>

        </section>
    );
};

export default RootBody;
