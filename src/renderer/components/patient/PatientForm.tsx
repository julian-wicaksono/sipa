import React from 'react';
import { usePatientForm } from './usePatientForm';
import { useEditPatient } from './useEditPatient';
import { Patient, PatientFormData, COUNTRY_PREFIXES } from '../../../types/patientTypes';
import { useTranslation } from '../../translations';

interface GuardianFormData {
  fullname: string;
  occupation: string;
  phone_number: string;
  relation: string;
}

interface PatientFormProps {
  onSubmit?: (patient: PatientFormData, guardian?: GuardianFormData) => void;
  onCancel: () => void;
  editingPatient?: Patient;
  onEditSubmit?: (id: number, patientData: PatientFormData) => void;
}

const PatientForm: React.FC<PatientFormProps> = ({ 
  onSubmit, 
  onCancel, 
  editingPatient, 
  onEditSubmit 
}) => {
  const { t } = useTranslation();
  
  // For edit mode, use edit hook
  if (editingPatient && onEditSubmit) {
    const {
      formData,
      error,
      isLoading,
      handleSubmit,
      handleChange
    } = useEditPatient(editingPatient, onEditSubmit);

    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">{t('patient.editPatient')}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">
              {t('patient.fullName')} *
            </label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              disabled={isLoading}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 mb-1">
              {t('patient.nickname')}
            </label>
            <input
              type="text"
              id="nickname"
              name="nickname"
              value={formData.nickname}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="birthdate" className="block text-sm font-medium text-gray-700 mb-1">
              {t('patient.birthDate')} *
            </label>
            <input
              type="date"
              id="birthdate"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
              disabled={isLoading}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="prefix" className="block text-sm font-medium text-gray-700 mb-1">
              {t('patient.prefix')}
            </label>
            <select
              id="prefix"
              name="prefix"
              value={formData.prefix}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {COUNTRY_PREFIXES.map(prefix => (
                <option key={prefix.value} value={prefix.value}>
                  {prefix.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 mb-1">
              {t('patient.phoneNumber')}
            </label>
            <input
              type="tel"
              id="phone_number"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              disabled={isLoading}
              placeholder={t('patient.phoneNumber')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              {isLoading ? t('patient.updating') : t('patient.update')}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {t('patient.cancel')}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // For add mode, use add hook
  if (onSubmit) {
    const {
      formData,
      guardianData,
      includeGuardian,
      error,
      handleSubmit,
      handleInputChange,
      handleGuardianInputChange,
      setIncludeGuardian
    } = usePatientForm(onSubmit);

    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">{t('patient.addNew')}</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('patient.fullName')} *</label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('patient.fullName')}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('patient.nickname')}</label>
            <input
              type="text"
              name="nickname"
              value={formData.nickname}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={`${t('patient.nickname')} (${t('form.optional')})`}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('patient.birthDate')} *</label>
            <input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleInputChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">{t('patient.phoneNumber')}</label>
            <div className="flex">
              <select
                name="prefix"
                value={formData.prefix}
                onChange={handleInputChange}
                className="p-2 border rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {COUNTRY_PREFIXES.map(prefix => (
                  <option key={prefix.value} value={prefix.value}>
                    {prefix.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleInputChange}
                className="flex-1 p-2 border border-l-0 rounded-r focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t('patient.phoneNumber')}
              />
            </div>
          </div>

          <div className="mb-6 border-t pt-6">
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="includeGuardian"
                checked={includeGuardian}
                onChange={(e) => setIncludeGuardian(e.target.checked)}
                className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="includeGuardian" className="font-medium">
                {t('guardian.addGuardian')}
              </label>
            </div>

            {includeGuardian && (
              <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                <h3 className="text-lg font-medium text-gray-800 mb-3">{t('guardian.information')}</h3>
                
                <div>
                  <label className="block mb-2 font-medium">{t('guardian.fullName')} *</label>
                  <input
                    type="text"
                    name="fullname"
                    value={guardianData.fullname}
                    onChange={handleGuardianInputChange}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={t('guardian.fullName')}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">{t('guardian.occupation')}</label>
                  <input
                    type="text"
                    name="occupation"
                    value={guardianData.occupation}
                    onChange={handleGuardianInputChange}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={t('guardian.occupation')}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">{t('guardian.phoneNumber')} *</label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={guardianData.phone_number}
                    onChange={handleGuardianInputChange}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={t('guardian.phoneNumber')}
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">{t('guardian.relation')} *</label>
                  <select
                    name="relation"
                    value={guardianData.relation}
                    onChange={handleGuardianInputChange}
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">{t('form.pleaseSelect')} {t('guardian.relation').toLowerCase()}</option>
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Grandfather">Grandfather</option>
                    <option value="Grandmother">Grandmother</option>
                    <option value="Uncle">Uncle</option>
                    <option value="Aunt">Aunt</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
            >
              {t('patient.addNew')}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              {t('patient.cancel')}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return null;
};

export default PatientForm;