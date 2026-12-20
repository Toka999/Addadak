import { useState, useEffect, useCallback } from "react";
import api from "../../api/axios";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../store/store";

interface Tier {
  tier: number;
  rate: number;
}

interface TierDashboardProps {
  userTier: number;
}

const TierDashboard = ({ userTier }: TierDashboardProps) => {
  const { t } = useTranslation();
  const [allTiers, setAllTiers] = useState<Tier[]>([]);
  const { utility } = useSelector((state: RootState) => state.utility);

  const getEndpoints = useCallback(() => {
    const base = utility === "Water" ? "/water" : utility === "Gas" ? "/gas" : "/elec";
    return {
      allMeters: `${base}/viewAllTiers`,
    };
  }, [utility]);

  const viewAllTiers = useCallback(async () => {
    try {
      const endpoints = getEndpoints();
      const response = await api.elecApi.get(endpoints.allMeters);
      const tiers = response.data?.Tiers;
      setAllTiers(Array.isArray(tiers) ? tiers : []);
    } catch (error) {
      console.error("Error fetching tiers:", error);
      setAllTiers([]);
    }
  }, [getEndpoints]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    viewAllTiers();
  }, [viewAllTiers]);

  return (
    <div className="flex w-full min-w-0 max-w-5xl flex-col gap-3 rounded-2xl border border-secondary-purple p-3 sm:gap-5 sm:p-5 lg:p-6">
      <h1 className="text-center text-lg font-bold text-secondary-purple sm:text-left sm:text-2xl">
        {t("tiers.title")}
      </h1>

      <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
        {allTiers.length > 0 ? (
          allTiers.map((ele, index) => {
            const isSelected = ele.tier === userTier;

            return (
              <div
                key={index}
                className={`flex min-h-[58px] w-full min-w-0 flex-row flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl border px-3 py-2.5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 sm:px-4 sm:py-3 ${
                  isSelected
                    ? "scale-[1.01] border-secondary-purple bg-secondary-purple font-bold text-gas-yellow shadow-lg sm:scale-[1.02]"
                    : "border-secondary-purple/40 bg-my-white/30 text-secondary-purple hover:border-secondary-purple"
                }`}
              >
                <p className="text-sm font-medium sm:text-base">
                  {t("tiers.tier")}: {ele.tier}
                </p>

                <p className="shrink-0 text-xs sm:text-sm md:text-base">
                  {t("tiers.rate")}: <span className="font-bold">{ele.rate}</span>{" "}
                  <small className="text-[10px] sm:text-xs">{t("tiers.unit")}</small>
                </p>
              </div>
            );
          })
        ) : (
          <p className="col-span-full py-4 text-center text-sm italic text-gray-400">
            {t("tiers.empty")}
          </p>
        )}
      </div>
    </div>
  );
};

export default TierDashboard;
