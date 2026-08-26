import axios from "axios";
import { useState, useEffect } from "react";
import { useTranslation } from "../../../hooks/useTranslation";

interface Tier {
    tier: number;
    rate: number;
}

interface props {
    userTier: number;
}

const ElectricityTierDashboard = ({ userTier }: props) => {
    const { t } = useTranslation();
    const [allTiers, setAllTiers] = useState<Tier[]>([]);

    const viewAllTiers = async () => {
        try {
            const viewallTiers = await axios.get(`http://localhost:3001/logged/user/viewAllTiers`);
            const sevenTiers = viewallTiers.data.Tiers;
            setAllTiers(sevenTiers);
        } catch (error) {
            console.error("Error fetching tiers:", error);
        }
    };

    useEffect(() => {
        viewAllTiers();
    }, []);

    return (
        <div className="border border-secondary-purple bg-my-white/20 p-4 sm:p-6 w-full flex flex-col rounded-2xl gap-4">
            <div>
                <h1 className="text-secondary-purple text-xl sm:text-2xl font-bold">{t("consumptionTiers")}</h1>
            </div>

            <div className="flex flex-col gap-3 w-full">
                {allTiers.map((ele: Tier, index: number) => {
                    const isSelected = ele.tier === userTier;

                    return (
                        <div
                            key={index}
                            className={`rounded-2xl py-3 px-4 sm:px-5 border shadow-sm flex flex-row justify-between items-center transition-all duration-300 w-full min-h-[4.25rem] hover:-translate-y-1 ${
                                isSelected
                                    ? 'bg-secondary-purple text-gas-yellow font-bold ring-2 ring-gas-yellow/50 shadow-md'
                                    : 'border-secondary-purple text-secondary-purple bg-my-white/60 hover:bg-my-white'
                            }`}
                        >
                            <p className="text-sm sm:text-base font-semibold">
                                {t("tier")}: {ele.tier}
                            </p>

                            <p className="text-xs sm:text-sm font-medium flex items-center gap-1">
                                <span>{t("rate")}:</span>
                                <span className="font-bold text-sm sm:text-base">{ele.rate}</span>
                                <small className="text-[10px] sm:text-xs opacity-90">{t("egpKwh")}</small>
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ElectricityTierDashboard;