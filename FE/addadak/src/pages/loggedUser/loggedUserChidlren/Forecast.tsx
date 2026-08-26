import work from "../../../assets/construction.png";
import { useTranslation } from "../../../hooks/useTranslation";

const Forecast = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center justify-center p-4 sm:p-8 text-center gap-6 w-full">
            <p className="text-xl sm:text-2xl font-bold text-secondary-purple">{t("forecastUnderConstruction")}</p>
            <div className="w-full flex justify-center max-w-2xl px-4">
                <img src={work} alt="Under Construction" className="w-full h-auto max-w-[600px] object-contain" />
            </div>
        </div>
    );
};

export default Forecast;