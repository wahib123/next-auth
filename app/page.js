import AuthForm from '@/components/auth-form';
import './globals.css'

export default async function Home({searchParams}) {
  const mode = searchParams?.mode || 'login';
  return <AuthForm mode={mode}/>;
}
