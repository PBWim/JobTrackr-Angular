import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatePipe } from '@angular/common';
import { JobApplicationService } from '../../../core/services/job-application.service';
import { JobApplication } from '../../../core/models/models';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [
    RouterLink, DatePipe, MatTableModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatCardModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatTooltipModule
  ],
  template: `
    <div class="list-container">
      <div class="header">
        <h1>Job Applications</h1>
        <a mat-raised-button color="primary" routerLink="/applications/new">
          <mat-icon>add</mat-icon> New Application
        </a>
      </div>

      @if (loading) {
        <div class="loading"><mat-spinner></mat-spinner></div>
      }

      @if (!loading) {
        <mat-card>
          <mat-card-content>
            @if (applications.length === 0) {
              <div class="empty-state">
                <mat-icon>work_off</mat-icon>
                <h3>No applications yet</h3>
                <p>Start tracking your job search!</p>
                <a mat-raised-button color="primary" routerLink="/applications/new">Add First Application</a>
              </div>
            }

            @if (applications.length > 0) {
              <table mat-table [dataSource]="applications" class="full-width">
                <ng-container matColumnDef="company">
                  <th mat-header-cell *matHeaderCellDef>Company</th>
                  <td mat-cell *matCellDef="let app">
                    <strong>{{ app.companyName }}</strong><br>
                    <small class="role">{{ app.roleTitle }}</small>
                  </td>
                </ng-container>
                <ng-container matColumnDef="country">
                  <th mat-header-cell *matHeaderCellDef>Country</th>
                  <td mat-cell *matCellDef="let app">{{ app.country }}</td>
                </ng-container>
                <ng-container matColumnDef="status">
                  <th mat-header-cell *matHeaderCellDef>Status</th>
                  <td mat-cell *matCellDef="let app">
                    <mat-chip [class]="'status-' + app.status.toLowerCase()">{{ app.status }}</mat-chip>
                  </td>
                </ng-container>
                <ng-container matColumnDef="source">
                  <th mat-header-cell *matHeaderCellDef>Source</th>
                  <td mat-cell *matCellDef="let app">{{ app.source }}</td>
                </ng-container>
                <ng-container matColumnDef="appliedDate">
                  <th mat-header-cell *matHeaderCellDef>Applied</th>
                  <td mat-cell *matCellDef="let app">{{ app.appliedDate | date:'dd MMM yyyy' }}</td>
                </ng-container>
                <ng-container matColumnDef="followUp">
                  <th mat-header-cell *matHeaderCellDef>Follow Up</th>
                  <td mat-cell *matCellDef="let app">
                    <span [class.overdue]="isOverdue(app.followUpDate)">
                      {{ app.followUpDate ? (app.followUpDate | date:'dd MMM yyyy') : '—' }}
                    </span>
                  </td>
                </ng-container>
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>Actions</th>
                  <td mat-cell *matCellDef="let app">
                    <a mat-icon-button [routerLink]="['/applications/edit', app.id]" matTooltip="Edit">
                      <mat-icon>edit</mat-icon>
                    </a>
                    <button mat-icon-button color="warn" (click)="delete(app)" matTooltip="Delete">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
              </table>
            }
          </mat-card-content>
        </mat-card>
      }
    </div>
  `,
  styles: [`
    .list-container { max-width: 1200px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    h1 { margin: 0; }
    .loading { display: flex; justify-content: center; padding: 48px; }
    .full-width { width: 100%; }
    .role { color: #666; }
    .empty-state { display: flex; flex-direction: column; align-items: center; padding: 48px; gap: 8px; color: #666; }
    .empty-state mat-icon { font-size: 3rem; width: 3rem; height: 3rem; }
    .overdue { color: #f44336; font-weight: 500; }
    mat-chip.status-applied { background: #e3f2fd; color: #1565c0; }
    mat-chip.status-screening { background: #fff3e0; color: #e65100; }
    mat-chip.status-interview { background: #e8f5e9; color: #2e7d32; }
    mat-chip.status-technicaltest { background: #f3e5f5; color: #6a1b9a; }
    mat-chip.status-offer { background: #e8f5e9; color: #1b5e20; font-weight: 700; }
    mat-chip.status-rejected { background: #ffebee; color: #c62828; }
    mat-chip.status-withdrawn { background: #f5f5f5; color: #616161; }
  `]
})
export class ApplicationListComponent implements OnInit {
  applications: JobApplication[] = [];
  loading = true;
  displayedColumns = ['company', 'country', 'status', 'source', 'appliedDate', 'followUp', 'actions'];

  constructor(private jobService: JobApplicationService, private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.loading = true;
    this.jobService.getAll().subscribe({
      next: apps => {
        this.applications = apps ?? [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  delete(app: JobApplication) {
    if (!confirm(`Delete application for ${app.companyName}?`)) return;
    this.jobService.delete(app.id).subscribe({
      next: () => {
        this.applications = this.applications.filter(a => a.id !== app.id);
        this.snackBar.open('Application deleted', 'Close', { duration: 3000 });
      }
    });
  }

  isOverdue(date?: string): boolean {
    if (!date) return false;
    return new Date(date) < new Date();
  }
}