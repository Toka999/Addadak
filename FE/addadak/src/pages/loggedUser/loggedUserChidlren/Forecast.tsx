import work from "../../../assets/construction.png"
import { useTranslation } from "../../../hooks/useTranslation";

const Forecast=()=>{
    const { t } = useTranslation();
    return(
        <>
            <p>{t("forecastUnderConstruction")}</p>
            <div className="w-fill flex justify-center">
                <img src={work} alt="" width={700}/>
            </div>
            
        </>
    )
}


export default Forecast;