import { useState } from "react";
import ConsumptionCard from "../../../components/LoggedComp/Wallet/ConsumptionCard";
import TransTable from "../../../components/LoggedComp/Wallet/TransTable";

const Mycredit = () => {
    const [refreshKey, setRefreshKey] = useState<number>(0);

    const handleTransactionSuccess = () => {
        setRefreshKey((prev) => prev + 1);
    };

    return (
        <div className="flex h-full w-full flex-col gap-2 overflow-y-auto p-2 sm:p-3">
            <ConsumptionCard 
          
                onTransactionSuccess={handleTransactionSuccess} 
            />
            <TransTable 
                
                refreshKey={refreshKey} 
            />
        </div>
    );
};

export default Mycredit;