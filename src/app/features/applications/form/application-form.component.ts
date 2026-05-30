import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { JobApplicationService } from '../../../core/services/job-application.service';
import { APPLICATION_STATUSES, APPLICATION_SOURCES } from '../../../core/models/models';

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule,
    MatProgressSpinnerModule, MatSnackBarModule
  ],
  template: `
    <div class="form-container">
      <div class="header">
        <button mat-icon-button routerLink="/applications">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1>{{ isEdit ? 'Edit Application' : 'New Application' }}</h1>
      </div>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Company Name *</mat-label>
                <input matInput formControlName="companyName" />
                <mat-error>Required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Role Title *</mat-label>
                <input matInput formControlName="roleTitle" />
                <mat-error>Required</mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Country *</mat-label>
                <input matInput formControlName="country" placeholder="e.g. Ireland" />
                <mat-error>Required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Job URL</mat-label>
                <input matInput formControlName="jobUrl" />
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Status *</mat-label>
                <mat-select formControlName="status">
                  <mat-option *ngFor="let s of statuses" [value]="s.value">{{ s.label }}</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Source *</mat-label>
                <mat-select formControlName="source">
                  <mat-option *ngFor="let s of sources" [value]="s.value">{{ s.label }}</mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Applied Date *</mat-label>
                <input matInput [matDatepicker]="appliedPicker" formControlName="appliedDate" />
                <mat-datepicker-toggle matSuffix [for]="appliedPicker"></mat-datepicker-toggle>
                <mat-datepicker #appliedPicker></mat-datepicker>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Follow Up Date</mat-label>
                <input matInput [matDatepicker]="followUpPicker" formControlName="followUpDate" />
                <mat-datepicker-toggle matSuffix [for]="followUpPicker"></mat-datepicker-toggle>
                <mat-datepicker #followUpPicker></mat-datepicker>
              </mat-form-field>
            </div>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Notes</mat-label>
              <textarea matInput formControlName="notes" rows="4" placeholder="Recruiter name, salary range, anything relevant..."></textarea>
            </mat-form-field>

            <div class="form-actions">
              <button mat-stroked-button type="button" routerLink="/applications">Cancel</button>
              <button mat-raised-button color="primary" type="submit" [disabled]="loading">
                <mat-spinner diameter="20" *ngIf="loading"></mat-spinner>
                <span *ngIf="!loading">{{ isEdit ? 'Save Changes' : 'Add Application' }}</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .form-container { max-width: 900px; margin: 0 auto; }
    .header { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; }
    h1 { margin: 0; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    mat-form-field { width: 100%; margin-bottom: 8px; }
    .full-width { width: 100%; }
    .form-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px; }
    @media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }
  `]
})
export class ApplicationFormComponent implements OnInit {
  form: FormGroup;
  loading = false;
  isEdit = false;
  editId: number | null = null;
  statuses = APPLICATION_STATUSES;
  sources = APPLICATION_SOURCES;

  constructor(
    private fb: FormBuilder,
    private jobService: JobApplicationService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      companyName: ['', Validators.required],
      roleTitle: ['', Validators.required],
      country: ['', Validators.required],
      jobUrl: [''],
      notes: [''],
      status: [0, Validators.required],
      source: [0, Validators.required],
      appliedDate: [new Date(), Validators.required],
      followUpDate: [null]
    });
  }

  ngOnInit() {
    this.editId = this.route.snapshot.params['id'] ? +this.route.snapshot.params['id'] : null;
    this.isEdit = !!this.editId;

    if (this.isEdit && this.editId) {
      this.jobService.getById(this.editId).subscribe(app => {
        this.form.patchValue({
          ...app,
          status: APPLICATION_STATUSES.findIndex(s => s.label === app.status),
          source: APPLICATION_SOURCES.findIndex(s => s.label === app.source),
          appliedDate: new Date(app.appliedDate),
          followUpDate: app.followUpDate ? new Date(app.followUpDate) : null
        });
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;

    const payload = {
      ...this.form.value,
      appliedDate: this.form.value.appliedDate?.toISOString(),
      followUpDate: this.form.value.followUpDate?.toISOString() || null
    };

    const request = this.isEdit && this.editId
      ? this.jobService.update(this.editId, payload)
      : this.jobService.create(payload);

    request.subscribe({
      next: () => {
        this.snackBar.open(this.isEdit ? 'Application updated!' : 'Application added!', 'Close', { duration: 3000 });
        this.router.navigate(['/applications']);
      },
      error: () => { this.loading = false; }
    });
  }
}
