import React from 'react';
import { useHistoryDetail } from './useHistoryDetail';
import PatientHistoryForm from './PatientHistoryForm';

interface HistoryDetailProps {
  historyId: number;
  onBack: () => void;
}

const HistoryDetail: React.FC<HistoryDetailProps> = ({ historyId, onBack }) => {
  const {
    history,
    patient,
    loading,
    error,
    editing,
    message,
    loadHistoryDetail,
    formatDate,
    formatVisitDate,
    handleEdit,
    handleCancelEdit,
    handleUpdateHistory
  } = useHistoryDetail(historyId);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Medical History Detail</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Back
          </button>
        </div>
        <div className="text-center py-8">Loading history detail...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Medical History Detail</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Back
          </button>
        </div>
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={loadHistoryDetail}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!history || !patient) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Medical History Detail</h2>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Back
          </button>
        </div>
        <div className="text-center py-8 text-gray-500">
          History record not found.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {editing && history && patient && (
        <PatientHistoryForm
          patientName={patient.fullname}
          onSubmit={() => {}}
          onCancel={handleCancelEdit}
          editingHistory={history}
          onEditSubmit={handleUpdateHistory}
        />
      )}
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Medical History Detail</h2>
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Back
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {message}
        </div>
      )}

      {/* Patient Info Header */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h3 className="text-lg font-semibold text-blue-600 mb-2">Patient Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <label className="block text-gray-500 font-medium">Name</label>
            <p className="text-gray-900">{patient.fullname}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">Nickname</label>
            <p className="text-gray-900">{patient.nickname || '-'}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">Birth Date</label>
            <p className="text-gray-900">{formatDate(patient.birthdate)}</p>
          </div>
          <div>
            <label className="block text-gray-500 font-medium">ID</label>
            <p className="text-gray-900">#{patient.id}</p>
          </div>
        </div>
      </div>

      {/* History Detail */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-semibold text-purple-600">Medical History Record</h3>
            <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded">
              Record #{history.id}
            </span>
          </div>
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded">
            {formatVisitDate(history.visit_date)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Visit Date</label>
            <div className="bg-gray-50 p-4 rounded border">
              <p className="text-lg text-gray-900">{formatVisitDate(history.visit_date)}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Doctor</label>
            <div className="bg-gray-50 p-4 rounded border">
              <p className="text-gray-900">
                {history.doctor_name ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    {history.doctor_name}
                  </span>
                ) : (
                  <span className="text-gray-500 italic">No doctor assigned</span>
                )}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Symptoms</label>
            <div className="bg-gray-50 p-4 rounded border min-h-[120px]">
              <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">{history.symptoms}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Diagnosis</label>
            <div className="bg-gray-50 p-4 rounded border min-h-[120px]">
              <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">{history.diagnosis}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Treatment</label>
            <div className="bg-gray-50 p-4 rounded border min-h-[120px]">
              <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">{history.treatment}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HistoryDetail;