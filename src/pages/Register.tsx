import React from 'react';
import { RegisterForm } from '../features/auth';

const Register: React.FC = () => {

  return (
    <div style={{ minHeight: '100vh',  alignItems: 'center', justifyContent: 'center', background: '#f7f7f7' }}>
      <RegisterForm />
    </div>
  );
};

export default Register; 