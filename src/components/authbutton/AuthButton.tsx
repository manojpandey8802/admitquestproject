'use client';

import React from 'react';

interface Props {
  onClick: () => void;
  className?: string;
}

const AuthButton = ({ onClick, className }: Props) => {

    return (
      <button className={className} onClick={onClick}>
        Already Registered?
      </button>
    );
  }



export default AuthButton;
