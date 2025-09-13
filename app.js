// CivicConnect - Municipal Complaint Management Platform
// Fixed version with proper navigation and functionality

// Application Data Store
const AppData = {
  // Officer Data
  officers: [
    {
      id: "OFF001",
      name: "Engineer Rajesh Sharma",
      email: "rajesh.sharma@municipal.gov.in",
      phone: "+91-9876501234",
      department: "Roads & Infrastructure",
      designation: "Senior Engineer",
      avatar: "👨‍🔧",
      employeeId: "ENG001",
      zone: "Central District",
      specializations: ["Road Repair", "Potholes", "Traffic Infrastructure"],
      status: "Active",
      stats: {
        totalAssigned: 45,
        completed: 38,
        pending: 7,
        avgResolutionTime: "2.3 days",
        citizenRating: 4.7,
        thisMonth: {
          assigned: 12,
          completed: 10,
          pending: 2
        }
      },
      permissions: ["view_complaints", "update_status", "send_notifications", "upload_photos"],
      workload: "Medium"
    },
    {
      id: "OFF002", 
      name: "Inspector Priya Singh",
      email: "priya.singh@municipal.gov.in",
      phone: "+91-9876502345",
      department: "Water & Sanitation",
      designation: "Inspector",
      avatar: "👩‍🔬",
      employeeId: "INS001",
      zone: "East District",
      specializations: ["Sewage", "Water Supply", "Drainage"],
      status: "Active",
      stats: {
        totalAssigned: 32,
        completed: 29,
        pending: 3,
        avgResolutionTime: "1.8 days", 
        citizenRating: 4.5,
        thisMonth: {
          assigned: 8,
          completed: 7,
          pending: 1
        }
      },
      permissions: ["view_complaints", "update_status", "send_notifications", "emergency_response"],
      workload: "Low"
    },
    {
      id: "OFF003",
      name: "Technician Amit Verma", 
      email: "amit.verma@municipal.gov.in",
      phone: "+91-9876503456",
      department: "Electrical",
      designation: "Technician",
      avatar: "⚡",
      employeeId: "TECH001",
      zone: "West District", 
      specializations: ["Street Lighting", "Power Lines", "Electrical Safety"],
      status: "Active",
      stats: {
        totalAssigned: 28,
        completed: 26,
        pending: 2,
        avgResolutionTime: "1.5 days",
        citizenRating: 4.8,
        thisMonth: {
          assigned: 6,
          completed: 6,
          pending: 0
        }
      },
      permissions: ["view_complaints", "update_status", "send_notifications"],
      workload: "Low"
    }
  ],

  // Complaints Data
  complaints: [
    {
      id: "CMP2025001",
      title: "Large pothole on MG Road causing vehicle damage",
      category: "Roads & Infrastructure", 
      subcategory: "Potholes",
      description: "There is a dangerous pothole near City Mall on MG Road. Multiple vehicles have been damaged. Urgent repair needed.",
      priority: "High",
      status: "Resolved",
      citizen: {
        name: "Rajesh Kumar",
        phone: "+91-9876543210",
        whatsapp: "+91-9876543210",
        email: "rajesh.k@email.com",
        address: "Sector 15, New Delhi"
      },
      location: {
        address: "MG Road, Near City Mall, Sector 15",
        landmark: "City Mall Traffic Signal",
        zone: "Central District"
      },
      assignedOfficer: "OFF001",
      dateSubmitted: "2025-09-08",
      dateResolved: "2025-09-10",
      photos: [
        {
          id: "IMG001",
          type: "before",
          filename: "pothole_before.jpg",
          uploadedBy: "citizen",
          timestamp: "2025-09-08T09:30:00Z"
        },
        {
          id: "IMG002", 
          type: "after",
          filename: "pothole_fixed.jpg",
          uploadedBy: "OFF001",
          timestamp: "2025-09-10T16:45:00Z"
        }
      ],
      timeline: [
        {
          status: "Submitted",
          timestamp: "2025-09-08T09:30:00Z",
          action: "Complaint registered by citizen",
          notes: ""
        },
        {
          status: "Assigned",
          timestamp: "2025-09-08T10:15:00Z", 
          action: "Assigned to Rajesh Sharma (Roads Dept)",
          notes: "High priority pothole repair"
        },
        {
          status: "In Progress",
          timestamp: "2025-09-09T08:00:00Z",
          action: "Work started - site inspection completed",
          notes: "Materials ordered, work to begin tomorrow"
        },
        {
          status: "Resolved", 
          timestamp: "2025-09-10T16:45:00Z",
          action: "Pothole repair completed successfully",
          notes: "High-grade asphalt used, quality verified"
        }
      ],
      communications: {
        sms: [
          {
            type: "acknowledgment",
            message: "✅ Complaint CMP2025001 registered. Expected resolution: 48 hours. Track: civic.ly/CMP2025001",
            timestamp: "2025-09-08T09:31:00Z",
            status: "delivered"
          },
          {
            type: "resolution",
            message: "🎉 Great news! CMP2025001 resolved. Pothole on MG Road has been repaired. Please rate: civic.ly/feedback/CMP2025001",
            timestamp: "2025-09-10T16:46:00Z", 
            status: "delivered"
          }
        ],
        whatsapp: [
          {
            type: "acknowledgment",
            message: "✅ *Complaint Registered Successfully*\n\n🆔 ID: CMP2025001\n📍 Location: MG Road, Sector 15\n⏰ Expected Resolution: 48 hours\n\nYou will receive updates via SMS and WhatsApp.",
            timestamp: "2025-09-08T09:32:00Z",
            status: "read"
          },
          {
            type: "resolution",
            message: "🎉 *Complaint Resolved Successfully*\n\n🆔 CMP2025001\n✅ Status: Completed\n📸 Before & After photos available\n⭐ Please rate our service\n📝 Share your feedback",
            timestamp: "2025-09-10T16:47:00Z",
            status: "read"
          }
        ]
      },
      feedback: {
        rating: 5,
        comment: "Excellent work! The pothole was fixed quickly and professionally. Very satisfied with the service.",
        categories: {
          speed: 5,
          quality: 5,
          communication: 4,
          professionalism: 5
        },
        wouldRecommend: true,
        timestamp: "2025-09-10T18:30:00Z"
      },
      resolutionTime: "55 hours",
      slaCompliance: true
    },
    {
      id: "CMP2025002",
      title: "Street lights not working in residential area",
      category: "Electrical",
      subcategory: "Street Lighting", 
      description: "Multiple street lights in Green Valley Colony are not working for past week, making evening walks unsafe.",
      priority: "Medium",
      status: "In Progress",
      citizen: {
        name: "Priya Sharma",
        phone: "+91-9876543211", 
        whatsapp: "+91-9876543211",
        email: "priya.s@email.com",
        address: "Green Valley Colony, Phase 2"
      },
      location: {
        address: "Green Valley Colony, Phase 2, Main Road",
        landmark: "Community Center",
        zone: "West District"
      },
      assignedOfficer: "OFF003",
      dateSubmitted: "2025-09-09",
      photos: [
        {
          id: "IMG003",
          type: "before", 
          filename: "dark_street.jpg",
          uploadedBy: "citizen",
          timestamp: "2025-09-09T19:45:00Z"
        }
      ],
      timeline: [
        {
          status: "Submitted",
          timestamp: "2025-09-09T19:45:00Z",
          action: "Complaint registered by citizen",
          notes: ""
        },
        {
          status: "Assigned",
          timestamp: "2025-09-10T08:00:00Z",
          action: "Assigned to Amit Verma (Electrical Dept)", 
          notes: "Street lighting issue in residential area"
        },
        {
          status: "In Progress",
          timestamp: "2025-09-11T14:00:00Z",
          action: "Site inspection completed, parts ordered",
          notes: "12 LED bulbs need replacement, work scheduled for tomorrow"
        }
      ],
      communications: {
        sms: [
          {
            type: "acknowledgment", 
            message: "✅ Complaint CMP2025002 registered. Expected resolution: 3 days. Track: civic.ly/CMP2025002",
            timestamp: "2025-09-09T19:46:00Z",
            status: "delivered"
          },
          {
            type: "progress",
            message: "🔄 CMP2025002 update: Technician assigned. Parts ordered. Work starts tomorrow morning.",
            timestamp: "2025-09-11T14:01:00Z",
            status: "delivered"
          }
        ],
        whatsapp: [
          {
            type: "acknowledgment",
            message: "✅ *Complaint Registered Successfully*\n\n🆔 ID: CMP2025002\n📍 Location: Green Valley Colony\n⏰ Expected Resolution: 3 days\n\nWe'll keep you updated on progress.",
            timestamp: "2025-09-09T19:47:00Z", 
            status: "read"
          }
        ]
      },
      estimatedResolution: "2025-09-12T16:00:00Z"
    },
    {
      id: "CMP2025003",
      title: "Sewage overflow in residential block",
      category: "Water & Sanitation",
      subcategory: "Sewage",
      description: "Sewage water overflowing from manhole in Block A, creating unhygienic conditions.",
      priority: "Emergency", 
      status: "Assigned",
      citizen: {
        name: "Amit Patel",
        phone: "+91-9876543212",
        whatsapp: "+91-9876543212", 
        email: "amit.p@email.com",
        address: "Sector 7, Block A"
      },
      location: {
        address: "Sector 7, Block A, Near Park",
        landmark: "Central Park",
        zone: "East District"
      },
      assignedOfficer: "OFF002",
      dateSubmitted: "2025-09-11",
      photos: [
        {
          id: "IMG004",
          type: "before",
          filename: "sewage_overflow.jpg",
          uploadedBy: "citizen", 
          timestamp: "2025-09-11T06:15:00Z"
        }
      ],
      timeline: [
        {
          status: "Submitted",
          timestamp: "2025-09-11T06:15:00Z",
          action: "Emergency complaint registered",
          notes: ""
        },
        {
          status: "Assigned",
          timestamp: "2025-09-11T06:20:00Z",
          action: "Emergency team dispatched - Priya Singh",
          notes: "High priority sewage overflow, immediate response needed"
        }
      ],
      communications: {
        sms: [
          {
            type: "emergency",
            message: "🚨 EMERGENCY: CMP2025003 registered. Team dispatched immediately. ETA: 30 minutes.",
            timestamp: "2025-09-11T06:16:00Z",
            status: "delivered"
          }
        ],
        whatsapp: [
          {
            type: "emergency",
            message: "🚨 *EMERGENCY RESPONSE*\n\n🆔 CMP2025003\n🚑 Priority: Emergency\n👷 Officer: Priya Singh\n⏰ ETA: 30 minutes\n\nEmergency team dispatched to your location.",
            timestamp: "2025-09-11T06:17:00Z",
            status: "read"
          }
        ]
      },
      estimatedResolution: "2025-09-11T12:00:00Z"
    }
  ],

  systemStats: {
    totalComplaints: 2847,
    resolved: 2634,
    inProgress: 18,
    pending: 4,
    avgResolutionTime: "2.1 days",
    citizenSatisfaction: 4.6,
    slaCompliance: "91%",
    notificationStats: {
      sms: { sent: 15847, delivered: "98.2%", responded: "34.5%" },
      whatsapp: { sent: 12634, delivered: "99.1%", read: "94.7%", responded: "67.8%" }
    }
  }
};

// Application State
class AppState {
  constructor() {
    this.currentSection = 'home';
    this.isLoggedIn = false;
    this.currentOfficer = null;
    this.selectedCategory = null;
    this.uploadedPhotos = [];
    this.formData = {};
    this.notificationPreferences = {
      sms: true,
      whatsapp: true,
      email: false
    };
    this.fieldMode = false;
  }

  setCurrentSection(section) {
    this.currentSection = section;
  }

  login(officer) {
    this.isLoggedIn = true;
    this.currentOfficer = officer;
  }

  logout() {
    this.isLoggedIn = false;
    this.currentOfficer = null;
  }

  toggleFieldMode() {
    this.fieldMode = !this.fieldMode;
  }
}

// Initialize application state
const appState = new AppState();

// Navigation Management
function navigateToSection(sectionId) {
  console.log(`🚀 Navigating to: ${sectionId}`);
  
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    updateNavigationState(sectionId);
    initializeSection(sectionId);
    appState.setCurrentSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateNavigationState(activeSection) {
  // Update header nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === activeSection);
  });

  // Update mobile nav
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === activeSection);
  });
}

function initializeSection(sectionId) {
  switch (sectionId) {
    case 'home':
      // Initialize home section
      break;
    case 'register':
      resetForm();
      break;
    case 'track':
      // Initialize tracking
      break;
    case 'dashboard':
      if (!appState.isLoggedIn) {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('dashboardContent').classList.add('hidden');
      } else {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('dashboardContent').classList.remove('hidden');
        initializeDashboard();
      }
      break;
  }
}

// Form Management Functions
function selectCategory(categoryName) {
  document.querySelectorAll('.category-option').forEach(opt => {
    opt.classList.remove('selected');
  });
  
  const selectedOption = document.querySelector(`[data-category="${categoryName}"]`);
  if (selectedOption) {
    selectedOption.classList.add('selected');
    appState.selectedCategory = categoryName;
  }
}

function updateCharacterCount() {
  const textarea = document.getElementById('description');
  const counter = document.querySelector('.char-counter');
  if (textarea && counter) {
    const count = textarea.value.length;
    counter.textContent = `${count}/500 characters`;
    if (count > 450) {
      counter.style.color = 'var(--color-warning)';
    } else {
      counter.style.color = 'var(--color-text-secondary)';
    }
  }
}

function handlePhotoUpload(files) {
  Array.from(files).forEach(file => {
    if (file.type.startsWith('image/') && appState.uploadedPhotos.length < 5) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const photoData = {
          id: Date.now() + Math.random(),
          name: file.name,
          data: e.target.result
        };
        appState.uploadedPhotos.push(photoData);
        displayPhotoPreview();
      };
      reader.readAsDataURL(file);
    }
  });
}

function displayPhotoPreview() {
  const preview = document.getElementById('photoPreview');
  if (!preview) return;

  preview.innerHTML = appState.uploadedPhotos.map(photo => `
    <div class="photo-item">
      <img src="${photo.data}" alt="${photo.name}">
      <button type="button" class="photo-remove" onclick="removePhoto('${photo.id}')">×</button>
    </div>
  `).join('');
}

function removePhoto(photoId) {
  appState.uploadedPhotos = appState.uploadedPhotos.filter(photo => photo.id != photoId);
  displayPhotoPreview();
}

function useCurrentLocation() {
  const btn = document.getElementById('useCurrentLocation');
  const locationInput = document.getElementById('location');
  
  if (btn) btn.textContent = '⏳ Getting location...';
  
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mockAddress = `Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
        if (locationInput) locationInput.value = mockAddress;
        if (btn) btn.textContent = '📍 Use Current Location';
        alert('📍 Location detected successfully!');
      },
      (error) => {
        alert('❌ Unable to get location. Please enter manually.');
        if (btn) btn.textContent = '📍 Use Current Location';
      }
    );
  } else {
    alert('❌ Geolocation not supported by browser.');
    if (btn) btn.textContent = '📍 Use Current Location';
  }
}

function submitComplaint(event) {
  event.preventDefault();
  
  const formData = {
    title: document.getElementById('issueTitle').value,
    location: document.getElementById('location').value,
    description: document.getElementById('description').value,
    name: document.getElementById('citizenName').value,
    phone: document.getElementById('phone').value,
    whatsapp: document.getElementById('whatsapp').value,
    email: document.getElementById('email').value
  };
  
  if (!validateForm(formData)) {
    return;
  }

  const complaintId = generateComplaintId();
  const priority = calculatePriority(formData);
  
  const newComplaint = {
    id: complaintId,
    title: formData.title,
    category: appState.selectedCategory,
    description: formData.description,
    priority: priority.level,
    status: 'Received',
    dateSubmitted: new Date().toISOString().split('T')[0],
    citizen: {
      name: formData.name,
      phone: formData.phone,
      whatsapp: formData.whatsapp || formData.phone,
      email: formData.email
    },
    location: {
      address: formData.location
    },
    assignedOfficer: getAssignedOfficer(),
    photos: appState.uploadedPhotos.map(p => ({
      id: p.id,
      name: p.name,
      type: 'evidence'
    })),
    timeline: [{
      status: 'Submitted',
      timestamp: new Date().toISOString(),
      action: 'Complaint registered by citizen',
      notes: ''
    }],
    communications: { sms: [], whatsapp: [] }
  };

  simulateNotifications(newComplaint);
  AppData.complaints.unshift(newComplaint);
  showSuccessModal(newComplaint, priority);
  resetForm();
  
  AppData.systemStats.totalComplaints++;
  AppData.systemStats.pending++;
}

function validateForm(formData) {
  const requiredFields = ['title', 'location', 'description', 'name', 'phone'];
  
  if (!appState.selectedCategory) {
    alert('Please select a category');
    return false;
  }
  
  for (let field of requiredFields) {
    if (!formData[field] || !formData[field].trim()) {
      alert(`Please fill in the ${field} field`);
      return false;
    }
  }
  
  return true;
}

function generateComplaintId() {
  return `CMP2025${String(AppData.complaints.length + 1).padStart(3, '0')}`;
}

function calculatePriority(formData) {
  const description = (formData.description || '').toLowerCase();
  const title = (formData.title || '').toLowerCase();
  
  const emergencyKeywords = ['emergency', 'urgent', 'danger', 'accident', 'safety'];
  const highKeywords = ['pothole', 'water', 'electricity', 'sewage'];
  
  if (emergencyKeywords.some(keyword => description.includes(keyword) || title.includes(keyword))) {
    return { level: 'Emergency', responseTime: '2 hours' };
  } else if (highKeywords.some(keyword => description.includes(keyword) || title.includes(keyword))) {
    return { level: 'High', responseTime: '24 hours' };
  } else {
    return { level: 'Medium', responseTime: '72 hours' };
  }
}

function getAssignedOfficer() {
  const categoryToOfficer = {
    'Roads & Infrastructure': 'OFF001',
    'Water & Sanitation': 'OFF002',
    'Electrical': 'OFF003',
    'Waste Management': 'OFF001'
  };
  return categoryToOfficer[appState.selectedCategory] || 'OFF001';
}

function simulateNotifications(complaint) {
  if (appState.notificationPreferences.sms) {
    const smsMessage = {
      type: 'acknowledgment',
      message: `✅ Complaint ${complaint.id} registered successfully! Expected resolution: 48 hours. Track: civic.ly/track/${complaint.id}`,
      timestamp: new Date().toISOString(),
      status: 'delivered'
    };
    complaint.communications.sms.push(smsMessage);
    AppData.systemStats.notificationStats.sms.sent++;
  }

  if (appState.notificationPreferences.whatsapp) {
    const whatsappMessage = {
      type: 'acknowledgment',
      message: `✅ *Complaint Registered Successfully*\n\n🆔 ID: ${complaint.id}\n📍 Location: ${complaint.location.address}\n⏰ Expected: 48 hours`,
      timestamp: new Date().toISOString(),
      status: 'delivered'
    };
    complaint.communications.whatsapp.push(whatsappMessage);
    AppData.systemStats.notificationStats.whatsapp.sent++;
  }
}

function showSuccessModal(complaint, priority) {
  const modal = document.getElementById('successModal');
  const generatedId = document.getElementById('generatedId');
  const assignedPriority = document.getElementById('assignedPriority');
  const expectedResponse = document.getElementById('expectedResponse');

  if (generatedId) generatedId.textContent = complaint.id;
  if (assignedPriority) assignedPriority.textContent = priority.level;
  if (expectedResponse) expectedResponse.textContent = priority.responseTime;

  if (modal) {
    modal.classList.remove('hidden');
  }
}

function resetForm() {
  appState.selectedCategory = null;
  appState.uploadedPhotos = [];
  appState.formData = {};
  
  document.querySelectorAll('.category-option').forEach(option => {
    option.classList.remove('selected');
  });
  
  const form = document.getElementById('complaintForm');
  if (form) form.reset();
  displayPhotoPreview();
}

// Tracking Functions
function trackComplaint() {
  const trackId = document.getElementById('trackId').value.trim();
  if (!trackId) {
    alert('Please enter a complaint ID or phone number');
    return;
  }

  const complaint = findComplaint(trackId);
  if (complaint) {
    displayComplaintDetails(complaint);
    document.getElementById('trackResult').classList.remove('hidden');
  } else {
    alert('No complaint found with that ID or phone number');
    document.getElementById('trackResult').classList.add('hidden');
  }
}

function findComplaint(identifier) {
  if (identifier.startsWith('CMP')) {
    return AppData.complaints.find(c => c.id === identifier);
  } else {
    const phone = identifier.startsWith('+91-') ? identifier : `+91-${identifier}`;
    return AppData.complaints.find(c => c.citizen && c.citizen.phone === phone);
  }
}

function displayComplaintDetails(complaint) {
  const trackResult = document.getElementById('trackResult');
  if (!trackResult) return;

  const officer = AppData.officers.find(o => o.id === complaint.assignedOfficer);
  const officerName = officer ? officer.name : 'Municipal Officer';

  trackResult.innerHTML = `
    <div class="complaint-header">
      <h3>${complaint.title}</h3>
      <div class="complaint-badges">
        <span class="status status--info">${complaint.id}</span>
        <span class="status status--${getStatusClass(complaint.status)}">${complaint.status}</span>
        <span class="status status--${getPriorityClass(complaint.priority)}">${complaint.priority}</span>
      </div>
    </div>
    
    <div class="complaint-details">
      <div class="detail-section">
        <h4>📍 Location</h4>
        <p>${complaint.location.address}</p>
      </div>
      
      <div class="detail-section">
        <h4>📝 Description</h4>
        <p>${complaint.description}</p>
      </div>
      
      <div class="detail-section">
        <h4>👷 Assigned Officer</h4>
        <p>${officerName} (${officer ? officer.department : 'Municipal Services'})</p>
      </div>
      
      <div class="detail-section">
        <h4>📅 Timeline</h4>
        <div class="timeline">
          ${complaint.timeline.map(item => `
            <div class="timeline-item">
              <div class="timeline-marker">
                <span class="timeline-icon">${getStatusIcon(item.status)}</span>
              </div>
              <div class="timeline-content">
                <div class="timeline-status">${item.status}</div>
                <div class="timeline-action">${item.action}</div>
                <div class="timeline-time">${formatDateTime(item.timestamp)}</div>
                ${item.notes ? `<div class="timeline-notes">${item.notes}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="detail-section">
        <h4>📱 Communication History</h4>
        <div class="communication-history">
          ${complaint.communications.sms.length > 0 ? `
            <div class="comm-section">
              <h5>📱 SMS Messages (${complaint.communications.sms.length})</h5>
              ${complaint.communications.sms.map(sms => `
                <div class="message-item sms">
                  <div class="message-text">${sms.message}</div>
                  <div class="message-meta">
                    <span class="message-time">${formatDateTime(sms.timestamp)}</span>
                    <span class="message-status ${sms.status}">${sms.status}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          
          ${complaint.communications.whatsapp.length > 0 ? `
            <div class="comm-section">
              <h5>💬 WhatsApp Messages (${complaint.communications.whatsapp.length})</h5>
              ${complaint.communications.whatsapp.map(wa => `
                <div class="message-item whatsapp">
                  <div class="message-text">${wa.message.replace(/\n/g, '<br>')}</div>
                  <div class="message-meta">
                    <span class="message-time">${formatDateTime(wa.timestamp)}</span>
                    <span class="message-status ${wa.status}">${wa.status}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
      
      ${complaint.feedback ? `
        <div class="detail-section">
          <h4>⭐ Citizen Feedback</h4>
          <div class="feedback-display">
            <div class="feedback-rating">
              <span class="rating-stars">${'⭐'.repeat(complaint.feedback.rating)}</span>
              <span class="rating-text">${complaint.feedback.rating}/5</span>
            </div>
            <p class="feedback-comment">${complaint.feedback.comment}</p>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// Dashboard Functions
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const officer = AppData.officers.find(o => o.email === email);
  
  if (officer && password === 'officer123') {
    appState.login(officer);
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('dashboardContent').classList.remove('hidden');
    initializeDashboard();
    alert('✅ Login successful! Welcome to the officer dashboard.');
  } else {
    alert('❌ Invalid credentials. Please use the demo credentials provided.');
  }
}

function handleLogout() {
  appState.logout();
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('dashboardContent').classList.add('hidden');
  alert('👋 Logged out successfully');
}

function initializeDashboard() {
  updateOfficerProfile();
  updateCommunicationStats();
  loadKanbanBoard();
}

function updateOfficerProfile() {
  if (!appState.currentOfficer) return;

  const officer = appState.currentOfficer;
  const officerName = document.querySelector('.officer-name');
  const officerDepartment = document.querySelector('.officer-department');
  const profileAvatar = document.querySelector('.profile-avatar');

  if (officerName) officerName.textContent = officer.name;
  if (officerDepartment) officerDepartment.textContent = `${officer.department} • ${officer.designation}`;
  if (profileAvatar) profileAvatar.textContent = officer.avatar;

  const statValues = document.querySelectorAll('.profile-stats .stat-value');
  if (statValues[0]) statValues[0].textContent = officer.stats.pending;
  if (statValues[1]) statValues[1].textContent = officer.stats.completed;
  if (statValues[2]) statValues[2].textContent = officer.stats.citizenRating;
  if (statValues[3]) statValues[3].textContent = '91%';
}

function updateCommunicationStats() {
  const mainStats = document.querySelectorAll('.comm-stats .main-stat');
  if (mainStats[0]) mainStats[0].textContent = '47';
  if (mainStats[1]) mainStats[1].textContent = AppData.systemStats.notificationStats.sms.delivered;
}

function loadKanbanBoard() {
  const receivedComplaints = AppData.complaints.filter(c => c.status === 'Received');
  const assignedComplaints = AppData.complaints.filter(c => c.status === 'Assigned');
  const progressComplaints = AppData.complaints.filter(c => c.status === 'In Progress');
  const resolvedComplaints = AppData.complaints.filter(c => c.status === 'Resolved').slice(0, 5);

  populateKanbanColumn('receivedCards', receivedComplaints, 'receivedCount');
  populateKanbanColumn('assignedCards', assignedComplaints, 'assignedCount');
  populateKanbanColumn('progressCards', progressComplaints, 'progressCount');
  populateKanbanColumn('resolvedCards', resolvedComplaints, 'resolvedCount');
}

function populateKanbanColumn(containerId, complaints, countId) {
  const container = document.getElementById(containerId);
  const countElement = document.getElementById(countId);
  
  if (countElement) countElement.textContent = complaints.length;
  if (!container) return;

  container.innerHTML = complaints.map(complaint => createKanbanCard(complaint)).join('');
}

function createKanbanCard(complaint) {
  const smsCount = complaint.communications?.sms?.length || 0;
  const whatsappCount = complaint.communications?.whatsapp?.length || 0;
  
  return `
    <div class="kanban-card" onclick="viewComplaintDetails('${complaint.id}')">
      <div class="card-priority priority-${complaint.priority.toLowerCase()}">${complaint.priority}</div>
      <div class="card-title">${complaint.title.substring(0, 50)}...</div>
      <div class="card-location">📍 ${complaint.location.address.substring(0, 40)}...</div>
      <div class="card-meta">
        <span class="card-id">${complaint.id}</span>
        <span class="card-date">${formatDate(complaint.dateSubmitted)}</span>
      </div>
      <div class="card-communications">
        <span class="comm-stat">📱 ${smsCount}</span>
        <span class="comm-stat">💬 ${whatsappCount}</span>
      </div>
      <div class="card-actions">
        <button class="card-action-btn" onclick="event.stopPropagation(); sendQuickSMS('${complaint.id}')" title="Send SMS">📱</button>
        <button class="card-action-btn" onclick="event.stopPropagation(); sendQuickWhatsApp('${complaint.id}')" title="Send WhatsApp">💬</button>
        <button class="card-action-btn" onclick="event.stopPropagation(); updateComplaintStatus('${complaint.id}')" title="Update Status">🔄</button>
      </div>
    </div>
  `;
}

function viewComplaintDetails(complaintId) {
  const complaint = AppData.complaints.find(c => c.id === complaintId);
  if (!complaint) return;

  const modal = document.getElementById('complaintModal');
  const detailsContainer = document.getElementById('complaintDetails');
  
  if (modal && detailsContainer) {
    detailsContainer.innerHTML = generateComplaintDetailsHTML(complaint);
    modal.classList.remove('hidden');
  }
}

function generateComplaintDetailsHTML(complaint) {
  const officer = AppData.officers.find(o => o.id === complaint.assignedOfficer);
  const smsCount = complaint.communications?.sms?.length || 0;
  const whatsappCount = complaint.communications?.whatsapp?.length || 0;

  return `
    <div class="complaint-detail-content">
      <div class="detail-header">
        <h3>${complaint.title}</h3>
        <div class="detail-badges">
          <span class="status status--${getStatusClass(complaint.status)}">${complaint.status}</span>
          <span class="status status--${getPriorityClass(complaint.priority)}">${complaint.priority}</span>
        </div>
      </div>
      
      <div class="detail-grid">
        <div class="detail-item">
          <strong>ID:</strong> ${complaint.id}
        </div>
        <div class="detail-item">
          <strong>Category:</strong> ${complaint.category}
        </div>
        <div class="detail-item">
          <strong>Submitted:</strong> ${formatDate(complaint.dateSubmitted)}
        </div>
        <div class="detail-item">
          <strong>Officer:</strong> ${officer ? officer.name : 'Not assigned'}
        </div>
      </div>
      
      <div class="detail-section">
        <h4>📍 Location</h4>
        <p>${complaint.location.address}</p>
      </div>
      
      <div class="detail-section">
        <h4>📝 Description</h4>
        <p>${complaint.description}</p>
      </div>
      
      <div class="detail-section">
        <h4>👤 Citizen Information</h4>
        <p><strong>Name:</strong> ${complaint.citizen?.name || 'N/A'}</p>
        <p><strong>Phone:</strong> ${complaint.citizen?.phone || 'N/A'}</p>
        <p><strong>WhatsApp:</strong> ${complaint.citizen?.whatsapp || 'N/A'}</p>
      </div>
      
      <div class="detail-section">
        <h4>📱 Communications</h4>
        <p>SMS Messages: ${smsCount} | WhatsApp Messages: ${whatsappCount}</p>
      </div>
      
      ${complaint.feedback ? `
        <div class="detail-section">
          <h4>⭐ Feedback</h4>
          <p>Rating: ${complaint.feedback.rating}/5</p>
          <p>Comment: ${complaint.feedback.comment}</p>
        </div>
      ` : ''}
    </div>
    
    <div class="detail-actions">
      <button class="btn btn-secondary" onclick="sendQuickSMS('${complaint.id}'); closeModal();">📱 Send SMS</button>
      <button class="btn btn-secondary" onclick="sendQuickWhatsApp('${complaint.id}'); closeModal();">💬 WhatsApp</button>
      <button class="btn btn-primary" onclick="updateComplaintStatus('${complaint.id}'); closeModal();">🔄 Update Status</button>
    </div>
  `;
}

// Officer Dashboard Actions
function toggleFieldMode() {
  appState.toggleFieldMode();
  const fieldInterface = document.getElementById('fieldInterface');
  const fieldModeBtn = document.getElementById('fieldModeBtn');
  
  if (appState.fieldMode) {
    fieldInterface.classList.remove('hidden');
    if (fieldModeBtn) fieldModeBtn.textContent = '🖥️ Desktop Mode';
    alert('📱 Field mode activated! Mobile-optimized interface enabled.');
  } else {
    fieldInterface.classList.add('hidden');
    if (fieldModeBtn) fieldModeBtn.textContent = '📱 Field Mode';
    alert('🖥️ Desktop mode activated');
  }
}

function sendBulkSMS() {
  const activeComplaints = AppData.complaints.filter(c => c.status !== 'Resolved');
  alert(`📤 Sending bulk SMS to ${activeComplaints.length} citizens...`);
  
  setTimeout(() => {
    AppData.systemStats.notificationStats.sms.sent += activeComplaints.length;
    updateCommunicationStats();
    alert(`✅ Bulk SMS sent successfully to ${activeComplaints.length} recipients!`);
  }, 2000);
}

function broadcastWhatsApp() {
  const activeComplaints = AppData.complaints.filter(c => c.status !== 'Resolved');
  alert(`💬 Broadcasting WhatsApp to ${activeComplaints.length} citizens...`);
  
  setTimeout(() => {
    AppData.systemStats.notificationStats.whatsapp.sent += activeComplaints.length;
    updateCommunicationStats();
    alert(`✅ WhatsApp broadcast sent successfully!`);
  }, 1500);
}

function sendEmergencyAlert() {
  alert('🚨 Emergency alert system activated. Broadcasting to all active cases.');
  setTimeout(() => {
    alert('✅ Emergency alerts sent to all relevant parties!');
  }, 2000);
}

function manageTemplates() {
  alert('📄 Template manager opened. Create and edit message templates.');
}

function useGPSLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        alert(`📍 GPS Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      },
      () => {
        alert('❌ Unable to get GPS location');
      }
    );
  } else {
    alert('❌ GPS not supported by this device');
  }
}

function capturePhoto() {
  alert('📷 Camera activated. Photo capture simulation...');
  setTimeout(() => {
    alert('✅ Photo captured successfully! Added to complaint evidence.');
  }, 1500);
}

function recordVoiceNote() {
  alert('🎤 Voice recording started...');
  setTimeout(() => {
    alert('✅ Voice note recorded. Added to complaint notes.');
  }, 3000);
}

function sendQuickUpdate() {
  alert('⚡ Quick update sent to citizen via SMS and WhatsApp');
}

function sendQuickSMS(complaintId) {
  const complaint = AppData.complaints.find(c => c.id === complaintId);
  if (complaint) {
    const message = {
      type: 'manual',
      message: `Quick update for ${complaintId}: Your complaint is being processed by our team.`,
      timestamp: new Date().toISOString(),
      status: 'delivered'
    };
    
    if (!complaint.communications.sms) complaint.communications.sms = [];
    complaint.communications.sms.push(message);
    
    AppData.systemStats.notificationStats.sms.sent++;
    updateCommunicationStats();
    loadKanbanBoard();
    
    alert(`📱 Quick SMS sent for ${complaintId}`);
  }
}

function sendQuickWhatsApp(complaintId) {
  const complaint = AppData.complaints.find(c => c.id === complaintId);
  if (complaint) {
    const message = {
      type: 'manual',
      message: `Quick update for ${complaintId}: Your complaint is being actively worked on by our team.`,
      timestamp: new Date().toISOString(),
      status: 'delivered'
    };
    
    if (!complaint.communications.whatsapp) complaint.communications.whatsapp = [];
    complaint.communications.whatsapp.push(message);
    
    AppData.systemStats.notificationStats.whatsapp.sent++;
    updateCommunicationStats();
    loadKanbanBoard();
    
    alert(`💬 Quick WhatsApp sent for ${complaintId}`);
  }
}

function updateComplaintStatus(complaintId) {
  const complaint = AppData.complaints.find(c => c.id === complaintId);
  if (complaint) {
    const statuses = ['Received', 'Assigned', 'In Progress', 'Resolved'];
    const currentIndex = statuses.indexOf(complaint.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    
    complaint.status = statuses[nextIndex];
    
    complaint.timeline.push({
      status: complaint.status,
      timestamp: new Date().toISOString(),
      action: `Status updated to ${complaint.status}`,
      notes: `Updated by ${appState.currentOfficer?.name || 'Officer'}`
    });
    
    if (complaint.status === 'Resolved') {
      complaint.dateResolved = new Date().toISOString().split('T')[0];
      AppData.systemStats.resolved++;
      AppData.systemStats.inProgress--;
    }
    
    loadKanbanBoard();
    alert(`🔄 Status updated to: ${complaint.status}`);
  }
}

// Utility Functions
function getStatusClass(status) {
  const statusMap = {
    'Submitted': 'info',
    'Received': 'info',
    'Assigned': 'warning',
    'In Progress': 'warning',
    'Resolved': 'success'
  };
  return statusMap[status] || 'info';
}

function getPriorityClass(priority) {
  const priorityMap = {
    'Emergency': 'error',
    'High': 'warning',
    'Medium': 'info',
    'Low': 'success'
  };
  return priorityMap[priority] || 'info';
}

function getStatusIcon(status) {
  const icons = {
    'Submitted': '📝',
    'Received': '📥',
    'Assigned': '👥',
    'In Progress': '🔄',
    'Resolved': '✅'
  };
  return icons[status] || '📋';
}

function formatDateTime(dateString) {
  return new Date(dateString).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Modal Functions
function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.add('hidden');
  });
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
  }
}

// Global utility functions
window.setTrackId = function(id) {
  const trackInput = document.getElementById('trackId');
  if (trackInput) {
    trackInput.value = id;
    trackComplaint();
  }
};

window.closeModal = closeModal;

// Application Initialization
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 CivicConnect - Municipal Management Platform Initializing...');
  
  try {
    // Setup navigation event listeners
    document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const section = btn.dataset.section;
        navigateToSection(section);
      });
    });

    // Setup hero buttons
    document.querySelectorAll('[data-section]').forEach(btn => {
      if (!btn.classList.contains('nav-btn') && !btn.classList.contains('mobile-nav-btn')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const section = btn.dataset.section;
          navigateToSection(section);
        });
      }
    });

    // Setup category selection
    document.querySelectorAll('.category-option').forEach(option => {
      option.addEventListener('click', (e) => {
        selectCategory(option.dataset.category);
      });
    });

    // Setup form submission
    const complaintForm = document.getElementById('complaintForm');
    if (complaintForm) {
      complaintForm.addEventListener('submit', submitComplaint);
    }

    // Setup tracking
    const trackBtn = document.getElementById('trackBtn');
    const trackInput = document.getElementById('trackId');
    
    if (trackBtn) trackBtn.addEventListener('click', trackComplaint);
    if (trackInput) {
      trackInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') trackComplaint();
      });
    }

    // Setup dashboard login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', handleLogin);
    }

    // Setup character counter
    const description = document.getElementById('description');
    if (description) {
      description.addEventListener('input', updateCharacterCount);
    }

    // Setup photo upload
    const uploadArea = document.getElementById('uploadArea');
    const photoInput = document.getElementById('photoInput');

    if (uploadArea && photoInput) {
      uploadArea.addEventListener('click', () => photoInput.click());
      
      uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--color-primary)';
      });

      uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--color-border)';
      });

      uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--color-border)';
        const files = Array.from(e.dataTransfer.files);
        handlePhotoUpload(files);
      });

      photoInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        handlePhotoUpload(files);
      });
    }

    // Setup current location button
    const locationBtn = document.getElementById('useCurrentLocation');
    if (locationBtn) {
      locationBtn.addEventListener('click', useCurrentLocation);
    }

    // Setup notification preferences
    const smsCheckbox = document.getElementById('enableSMS');
    const whatsappCheckbox = document.getElementById('enableWhatsApp');
    const emailCheckbox = document.getElementById('enableEmail');

    if (smsCheckbox) {
      smsCheckbox.addEventListener('change', (e) => {
        appState.notificationPreferences.sms = e.target.checked;
      });
    }

    if (whatsappCheckbox) {
      whatsappCheckbox.addEventListener('change', (e) => {
        appState.notificationPreferences.whatsapp = e.target.checked;
      });
    }

    if (emailCheckbox) {
      emailCheckbox.addEventListener('change', (e) => {
        appState.notificationPreferences.email = e.target.checked;
      });
    }

    // Setup dashboard controls
    const logoutBtn = document.getElementById('logoutBtn');
    const fieldModeBtn = document.getElementById('fieldModeBtn');
    const exitFieldMode = document.getElementById('exitFieldMode');

    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (fieldModeBtn) fieldModeBtn.addEventListener('click', toggleFieldMode);
    if (exitFieldMode) exitFieldMode.addEventListener('click', toggleFieldMode);

    // Setup communication actions
    const bulkSMS = document.getElementById('bulkSMS');
    const whatsappBroadcast = document.getElementById('whatsappBroadcast');
    const emergencyAlert = document.getElementById('emergencyAlert');
    const templateManager = document.getElementById('templateManager');

    if (bulkSMS) bulkSMS.addEventListener('click', sendBulkSMS);
    if (whatsappBroadcast) whatsappBroadcast.addEventListener('click', broadcastWhatsApp);
    if (emergencyAlert) emergencyAlert.addEventListener('click', sendEmergencyAlert);
    if (templateManager) templateManager.addEventListener('click', manageTemplates);

    // Setup field tools
    const gpsLocation = document.getElementById('gpsLocation');
    const cameraCapture = document.getElementById('cameraCapture');
    const voiceNote = document.getElementById('voiceNote');
    const quickUpdate = document.getElementById('quickUpdate');

    if (gpsLocation) gpsLocation.addEventListener('click', useGPSLocation);
    if (cameraCapture) cameraCapture.addEventListener('click', capturePhoto);
    if (voiceNote) voiceNote.addEventListener('click', recordVoiceNote);
    if (quickUpdate) quickUpdate.addEventListener('click', sendQuickUpdate);

    // Setup modal handling
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    });

    // Initialize navigation
    updateNavigationState('home');
    
    console.log('✅ CivicConnect - All components initialized successfully!');
    console.log('🎉 Welcome to CivicConnect - Professional Municipal Management Platform!');
    
  } catch (error) {
    console.error('❌ Error initializing application:', error);
    alert('Error initializing application. Please refresh the page.');
  }
});

// Performance monitoring
window.addEventListener('load', () => {
  const loadTime = performance.now();
  console.log(`⚡ Application loaded in ${loadTime.toFixed(2)}ms`);
});

console.log('🎨 CivicConnect - JavaScript initialized successfully!');