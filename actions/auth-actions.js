'use server';

import { addUser, createAuthSession, getUserByEmail } from "@/lib/auth";
import { hashUserPassword, verifyPassword } from "@/lib/hash";
import { redirect } from "next/navigation";

export const signUpAction = async (prevData, formData) => {
    const error = {}
    const email = formData.get('email');
    console.log('Email:',typeof email);
    const password = formData.get('password');
    if (!email || !email?.includes('@') ) {
        error.email = 'Invalid email address';
    }

    if ( !password || password.trim().length < 6) {
        error.password = 'Password must be at least 6 characters long';
    }

    if(Object.keys(error).length > 0) {
        return {error};
    }

    try {
        const id = await addUser({email, password: hashUserPassword(password)});
        await createAuthSession(id);
    } catch (err) {
        if (err.code !== 'SQLITE_CONSTRAINT_UNIQUE') {
           return {
            error : { email: 'User with this email already exists'}
           }
        }
        return err
    }

    redirect('/training');
    
}

export const loginAction = async (prevData, formData) => {

    const email = formData.get('email');
    const password = formData.get('password');

    const existingUser = await getUserByEmail(email);
    if (!existingUser) {
        return { error: {
            auth: 'No user found with this email'
        } };
    }
    const isValidPassword = verifyPassword(existingUser.password, password);
    if (!isValidPassword) {
        return { error: {
            auth: 'Incorrect password'
        } };
    }
    await createAuthSession(existingUser.id);
    redirect('/training');
}
