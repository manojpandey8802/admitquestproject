'use client';

import React from 'react';
import { useUser } from '../../context/UserContext';

interface Props {
  onClick: () => void;
  className?: string;
}

const AuthButton = ({ onClick, className }: Props) => {
  const { user, loading } = useUser();

  if (loading) return null;

  if (!user) {
    return (
      <button className={className} onClick={onClick}>
        Already Registered?
      </button>
    );
  }

  return null;
};

export default AuthButton;
