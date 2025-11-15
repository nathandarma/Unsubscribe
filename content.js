// content.js

// Function to create and inject the "Unsubscribe" button
function createUnsubscribeButton() {
  const toolbar = document.querySelector('.G-tF');

  if (toolbar && !document.getElementById('bulk-unsubscribe-button')) {
    const unsubscribeButton = document.createElement('div');
    unsubscribeButton.setAttribute('class', 'G-Ni J-J5-Ji');
    unsubscribeButton.setAttribute('id', 'bulk-unsubscribe-button');
    unsubscribeButton.innerHTML = `
      <div aria-label="Unsubscribe" class="T-I J-J5-Ji T-I-ax7 L3" role="button" tabindex="0" data-tooltip="Unsubscribe">
        <div class="asa">
          <div class="ar6 T-I-J3 J-J5-Ji"></div>
        </div>
        <span class="button-text">Unsubscribe</span>
      </div>
    `;

    // Style the button
    unsubscribeButton.style.cssText = 'margin-left: 10px; cursor: pointer;';

    toolbar.appendChild(unsubscribeButton);

    // Add event listener to the button
    unsubscribeButton.addEventListener('click', handleUnsubscribeClick);

    // Disable the button initially
    setButtonState(false);

    // Return the button element
    return unsubscribeButton;
  }
  return null;
}

// Function to set the button's enabled/disabled state
function setButtonState(enabled) {
  const button = document.getElementById('bulk-unsubscribe-button');
  if (button) {
    if (enabled) {
      button.classList.remove('T-I-disabled');
      button.setAttribute('aria-disabled', 'false');
    } else {
      button.classList.add('T-I-disabled');
      button.setAttribute('aria-disabled', 'true');
    }
  }
}

// Function to handle the unsubscribe button click
function handleUnsubscribeClick() {
  const selectedEmails = getSelectedEmails();
  if (selectedEmails.length > 0) {
    // Update button text and disable it
    const buttonText = document.querySelector('#bulk-unsubscribe-button .button-text');
    if (buttonText) {
      buttonText.textContent = 'Working...';
    }
    setButtonState(false);

    chrome.runtime.sendMessage({
      action: 'bulkUnsubscribe',
      emailIds: selectedEmails
    });
  }
}

// Listen for a message from the background script to re-enable the button
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'unsubscribeComplete') {
    const buttonText = document.querySelector('#bulk-unsubscribe-button .button-text');
    if (buttonText) {
      buttonText.textContent = 'Unsubscribe';
    }
    // The button state will be updated by the selection observer
    updateButtonStatus();
  }
});

// Function to get the IDs of selected emails
function getSelectedEmails() {
    const selectedRows = document.querySelectorAll('tr.zA.yO');
    const emailIds = new Set(); // Use a Set to avoid duplicate message IDs
    selectedRows.forEach(row => {
        const messageId = row.getAttribute('data-legacy-message-id');
        if (messageId) {
            emailIds.add(messageId);
        }
    });
    return Array.from(emailIds);
}

// Function to check for selected emails and update button state
function updateButtonStatus() {
  const selectedEmails = document.querySelectorAll('tr.zA.yO');
  setButtonState(selectedEmails.length > 0);
}

// Use a MutationObserver to detect when the toolbar is added to the DOM
const observer = new MutationObserver((mutations, obs) => {
  const toolbar = document.querySelector('.G-tF');
  if (toolbar) {
    createUnsubscribeButton();
    // Start observing the email list for selection changes
    const emailList = document.querySelector('.UI');
    if (emailList) {
      const selectionObserver = new MutationObserver(updateButtonStatus);
      selectionObserver.observe(emailList, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    }
    obs.disconnect(); // Stop observing once the toolbar is found
  }
});

// Start observing the document body for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});
