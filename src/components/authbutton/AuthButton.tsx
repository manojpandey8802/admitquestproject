'use client';
import { useSession } from 'next-auth/react';

interface Props {
  onClick: () => void;
  className?: string;
}

const AuthButton = ({ onClick, className }: Props) => {
  const { status } = useSession();
  console.log(status)

  if (status === 'loading') return null;

  if (status === 'unauthenticated') {
    return (
      <button className={className} onClick={onClick}>
        Already Registered?
      </button>
    );
  }

  return null;
};

export default AuthButton;
