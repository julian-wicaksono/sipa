import { useState } from 'react';

export const useRegister = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): string | null => {
    if (!username.trim() || !password.trim()) {
      return 'Please enter both username and password';
    }
    
    if (username.trim().length < 3) {
      return 'Username must be at least 3 characters long';
    }
    
    if (password.length < 6) {
      return 'Password must be at least 6 characters long';
    }
    
    if (confirmPassword && password !== confirmPassword) {
      return 'Passwords do not match';
    }
    
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      setMessage('');
      
      const result = await window.electronAPI.register({ username: username.trim(), password });
      
      if (result.success) {
        if (result.message) {
          setMessage(result.message);
        }
        // Clear form on success
        setUsername('');
        setPassword('');
        setConfirmPassword('');
      } else if (result.message) {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    if (error || message) {
      setError('');
      setMessage('');
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (error || message) {
      setError('');
      setMessage('');
    }
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    if (error || message) {
      setError('');
      setMessage('');
    }
  };

  return {
    // State
    username,
    password,
    confirmPassword,
    error,
    message,
    isLoading,
    // Functions
    handleSubmit,
    handleUsernameChange,
    handlePasswordChange,
    handleConfirmPasswordChange
  };
};