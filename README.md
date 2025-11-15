# Gmail Bulk Unsubscriber Extension

This browser extension adds a "Bulk Unsubscribe" button to the Gmail interface, allowing you to unsubscribe from multiple mailing lists at once. It is compatible with Chrome, Firefox, Safari, and other Chromium-based browsers.

## Installation for End-Users

The extension is designed to be easy to install. Once it is published to the respective web stores, you will be able to install it with a single click.

*   **Chrome**: [Link to Chrome Web Store listing (once published)]
*   **Firefox**: [Link to Firefox Add-ons listing (once published)]
*   **Safari**: [Link to Mac App Store listing (once published)]

## For Developers: Running the Extension Locally

To run the extension locally, you will need to set up the authentication server.

### 1. Set Up the Authentication Server

The server is located in the `server` directory. It is a Node.js application that handles the Google OAuth2 authentication flow.

1.  **Navigate to the Server Directory**:
    ```bash
    cd server
    ```
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Configure the Server**: Follow the instructions in `server/README.md` to create your own Google OAuth 2.0 Client ID and configure the server.
4.  **Start the Server**:
    ```bash
    npm start
    ```

### 2. Load the Extension in Your Browser

#### For Chrome & Chromium Browsers

1.  Open your browser and navigate to `chrome://extensions`.
2.  Enable **"Developer mode"** using the toggle switch in the top-right corner.
3.  Click the **"Load unpacked"** button.
4.  Select the root directory of this project (the one containing the `manifest.json` file).
5.  The "Gmail Bulk Unsubscriber" extension should now appear in your list of extensions.

#### For Firefox

1.  Open Firefox and navigate to `about:debugging`.
2.  Click on the **"This Firefox"** tab.
3.  Click the **"Load Temporary Add-on..."** button.
4.  Select the `manifest.json` file from the extension's directory.
5.  The extension will be loaded temporarily and will be removed when you restart Firefox.

#### For Safari

1.  **Install Xcode**: You will need Xcode, which is available from the Mac App Store.
2.  **Convert the Extension**: Use the `xcrun` command-line tool to convert the web extension into a Safari app extension project:
    ```bash
    xcrun safari-web-extension-converter /path/to/your/extension
    ```
3.  **Build and Run**: Open the generated Xcode project, build it, and run it. This will install the extension in Safari. You may need to enable it in Safari's preferences.

## Deployment

To learn how to package and deploy the extension to the various web stores, please refer to the deployment instructions in the original `README.md` file.
