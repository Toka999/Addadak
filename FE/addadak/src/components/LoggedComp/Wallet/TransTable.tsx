import { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../../store/store";
import { History, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import api from "../../../api/axios";
import { getIntlLocale } from "../../../utils/formatMonth";

interface Transaction {
    _id: string;
    payingDate: string;
    meterType?: string;
    amount: number;
    status: string;
}

interface TransTableProps {
    meterNumber?: string;
    refreshKey?: number | string;
}

const TransTable = ({ refreshKey }: TransTableProps) => {
    const { t, i18n } = useTranslation();
    const { meterNumber: reduxMeterNumber } = useSelector((state: RootState) => state.meter);
    const meterNumber = reduxMeterNumber;
    const [trans, setTrans] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 5;

    const getMeterTypeLabel = (value?: string) => {
        switch ((value ?? "").trim().toLowerCase()) {
            case "smart meter":
                return t("meterTypes.smartMeter");
            case "smart card":
                return t("meterTypes.smartCard");
            case "card":
                return t("meterTypes.card");
            case "bill":
                return t("meterTypes.bill");
            default:
                return value || t("meterTypes.smartMeter");
        }
    };

    const getStatusLabel = (value: string) => {
        switch (value.toLowerCase()) {
            case "success":
            case "succeeded":
                return t("payment.statusSuccess");
            case "pending":
                return t("payment.statusPending");
            case "failed":
            case "failure":
                return t("payment.statusFailed");
            default:
                return value;
        }
    };

    const fetchTrans = useCallback(async () => {
        if (!meterNumber) return;
        setLoading(true);
        setError(null);
        try {
            const res = await api.walletApi.get(`/getwallet/${meterNumber}`, { withCredentials: true });
            setTrans(res.data.transactions || res.data);
            setCurrentPage(1);
        } catch {
            setError(t("payment.networkError"));
        } finally {
            setLoading(false);
        }
    }, [meterNumber, t]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void fetchTrans();
    }, [fetchTrans, refreshKey]);

    const totalPages = Math.ceil(trans.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentTransactions = trans.slice(startIndex, endIndex);

    return (
        <div className="w-full rounded-2xl border border-white/60 bg-white/40 p-4 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                    <History className="h-5 w-5 text-[var(--color-secondary-purple)]" />
                    <h3 className="text-base font-bold text-gray-800">{t("payment.historyTitle")}</h3>
                </div>
                <span className="text-xs font-medium text-gray-400">{t("payment.sortedRecent")}</span>
            </div>

            <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
                <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                        <tr className="border-b border-gray-300/40 text-xs font-bold uppercase tracking-wider text-gray-400">
                            <th className="whitespace-nowrap px-4 py-3">{t("payment.colTransactionId")}</th>
                            <th className="whitespace-nowrap px-4 py-3">{t("payment.colDate")}</th>
                            <th className="whitespace-nowrap px-4 py-3">{t("payment.meterType")}</th>
                            <th className="whitespace-nowrap px-4 py-3">{t("payment.colAmount")}</th>
                            <th className="whitespace-nowrap px-4 py-3 text-center">{t("payment.colStatus")}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50 text-sm">
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-gray-500">
                                    <div className="flex items-center justify-center gap-2">
                                        <Loader2 className="h-5 w-5 animate-spin text-[var(--color-secondary-purple)]" />
                                        <span>{t("payment.loadingTransactions")}</span>
                                    </div>
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan={5} className="py-6 text-center text-xs font-semibold text-rose-500">
                                    {error}
                                </td>
                            </tr>
                        ) : trans.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="py-6 text-center text-xs font-semibold text-gray-400">
                                    {t("payment.noTransactions")}
                                </td>
                            </tr>
                        ) : (
                            currentTransactions.map((tx) => (
                                <tr key={tx._id} className="transition-colors hover:bg-white/60">
                                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-semibold text-gray-500">
                                        {tx._id.slice(-6)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-xs font-semibold text-gray-600">
                                        {new Date(tx.payingDate).toLocaleDateString(getIntlLocale(i18n.language))}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-xs font-bold text-gray-800">
                                        {getMeterTypeLabel(tx.meterType)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-[var(--color-secondary-purple)]">
                                        {tx.amount} {t("payment.currency")}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4 text-center">
                                        <span
                                            className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                                                tx.status === "succeeded" || tx.status === "success"
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : tx.status === "pending"
                                                        ? "bg-amber-100 text-amber-700"
                                                        : "bg-rose-100 text-rose-700"
                                            }`}
                                        >
                                            {getStatusLabel(tx.status)}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {!loading && trans.length > 0 && (
                <div className="mt-2 flex flex-col items-center justify-between gap-4 border-t border-gray-200/40 pt-4 text-xs font-semibold text-gray-500 sm:flex-row">
                    <span>
                        {t("payment.showing", {
                            from: startIndex + 1,
                            to: Math.min(endIndex, trans.length),
                            total: trans.length,
                        })}
                    </span>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="rounded-lg border border-gray-200 bg-white/60 p-1.5 transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft className="h-4 w-4 text-gray-600" />
                        </button>

                        <span className="rounded-lg bg-[var(--color-secondary-purple)] px-3 py-1 font-bold text-white">
                            {currentPage} / {totalPages}
                        </span>

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="rounded-lg border border-gray-200 bg-white/60 p-1.5 transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronRight className="h-4 w-4 text-gray-600" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransTable;
