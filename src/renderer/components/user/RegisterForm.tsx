import React from 'react';
import { useRegister } from './useRegister';
import { useTranslation, LanguageSwitcher } from '../../translations';

interface RegisterFormProps {
  onSwitch: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitch }) => {
  const { t } = useTranslation();
  const {
    username,
    password,
    confirmPassword,
    error,
    message,
    isLoading,
    handleSubmit,
    handleUsernameChange,
    handlePasswordChange,
    handleConfirmPasswordChange
  } = useRegister();

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('auth.createAccount')}</h2>
        <p className="text-gray-600">{t('auth.subtitle')}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('auth.username')}</label>
          <input
            type="text"
            value={username}
            onChange={handleUsernameChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={t('auth.usernameePlaceholder')}
            disabled={isLoading}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('auth.password')}</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={t('auth.passwordPlaceholder')}
            disabled={isLoading}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('auth.password')}</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={t('auth.passwordPlaceholder')}
            disabled={isLoading}
            required
          />
        </div>
        
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
            {message}
          </div>
        )}
        
        <div className="space-y-3">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-green-400 disabled:cursor-not-allowed"
          >
            {isLoading ? t('auth.signingUp') : t('auth.signUp')}
          </button>
          
          <div className="text-center">
            <span className="text-gray-600 text-sm">{t('auth.haveAccount')} </span>
            <button
              type="button"
              onClick={onSwitch}
              className="text-green-600 hover:text-green-700 text-sm font-medium underline"
            >
              {t('auth.signIn')}
            </button>
          </div>
        </div>
      </form>
      
      {/* Language Switcher */}
      <div className="flex justify-end mt-6">
        <LanguageSwitcher className="w-40" />
      </div>
    </div>
  );
};

export default RegisterForm;