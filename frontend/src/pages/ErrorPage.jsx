import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import PropTypes from 'prop-types';

export default function ErrorPage({ message }) {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100">
      <h2 className="text-danger mb-3">系統錯誤</h2>
      <p>{message || '請稍後再試，或聯絡管理員。'}</p>
      <div className="mt-3 text-secondary">3 秒後自動返回首頁…</div>
    </div>
  );
}

ErrorPage.propTypes = {
  message: PropTypes.string,
};