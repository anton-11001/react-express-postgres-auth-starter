import axios, { endpoints } from 'src/utils/axios';

import { setSession } from './utils';
// ----------------------------------------------------------------------

export type SignInParams = {
  email: string;
  password: string;
};

export type SignUpParams = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
};

export type UpdateMeParams = {
  email?: string;
  firstName?: string;
  lastName?: string;
};

/** **************************************
 * Sign in
 *************************************** */
export const signInWithPassword = async ({ email, password }: SignInParams): Promise<void> => {
  try {
    const params = { email, password };

    const res = await axios.post(endpoints.auth.signIn, params);

    const { accessToken } = res.data;

    if (!accessToken) {
      throw new Error('Access token not found in response');
    }

    setSession(accessToken);
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
};

/** **************************************
 * Sign up
 *************************************** */
export const signUp = async ({
  email,
  firstName,
  lastName,
  password,
}: SignUpParams): Promise<void> => {
  const params = {
    email,
    firstName,
    lastName,
    password,
  };

  try {
    const res = await axios.post(endpoints.auth.signUp, params);

    const { accessToken } = res.data;

    if (!accessToken) {
      throw new Error('Access token not found in response');
    }

    setSession(accessToken);
  } catch (error) {
    console.error('Error during sign up:', error);
    throw error;
  }
};

/** **************************************
 * Update me
 *************************************** */
export const updateMe = async (params: UpdateMeParams): Promise<void> => {
  try {
    await axios.patch(endpoints.auth.updateMe, params);
  } catch (error) {
    console.error('Error during profile update:', error);
    throw error;
  }
};

/** **************************************
 * Delete me
 *************************************** */
export const deleteMe = async (): Promise<void> => {
  try {
    await axios.delete(endpoints.auth.deleteMe);
    await setSession(null);
  } catch (error) {
    console.error('Error during account deletion:', error);
    throw error;
  }
};

/** **************************************
 * Sign out
 *************************************** */
export const signOut = async (): Promise<void> => {
  try {
    await axios.post(endpoints.auth.logout);
  } catch (error) {
    console.error('Error during sign out:', error);
  } finally {
    setSession(null);
  }
};
