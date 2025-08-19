import React, { useState, useEffect } from 'react';
import { LoginForm, RegisterForm, UsersList } from './components/user';
import { PatientForm, PatientsList, PatientDetails } from './components/patient';
import { HistoryDetail } from './components/history';
import RolesList from './components/role/RolesList';
import PermissionsList from './components/permission/PermissionsList';
import Sidebar from './components/sidebar';
import { TranslationProvider, useTranslation } from './translations';

const AppContent: React.FC = () => {
  const { t } = useTranslation();
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'add-patient' | 'patients' | 'patient-detail' | 'history-detail' | 'users' | 'roles' | 'permissions'>('login');
  const [message, setMessage] = useState('');
  const [username, setUsername] = useState<string>('');
  const [userRole, setUserRole] = useState<string>('');
  const [selectedHistoryId, setSelectedHistoryId] = useState<number | null>(null);
  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      
      if (hash === 'add-patient' && username !== '') {
        setCurrentView('add-patient');
      } else if (hash === 'patients' && username !== '') {
        setCurrentView('patients');
      } else if (hash === 'users' && username !== '') {
        setCurrentView('users');
      } else if (hash === 'roles' && username !== '') {
        setCurrentView('roles');
      } else if (hash === 'permissions' && username !== '') {
        setCurrentView('permissions');
      } else if (hash.startsWith('patient-detail/') && username !== '') {
        const patientId = parseInt(hash.split('/')[1]);
        if (!isNaN(patientId)) {
          setSelectedPatientId(patientId);
          setCurrentView('patient-detail');
        } else {
          setCurrentView('patients');
        }
      } else if (hash.startsWith('history-detail/') && username !== '') {
        const historyId = parseInt(hash.split('/')[1]);
        if (!isNaN(historyId)) {
          setSelectedHistoryId(historyId);
          setCurrentView('history-detail');
        } else {
          setCurrentView('patients');
        }
      } else if (hash === 'register' && username === '') {
        setCurrentView('register');
      } else if (username === '') {
        setCurrentView('login');
      }
      // If user is logged in but hash doesn't match, don't change the view
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Call once on mount to handle initial hash
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [username]);

  const handleLogout = () => {
    setUsername('');
    setUserRole('');
    setCurrentView('login');
    window.location.hash = '#login';
  };

  const handleLoginSuccess = (username: string, role: string) => {
    setUsername(username);
    setUserRole(role);
    setCurrentView('patients');
    window.location.hash = '#patients';
  };

  const handleSidebarNavigate = (view: string) => {
    if (view === 'patients') {
      setCurrentView('patients');
      window.location.hash = '#patients';
    } else if (view === 'add-patient') {
      setCurrentView('add-patient');
      window.location.hash = '#add-patient';
    } else if (view === 'users') {
      setCurrentView('users');
      window.location.hash = '#users';
    } else if (view === 'roles') {
      setCurrentView('roles');
      window.location.hash = '#roles';
    } else if (view === 'permissions') {
      setCurrentView('permissions');
      window.location.hash = '#permissions';
    }
  };

  const handleAddPatient = async (patientData: any, guardianData?: any) => {
    try {
      const result = await window.electronAPI.addPatient(patientData);
      if (result.success) {
        let message = t('patient.addedSuccessfully');
        
        if (guardianData) {
          try {
            const patientId = await getPatientId(patientData);
            if (patientId) {
              const guardianResult = await window.electronAPI.createGuardian({
                guardian: guardianData,
                patientId: patientId,
                relation: guardianData.relation
              });
              
              if (guardianResult.success) {
                message += ` ${t('guardian.addedSuccessfully')}`;
              } else {
                message += ` Warning: ${guardianResult.message}`;
              }
            }
          } catch (guardianError: any) {
            message += ` Warning: Could not add guardian - ${guardianError.message}`;
          }
        }
        
        setMessage(message);
        setTimeout(() => setMessage(''), 5000);
        // Navigate back to patients list
        handleSidebarNavigate('patients');
      } else {
        setMessage(result.message);
      }
    } catch (error: any) {
      setMessage('Error adding patient: ' + error.message);
    }
  };

  const getPatientId = async (patientData: any): Promise<number | null> => {
    try {
      const patientsResult = await window.electronAPI.getAllPatients();
      if (patientsResult.success) {
        const matchingPatient = patientsResult.patients.find((p: any) => 
          p.fullname === patientData.fullname && 
          p.birthdate === patientData.birthdate
        );
        return matchingPatient ? matchingPatient.id : null;
      }
      return null;
    } catch (error) {
      return null;
    }
  };

  const handleViewPatient = (patientId: number) => {
    setSelectedPatientId(patientId);
    setCurrentView('patient-detail');
    window.location.hash = `#patient-detail/${patientId}`;
  };

  const handleViewHistoryDetail = (historyId: number) => {
    setSelectedHistoryId(historyId);
    setCurrentView('history-detail');
    window.location.hash = `#history-detail/${historyId}`;
  };

  const handleBackToPatients = () => {
    setCurrentView('patients');
    window.location.hash = '#patients';
  };

  const handleBackToPatientDetail = () => {
    if (selectedPatientId) {
      setCurrentView('patient-detail');
      window.location.hash = `#patient-detail/${selectedPatientId}`;
    } else {
      setCurrentView('patients');
      window.location.hash = '#patients';
    }
  };

  // Check if user is logged in
  const isLoggedIn = username !== '';

  if (!isLoggedIn) {
    return (
      <div className="w-full min-h-screen bg-gray-50">
        {currentView === 'login' && (
          <div className="flex items-center justify-center min-h-screen p-6">
            <div className="w-full max-w-lg">
              <LoginForm onSwitch={() => setCurrentView('register')} onLoginSuccess={handleLoginSuccess} />
            </div>
          </div>
        )}
        {currentView === 'register' && (
          <div className="flex items-center justify-center min-h-screen p-6">
            <div className="w-full max-w-lg">
              <RegisterForm onSwitch={() => setCurrentView('login')} />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        username={username} 
        userRole={userRole}
        currentView={currentView} 
        onNavigate={handleSidebarNavigate} 
        onLogout={handleLogout} 
      />
      
      <div className="flex-1 overflow-auto">
        {currentView === 'add-patient' && (
          <div className="p-6"> 
            {message && (
              <div className={`p-3 rounded-lg mb-6 text-sm ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {message}
              </div>
            )}
            <PatientForm
              onSubmit={handleAddPatient}
              onCancel={() => handleSidebarNavigate('patients')}
            />
          </div>
        )}
        {currentView === 'patients' && (
          <div>
            {message && (
              <div className={`p-3 rounded-lg m-6 mb-0 text-sm ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {message}
              </div>
            )}
            <PatientsList onBack={() => {}} onViewPatient={handleViewPatient} />
          </div>
        )}
        {currentView === 'patient-detail' && selectedPatientId && (
          <PatientDetails 
            patientId={selectedPatientId} 
            onBack={handleBackToPatients} 
            onViewHistoryDetail={handleViewHistoryDetail} 
          />
        )}
        {currentView === 'history-detail' && selectedHistoryId && (
          <HistoryDetail historyId={selectedHistoryId} onBack={handleBackToPatientDetail} />
        )}
        {currentView === 'users' && (
          <UsersList onBack={() => handleSidebarNavigate('patients')} />
        )}
        {currentView === 'roles' && (
          <RolesList />
        )}
        {currentView === 'permissions' && (
          <PermissionsList />
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <TranslationProvider defaultLanguage="id">
      <AppContent />
    </TranslationProvider>
  );
};

export default App;