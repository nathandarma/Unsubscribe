# Gmail Bulk Unsubscriber Extension

This browser extension adds a "Bulk Unsubscribe" button to the Gmail interface, allowing you to unsubscribe from multiple mailing lists at once. It is compatible with Chrome, Firefox, Safari, and other Chromium-based browsers.

## 1. Prerequisites: Obtaining an OAuth 2.0 Client ID

Before you can use this extension, you must configure it with your own Google OAuth 2.0 Client ID. This is required for the extension to securely access the Gmail API on your behalf.

1.  **Follow the Official Guide**: Google provides a detailed guide on how to create a Client ID for Chrome extensions. Follow the steps outlined here:
    [**Chrome Extensions OAuth Tutorial**](https://developer.chrome.com/docs/extensions/mv3/tut_oauth/)

2.  **Get the Client ID**: Once you have completed the steps, you will have a **Client ID**. It will look something like this:
    `1234567890-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com`

3.  **Update the Manifest**: Open the `manifest.json` file in this project and replace the placeholder value for `client_id` with the ID you just created:

    ```json
    "oauth2": {
      "client_id": "YOUR_CLIENT_ID.apps.googleusercontent.com", // <-- REPLACE THIS
      "scopes": [
        "https://www.googleapis.com/auth/gmail.readonly",
        "https://www.googleapis.com/auth/gmail.send"
      ]
    }
    ```

## 2. Installation for Local Development

After configuring your Client ID, you can load the extension in your browser for testing.

### For Chrome & Chromium Browsers

1.  Open your browser and navigate to `chrome://extensions`.
2.  Enable **"Developer mode"** using the toggle switch in the top-right corner.
3.  Click the **"Load unpacked"** button.
4.  Select the directory where you have saved the extension's files.
5.  The "Gmail Bulk Unsubscriber" extension should now appear in your list of extensions.

### For Firefox

1.  Open Firefox and navigate to `about:debugging`.
2.  Click on the **"This Firefox"** tab.
3.  Click the **"Load Temporary Add-on..."** button.
4.  Select the `manifest.json` file from the extension's directory.
5.  The extension will be loaded temporarily and will be removed when you restart Firefox.

### For Safari

Safari extensions are packaged as part of a native macOS application.

1.  **Install Xcode**: You will need Xcode, which is available from the Mac App Store.
2.  **Convert the Extension**: Use the `xcrun` command-line tool to convert the web extension into a Safari app extension project:
    ```bash
    xcrun safari-web-extension-converter /path/to/your/extension
    ```
3.  **Build and Run**: Open the generated Xcode project, build it, and run it. This will install the extension in Safari. You may need to enable it in Safari's preferences.

## 3. Deployment: Publishing to Web Stores

To distribute the extension to a wider audience, you need to package it and submit it to the respective browser stores.

### Packaging the Extension

Create a `.zip` file containing all the extension's files (`manifest.json`, `background.js`, `content.js`, the `icons` directory, etc.).

### Chrome Web Store

1.  Go to the [Chrome Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard).
2.  Click **"Add new item"**.
3.  Upload the `.zip` file.
4.  Fill out the required store listing details (description, screenshots, etc.).
5.  Submit the extension for review.

### Firefox Add-ons

1.  Go to the [Mozilla Add-on Developer Hub](https://addons.mozilla.org/en-US/developers/).
2.  Click **"Submit a New Add-on"**.
3.  Upload the `.zip` file.
4.  Choose how you want to distribute the add-on (listed or unlisted).
5.  The add-on will be automatically reviewed, and you may need to provide additional information.

### Apple App Store (for Safari)

1.  You must be a member of the [Apple Developer Program](https://developer.apple.com/programs/enroll/).
2.  Using the Xcode project you created earlier, you need to archive the app.
3.  From the Xcode Organizer, you can upload the archive to App Store Connect.
4.  In App Store Connect, you will need to fill out all the necessary metadata for your app and the extension.
5.  Submit the app for review.
