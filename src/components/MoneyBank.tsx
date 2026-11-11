import { createContext, useContext } from "react";
import { useState } from "react";

type CurrencyContectType = {
    currency: number;
    setCurrency: React.Dispatch<React.SetStateAction<number>>;
}

const CurrencyValue = createContext<CurrencyContectType | undefined>(undefined);

export function MoneyBank({children}: {children: React.ReactNode})
{
    
    const [currency, setCurrency] = useState<number>(0);

    return (
        <CurrencyValue.Provider value={{currency,setCurrency}}>
            {children}
        </CurrencyValue.Provider>
        
  )
}

export function useCurrency(){
    const context = useContext(CurrencyValue);

    if(!context){
        throw new Error("useCurrency must be used inside MoneyBank!");
    }

    return context;
}
