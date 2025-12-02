'use server';

import { Lucia } from 'lucia';
import { BetterSqlite3Adapter } from '@lucia-auth/adapter-sqlite';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import db from './db.js';

export const addUser = async ({email, password}) => {
    const insert = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)');
    const result = insert.run(email, password);
    return result?.lastInsertRowid
}

export const getUserByEmail = async (email) => {
    const select = db.prepare('SELECT * FROM users WHERE email = ?');
    const user = select.get(email);
    return user;
}

const adapter =  new BetterSqlite3Adapter(db, {
    user: 'users',
    session: 'sessions'
});

const lucia = new Lucia(adapter, {
    sessionCookie:{
        expires: false,
        attributes: {
            secure: process.env.NODE_ENV === 'production',
        }
    }
})

export const createAuthSession = async (userId) => {
    const session = await lucia.createSession(userId);
    const sessionCookie = lucia.createSessionCookie(session?.id);
    cookies().set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
}

export const verifyAuth = async () => {
    const sessionCookie = cookies().get(lucia.sessionCookieName);
    if (!sessionCookie) {
        return {
            user: null,
            session: null
        };
    }
    const result = await lucia.validateSession(sessionCookie.value);
    try {
        if(result?.session && result?.session?.fresh) {
            const sessionCookie = lucia.createSessionCookie(result.session.id);
            cookies().set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
        }
        if(!result?.session) {
            const sessionCookie = lucia.createBlankSessionCookie();
            cookies().set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
        }
    } catch {}
    return result
}

export const destroyAuthSession = async () => {
    const sessionCookie = cookies().get(lucia.sessionCookieName);
    if (sessionCookie) {
        await lucia.invalidateSession(sessionCookie.value);
        const blankCookie = lucia.createBlankSessionCookie();
        cookies().set(blankCookie.name, blankCookie.value, blankCookie.attributes);
    }
    redirect('/');
}

