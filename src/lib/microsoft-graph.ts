import { Client } from '@microsoft/microsoft-graph-client';
import { PublicClientApplication, InteractionRequiredAuthError } from '@azure/msal-browser';

// MSAL configuration
const msalConfig = {
  auth: {
    clientId: process.env.NEXT_PUBLIC_MICROSOFT_CLIENT_ID || '',
    authority: `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_MICROSOFT_TENANT_ID || 'common'}`,
    redirectUri: process.env.NEXT_PUBLIC_MICROSOFT_REDIRECT_URI || 'http://localhost:3000',
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

// Scopes for OneDrive access
const loginRequest = {
  scopes: ['User.Read', 'Files.ReadWrite', 'Files.ReadWrite.All'],
};

// Initialize MSAL
let msalInstance: PublicClientApplication | null = null;

export const getMsalInstance = () => {
  if (typeof window === 'undefined') return null;
  
  if (!msalInstance) {
    msalInstance = new PublicClientApplication(msalConfig);
  }
  return msalInstance;
};

// Get access token
export const getAccessToken = async (): Promise<string> => {
  const instance = getMsalInstance();
  if (!instance) throw new Error('MSAL not initialized');

  await instance.initialize();
  
  const accounts = instance.getAllAccounts();
  if (accounts.length === 0) {
    throw new Error('No accounts found. Please login first.');
  }

  const request = {
    ...loginRequest,
    account: accounts[0],
  };

  try {
    const response = await instance.acquireTokenSilent(request);
    return response.accessToken;
  } catch (error) {
    if (error instanceof InteractionRequiredAuthError) {
      // Fallback to interactive login
      const response = await instance.acquireTokenPopup(request);
      return response.accessToken;
    }
    throw error;
  }
};

// Login with Microsoft
export const loginMicrosoft = async () => {
  const instance = getMsalInstance();
  if (!instance) throw new Error('MSAL not initialized');

  await instance.initialize();
  
  try {
    const response = await instance.loginPopup(loginRequest);
    return response.account;
  } catch (error) {
    console.error('Microsoft login failed:', error);
    throw error;
  }
};

// Logout
export const logoutMicrosoft = async () => {
  const instance = getMsalInstance();
  if (!instance) return;

  await instance.initialize();
  
  const accounts = instance.getAllAccounts();
  if (accounts.length > 0) {
    await instance.logoutPopup({
      account: accounts[0],
    });
  }
};

// Get authenticated Graph client
export const getGraphClient = async (): Promise<Client> => {
  const accessToken = await getAccessToken();
  
  return Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    },
  });
};

// Check if user is logged in
export const isLoggedIn = (): boolean => {
  const instance = getMsalInstance();
  if (!instance) return false;
  
  const accounts = instance.getAllAccounts();
  return accounts.length > 0;
};

// Get current user info
export const getCurrentUser = async () => {
  const client = await getGraphClient();
  
  try {
    const user = await client.api('/me').get();
    return user;
  } catch (error) {
    console.error('Failed to get user info:', error);
    throw error;
  }
};
