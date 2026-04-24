// script.js — Client-side JavaScript

// Wait for the page to fully load before running
document.addEventListener('DOMContentLoaded', () => {

  // --- Button interaction ---
  const btn     = document.getElementById('greet-btn');
  const message = document.getElementById('message');

  // Only wire up the button if it exists on this page
  if (btn && message) {
    const greetings = [
      '👋 Hey there, welcome!',
      '🎉 You clicked it again!',
      '🚀 Node.js + Express is awesome.',
      '💡 Try editing script.js to change this!',
      '🌟 You\'re on a roll — keep clicking!',
    ];

    let clickCount = 0;

    btn.addEventListener('click', () => {
      // Cycle through greetings
      message.textContent = greetings[clickCount % greetings.length];
      clickCount++;

      // Log to the browser console (open DevTools → Console to see this)
      console.log(`Button clicked ${clickCount} time(s)`);
    });
  }

  // --- Log page load info ---
  console.log(`📄 Page loaded: ${document.title}`);
  console.log(`🕒 Time: ${new Date().toLocaleTimeString()}`);
});
