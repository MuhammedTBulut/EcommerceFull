import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useForm } from '../../hooks';
import LoadingSpinner from '../common/LoadingSpinner';
import { isValidPassword } from '../../utils/helpers';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form initial values
  const initialValues = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    gender: '', // null yerine empty string kullanıyoruz
  };

  const validationRules = {
    fullName: {
      required: true,
      minLength: 2,
      maxLength: 100,
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address',
    },
    password: {
      required: true,
      custom: (value) => {
        if (!isValidPassword(value)) {
          return 'Password must be at least 6 characters with uppercase, lowercase, and number';
        }
        return '';
      },
    },
    confirmPassword: {
      required: true,
      custom: (value) => {
        if (value !== values.password) {
          return 'Passwords do not match';
        }
        return '';
      },
    },
    birthDate: {
      required: true,
      custom: (value) => {
        if (!value) return 'Birth date is required';
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 13) {
          return 'You must be at least 13 years old';
        }
        if (age > 120) {
          return 'Please enter a valid birth date';
        }
        return '';
      },
    },
    gender: {
      required: true,
    },
  };

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
    initialValues,
    validationRules
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Manuel password match kontrolü
    if (values.password !== values.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Form validasyonu
    if (!validateAll()) {
      setError('Please fix the errors below and try again.');
      return;
    }

    try {
      setIsLoading(true);
      
      // Sunucuya gönderilecek veriyi hazırla
      const registerData = {
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        birthDate: values.birthDate,
        gender: values.gender === 'male' ? true : values.gender === 'female' ? false : null,
      };

      console.log('Sending registration data:', { ...registerData, password: '[HIDDEN]' });

      await register(registerData);
      setSuccess(true);
      
      // Başarılı kayıt sonrası yönlendirme
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 2000);
      
    } catch (err) {
      console.error('Registration error:', err);
      
      // Hata mesajını belirleme
      let errorMessage = 'Registration failed. Please try again.';
      
      if (err.response) {
        // Sunucu hatası
        const status = err.response.status;
        const data = err.response.data;
        
        if (status === 400) {
          errorMessage = data?.message || 'Invalid data provided. Please check your inputs.';
        } else if (status === 409) {
          errorMessage = 'This email is already registered. Please use a different email or try logging in.';
        } else if (status === 422) {
          errorMessage = data?.message || 'Please check your inputs and try again.';
        } else if (status === 500) {
          errorMessage = 'Server error. Please try again later.';
        } else {
          errorMessage = data?.message || `Error ${status}: ${err.response.statusText}`;
        }
      } else if (err.request) {
        // Network hatası
        errorMessage = 'Network error. Please check your connection and try again.';
      } else {
        // Diğer hatalar
        errorMessage = err.message || 'An unexpected error occurred.';
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Creating your account..." />;
  }

  if (success) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="success-message">
            <h2>Registration Successful!</h2>
            <p>Your account has been created successfully. Redirecting to login...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join us today! Create your account to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              className={errors.fullName && touched.fullName ? 'input-error' : ''}
              placeholder="Enter your full name"
              required
              disabled={isLoading}
            />
            {errors.fullName && touched.fullName && (
              <span className="field-error">{errors.fullName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              className={errors.email && touched.email ? 'input-error' : ''}
              placeholder="Enter your email"
              required
              disabled={isLoading}
            />
            {errors.email && touched.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={values.password}
              onChange={(e) => handleChange('password', e.target.value)}
              onBlur={() => handleBlur('password')}
              className={errors.password && touched.password ? 'input-error' : ''}
              placeholder="Create a password"
              required
              disabled={isLoading}
            />
            {errors.password && touched.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              onBlur={() => handleBlur('confirmPassword')}
              className={errors.confirmPassword && touched.confirmPassword ? 'input-error' : ''}
              placeholder="Confirm your password"
              required
              disabled={isLoading}
            />
            {errors.confirmPassword && touched.confirmPassword && (
              <span className="field-error">{errors.confirmPassword}</span>
            )}
            {/* Real-time password match kontrolü */}
            {values.confirmPassword && values.password && values.confirmPassword !== values.password && (
              <span className="field-error">Passwords do not match</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="birthDate">Birth Date</label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                value={values.birthDate}
                onChange={(e) => handleChange('birthDate', e.target.value)}
                onBlur={() => handleBlur('birthDate')}
                className={errors.birthDate && touched.birthDate ? 'input-error' : ''}
                required
                disabled={isLoading}
                max={new Date().toISOString().split('T')[0]} // Gelecek tarih seçimini engelle
              />
              {errors.birthDate && touched.birthDate && (
                <span className="field-error">{errors.birthDate}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={values.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                onBlur={() => handleBlur('gender')}
                className={errors.gender && touched.gender ? 'input-error' : ''}
                required
                disabled={isLoading}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && touched.gender && (
                <span className="field-error">{errors.gender}</span>
              )}
            </div>
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;