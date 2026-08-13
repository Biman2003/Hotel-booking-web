import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

const ICCC_TO_CURRENCY = {
  '+1': 'USD', // US/Canada
  '+44': 'GBP', // UK
  '+91': 'INR', // India
  '+61': 'AUD', // Australia
  '+81': 'JPY', // Japan
  '+49': 'EUR', // Germany
  '+33': 'EUR', // France
};

export const CurrencyProvider = ({ children }) => {
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState(1);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const initializeCurrency = async () => {
      try {
        let targetCurrency = 'USD';
        let detectedFromPhone = false;

        // 1. Check if logged in and use phone number ICCC
        if (currentUser && currentUser.phone) {
          const matchedIccc = Object.keys(ICCC_TO_CURRENCY).find(iccc => 
            currentUser.phone.startsWith(iccc)
          );
          
          if (matchedIccc) {
            targetCurrency = ICCC_TO_CURRENCY[matchedIccc];
            detectedFromPhone = true;
          }
        }

        // 2. Fallback to IP Geolocation if no phone detection
        if (!detectedFromPhone) {
          try {
            const locationRes = await axios.get('https://ipapi.co/json/');
            if (locationRes.data && locationRes.data.currency) {
              targetCurrency = locationRes.data.currency;
            }
          } catch (error) {
            console.warn("Could not detect location, defaulting to USD", error);
          }
        }

        // 3. Check Cache
        const cacheKey = `currencyData_${targetCurrency}`;
        const cachedData = localStorage.getItem(cacheKey);
        if (cachedData) {
          const { code, rate, timestamp } = JSON.parse(cachedData);
          if (Date.now() - timestamp < 24 * 60 * 60 * 1000) {
            setCurrencyCode(code);
            setExchangeRate(rate);
            setLoading(false);
            return;
          }
        }

        // 4. Fetch exchange rate against USD
        let rate = 1;
        if (targetCurrency !== 'USD') {
          try {
            const rateRes = await axios.get('https://api.exchangerate-api.com/v4/latest/USD');
            if (rateRes.data && rateRes.data.rates && rateRes.data.rates[targetCurrency]) {
              rate = rateRes.data.rates[targetCurrency];
            } else {
              targetCurrency = 'USD';
            }
          } catch (error) {
            console.warn("Could not fetch exchange rates, defaulting to USD", error);
            targetCurrency = 'USD';
          }
        }

        setCurrencyCode(targetCurrency);
        setExchangeRate(rate);

        // 5. Cache the result
        localStorage.setItem(cacheKey, JSON.stringify({
          code: targetCurrency,
          rate: rate,
          timestamp: Date.now()
        }));

      } catch (error) {
        console.error("Currency initialization failed", error);
      } finally {
        setLoading(false);
      }
    };

    // Re-run if currentUser changes so it dynamically updates when they log in/out
    initializeCurrency();
  }, [currentUser]);

  const formatPrice = (usdAmount) => {
    if (usdAmount === undefined || usdAmount === null) return '';
    const convertedAmount = usdAmount * exchangeRate;
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 0,
    }).format(convertedAmount);
  };

  return (
    <CurrencyContext.Provider value={{ currencyCode, exchangeRate, formatPrice, loading }}>
      {children}
    </CurrencyContext.Provider>
  );
};
