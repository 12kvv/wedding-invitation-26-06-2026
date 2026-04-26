// Generate calendar for June 2026 with minimalist "Save the Date" style
function generateCalendar() {
  const year = 2026;
  const month = 5; // June (0-indexed)
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  const calendarGrid = document.getElementById('calendarGrid');
  calendarGrid.innerHTML = '';
  
  // Add empty cells for days before month starts
  // JavaScript's getDay returns 0-6 (Sun-Sat), but we need Mon-Sun
  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;
  
  for (let i = 0; i < adjustedFirstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day';
    calendarGrid.appendChild(emptyDay);
  }
  
  // Add days of month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day current-month';
    dayElement.textContent = day;
    
    // Highlight wedding dates (26 and 27)
    if (day === 26 || day === 27) {
      dayElement.classList.add('highlighted');
      if (day === 26) {
        dayElement.classList.add('day-26');
      } else if (day === 27) {
        dayElement.classList.add('day-27');
      }
    }
    
    calendarGrid.appendChild(dayElement);
  }
}

// Generate calendar when page loads
document.addEventListener('DOMContentLoaded', generateCalendar);
