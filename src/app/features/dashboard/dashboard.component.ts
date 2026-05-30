import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { JobApplicationService } from '../../core/services/job-application.service';
import { DashboardStats } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="dashboard">
      <div class="header">
        <div>
          <h1>Welcome back, {{ getFirstName() }} 👋</h1>
          <p class="subtitle">Here's your job search overview</p>
        </div>
        <a mat-raised-button color="primary" routerLink="/applications/new">
          <mat-icon>add</mat-icon> New Application
        </a>
      </div>

      @if (loading) {
        <div class="loading">
          <mat-spinner></mat-spinner>
        </div>
      }

      @if (!loading && stats) {
        <div class="stats-grid">
          <mat-card class="stat-card total">
            <mat-card-content>
              <mat-icon>work</mat-icon>
              <div class="stat-value">{{ stats.totalApplications }}</div>
              <div class="stat-label">Total Applications</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="stat-card responses">
            <mat-card-content>
              <mat-icon>reply</mat-icon>
              <div class="stat-value">{{ stats.totalResponses }}</div>
              <div class="stat-label">Responses</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="stat-card interviews">
            <mat-card-content>
              <mat-icon>people</mat-icon>
              <div class="stat-value">{{ stats.totalInterviews }}</div>
              <div class="stat-label">Interviews</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="stat-card offers">
            <mat-card-content>
              <mat-icon>emoji_events</mat-icon>
              <div class="stat-value">{{ stats.totalOffers }}</div>
              <div class="stat-label">Offers</div>
            </mat-card-content>
          </mat-card>
          <mat-card class="stat-card rate">
            <mat-card-content>
              <mat-icon>percent</mat-icon>
              <div class="stat-value">{{ stats.responseRate }}%</div>
              <div class="stat-label">Response Rate</div>
            </mat-card-content>
          </mat-card>
        </div>

        <div class="breakdown-grid">
          <mat-card>
            <mat-card-header><mat-card-title>By Status</mat-card-title></mat-card-header>
            <mat-card-content>
              @for (item of getEntries(stats.byStatus); track item[0]) {
                <div class="breakdown-item">
                  <span class="breakdown-label">{{ item[0] }}</span>
                  <div class="breakdown-bar-wrap">
                    <div class="breakdown-bar" [style.width.%]="getPercent(item[1], stats.totalApplications)"></div>
                  </div>
                  <span class="breakdown-count">{{ item[1] }}</span>
                </div>
              }
            </mat-card-content>
          </mat-card>
          <mat-card>
            <mat-card-header><mat-card-title>By Country</mat-card-title></mat-card-header>
            <mat-card-content>
              @for (item of getEntries(stats.byCountry); track item[0]) {
                <div class="breakdown-item">
                  <span class="breakdown-label">{{ item[0] }}</span>
                  <div class="breakdown-bar-wrap">
                    <div class="breakdown-bar country" [style.width.%]="getPercent(item[1], stats.totalApplications)"></div>
                  </div>
                  <span class="breakdown-count">{{ item[1] }}</span>
                </div>
              }
            </mat-card-content>
          </mat-card>
        </div>
      }

      @if (!loading && !stats) {
        <mat-card>
          <mat-card-content>
            <div class="empty-state">
              <mat-icon>analytics</mat-icon>
              <h3>No data yet</h3>
              <p>Add your first application to see stats here.</p>
              <a mat-raised-button color="primary" routerLink="/applications/new">Add Application</a>
            </div>
          </mat-card-content>
        </mat-card>
      }
    </div>
  `,
  styles: [`
    .dashboard { max-width: 1200px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    h1 { margin: 0; font-size: 1.8rem; }
    .subtitle { margin: 4px 0 0; color: #666; }
    .loading { display: flex; justify-content: center; padding: 48px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .stat-card mat-card-content { display: flex; flex-direction: column; align-items: center; padding: 24px 16px; }
    .stat-card mat-icon { font-size: 2rem; width: 2rem; height: 2rem; margin-bottom: 8px; }
    .stat-value { font-size: 2.2rem; font-weight: 700; line-height: 1; }
    .stat-label { font-size: 0.85rem; color: #666; margin-top: 4px; }
    .stat-card.total mat-icon { color: #3f51b5; }
    .stat-card.responses mat-icon { color: #ff9800; }
    .stat-card.interviews mat-icon { color: #2196f3; }
    .stat-card.offers mat-icon { color: #4caf50; }
    .stat-card.rate mat-icon { color: #9c27b0; }
    .breakdown-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .breakdown-item { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .breakdown-label { min-width: 100px; font-size: 0.875rem; }
    .breakdown-bar-wrap { flex: 1; background: #f0f0f0; border-radius: 4px; height: 8px; }
    .breakdown-bar { height: 8px; border-radius: 4px; background: #3f51b5; transition: width 0.3s ease; }
    .breakdown-bar.country { background: #4caf50; }
    .breakdown-count { min-width: 24px; text-align: right; font-weight: 600; font-size: 0.875rem; }
    .empty-state { display: flex; flex-direction: column; align-items: center; padding: 48px; gap: 8px; color: #666; }
    .empty-state mat-icon { font-size: 3rem; width: 3rem; height: 3rem; }
    @media (max-width: 768px) { .breakdown-grid { grid-template-columns: 1fr; } }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = true;

  constructor(private jobService: JobApplicationService, public authService: AuthService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.jobService.getDashboardStats().subscribe({
      next: stats => {
        this.stats = stats;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getFirstName(): string {
    return this.authService.currentUser()?.fullName?.split(' ')[0] ?? '';
  }

  getEntries(obj: { [key: string]: number }) {
    return Object.entries(obj).sort((a, b) => b[1] - a[1]);
  }

  getPercent(value: number, total: number): number {
    return total === 0 ? 0 : Math.round((value / total) * 100);
  }
}