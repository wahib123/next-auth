import { destroyAuthSession } from '@/lib/auth';
import '../globals.css';

export const metadata = {
  title: 'Next Auth',
  description: 'Next.js Authentication',
};

export default function AuthLayout({ children }) {
  return (
    <html lang="en">
        <body>
            <header id="auth-header">
                <p>Welcome Back!</p>
                <form action={destroyAuthSession}>
                    <button type='submit'>Logout</button>
                </form>
            </header>
            {children}
        </body>
    </html>
  );
}