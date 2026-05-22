/**
 * Shared chatbox UI for pages that include .chatbox-wrapper
 */
(function () {
  const textarea = document.querySelector('.chatbox-message-input');
  const chatboxForm = document.querySelector('.chatbox-message-form');
  const chatboxToggle = document.querySelector('.chatbox-toggle');
  const chatboxMessage = document.querySelector('.chatbox-message-wrapper');
  const dropdownToggle = document.querySelector('.chatbox-message-dropdown-toggle');
  const dropdownMenu = document.querySelector('.chatbox-message-dropdown-menu');
  const messageContent = document.querySelector('.chatbox-message-content');

  if (!chatboxToggle || !chatboxMessage) return;

  const replies = [
    {
      keys: ['brand', 'utopian', 'pegasus', 'what is'],
      text: 'Utopian Pegasus is a luxury automotive brand inspired by the mythical Pegasus — blending elegance, innovation, and performance.',
    },
    {
      keys: ['shop', 'buy', 'purchase', 'price'],
      text: 'Browse our Shop page for featured models, specs, and pricing. Use the contact form for purchase inquiries.',
    },
    {
      keys: ['contact', 'email', 'phone', 'support'],
      text: 'Reach us via the Contact page or Help Center. We typically respond within one business day.',
    },
    {
      keys: ['team', 'company', 'about'],
      text: 'Visit our Company page to meet the team and learn about our mission and vision.',
    },
  ];

  function getReply(message) {
    const lower = message.toLowerCase();
    const match = replies.find((entry) =>
      entry.keys.some((key) => lower.includes(key))
    );
    return (
      match?.text ||
      'Thanks for your message! For detailed help, visit our FAQ or Contact pages.'
    );
  }

  function currentTime() {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function appendMessage(type, text) {
    if (!messageContent) return;

    const welcome = messageContent.querySelector('.chatbox-message-no-message');
    if (welcome) welcome.remove();

    const item = document.createElement('div');
    item.className = `chatbox-message-item ${type}`;
    item.innerHTML = `
      <span class="chatbox-message-item-text">${text}</span>
      <span class="chatbox-message-item-time">${currentTime()}</span>
    `;
    messageContent.appendChild(item);
    messageContent.scrollTop = messageContent.scrollHeight;
  }

  if (textarea && chatboxForm) {
    textarea.addEventListener('input', function () {
      const line = textarea.value.split('\n').length;
      if (textarea.rows < 6 || line < 6) textarea.rows = line;
      chatboxForm.style.alignItems = textarea.rows > 1 ? 'flex-end' : 'center';
    });

    chatboxForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const text = textarea.value.trim();
      if (!text) return;

      appendMessage('sent', text);
      textarea.value = '';
      textarea.rows = 1;
      chatboxForm.style.alignItems = 'center';

      setTimeout(() => appendMessage('received', getReply(text)), 500);
    });
  }

  chatboxToggle.addEventListener('click', function () {
    chatboxMessage.classList.toggle('show');
  });

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      dropdownMenu.classList.toggle('show');
    });

    document.addEventListener('click', function (e) {
      if (
        !e.target.matches(
          '.chatbox-message-dropdown, .chatbox-message-dropdown *'
        )
      ) {
        dropdownMenu.classList.remove('show');
      }
    });
  }
})();
