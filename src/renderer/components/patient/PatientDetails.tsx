import React from 'react';
import PatientForm from './PatientForm';
import { PatientGuardianForm } from '../guardian';
import { usePatientDetails } from './usePatientDetails';
import { useTranslation } from '../../translations';
import { getRelationOptions } from '../../../types/guardianTypes';

interface PatientDetailsProps {
  patientId: number;
  onBack: () => void;
  onViewHistoryDetail?: (historyId: number) => void;
}

const PatientDetails: React.FC<PatientDetailsProps> = ({ patientId, onBack, onViewHistoryDetail }) => {
  const { t } = useTranslation();
  
  const translateRelation = (relation: string): string => {
    const relationOptions = getRelationOptions(t);
    const option = relationOptions.find(opt => opt.value === relation);
    return option ? option.label : relation;
  };
  const {
    patient,
    guardians,
    historySummary,
    loading,
    loadingHistories,
    error,
    editingPatient,
    editingGuardian,
    addingGuardian,
    message,
    loadPatientDetails,
    handleEditPatient,
    handleEditGuardian,
    handleUpdatePatient,
    handleUpdateGuardian,
    handleAddGuardian,
    handleCancelEdit,
    formatDate,
    formatPhonePrefix,
    setAddingGuardian
  } = usePatientDetails(patientId);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('patient.details')}</h2>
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
          <h2 className="text-2xl font-bold">{t('patient.details')}</h2>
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
          onClick={loadPatientDetails}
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
          <h2 className="text-2xl font-bold">{t('patient.details')}</h2>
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

  if (editingPatient && patient) {
    return (
      <div className="p-6">
        <PatientForm
          editingPatient={patient}
          onEditSubmit={handleUpdatePatient}
          onCancel={handleCancelEdit}
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{t('patient.details')}</h2>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-blue-600">{t('patient.information')}</h3>
            <button
              onClick={handleEditPatient}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
            >
              {t('patient.editPatient')}
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-500">{t('patient.id')}</label>
              <p className="text-lg text-gray-900">{patient.id}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">{t('patient.fullName')}</label>
              <p className="text-lg text-gray-900">{patient.fullname}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">{t('patient.nickname')}</label>
              <p className="text-lg text-gray-900">{patient.nickname || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">{t('patient.birthDate')}</label>
              <p className="text-lg text-gray-900">{formatDate(patient.birthdate)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">{t('patient.phoneNumber')}</label>
              {patient.phone_number ? (
                <div>
                  <p className="text-sm text-gray-400">{formatPhonePrefix(patient.prefix)}</p>
                  <p className="text-lg text-gray-900">{patient.phone_number}</p>
                </div>
              ) : (
                <p className="text-lg text-gray-900">-</p>
              )}
            </div>
          </div>
        </div>

        {/* Guardian Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-green-600">{t('guardian.information')}</h3>
            <button
              onClick={() => setAddingGuardian(true)}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors"
            >
              {t('guardian.addGuardian')}
            </button>
          </div>
          {guardians.length > 0 ? (
            <div className="space-y-4">
              {guardians.map((guardianInfo) => (
                <div key={guardianInfo.guardian.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                      {translateRelation(guardianInfo.relation)}
                    </span>
                    <button
                      onClick={() => handleEditGuardian(guardianInfo.guardian, guardianInfo.relation)}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
                    >
                      {t('actions.edit')}
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{t('guardian.fullName')}</label>
                      <p className="text-gray-900">{guardianInfo.guardian.fullname}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{t('guardian.occupation')}</label>
                      <p className="text-gray-900">{guardianInfo.guardian.occupation || '-'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{t('guardian.phoneNumber')}</label>
                      <p className="text-gray-900">{guardianInfo.guardian.phone_number}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>{t('guardian.noGuardians')}</p>
            </div>
          )}
        </div>

      </div>

      {/* Medical History Summary */}
      <div className="mt-6 bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold text-purple-600">{t('history.recent')}</h3>
          <span className="text-base text-gray-500">
            {historySummary.length > 0 ? `${t('history.showing')} ${historySummary.length}` : t('history.noRecordsFound')}
          </span>
        </div>
        {loadingHistories ? (
          <div className="text-center py-6 text-gray-500 text-base">
            {t('history.loadingHistory')}
          </div>
        ) : historySummary.length > 0 ? (
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {historySummary.map((history) => (
              <div 
                key={history.id} 
                className={`flex justify-between items-center py-3 px-4 bg-gray-50 rounded ${
                  onViewHistoryDetail ? 'hover:bg-gray-100 cursor-pointer transition-colors' : ''
                }`}
                onClick={onViewHistoryDetail ? () => onViewHistoryDetail(history.id) : undefined}
              >
                <div className="flex-1">
                  <p className="text-base text-gray-900 font-medium truncate">{history.diagnosis}</p>
                </div>
                <div className="text-sm ml-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {history.doctor_name && (
                      <>
                        <span className="text-green-600 flex items-center gap-1 text-base">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          {t('history.doctorPrefix')} {history.doctor_name}
                        </span>
                        <span className="text-gray-300">•</span>
                      </>
                    )}
                    <span className="text-gray-500">
                      {new Date(history.visit_date).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                </div>
                {onViewHistoryDetail && (
                  <div className="text-sm text-blue-500 ml-2">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-base">{t('history.noRecords')}</p>
          </div>
        )}
      </div>

      {editingGuardian && (
        <PatientGuardianForm
          editingGuardian={editingGuardian.guardian}
          editingRelation={editingGuardian.relation}
          onEditSubmit={handleUpdateGuardian}
          onCancel={handleCancelEdit}
        />
      )}

      {addingGuardian && (
        <PatientGuardianForm
          patientId={patientId}
          onSubmit={handleAddGuardian}
          onCancel={handleCancelEdit}
        />
      )}
    </div>
  );
};

export default PatientDetails;