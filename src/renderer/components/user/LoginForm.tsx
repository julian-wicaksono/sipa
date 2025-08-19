import React from 'react';
import { useLogin } from './useLogin';
import { useTranslation, LanguageSwitcher } from '../../translations';

interface LoginFormProps {
  onSwitch: () => void;
  onLoginSuccess: (username: string, role: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSwitch, onLoginSuccess }) => {
  const { t } = useTranslation();
  const {
    username,
    password,
    error,
    isLoading,
    handleSubmit,
    handleUsernameChange,
    handlePasswordChange
  } = useLogin(onLoginSuccess);

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('auth.welcome')}</h2>
        <p className="text-gray-600">{t('auth.subtitle')}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{t('auth.username')}</label>
          <input
            type="text"
            value={username}
            onChange={handleUsernameChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
        
        <div className="space-y-3">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {isLoading ? t('auth.signingIn') : t('auth.signIn')}
          </button>
          
          <div className="text-center">
            <span className="text-gray-600 text-sm">{t('auth.noAccount')} </span>
            <button
              type="button"
              onClick={onSwitch}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
            >
              {t('auth.createAccount')}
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

export default LoginForm;