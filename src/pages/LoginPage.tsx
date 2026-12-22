import { Link } from 'react-router-dom';
import { AuthForm } from '@/components/AuthForm';

export default function LoginPage() {
  return (
    <AuthForm
      key="login"
      mode="login"
      title="Sign in"
      footer={<>New here? <Link to="/register" className="font-medium text-ink underline underline-offset-4">Create an account</Link></>}
    />
  );
}
