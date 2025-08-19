import React from 'react';
import PatientDetails from './PatientDetails';
import { PatientHistoryForm, PatientHistoryList, HistoryFormData } from '../history';
import { usePatientsList } from './usePatientsList';
import { useTranslation } from '../../translations';

interface PatientsListProps {
  onBack: () => void;
  onViewPatient?: (patientId: number) => void;
}

const PatientsList: React.FC<PatientsListProps> = ({ onBack, onViewPatient }) => {
  const { t } = useTranslation();
  const {
    patients,
    loading,
    error,
    viewingPatientId,
    viewingHistoryPatientId,
    addingHistoryPatientId,
    message,
    loadPatients,
    handleViewPatientLocal,
    handleViewHistory,
    handleAddHistory,
    handleCreateHistory,
    handleDeletePatient,
    handleCancelAddHistory,
    handleBackFromDetails,
    handleBackFromHistory,
    formatDate,
    formatPhonePrefix
  } = usePatientsList();

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{t('menu.patients')}</h2>
        </div>
        <div className="text-center py-8">{t('patient.loading')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{t('menu.patients')}</h2>
        </div>
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={loadPatients}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }


  if (viewingPatientId) {
    return (
      <PatientDetails
        patientId={viewingPatientId}
        onBack={handleBackFromDetails}
      />
    );
  }

  if (viewingHistoryPatientId) {
    return (
      <PatientHistoryList
        patientId={viewingHistoryPatientId}
        onBack={handleBackFromHistory}
      />
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">{t('menu.patients')} ({patients.length})</h2>
      </div>

      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {patients.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {t('patient.noPatients')}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('patient.id')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('patient.fullName')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('patient.nickname')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('patient.birthDate')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('patient.phoneNumber')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('actions.action')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.id}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.fullname}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.nickname || '-'}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(patient.birthdate)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.phone_number ? (
                      <div>
                        <div className="text-xs text-gray-400">
                          {formatPhonePrefix(patient.prefix)}
                        </div>
                        <div>{patient.phone_number}</div>
                      </div>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleViewPatientLocal(patient.id, onViewPatient)}
                        className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                      >
                        {t('patient.details')}
                      </button>
                      <button
                        onClick={() => handleViewHistory(patient.id)}
                        className="bg-purple-500 text-white px-2 py-1 rounded text-xs hover:bg-purple-600 transition-colors"
                      >
                        {t('history.medical')}
                      </button>
                      <button
                        onClick={() => handleAddHistory(patient.id)}
                        className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
                      >
                        {t('history.add')}
                      </button>
                      <button
                        onClick={() => handleDeletePatient(patient.id, patient.fullname)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                      >
                        {t('actions.delete')}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {addingHistoryPatientId && (
        <PatientHistoryForm
          patientName={patients.find(p => p.id === addingHistoryPatientId)?.fullname || t('patient.notFound')}
          onSubmit={(historyData: HistoryFormData) => handleCreateHistory(addingHistoryPatientId, historyData)}
          onCancel={handleCancelAddHistory}
        />
      )}
    </div>
  );
};

export default PatientsList;