# Authentication Server for Gmail Bulk Unsubscriber

This server handles the Google OAuth2 authentication flow for the Gmail Bulk Unsubscriber extension. It securely stores the `client_id` and `client_secret`, so the end-user doesn't have to configure anything.

## 1. Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

## 2. Configuration

1.  **Create a Google Cloud Project**: If you haven't already, create a project in the [Google Cloud Console](https://console.cloud.google.com/).

2.  **Create an OAuth 2.0 Client ID**:
    *   Go to the "APIs & Services" > "Credentials" page.
    *   Click "Create Credentials" > "OAuth client ID".
    *   Select "Web application" as the application type.
    *   Under "Authorized redirect URIs", you will need to add the redirect URI for your extension. This will be in the format: `https://<YOUR_EXTENSION_ID>.chromiumapp.org/`. You can find your extension's ID in the `chrome://extensions` page after you've loaded it.
    *   Click "Create".

3.  **Set Environment Variables**: In the `server.js` file, replace the placeholder values for `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `REDIRECT_URI` with the credentials you just created.

## 3. Running the Server

1.  **Start the Server**:
    ```bash
    npm start
    ```
2.  The server will be running at `http://localhost:3000`. You will need to configure the extension to point to this address for authentication.
