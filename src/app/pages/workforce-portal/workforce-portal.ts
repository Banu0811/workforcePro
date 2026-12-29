import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DecimalPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-workforce-portal',
  standalone: true,
  imports: [FormsModule, DecimalPipe, DatePipe],
  templateUrl: './workforce-portal.html',
  styleUrl: './workforce-portal.css',
})
export class WorkforcePortal {
  private apiUrl = 'http://localhost:5000/api';

  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  currentUser: any = null;

  // Admin dashboard
  dashboard: any = null;
  dashboardLoading = false;

  // Engineer assignments
  assignments: any[] = [];
  assignmentsLoading = false;

  // Timesheets
  timesheets: any[] = [];
  timesheetsLoading = false;

  // Admin pending approvals
  pendingTimesheets: any[] = [];

  // Timesheet submission form
  selectedAssignmentId: number | null = null;
  workDate = this.getToday();
  workingHours: number | null = 8;
  overtimeHours: number | null = 0;
  notes = '';

  submittingTimesheet = false;
  reviewingTimesheetId: number | null = null;

  actionMessage = '';
  actionError = '';

  constructor(private http: HttpClient) {}

  // Login
  login() {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.loading = true;

    this.http
      .post<any>(
        `${this.apiUrl}/auth/login`,
        {
          email: this.email,
          password: this.password,
        },
        { withCredentials: true },
      )
      .subscribe({
        next: (response) => {
          this.currentUser = response.user;
          this.loading = false;

          if (this.currentUser.role === 'ENGINEER') {
            this.loadAssignments();
            this.loadTimesheets();
          }

          if (this.currentUser.role === 'ADMIN') {
            this.loadDashboard();
            this.loadPendingTimesheets();
          }
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Unable to connect to the server.';
          this.loading = false;
        },
      });
  }

  // Logout
  logout() {
    this.http.post(`${this.apiUrl}/auth/logout`, {}, { withCredentials: true }).subscribe({
      next: () => {
        this.currentUser = null;
        this.email = '';
        this.password = '';
        this.errorMessage = '';

        this.dashboard = null;
        this.assignments = [];
        this.timesheets = [];
        this.pendingTimesheets = [];

        this.actionMessage = '';
        this.actionError = '';
      },
      error: () => {
        this.errorMessage = 'Unable to log out. Please try again.';
      },
    });
  }

  // Admin dashboard
  loadDashboard() {
    this.dashboardLoading = true;

    this.http.get<any>(`${this.apiUrl}/admin/dashboard`, { withCredentials: true }).subscribe({
      next: (response) => {
        this.dashboard = response.summary;
        this.dashboardLoading = false;
      },
      error: (error) => {
        console.error('Dashboard error:', error);
        this.dashboardLoading = false;
      },
    });
  }

  // Engineer assignments
  loadAssignments() {
    this.assignmentsLoading = true;

    this.http.get<any>(`${this.apiUrl}/assignments/my`, { withCredentials: true }).subscribe({
      next: (response) => {
        this.assignments = response.data || [];

        if (this.assignments.length > 0) {
          this.selectedAssignmentId = Number(this.assignments[0].assignment_id);
        }

        this.assignmentsLoading = false;
      },
      error: (error) => {
        console.error('Assignments error:', error);
        this.assignmentsLoading = false;
      },
    });
  }

  // Load engineer's own timesheets
  loadTimesheets() {
    this.timesheetsLoading = true;

    this.http.get<any>(`${this.apiUrl}/timesheets`, { withCredentials: true }).subscribe({
      next: (response) => {
        this.timesheets = response.data || [];
        this.timesheetsLoading = false;
      },
      error: (error) => {
        console.error('Timesheets error:', error);
        this.timesheetsLoading = false;
      },
    });
  }

  // Submit engineer timesheet
  submitTimesheet() {
    this.actionMessage = '';
    this.actionError = '';

    const assignment = this.assignments.find(
      (item) => Number(item.assignment_id) === Number(this.selectedAssignmentId),
    );

    if (!assignment) {
      this.actionError = 'Please select an assigned project.';
      return;
    }

    if (
      !this.workDate ||
      !this.workingHours ||
      this.workingHours <= 0 ||
      (this.overtimeHours ?? 0) < 0 ||
      this.workingHours + (this.overtimeHours ?? 0) > 24
    ) {
      this.actionError = 'Please enter valid working hours and date.';
      return;
    }

    const payload = {
      projectId: assignment.project_id,
      siteId: assignment.site_id,
      workDate: this.workDate,
      workingHours: this.workingHours,
      overtimeHours: this.overtimeHours ?? 0,
      notes: this.notes,
    };

    this.submittingTimesheet = true;

    this.http.post<any>(`${this.apiUrl}/timesheets`, payload, { withCredentials: true }).subscribe({
      next: (response) => {
        this.submittingTimesheet = false;

        this.actionMessage = response.message || 'Timesheet submitted successfully.';

        this.workingHours = 8;
        this.overtimeHours = 0;
        this.notes = '';
        this.workDate = this.getToday();

        this.loadTimesheets();
      },
      error: (error) => {
        this.submittingTimesheet = false;

        this.actionError = error.error?.message || 'Unable to submit timesheet.';
      },
    });
  }

  // Admin: load pending timesheets
  loadPendingTimesheets() {
    this.http
      .get<any>(`${this.apiUrl}/timesheets?status=PENDING`, { withCredentials: true })
      .subscribe({
        next: (response) => {
          this.pendingTimesheets = response.data || [];
        },
        error: (error) => {
          console.error('Pending timesheets error:', error);
        },
      });
  }

  // Admin: approve or reject
  reviewTimesheet(id: number, action: 'APPROVED' | 'REJECTED') {
    this.actionMessage = '';
    this.actionError = '';
    this.reviewingTimesheetId = id;

    this.http
      .patch<any>(
        `${this.apiUrl}/timesheets/${id}/review`,
        {
          action,
          comments: '',
        },
        { withCredentials: true },
      )
      .subscribe({
        next: (response) => {
          this.reviewingTimesheetId = null;

          this.actionMessage = response.message || `Timesheet ${action.toLowerCase()}.`;

          this.loadPendingTimesheets();
          this.loadDashboard();
        },
        error: (error) => {
          this.reviewingTimesheetId = null;

          this.actionError = error.error?.message || 'Unable to review timesheet.';
        },
      });
  }

  // Today's date in local YYYY-MM-DD format
  private getToday(): string {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
