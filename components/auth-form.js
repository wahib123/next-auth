'use client';

import { loginAction, signUpAction } from '@/actions/auth-actions';
import Link from 'next/link';
import { useFormState } from 'react-dom';

export default function AuthForm({ mode }) {

  const [state, formAction] = useFormState(mode === 'login' ? loginAction : signUpAction, {})

  console.log('Form state:', state);

  return (
    <form id="auth-form" action={formAction}>
      <div>
        <img src="/images/auth-icon.jpg" alt="A lock icon" />
      </div>
      <p>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
        {state?.error?.email && <span id='form-errors'>{state?.error?.email}</span>}
      </p>
      <p>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
        
      </p>

{state?.error?.auth && <span id='form-errors'>{state?.error?.auth}</span>}

      <p>
        <button type="submit">
          {mode === 'login' ? 'Login' : 'Create Account'}
        </button>
      </p>
      <p>
        {mode === 'signup' && <Link href="/?mode=login">Login with existing account.</Link>}
        {mode === 'login' && <Link href="/?mode=signup">Create a new account.</Link>}
      </p>
    </form>
  );
}
