
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useTranslation } from '../../../hooks/useTranslation';

interface chartprop{
    chartData:Array<object>
}

const ElectricityChartDashboard=({chartData}:chartprop)=>{
    const { t } = useTranslation();
    console.log(chartData)
    
    return(
        <>
            <div className="bg-gray-100/10 p-6 rounded-2xl shadow-lg border border-gray-100 max-w-2xl flex flex-col items-center " style={{ width: '100%', height: 500 }}>
                <h1 className='text-secondary-purple text-2xl pb-2'>{t("monthlyConsumption")}</h1>
                <ResponsiveContainer width="100%" height="100%" >
                    
                    <BarChart data={chartData} barSize={35}>
                        
                        <CartesianGrid strokeDasharray="3 3" vertical={true} stroke="#9d9e9e"/>
                        
                        <XAxis dataKey="month" stroke="#64686e" fontSize={12} tickLine={false} label={{ value: t("month"), position: 'insideBottom', offset: -5 }}/>
                        <YAxis stroke="#64686e" fontSize={12} tickLine={false} axisLine={false} label={{ value: t("kwh"), angle: -90, position: 'insideLeft', offset: 10 }}></YAxis>
                        <Tooltip cursor={{ fill: '#abb0b6' }}></Tooltip>
                        <Bar dataKey="consumption" fill="#3ecfdf" radius={[6, 6, 0, 0]}></Bar>
                        
                        
                    </BarChart>

                </ResponsiveContainer>
                
            </div>
           
            
        </>
        
    )

}


export default ElectricityChartDashboard;