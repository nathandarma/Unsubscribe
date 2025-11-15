// background.js

// Add a listener for messages from the content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'bulkUnsubscribe') {
    handleBulkUnsubscribe(request.emailIds);
  }
  return true; // Indicates that the response is sent asynchronously
});

// Main function to handle the bulk unsubscribe process
async function handleBulkUnsubscribe(emailIds) {
  try {
    const token = await getAuthToken();
    let unsubscribeAttempts = 0;

    for (const emailId of emailIds) {
      const unsubscribeLink = await findUnsubscribeLink(emailId, token);
      if (unsubscribeLink) {
        await processUnsubscribeLink(unsubscribeLink, token);
        unsubscribeAttempts++;
      }
    }

    // Notify the user of the result
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Bulk Unsubscribe Finished',
      message: `Attempted to unsubscribe from ${unsubscribeAttempts} of ${emailIds.length} selected emails.`
    });
  } catch (error) {
    console.error('Error during bulk unsubscribe:', error);
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Bulk Unsubscribe Failed',
      message: 'An error occurred. See the extension console for details.'
    });
  } finally {
    // Send a message to the content script to re-enable the button
    const tabs = await chrome.tabs.query({active: true, currentWindow: true});
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'unsubscribeComplete' });
    }
  }
}

// Function to get the OAuth2 token using the server-based flow
function getAuthToken() {
  const authUrl = `http://localhost:3000/auth`;

  return new Promise((resolve, reject) => {
    chrome.identity.launchWebAuthFlow(
      {
        url: authUrl,
        interactive: true,
      },
      (redirectUrl) => {
        if (chrome.runtime.lastError || !redirectUrl) {
          return reject(chrome.runtime.lastError);
        }

        const url = new URL(redirectUrl);
        const accessToken = url.searchParams.get('access_token');

        if (accessToken) {
          resolve(accessToken);
        } else {
          reject(new Error('Authentication failed: No access token found.'));
        }
      }
    );
  });
}

// Function to find the unsubscribe link for a single email
async function findUnsubscribeLink(emailId, token) {
  const response = await fetch(`https://www.googleapis.com/gmail/v1/users/me/messages/${emailId}?format=full`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const message = await response.json();

  // 1. Check for List-Unsubscribe header
  const listUnsubscribeHeader = message.payload.headers.find(h => h.name === 'List-Unsubscribe');
  if (listUnsubscribeHeader) {
    // Extract the first URL from the header (it can contain multiple)
    const match = listUnsubscribeHeader.value.match(/<(https|mailto):[^>]+>/);
    if (match) {
      return match[0].slice(1, -1); // Remove the angle brackets
    }
  }

  // 2. Fallback: Search the email body for unsubscribe links
  let bodyData = '';
  if (message.payload.body.data) {
    bodyData = atob(message.payload.body.data.replace(/-/g, '+').replace(/_/g, '/'));
  } else if (message.payload.parts) {
    const htmlPart = message.payload.parts.find(p => p.mimeType === 'text/html');
    if (htmlPart && htmlPart.body.data) {
      bodyData = atob(htmlPart.body.data.replace(/-/g, '+').replace(/_/g, '/'));
    }
  }

  if (bodyData) {
    const doc = new DOMParser().parseFromString(bodyData, 'text/html');
    const links = doc.querySelectorAll('a');
    for (const link of links) {
      const linkText = link.textContent.toLowerCase();
      const linkHref = link.href;
      if (linkHref && (linkText.includes('unsubscribe') || linkText.includes('opt-out') || linkText.includes('manage preferences'))) {
        return linkHref;
      }
    }
  }

  return null;
}

// Function to process the unsubscribe link
async function processUnsubscribeLink(link, token) {
  if (link.startsWith('https://') || link.startsWith('http://')) {
    // For HTTPS links, simply fetch the URL
    try {
      await fetch(link);
    } catch (error) {
      console.warn(`Could not fetch unsubscribe link: ${link}`, error);
    }
  } else if (link.startsWith('mailto:')) {
    // For mailto links, send an email using the Gmail API
    const mailtoParts = link.match(/mailto:([^?]+)\??(.*)/);
    if (!mailtoParts) return;

    const to = mailtoParts[1];
    const params = new URLSearchParams(mailtoParts[2]);
    const subject = params.get('subject') || 'Unsubscribe';
    const body = params.get('body') || 'Please unsubscribe me from this mailing list.';

    const email = [
      `To: ${to}`,
      `Subject: ${subject}`,
      '',
      body
    ].join('\r\n');

    try {
      await fetch('https://www.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          raw: btoa(email).replace(/\+/g, '-').replace(/\//g, '_')
        })
      });
    } catch (error) {
      console.warn(`Could not send unsubscribe email to: ${to}`, error);
    }
  }
}
