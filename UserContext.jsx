import React, { useState, createContext } from 'react';

// Create Context
// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [UserProfile, setUserProfile] = useState({
    uname: "guest",
    emailid: "guest@example.com",
    purchases: [],
  });

  const addPurchases = (plant) => {
    setUserProfile((prev) => ({
      ...prev,
      purchases: [...prev.purchases, plant],
    }));
  };

  return (
    <UserContext.Provider value={{ UserProfile, addPurchases }}>
      {children}
    </UserContext.Provider>
  );
};
