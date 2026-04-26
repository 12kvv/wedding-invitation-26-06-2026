// Personalization script - handles guest name(s) from URL parameter
function personalizeGreeting() {
  // Get URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const guestNames = urlParams.get('name');
  
  // If no name parameter, use default text
  if (!guestNames) {
    return;
  }
  
  // Get the hero text element
  const heroText = document.getElementById('heroText');
  
  if (heroText) {
    // Check if there are multiple names (contains "и" or comma)
    const isMultiple = guestNames.includes(' и ') || guestNames.includes(',');
    
    let personalizedText;
    
    if (isMultiple) {
      // Multiple guests - use plural greeting
      personalizedText = `Дорогие ${guestNames}!<br><br>Мы будем счастливы разделить с вами одно из самых важных событий в нашей жизни — день нашей свадьбы.`;
    } else {
      // Single guest - use singular greeting with gender detection
      const genderEnding = getGenderEnding(guestNames);
      personalizedText = `Дорог${genderEnding}${guestNames}!<br><br>Мы будем счастливы разделить с вами одно из самых важных событий в нашей жизни — день нашей свадьбы.`;
    }
    
    // Replace the text
    heroText.innerHTML = personalizedText;
  }
}

// Helper function to determine gender-appropriate endings in Russian
// This is a simple heuristic - can be improved with a more comprehensive list
function getGenderEnding(name) {
  // Common female name endings in Russian
  const femaleEndings = ['а', 'я', 'ия'];
  const lastChar = name.toLowerCase().slice(-1);
  const lastTwoChars = name.toLowerCase().slice(-2);
  
  // Check if name ends with common female endings
  if (femaleEndings.includes(lastChar) || femaleEndings.includes(lastTwoChars)) {
    return 'ая ';
  }
  
  // Default to male ending
  return 'ой ';
}

// Run personalization when page loads
document.addEventListener('DOMContentLoaded', personalizeGreeting);
