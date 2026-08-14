// Student Attendance Calendar and Performance Trend Renderer
const AttendanceData = {
  // Calendar data for August 2026 (Starting Saturday Aug 1, 2026)
  // Day-of-week index: Sun=0, Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6
  // August 2026 starts on Saturday (index 6). Total 31 days.
  monthYearName: "August 2026",
  startOffset: 6, 
  daysInMonth: 31,
  
  students: [
    {
      // Emily Jenkins
      presentDays: [3, 5, 7, 10, 14, 17, 19, 21, 24, 26, 28, 31],
      absentDays: [12],
      upcomingDays: [18, 20, 25, 27],
      weeklyTrend: [95, 92, 94, 94, 95] // Past 5 weeks attendance rates
    },
    {
      // Leo Jenkins
      presentDays: [3, 4, 10, 11, 17, 18, 24, 25, 31],
      absentDays: [12, 19],
      upcomingDays: [22, 26, 28],
      weeklyTrend: [90, 85, 88, 88, 89]
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  // Render function
  function renderAttendance(studentIndex) {
    const calendarGrid = document.getElementById('attendanceCalendarGrid');
    if (!calendarGrid) return;

    const student = AttendanceData.students[studentIndex];
    if (!student) return;

    // Set stats
    const totalClasses = student.presentDays.length + student.absentDays.length;
    const presentRate = totalClasses > 0 ? Math.round((student.presentDays.length / totalClasses) * 100) : 100;
    
    const countPresentEl = document.getElementById('presentCountDisplay');
    const countAbsentEl = document.getElementById('absentCountDisplay');
    const countRateEl = document.getElementById('attendanceRateDisplay');
    const progressEl = document.getElementById('attendanceRateProgress');

    if (countPresentEl) countPresentEl.innerText = student.presentDays.length;
    if (countAbsentEl) countAbsentEl.innerText = student.absentDays.length;
    if (countRateEl) countRateEl.innerText = `${presentRate}%`;
    if (progressEl) {
      progressEl.style.width = `${presentRate}%`;
      if (presentRate >= 90) {
        progressEl.className = 'custom-progress-bar bg-highlight';
      } else {
        progressEl.className = 'custom-progress-bar bg-secondary';
      }
    }

    // Reset grid content
    calendarGrid.innerHTML = '';

    // Day labels
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    days.forEach(day => {
      const label = document.createElement('div');
      label.className = 'attendance-day-label';
      label.innerText = day;
      calendarGrid.appendChild(label);
    });

    // Muted days for offset
    for (let i = 0; i < AttendanceData.startOffset; i++) {
      const dateEl = document.createElement('div');
      dateEl.className = 'attendance-date muted';
      dateEl.innerText = (26 + i).toString(); // Prev month filler (July ends in 31 days, Fri=31, Wed-Thu helper)
      calendarGrid.appendChild(dateEl);
    }

    // Active month days
    for (let dayNum = 1; dayNum <= AttendanceData.daysInMonth; dayNum++) {
      const dateEl = document.createElement('div');
      dateEl.className = 'attendance-date';
      dateEl.innerText = dayNum.toString();

      if (student.presentDays.includes(dayNum)) {
        dateEl.classList.add('present');
        dateEl.setAttribute('title', 'Present');
      } else if (student.absentDays.includes(dayNum)) {
        dateEl.classList.add('absent');
        dateEl.setAttribute('title', 'Absent');
      } else if (student.upcomingDays.includes(dayNum)) {
        dateEl.style.borderColor = 'var(--primary)';
        dateEl.style.color = 'var(--primary)';
        dateEl.setAttribute('title', 'Upcoming Class');
      }

      calendarGrid.appendChild(dateEl);
    }

    // Render trend chart SVG
    renderTrendChart(student.weeklyTrend);
  }

  // Draw customized vector trend charts using HTML5 SVG elements (lightweight and responsive)
  function renderTrendChart(trendData) {
    const chartBox = document.getElementById('attendanceTrendChartBox');
    if (!chartBox) return;

    const width = 450;
    const height = 150;
    const padding = 30;
    const pointsCount = trendData.length;
    
    // Calculate coordinates
    const coords = [];
    const minVal = 70; // Map bottom to 70%
    const maxVal = 100; // Map top to 100%
    const valueRange = maxVal - minVal;

    for (let i = 0; i < pointsCount; i++) {
      const x = padding + (i * ((width - (padding * 2)) / (pointsCount - 1)));
      const val = trendData[i];
      const y = (height - padding) - (((val - minVal) / valueRange) * (height - (padding * 2)));
      coords.push({ x, y, val });
    }

    // SVG string construction
    let pathString = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      pathString += ` L ${coords[i].x} ${coords[i].y}`;
    }

    // Fill path string for area chart
    let fillPathString = `${pathString} L ${coords[coords.length - 1].x} ${height - padding} L ${coords[0].x} ${height - padding} Z`;

    const svgThemeColor = document.documentElement.getAttribute('data-theme') === 'dark' ? '#F472B6' : '#EC4899';
    const fillGradientColor = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(244, 114, 182, 0.15)' : 'rgba(236, 72, 153, 0.1)';

    let svgHtml = `
      <svg viewBox="0 0 ${width} ${height}" class="w-100 h-100" style="overflow: visible;">
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${svgThemeColor}" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="${svgThemeColor}" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <!-- Horizontal Grid lines -->
        <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="var(--border-color)" stroke-dasharray="4" />
        <line x1="${padding}" y1="${(height / 2)}" x2="${width - padding}" y2="${(height / 2)}" stroke="var(--border-color)" stroke-dasharray="4" />
        <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--border-color)" />
        
        <!-- Y Axis Labels -->
        <text x="${padding - 5}" y="${padding + 4}" fill="var(--text-secondary)" font-size="10" text-anchor="end">100%</text>
        <text x="${padding - 5}" y="${(height / 2) + 4}" fill="var(--text-secondary)" font-size="10" text-anchor="end">85%</text>
        <text x="${padding - 5}" y="${height - padding + 4}" fill="var(--text-secondary)" font-size="10" text-anchor="end">70%</text>
        
        <!-- Shaded Area under path -->
        <path d="${fillPathString}" fill="url(#chartGradient)" />

        <!-- Line Path -->
        <path d="${pathString}" fill="none" stroke="${svgThemeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Data points -->
    `;

    coords.forEach((c, idx) => {
      svgHtml += `
        <circle cx="${c.x}" cy="${c.y}" r="5" fill="${svgThemeColor}" stroke="var(--card-surface)" stroke-width="2" />
        <text x="${c.x}" y="${c.y - 10}" fill="var(--text-primary)" font-size="10" font-weight="bold" text-anchor="middle">${c.val}%</text>
        <text x="${c.x}" y="${height - padding + 15}" fill="var(--text-secondary)" font-size="9" text-anchor="middle">Wk ${idx + 1}</text>
      `;
    });

    svgHtml += `</svg>`;
    chartBox.innerHTML = svgHtml;
  }

  // Bind to student select triggers
  const selector = document.getElementById('studentSelector');
  if (selector) {
    renderAttendance(0); // Init first student
  }

  window.addEventListener('studentchanged', (e) => {
    renderAttendance(e.detail.studentIndex);
  });

  window.addEventListener('themechanged', () => {
    const activeIdx = selector ? parseInt(selector.value) || 0 : 0;
    renderAttendance(activeIdx);
  });
});
