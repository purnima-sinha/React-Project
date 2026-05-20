import { PublicClientApplication } from "@azure/msal-browser";

const msalConfig = {
    auth: {
        clientId: "YOUR_CLIENT_ID",
        authority: "https://login.microsoftonline.com/YOUR_TENANT_ID",
        // redirectUri: "http://localhost:3000", // Ensure it's registered in Azure
    },
    cache: {
        cacheLocation: "sessionStorage", // Secure storage (clears on tab close)
        storeAuthStateInCookie: false, // Prevents cookie issues
    }
};

export const msalInstance = new PublicClientApplication(msalConfig);
