import { Link } from 'react-router-dom';
import { AuthForm } from '@/components/AuthForm';

export default function RegisterPage() {
  return (
    <AuthForm
      key="register"
      mode="register"
      title="Create an account"
      footer={<>Already have one? <Link to="/login" className="font-medium text-ink underline underline-offset-4">Sign in</Link></>}
    />
  );
}
