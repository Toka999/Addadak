import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useTranslation } from '../../../hooks/useTranslation';

interface chartprop {
    chartData: Array<object>;
}

const ElectricityChartDashboard = ({ chartData }: chartprop) => {
    const { t } = useTranslation();

    return (
        <div className="bg-gray-100/10 p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-200/50 w-full max-w-2xl flex flex-col items-center h-[320px] sm:h-[400px] md:h-[480px]">
            <h1 className='text-secondary-purple text-lg sm:text-2xl font-bold pb-2'>{t("monthlyConsumption")}</h1>
            <div className="w-full flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} barSize={28}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#9d9e9e" />
                        <XAxis dataKey="month" stroke="#64686e" fontSize={11} tickLine={false} label={{ value: t("month"), position: 'insideBottom', offset: -5 }} />
                        <YAxis stroke="#64686e" fontSize={11} tickLine={false} axisLine={false} label={{ value: t("kwh"), angle: -90, position: 'insideLeft', offset: 10 }} />
                        <Tooltip cursor={{ fill: '#abb0b6' }} />
                        <Bar dataKey="consumption" fill="#3ecfdf" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ElectricityChartDashboard;