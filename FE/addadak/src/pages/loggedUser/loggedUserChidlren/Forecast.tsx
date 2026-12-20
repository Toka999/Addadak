import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import api from "../../../api/axios.tsx";
import { Zap, Droplet, Flame, Lightbulb, AlertCircle, Loader2 } from "lucide-react";
import { formatMonth } from "../../../utils/formatMonth";

const Forecast = () => {
  const { t, i18n } = useTranslation();
  const { meterNumber } = useSelector((state: RootState) => state.meter);
  const { nid } = useSelector((state: RootState) => state.auth);
  const { utility } = useSelector((state: RootState) => state.utility);

  const [status, setStatus] = useState<number | null>(null);
  const [predicted, setPredicted] = useState<number | null>(null);
  const [predictionMonth, setPredictionMonth] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const getUtilityConfig = () => {
    switch (utility?.toLowerCase()) {
      case "electricity":
        return {
          color: "#2FD2E3",
          badgeBg: "bg-cyan-500/10 text-cyan-700 border-cyan-300",
          unitKey: "chart.unitElectricity",
          icon: <Zap className="w-5 h-5 text-cyan-500" />,
          tipKey: "forecast.tipElectricity",
        };
      case "water":
        return {
          color: "#2563EB",
          badgeBg: "bg-blue-500/10 text-blue-700 border-blue-300",
          unitKey: "chart.unitWater",
          icon: <Droplet className="w-5 h-5 text-blue-500" />,
          tipKey: "forecast.tipWater",
        };
      case "gas":
        return {
          color: "#EAA000",
          badgeBg: "bg-amber-500/10 text-amber-700 border-amber-300",
          unitKey: "chart.unitGas",
          icon: <Flame className="w-5 h-5 text-amber-500" />,
          tipKey: "forecast.tipGas",
        };
      default:
        return {
          color: "#6B7280",
          badgeBg: "bg-gray-500/10 text-gray-700 border-gray-300",
          unitKey: "chart.unitDefault",
          icon: <Zap className="w-5 h-5 text-gray-500" />,
          tipKey: "forecast.tipDefault",
        };
    }
  };

  const getUtilityLabelKey = () => {
    switch (utility?.toLowerCase()) {
      case "electricity":
        return "nav.electricity";
      case "water":
        return "nav.water";
      case "gas":
        return "nav.gas";
      default:
        return "forecast.utilityFallback";
    }
  };

  const config = getUtilityConfig();

  const getPrediction = useCallback(async () => {
    if (!meterNumber || !nid || !utility) return;

    setLoading(true);
    try {
      const predictedValue = await api.forecastApi.get(`/${nid}/${utility}/${meterNumber}`);
      setStatus(predictedValue.status);
      setPredicted(predictedValue.data.prediction);
      setPredictionMonth(predictedValue.data.calculatedForMonth);
    } catch (error) {
      console.error("Forecast Error:", error);
      const err = error as { response?: { status?: number } };
      setStatus(err?.response?.status || 500);
    } finally {
      setLoading(false);
    }
  }, [meterNumber, nid, utility]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void getPrediction();
  }, [getPrediction]);

  return (
    <div className="flex min-h-[360px] w-full max-w-2xl flex-col justify-between rounded-3xl border border-gray-300/80 bg-[#EBE8E1]/60 p-5 shadow-sm backdrop-blur-md transition-all duration-300 sm:p-6">
      {/* Header with utility badge */}
      <div className="flex items-center justify-between border-b border-gray-300/60 pb-4">
        <div className="flex items-center gap-2">
          {config.icon}
          <h3 className="text-lg font-semibold text-gray-800">{t("forecast.title")}</h3>
        </div>
        <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.badgeBg}`}>
          {utility ? t(getUtilityLabelKey()) : t("forecast.utilityFallback")}
        </span>
      </div>

      {/* Main content */}
      {loading ? (
        <div className="my-auto flex flex-col items-center justify-center gap-3 py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-900" />
          <p className="text-sm font-medium text-gray-500">{t("forecast.loading")}</p>
        </div>
      ) : status === 200 && predicted !== null ? (
        <div className="my-auto flex flex-col items-center justify-center gap-3 py-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            {t("forecast.estimatedFor", {
              month: formatMonth(predictionMonth, i18n.language, { withYear: false }),
            })}
          </p>

          <div
            className="flex items-baseline gap-2 rounded-2xl border-2 bg-white px-10 py-5 shadow-md transition-all duration-300 transform hover:scale-[1.02]"
            style={{ borderColor: config.color }}
          >
            <span className="text-5xl font-black tracking-tight text-purple-950">
              {predicted.toLocaleString(i18n.language, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 2,
              })}
            </span>
            <span className="text-lg font-bold text-gray-500">{t(config.unitKey)}</span>
          </div>
        </div>
      ) : (
        <div className="my-auto flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
          <div className="rounded-full bg-amber-100 p-3 text-amber-600">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h4 className="font-semibold text-gray-800">{t("forecast.insufficientTitle")}</h4>
          <p className="max-w-sm text-xs text-gray-500">{t("forecast.insufficientText")}</p>
        </div>
      )}

      {/* Pro-tip and disclaimer */}
      <div className="flex flex-col gap-3 border-t border-gray-300/60 pt-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-purple-900/10 bg-purple-950/5 p-3 text-xs text-purple-950">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <p className="font-medium leading-relaxed">{t(config.tipKey)}</p>
        </div>
        <p className="text-center text-[11px] italic text-gray-500">{t("forecast.disclaimer")}</p>
      </div>
    </div>
  );
};

export default Forecast;
