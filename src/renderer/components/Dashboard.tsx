import React, { useState } from 'react';
import {PatientForm} from './patient';

interface DashboardProps {
  username: string;
  onLogout: () => void;
  onViewPatients: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ username, onLogout, onViewPatients }) => {
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddPatient = async (patientData: any, guardianData?: any) => {
    try {
      const result = await window.electronAPI.addPatient(patientData);
      if (result.success) {
        let message = 'Patient added successfully!';
        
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
                message += ' Guardian information also added successfully!';
              } else {
                message += ` Warning: ${guardianResult.message}`;
              }
            }
          } catch (guardianError: any) {
            message += ` Warning: Could not add guardian - ${guardianError.message}`;
          }
        }
        
        setMessage(message);
        setShowPatientForm(false);
        setTimeout(() => setMessage(''), 5000);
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

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome, {username}!</h2>
        <p className="text-gray-600">SIPA Patient Management Dashboard</p>
      </div>

      {message && (
        <div className={`p-3 rounded-lg mb-6 text-sm ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {!showPatientForm ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={() => setShowPatientForm(true)}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
            >
              Add New Patient
            </button>
            <button
              onClick={onViewPatients}
              className="w-full bg-green-600 text-white py-4 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium text-lg"
            >
              View All Patients
            </button>
          </div>
          
          <div className="text-center pt-6 border-t border-gray-200">
            <button
              onClick={onLogout}
              className="text-red-600 hover:text-red-700 text-sm font-medium underline"
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <PatientForm
          onSubmit={handleAddPatient}
          onCancel={() => setShowPatientForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;