import React from 'react';
import PatientHistoryForm from './PatientHistoryForm';
import { usePatientHistoryList } from './usePatientHistoryList';
import { useTranslation } from '../../translations';

interface PatientHistoryListProps {
  patientId: number;
  onBack: () => void;
}

const PatientHistoryList: React.FC<PatientHistoryListProps> = ({ patientId, onBack }) => {
  const { t } = useTranslation();
  const {
    patient,
    histories,
    loading,
    loadingHistories,
    error,
    message,
    showAddForm,
    editingHistory,
    handleDeleteHistory,
    handleCreateHistory,
    handleShowAddForm,
    handleCancelAddForm,
    handleEditHistory,
    handleUpdateHistory,
    handleCancelEdit,
    handleRetry,
    formatDate,
    formatVisitDate
  } = usePatientHistoryList(patientId);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('history.medical')}</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            {t('patient.backToList')}
          </button>
        </div>
        <div className="text-center py-8">{t('patient.loadingDetails')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('history.medical')}</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            {t('patient.backToList')}
          </button>
        </div>
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={handleRetry}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          {t('messages.retry')}
        </button>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('history.medical')}</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            {t('patient.backToList')}
          </button>
        </div>
        <div className="text-center py-8 text-gray-500">
          {t('patient.notFound')}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{t('history.medical')}</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
        >
          {t('patient.backToList')}
        </button>
      </div>

      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {/* Patient Info Header */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h3 className="text-lg font-semibold text-blue-600 mb-2">{t('patient.information')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <label className="block text-gray-500 font-medium">{t('history.name')}</label>
            <p className="text-gray-900">{patient.fullname}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">{t('patient.nickname')}</label>
            <p className="text-gray-900">{patient.nickname || '-'}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">{t('patient.birthDate')}</label>
            <p className="text-gray-900">{formatDate(patient.birthdate)}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">{t('patient.id')}</label>
            <p className="text-gray-900">#{patient.id}</p>
          </div>
        </div>
      </div>

      {/* Medical History Records */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-purple-600">{t('history.records')}</h3>
          <div className="flex items-center gap-4">
            <button
              onClick={handleShowAddForm}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
            >
              {t('history.create')}
            </button>
            <span className="text-sm text-gray-500">
              {t('history.totalLabel')}: {histories.length} {histories.length !== 1 ? t('history.recordPlural') : t('history.record')}
            </span>
          </div>
        </div>
        
        {loadingHistories ? (
          <div className="text-center py-8 text-gray-500">
            {t('history.loadingHistory')}
          </div>
        ) : histories.length > 0 ? (
          <div className="space-y-6">
            {histories.map((history) => (
              <div key={history.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded">
                      {formatVisitDate(history.visit_date)}
                    </span>
                    {history.doctor_name && (
                      <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded inline-flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        {t('history.doctorPrefix')} {history.doctor_name}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditHistory(history)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
                    >
                      {t('actions.edit')}
                    </button>
                    <button
                      onClick={() => handleDeleteHistory(history.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                    >
                      {t('actions.delete')}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">{t('history.symptoms')}</label>
                    <div className="bg-gray-50 p-3 rounded border min-h-[80px]">
                      <p className="text-gray-900 text-sm whitespace-pre-wrap">{history.symptoms}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">{t('history.diagnosis')}</label>
                    <div className="bg-gray-50 p-3 rounded border min-h-[80px]">
                      <p className="text-gray-900 text-sm whitespace-pre-wrap">{history.diagnosis}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">{t('history.treatment')}</label>
                    <div className="bg-gray-50 p-3 rounded border min-h-[80px]">
                      <p className="text-gray-900 text-sm whitespace-pre-wrap">{history.treatment}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('history.noHistory')}</h3>
            <p className="text-gray-500">{t('history.noRecords')}</p>
            <p className="text-sm text-gray-400 mt-2">{t('history.canBeAdded')}</p>
          </div>
        )}
      </div>

      {/* Add/Edit History Form */}
      {showAddForm && patient && (
        <PatientHistoryForm
          patientName={patient.fullname}
          onSubmit={handleCreateHistory}
          onCancel={handleCancelAddForm}
        />
      )}
      
      {editingHistory && patient && (
        <PatientHistoryForm
          patientName={patient.fullname}
          onSubmit={handleCreateHistory}
          onCancel={handleCancelEdit}
          editingHistory={editingHistory}
          onEditSubmit={handleUpdateHistory}
        />
      )}
    </div>
  );
};

export default PatientHistoryList;