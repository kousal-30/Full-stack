import { createContext, useContext, useState, useEffect } from 'react';
import { careerFairs as initialFairs, companies as initialCompanies, chatMessages as initialChat } from '../data/mockData';

const DataContext = createContext(null);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [careerFairs, setCareerFairs] = useState(() => {
    const stored = localStorage.getItem('careerNexusFairs');
    return stored ? JSON.parse(stored) : initialFairs;
  });

  const [companies] = useState(initialCompanies);
  const [chatMessages, setChatMessages] = useState(() => {
    const stored = localStorage.getItem('careerNexusChat');
    return stored ? JSON.parse(stored) : initialChat;
  });

  const [registrations, setRegistrations] = useState(() => {
    const stored = localStorage.getItem('careerNexusRegistrations');
    return stored ? JSON.parse(stored) : [];
  });

  const [applications, setApplications] = useState(() => {
    const stored = localStorage.getItem('careerNexusApplications');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('careerNexusFairs', JSON.stringify(careerFairs));
  }, [careerFairs]);

  useEffect(() => {
    localStorage.setItem('careerNexusChat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('careerNexusRegistrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('careerNexusApplications', JSON.stringify(applications));
  }, [applications]);

  const registerForFair = (fairId, userId) => {
    if (!registrations.find(r => r.fairId === fairId && r.userId === userId)) {
      setRegistrations([...registrations, { fairId, userId, date: new Date().toISOString() }]);
      setCareerFairs(fairs => fairs.map(fair => 
        fair.id === fairId ? { ...fair, registered: fair.registered + 1 } : fair
      ));
      return true;
    }
    return false;
  };

  const isRegistered = (fairId, userId) => {
    return registrations.some(r => r.fairId === fairId && r.userId === userId);
  };

  const submitApplication = (positionId, companyId, userId, resume, coverLetter) => {
    const newApplication = {
      id: applications.length + 1,
      positionId,
      companyId,
      userId,
      resume,
      coverLetter,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };
    setApplications([...applications, newApplication]);
    return newApplication;
  };

  const getUserApplications = (userId) => {
    return applications.filter(app => app.userId === userId);
  };

  const addChatMessage = (companyId, message) => {
    setChatMessages(prev => {
      const companyMessages = prev[companyId] || [];
      return {
        ...prev,
        [companyId]: [...companyMessages, message]
      };
    });
  };

  const getCompanyChat = (companyId) => {
    return chatMessages[companyId] || [];
  };

  const addCareerFair = (fair) => {
    const newFair = {
      ...fair,
      id: careerFairs.length + 1,
      registered: 0,
      status: 'upcoming'
    };
    setCareerFairs([...careerFairs, newFair]);
    return newFair;
  };

  const updateCareerFair = (id, updates) => {
    setCareerFairs(fairs => fairs.map(fair => 
      fair.id === id ? { ...fair, ...updates } : fair
    ));
  };

  const deleteCareerFair = (id) => {
    setCareerFairs(fairs => fairs.filter(fair => fair.id !== id));
  };

  const getCompany = (id) => companies.find(c => c.id === id);
  const getFair = (id) => careerFairs.find(f => f.id === id);

  return (
    <DataContext.Provider value={{
      careerFairs,
      companies,
      registrations,
      applications,
      registerForFair,
      isRegistered,
      submitApplication,
      getUserApplications,
      addChatMessage,
      getCompanyChat,
      addCareerFair,
      updateCareerFair,
      deleteCareerFair,
      getCompany,
      getFair
    }}>
      {children}
    </DataContext.Provider>
  );
};
