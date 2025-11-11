import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addNewRecord } from '../../store/slices/tableSlice';
import './AccountForm.css';

const AccountForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    // Convert status string to boolean
    const formData = {
      ...data,
      status: data.status === 'true' || data.status === true,
    };
    dispatch(addNewRecord(formData));
    reset();
    alert('Account added successfully!');
    // Navigate to table page after successful submission
    navigate('/');
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Create New Account</h2>
        <p className="form-subtitle">Fill in the details to create a new account.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="account-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">
              Account Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              {...register('name', {
                required: 'Account Name is required',
                minLength: {
                  value: 2,
                  message: 'Account Name must be at least 2 characters',
                },
                maxLength: {
                  value: 100,
                  message: 'Account Name must not exceed 100 characters',
                },
              })}
              className={errors.name ? 'error' : ''}
              placeholder="Enter account name"
            />
            {errors.name && <span className="error-message">{errors.name.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              className={errors.email ? 'error' : ''}
              placeholder="Enter email address"
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">
              Phone No. <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9]{10,15}$/,
                  message: 'Phone number must be 10-15 digits',
                },
              })}
              className={errors.phone ? 'error' : ''}
              placeholder="Enter phone number"
            />
            {errors.phone && <span className="error-message">{errors.phone.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              {...register('website', {
                validate: (value) => {
                  if (!value || value.trim() === '') return true;
                  const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i;
                  return urlPattern.test(value) || 'Invalid URL format';
                },
              })}
              className={errors.website ? 'error' : ''}
              placeholder="Enter website URL (optional)"
            />
            {errors.website && <span className="error-message">{errors.website.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="industry">Industry</label>
            <input
              type="text"
              id="industry"
              {...register('industry', {
                maxLength: {
                  value: 100,
                  message: 'Industry must not exceed 100 characters',
                },
              })}
              className={errors.industry ? 'error' : ''}
              placeholder="Enter industry (optional)"
            />
            {errors.industry && <span className="error-message">{errors.industry.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">
              Account Status <span className="required">*</span>
            </label>
            <select
              id="status"
              {...register('status', {
                required: 'Account Status is required',
              })}
              className={errors.status ? 'error' : ''}
            >
              <option value="">Select status</option>
              <option value="true">Active (true)</option>
              <option value="false">Inactive (false)</option>
            </select>
            {errors.status && <span className="error-message">{errors.status.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group full-width">
            <label htmlFor="remark">Remark</label>
            <textarea
              id="remark"
              {...register('remark', {
                maxLength: {
                  value: 500,
                  message: 'Remark must not exceed 500 characters',
                },
              })}
              className={errors.remark ? 'error' : ''}
              placeholder="Enter remark (optional)"
              rows="4"
            />
            {errors.remark && <span className="error-message">{errors.remark.message}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => reset()} className="cancel-btn">
            Clear
          </button>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountForm;

