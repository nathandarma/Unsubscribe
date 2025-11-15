// server.js
const express = require('express');
const { google } = require('googleapis');
const url = require('url');

const app = express();
const port = 3000;

// IMPORTANT: Replace with your own credentials
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';
const GOOGLE_CLIENT_SECRET = 'YOUR_GOOGLE_CLIENT_SECRET';
const REDIRECT_URI = 'https://<YOUR_EXTENSION_ID>.chromiumapp.org/'; // The redirect URI for your extension

const oauth2Client = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  REDIRECT_URI
);

// Endpoint to start the OAuth flow
app.get('/auth', (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: [
      'https://www.googleapis.com/auth/gmail.readonly',
      'https://www.googleapis.com/auth/gmail.send'
    ],
    // The following prompt will be displayed to the user
    prompt: 'consent'
  });
  res.redirect(authUrl);
});

// Endpoint to handle the OAuth2 callback
app.get('/oauth2callback', async (req, res) => {
  const { code } = req.query;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    // Important: The token is sent back to the extension via a redirect
    // The extension will capture this redirect and extract the token
    const redirectUrl = new url.URL(REDIRECT_URI);
    redirectUrl.searchParams.set('access_token', tokens.access_token);
    res.redirect(redirectUrl.toString());
  } catch (error) {
    res.status(500).send('Authentication failed');
    console.error('Error retrieving access token', error);
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
