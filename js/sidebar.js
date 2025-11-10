const sidebarContent = `
<div class="sidebar">
  <h2>Admin Panel</h2>
  <a href="dashboard.html" class="active"><i class="fas fa-tachometer-alt me-2"></i>Dashboard</a>
  <a href="all-events.html"><i class="fas fa-calendar-alt me-2"></i>All Events</a>
  <a href="pending-events.html"><i class="fas fa-clock me-2"></i>Pending Events</a>
  <a href="manage-halls.html"><i class="fas fa-building me-2"></i>Manage Halls</a>
  <a href="manage-appointments.html"><i class="fas fa-calendar-check me-2"></i>Manage Appointments</a>
  <a href="../index.html"><i class="fas fa-sign-out-alt me-2"></i>Logout</a>
</div>
`;

document.addEventListener("DOMContentLoaded", function() {
  const placeholder = document.getElementById("sidebar-placeholder");
  if (placeholder) {
    placeholder.innerHTML = sidebarContent;
  }
});
