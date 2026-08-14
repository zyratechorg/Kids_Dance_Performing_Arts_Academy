// Parent Dashboard and Student Portal Logic
const DashboardData = {
  parentName: "Sarah Jenkins",
  email: "sarah.jenkins@example.com",
  phone: "+1 (555) 019-2834",
  referralCode: "JENKINSSTAGE10",
  referralsCount: 2,
  referralReward: 50,
  
  students: [
    {
      id: "student-1",
      name: "Emily Jenkins",
      age: 8,
      photo: "assets/images/students/student-1.jpg",
      enrolledPrograms: [
        { name: "Classical Ballet (Pre-Primary)", level: "Beginner", duration: "45 mins", freq: "2x/week", fee: 95, instructor: "Miss Clara Vance" },
        { name: "Intro to Piano", level: "Beginner", duration: "30 mins", freq: "1x/week", fee: 80, instructor: "Mr. Julian Brooks" }
      ],
      attendanceRate: 94,
      achievements: [
        { title: "Perfect Posture Badge", date: "June 2026", desc: "Maintained flawless alignment across 5 consecutive classes." },
        { title: "First Recital Ribbon", date: "May 2026", desc: "Performed a solo piece in the Spring Stage Showcase." }
      ],
      certificates: [
        { name: "Ballet Foundational Level 1", issueDate: "April 15, 2026", authority: "National Ballet Board" }
      ],
      skills: [
        { name: "Rhythm & Musicality", percentage: 85 },
        { name: "Balance & Flexibility", percentage: 90 },
        { name: "Choreography Recall", percentage: 78 }
      ],
      performances: [
        { title: "Nutcracker Suite Winter Recital", date: "Dec 15, 2025", role: "Toy Soldier", venue: "Grand Center Stage" },
        { title: "Spring Show Ballet Solo", date: "May 2, 2026", role: "Fluttering Butterfly", venue: "Academy Theater" }
      ]
    },
    {
      id: "student-2",
      name: "Leo Jenkins",
      age: 11,
      photo: "assets/images/students/student-2.jpg",
      enrolledPrograms: [
        { name: "Hip-Hop Street Beats", level: "Intermediate", duration: "60 mins", freq: "2x/week", fee: 110, instructor: "Mr. Marcus Cole" },
        { name: "Drama & Improvisation", level: "Intermediate", duration: "60 mins", freq: "1x/week", fee: 85, instructor: "Miss Helena Croft" }
      ],
      attendanceRate: 88,
      achievements: [
        { title: "Improv Master Badge", date: "July 2026", desc: "Awarded for exceptional quick-thinking during theater games." },
        { title: "Team Harmony Award", date: "March 2026", desc: "Cooperated outstandingly in group choreography." }
      ],
      certificates: [
        { name: "Stage Presence Level 2 Certificate", issueDate: "Jan 10, 2026", authority: "Academy Arts Board" }
      ],
      skills: [
        { name: "Stage Presence & Focus", percentage: 95 },
        { name: "Rhythm & Grooving", percentage: 82 },
        { name: "Character Impersonation", percentage: 89 }
      ],
      performances: [
        { title: "Hip-Hop Street Battles 2026", date: "Feb 22, 2026", role: "Crew Lead Dancer", venue: "Downtown Arena" },
        { title: "Macbeth Junior Adaptation", date: "June 14, 2026", role: "Banquo", venue: "Academy Blackbox Theater" }
      ]
    }
  ],

  billing: {
    outstandingBalance: 175.00,
    dueDate: "August 25, 2026",
    history: [
      { invoiceId: "INV-2026-008", date: "Aug 01, 2026", desc: "Monthly Class Tuition - Emily & Leo (with 10% Sibling Discount)", amount: 175.00, status: "Pending" },
      { invoiceId: "INV-2026-007", date: "Jul 01, 2026", desc: "Monthly Class Tuition - Emily & Leo (with 10% Sibling Discount)", amount: 175.00, status: "Paid" },
      { invoiceId: "INV-2026-006", date: "Jun 01, 2026", desc: "Monthly Class Tuition + Stage Costume Fees", amount: 245.00, status: "Paid" }
    ]
  },

  announcements: [
    { title: "Winter Showcase Registration Open", date: "Aug 12, 2026", content: "Sign up is now open for our annual 'Winter Stage Spectacular' in December. Costumes sizing forms are due in the Parent Portal by Sept 10." },
    { title: "Labor Day Academy Closure", date: "Aug 08, 2026", content: "Please note there will be no classes scheduled on Monday, September 7th in observance of Labor Day. Makeup sessions can be scheduled." }
  ]
};

// Global Parent Dashboard Controller
document.addEventListener('DOMContentLoaded', () => {
  // Check if we are actually on a dashboard page
  const dashboardRoot = document.getElementById('parentDashboardRoot');
  if (!dashboardRoot) return;

  let activeStudentIndex = 0;

  // Initialize display
  const initDashboard = () => {
    renderStudentProfile();
    renderBillingOverview();
    renderAnnouncements();
    updateReferralSystem();
  };

  // Switch student
  const studentSelector = document.getElementById('studentSelector');
  if (studentSelector) {
    // Fill selector
    studentSelector.innerHTML = DashboardData.students.map((st, index) => 
      `<option value="${index}">${st.name} (Age ${st.age})</option>`
    ).join('');

    studentSelector.addEventListener('change', (e) => {
      activeStudentIndex = parseInt(e.target.value);
      renderStudentProfile();
      // Dispatch event to update attendance charts
      window.dispatchEvent(new CustomEvent('studentchanged', { detail: { studentIndex: activeStudentIndex } }));
    });
  }

  // Render Student Profile Section
  const renderStudentProfile = () => {
    const student = DashboardData.students[activeStudentIndex];
    if (!student) return;

    // Student Header Card
    const headerEl = document.getElementById('studentHeaderCard');
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="row align-items-center g-4">
          <div class="col-md-3 text-center">
            <img src="${student.photo}" alt="${student.name}" class="rounded-circle border border-4 border-primary img-fluid shadow-sm" style="width: 130px; height: 130px; object-fit: cover;">
          </div>
          <div class="col-md-9 text-md-start text-center">
            <span class="badge bg-secondary mb-2">Student Profile</span>
            <h3 class="mb-1">${student.name}</h3>
            <p class="mb-3">Age ${student.age} &bull; Enrolled in ${student.enrolledPrograms.length} Classes</p>
            <div class="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
              <span class="attendance-badge glass-panel px-3 py-2 text-primary font-weight-bold" style="font-family: var(--font-child)">
                <i class="bi bi-calendar2-check-fill me-1"></i> Attendance: ${student.attendanceRate}%
              </span>
              <span class="certificates-badge glass-panel px-3 py-2 text-secondary font-weight-bold" style="font-family: var(--font-child)">
                <i class="bi bi-award-fill me-1"></i> ${student.certificates.length} Certs
              </span>
            </div>
          </div>
        </div>
      `;
    }

    // Classes List
    const classesEl = document.getElementById('studentClassesList');
    if (classesEl) {
      classesEl.innerHTML = student.enrolledPrograms.map(pr => `
        <div class="card p-3 mb-3 border-0 bg-light shadow-sm">
          <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
            <div>
              <h5 class="mb-1 text-primary" style="font-family: var(--font-child)">${pr.name}</h5>
              <p class="mb-1 text-muted text-sm"><i class="bi bi-clock me-1"></i> ${pr.duration} &bull; ${pr.freq} &bull; ${pr.level}</p>
              <p class="mb-0 text-dark font-weight-bold"><i class="bi bi-person-fill-check me-1"></i> Instructor: <strong>${pr.instructor}</strong></p>
            </div>
            <div>
              <span class="badge bg-dark px-3 py-2">$${pr.fee}/mo</span>
            </div>
          </div>
        </div>
      `).join('');
    }

    // Skill meters
    const skillsEl = document.getElementById('studentSkillMeters');
    if (skillsEl) {
      skillsEl.innerHTML = student.skills.map(sk => `
        <div class="mb-3">
          <div class="d-flex justify-content-between mb-1">
            <span class="font-weight-bold text-sm text-dark">${sk.name}</span>
            <span class="text-secondary font-weight-bold text-sm">${sk.percentage}%</span>
          </div>
          <div class="custom-progress">
            <div class="custom-progress-bar bg-secondary" style="width: ${sk.percentage}%"></div>
          </div>
        </div>
      `).join('');
    }

    // Badges & Achievements
    const achievementsEl = document.getElementById('studentAchievements');
    if (achievementsEl) {
      achievementsEl.innerHTML = student.achievements.map(ac => `
        <div class="d-flex gap-3 mb-3 pb-3 border-bottom align-items-start">
          <div class="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center" style="width: 44px; height: 44px; flex-shrink: 0;">
            <i class="bi bi-trophy-fill fs-5"></i>
          </div>
          <div>
            <h6 class="mb-1 text-dark">${ac.title} <small class="text-muted ms-2">${ac.date}</small></h6>
            <p class="mb-0 text-sm">${ac.desc}</p>
          </div>
        </div>
      `).join('');
    }

    // Certificates list
    const certificatesEl = document.getElementById('studentCertificates');
    if (certificatesEl) {
      if (student.certificates.length === 0) {
        certificatesEl.innerHTML = `<p class="text-muted text-center py-3">No certificates awarded yet.</p>`;
      } else {
        certificatesEl.innerHTML = student.certificates.map(crt => `
          <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3 mb-2 shadow-sm">
            <div class="d-flex align-items-center gap-3">
              <div class="text-primary"><i class="bi bi-patch-check-fill fs-2"></i></div>
              <div>
                <h6 class="mb-0 text-dark">${crt.name}</h6>
                <small class="text-muted">Issued: ${crt.issueDate} &bull; ${crt.authority}</small>
              </div>
            </div>
            <a href="#" class="btn btn-sm btn-custom-outline py-1 px-3"><i class="bi bi-download"></i> PDF</a>
          </div>
        `).join('');
      }
    }

    // Performance History Timeline
    const historyEl = document.getElementById('studentPerformanceHistory');
    if (historyEl) {
      historyEl.innerHTML = student.performances.map(pf => `
        <div class="border-start border-2 border-secondary ps-4 pb-4 position-relative">
          <div class="position-absolute bg-secondary" style="width: 12px; height: 12px; border-radius: 50%; left: -7px; top: 6px;"></div>
          <span class="text-secondary font-weight-bold text-sm mb-1 d-block">${pf.date}</span>
          <h6 class="mb-1 text-dark">${pf.title}</h6>
          <p class="mb-1 text-muted text-sm"><i class="bi bi-geo-alt me-1"></i> Venue: ${pf.venue}</p>
          <span class="badge bg-light text-dark border py-1 px-2">Role: ${pf.role}</span>
        </div>
      `).join('');
    }
  };

  // Render Billing Ledger Section
  const renderBillingOverview = () => {
    const balanceEl = document.getElementById('outstandingBalanceDisplay');
    const dueDateEl = document.getElementById('balanceDueDate');
    if (balanceEl) balanceEl.innerText = `$${DashboardData.billing.outstandingBalance.toFixed(2)}`;
    if (dueDateEl) dueDateEl.innerText = `Due Date: ${DashboardData.billing.dueDate}`;

    const ledgerEl = document.getElementById('billingLedgerTable');
    if (ledgerEl) {
      ledgerEl.innerHTML = DashboardData.billing.history.map(inv => `
        <tr>
          <td><strong class="text-primary">${inv.invoiceId}</strong></td>
          <td>${inv.date}</td>
          <td>${inv.desc}</td>
          <td>$${inv.amount.toFixed(2)}</td>
          <td><span class="badge ${inv.status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'}">${inv.status}</span></td>
        </tr>
      `).join('');
    }
  };

  // Render Announcements Section
  const renderAnnouncements = () => {
    const listEl = document.getElementById('dashboardAnnouncementsList');
    if (listEl) {
      listEl.innerHTML = DashboardData.announcements.map(an => `
        <div class="alert alert-custom bg-light border-0 shadow-sm p-4 mb-3 rounded-3" role="alert">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="alert-heading text-secondary mb-0" style="font-family: var(--font-child); font-size: 1.1rem; font-weight: 800;"><i class="bi bi-megaphone-fill me-2"></i> ${an.title}</h5>
            <small class="text-muted font-weight-bold">${an.date}</small>
          </div>
          <p class="mb-0 text-sm text-dark">${an.content}</p>
        </div>
      `).join('');
    }
  };

  // Copy Referral Code
  const copyBtn = document.getElementById('copyReferralBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const codeInput = document.getElementById('referralCodeInput');
      if (codeInput) {
        codeInput.select();
        document.execCommand('copy');
        copyBtn.innerText = 'Copied!';
        setTimeout(() => {
          copyBtn.innerText = 'Copy';
        }, 2000);
      }
    });
  }

  // Update Referral statistics
  const updateReferralSystem = () => {
    const countEl = document.getElementById('referralsCountDisplay');
    const rewardEl = document.getElementById('referralRewardDisplay');
    if (countEl) countEl.innerText = DashboardData.referralsCount;
    if (rewardEl) rewardEl.innerText = `$${DashboardData.referralReward}`;
  };

  // Interactive Payment Form simulation
  const payForm = document.getElementById('payInvoiceForm');
  if (payForm) {
    payForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = payForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Processing...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        // Clear outstanding balance
        DashboardData.billing.outstandingBalance = 0;
        DashboardData.billing.history[0].status = "Paid";
        
        // Show success alert
        const payModalElement = document.getElementById('makePaymentModal');
        if (payModalElement) {
          const bootstrapModalInstance = bootstrap.Modal.getInstance(payModalElement);
          if (bootstrapModalInstance) bootstrapModalInstance.hide();
        }

        renderBillingOverview();
        alert('Payment successful! A confirmation receipt has been sent to your email.');
        
        if (submitBtn) {
          submitBtn.innerText = 'Submit Payment';
          submitBtn.disabled = false;
        }
      }, 1500);
    });
  }

  // Run initializer
  initDashboard();
});
