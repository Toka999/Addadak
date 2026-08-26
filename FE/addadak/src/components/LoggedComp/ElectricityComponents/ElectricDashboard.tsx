import TierDashboard from "./ElectricityTierDashboard";
import { useAuth } from "../../../Contexts/AuthContext";
import ElectricityChartDashboard from "./ElectricityChartDashboard";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { useTranslation } from "../../../hooks/useTranslation";

interface MeterItem {
    _id: {
        meterNumber?: string;
        meterType?: string;
        address?: string;
    };
}

const ElectricDashboard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const { nid } = useAuth()!;
    const [meters, setMeters] = useState<MeterItem[]>([]);
    const [userTier, setUserTier] = useState(0);
    const [meterNo, setMeterNo] = useState("");
    const [chartData, setChartdata] = useState([]);
    console.log(nid);

    const getUserMeters = async () => {
        try {
            const userMeters = await axios.get(`http://localhost:3001/logged/user/viewAllMeters/${nid}`, { withCredentials: true });
            const fetchedMeters = userMeters.data.meters;
            setMeters(fetchedMeters);

            if (fetchedMeters && fetchedMeters.length > 0) {
                const firstMeterNumber = fetchedMeters[0]._id?.meterNumber;

                if (firstMeterNumber) {
                    setMeterNo(firstMeterNumber);
                    getUserTier(firstMeterNumber);
                    getUserReadings(firstMeterNumber);
                }
            }
        } catch (error: any) {
            const msg = error.response?.data?.message || error.response?.data?.msg || "Error fetching meters";
            if (msg === "jwt expired") {
                Swal.fire({
                    title: 'Session Expired!',
                    text: 'Please login again.',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
                navigate("/user/login");
            }
        }
    };

    const getUserTier = async (currentMeterNumber: string) => {
        try {
            const tier = await axios.get(`http://localhost:3001/logged/user/getTier/${nid}/${currentMeterNumber}`, { withCredentials: true });
            setUserTier(tier.data.tier);
        } catch (error: any) {
            const msg = error.response?.data?.message || error.response?.data?.msg;
            if (msg === "jwt expired") {
                Swal.fire({
                    title: 'Session Expired!',
                    text: 'Please login again.',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
                navigate("/user/login");
            }
        }
    };

    const getUserReadings = async (selectedMeterNo: string) => {
        try {
            const userConsumtions = await axios.get(`http://localhost:3001/logged/user/getUserConsumptions/${nid}/${selectedMeterNo}`, { withCredentials: true });
            console.log(userConsumtions);
            setChartdata(userConsumtions.data.consumptionTable);
        } catch (error: any) {
            const msg = error.response?.data?.message || error.response?.data?.msg;
            console.log(msg);
            if (msg === "jwt expired") {
                Swal.fire({
                    title: 'Session Expired!',
                    text: 'Please login again.',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                });
                navigate("/user/login");
            }
        }
    };

    useEffect(() => {
        getUserMeters();
    }, []);

    return (
        <div className="flex flex-col lg:flex-row w-full duration-300 transition-all min-w-0 justify-between items-start gap-6 pt-4 sm:pt-6 pb-8">
            <div className="flex flex-col w-full min-w-0 items-center justify-start gap-8 flex-1">
                <div className="border border-secondary-purple rounded-2xl p-4 sm:p-6 flex flex-col gap-4 w-full bg-my-white/20">
                    <h1 className="text-secondary-purple text-xl sm:text-2xl font-bold">{t("ownedMeters")}</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                        {meters && meters.length > 0 ? (
                            meters.map((ele, index) => {
                                const currentMeterNumber = ele._id.meterNumber;
                                const currentMeterType = ele._id.meterType;
                                const currentAddress = ele._id.address;

                                return (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            if (currentMeterNumber) {
                                                setMeterNo(currentMeterNumber);
                                                getUserTier(currentMeterNumber);
                                                getUserReadings(currentMeterNumber);
                                            }
                                        }}
                                        className={`rounded-2xl py-3 px-4 border shadow-md flex flex-col justify-center items-center text-center transition-all duration-300 w-full min-h-[5.5rem] cursor-pointer hover:-translate-y-1 ${
                                            meterNo === currentMeterNumber
                                                ? "border-gas-yellow bg-secondary-purple text-gas-yellow font-bold ring-2 ring-gas-yellow/50"
                                                : "border-gray-200 bg-secondary-purple/95 text-gray-200 hover:text-white"
                                        }`}
                                    >
                                        <p className="font-bold text-sm sm:text-base truncate w-full">{currentMeterType || t("noType")}</p>
                                        <p className="font-medium text-xs sm:text-sm truncate w-full">{currentMeterNumber || t("noNumber")}</p>
                                        <p className="text-xs opacity-80 truncate w-full">{currentAddress || t("noAddress")}</p>
                                    </button>
                                );
                            })
                        ) : (
                            <p className="text-gray-500 text-center py-4 col-span-full">{t("noMetersFound")}</p>
                        )}
                    </div>
                </div>

                {chartData && chartData.length > 0 ? (
                    <ElectricityChartDashboard chartData={chartData} />
                ) : (
                    <div className="text-gray-500 text-sm italic py-12">{t("loadingData")}</div>
                )}
            </div>

            <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
                <TierDashboard userTier={userTier} />
            </div>
        </div>
    );
};

export default ElectricDashboard;