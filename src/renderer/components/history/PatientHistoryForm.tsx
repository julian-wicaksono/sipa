import React, { useState, useEffect } from 'react';
import { useAddHistory } from './useAddHistory';
import { useEditHistory } from './useEditHistory';
import { PatientHistory, HistoryFormData } from '../../../types/historyTypes';
import { useTranslation } from '../../translations';

interface PatientHistoryFormProps {
  patientName: string;
  onSubmit: (historyData: HistoryFormData) => void;
  onCancel: () => void;
  editingHistory?: PatientHistory;
  onEditSubmit?: (historyId: number, historyData: HistoryFormData) => void;
}

const PatientHistoryForm: React.FC<PatientHistoryFormProps> = ({ 
  patientName, 
  onSubmit, 
  onCancel, 
  editingHistory, 
  onEditSubmit 
}) => {
  const { t } = useTranslation();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const addHook = useAddHistory(patientName, onSubmit);
  const editHook = editingHistory && onEditSubmit ? useEditHistory(editingHistory, onEditSubmit) : null;
  
  const {
    formData,
    error,
    isLoading,
    handleSubmit,
    handleInputChange
  } = editHook || addHook;

  // Fetch doctors on component mount
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoadingDoctors(true);
        const response = await window.electronAPI.getUsersByRole('doctor');
        if (response.success) {
          setDoctors(response.users || []);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoadingDoctors(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-6 border w-1/2 max-w-4xl min-w-96 shadow-lg rounded-lg bg-white">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {editingHistory ? t('history.edit') : t('history.add')}
          </h3>
          <p className="text-gray-600">{t('patient.details')}: <span className="font-medium text-blue-600">{patientName}</span></p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">{t('history.visitDate')} *</label>
            <input
              type="date"
              name="visitDate"
              value={formData.visitDate}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">{t('history.symptoms')} *</label>
            <textarea
              name="symptoms"
              value={formData.symptoms}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
              placeholder={t('history.symptoms')}
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">{t('history.diagnosis')} *</label>
            <textarea
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
              placeholder={t('history.diagnosis')}
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">{t('history.treatment')} *</label>
            <textarea
              name="treatment"
              value={formData.treatment}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
              placeholder={t('history.treatment')}
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">{t('history.doctor')}</label>
            <select
              name="doctorId"
              value={formData.doctorId || ''}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading || loadingDoctors}
            >
              <option value="">{t('history.selectDoctor')}</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.username}
                </option>
              ))}
            </select>
            {loadingDoctors && (
              <p className="text-sm text-gray-500 mt-1">{t('history.loadingDoctors')}</p>
            )}
          </div>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-green-400 disabled:cursor-not-allowed"
            >
              {isLoading 
                ? (editingHistory ? t('history.updatingHistory') : t('history.addingHistory')) 
                : (editingHistory ? t('history.updateHistory') : t('history.addHistory'))}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {t('patient.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientHistoryForm;