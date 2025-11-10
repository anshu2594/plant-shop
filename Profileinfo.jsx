import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const Profileinfo = createContext();

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState([]);

  const addProfile = (newProfile) => {
    setProfile ((prev) => [...prev, newProfile]);
  };

  return (
    <Profileinfo.Provider value={{ profile, addProfile }}>
      {children}
    </Profileinfo.Provider>
  );
};