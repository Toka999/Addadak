import work from "../../../assets/construction.png";
import { useTranslation } from "../../../hooks/useTranslation";

const Mycredit = () => {
  const { t } = useTranslation();

  return (
    <>
      <p>{t("walletUnderConstruction")}</p>
      <div className="w-fill flex justify-center">
        <img src={work} alt="Construction" width={500} />
      </div>
    </>
  );
};

export default Mycredit;