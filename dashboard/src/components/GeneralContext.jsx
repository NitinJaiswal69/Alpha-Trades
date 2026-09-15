import {
  createContext,
  useCallback,
  useMemo,
  useState,
} from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  openSellWindow: () => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);

  const openBuyWindow = useCallback((stock) => {
    setSelectedStock(stock);
    setIsBuyWindowOpen(true);
  }, []);

  const closeBuyWindow = useCallback(() => {
    setIsBuyWindowOpen(false);
    setSelectedStock(null);
  }, []);

  const openSellWindow = useCallback((stock) => {
    setSelectedStock(stock);
    setIsSellWindowOpen(true);
  }, []);

  const closeSellWindow = useCallback(() => {
    setIsSellWindowOpen(false);
    setSelectedStock(null);
  }, []);

  const contextValue = useMemo(
    () => ({
      openBuyWindow,
      closeBuyWindow,
      openSellWindow,
      closeSellWindow,
    }),
    [
      openBuyWindow,
      closeBuyWindow,
      openSellWindow,
      closeSellWindow,
    ]
  );

  return (
    <GeneralContext.Provider value={contextValue}>
      {children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStock?.name} initialPrice={selectedStock?.price} />
      )}

      {isSellWindowOpen && (
        <SellActionWindow uid={selectedStock?.name} initialPrice={selectedStock?.price} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
