import { useState } from 'react';

export const useLogin = (onLoginSuccess: (username: string, role: string) => void) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      
      const result = await window.electronAPI.login({ username, password });
      
      if (result.success) {
        if (result.username) {
          onLoginSuccess(result.username, result.role || 'Staff');
        }
      } else if (result.message) {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    if (error) setError(''); // Clear error when user starts typing
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (error) setError(''); // Clear error when user starts typing
  };

  return {
    // State
    username,
    password,
    error,
    isLoading,
    // Functions
    handleSubmit,
    handleUsernameChange,
    handlePasswordChange
  };
};