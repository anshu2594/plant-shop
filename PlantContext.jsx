import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const PlantContext = createContext();

export const PlantProvider = ({ children }) => {
  const [plants, setPlants] = useState([]);

  const addPlant = (newPlant) => {
    setPlants((prev) => [...prev, newPlant]);
  };

  return (
    <PlantContext.Provider value={{ plants, addPlant }}>
      {children}
    </PlantContext.Provider>
  );
};
