import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-form3',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form3.component.html',
  styleUrls: ['./form3.component.css']
})
export class Form3Component implements OnInit {
  form!: FormGroup;
  submitted = false;
  submitSuccess = false;

  resumeFile: File | null = null;
  passportFile: File | null = null;
  degreeFile: File | null = null;

  resumeError = '';
  passportError = '';
  degreeError = '';

  timezones = [
    'UTC-12:00 Baker Island', 'UTC-11:00 Samoa', 'UTC-10:00 Hawaii',
    'UTC-09:00 Alaska', 'UTC-08:00 Pacific Time (US)', 'UTC-07:00 Mountain Time (US)',
    'UTC-06:00 Central Time (US)', 'UTC-05:00 Eastern Time (US)', 'UTC-04:00 Atlantic Time',
    'UTC-03:00 Buenos Aires', 'UTC-02:00 South Georgia', 'UTC-01:00 Azores',
    'UTC+00:00 London / Lisbon', 'UTC+01:00 Berlin / Paris / Rome',
    'UTC+02:00 Cairo / Johannesburg', 'UTC+03:00 Moscow / Nairobi',
    'UTC+04:00 Dubai / Baku', 'UTC+05:00 Karachi / Tashkent',
    'UTC+05:30 India (IST)', 'UTC+06:00 Dhaka / Almaty',
    'UTC+07:00 Bangkok / Jakarta', 'UTC+08:00 Singapore / Beijing',
    'UTC+09:00 Tokyo / Seoul', 'UTC+09:30 Adelaide', 'UTC+10:00 Sydney / Melbourne',
    'UTC+11:00 Solomon Islands', 'UTC+12:00 Auckland / Fiji'
  ];

  languages = ['English', 'Hindi', 'Spanish', 'French', 'German'];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]{7,20}$/)]],
      hasWorkAuth: ['', Validators.required],
      workPermitNumber: [''],
      permitExpiry: [''],
      sponsorshipRequired: [''],
      internetSpeed: ['', [Validators.required, Validators.min(1), Validators.max(10000)]],
      preferredTimezone: ['', Validators.required],
      availableStartDate: ['', Validators.required],
      languages: [[] as string[]],
      whyPosition: ['', [Validators.required, Validators.minLength(50)]],
      expectedSalary: ['', [Validators.required, Validators.min(1)]],
      declaration: [false, Validators.requiredTrue]
    });

    this.form.get('hasWorkAuth')?.valueChanges.subscribe(val => {
      const permitNum = this.form.get('workPermitNumber');
      const permitExp = this.form.get('permitExpiry');
      const sponsor = this.form.get('sponsorshipRequired');

      if (val === 'yes') {
        permitNum?.setValidators([Validators.required]);
        permitExp?.setValidators([Validators.required]);
        sponsor?.clearValidators();
        sponsor?.setValue('');
      } else if (val === 'no') {
        permitNum?.clearValidators();
        permitNum?.setValue('');
        permitExp?.clearValidators();
        permitExp?.setValue('');
        sponsor?.setValidators([Validators.required]);
      } else {
        permitNum?.clearValidators();
        permitExp?.clearValidators();
        sponsor?.clearValidators();
      }

      permitNum?.updateValueAndValidity();
      permitExp?.updateValueAndValidity();
      sponsor?.updateValueAndValidity();
    });
  }

  get f() { return this.form.controls; }

  isInvalid(fieldName: string): boolean {
    const ctrl = this.form.get(fieldName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched || this.submitted));
  }

  toggleLanguage(lang: string) {
    const current: string[] = this.form.get('languages')?.value || [];
    const idx = current.indexOf(lang);
    if (idx > -1) {
      current.splice(idx, 1);
    } else {
      current.push(lang);
    }
    this.form.get('languages')?.setValue([...current]);
    this.form.get('languages')?.markAsTouched();
  }

  isLangSelected(lang: string): boolean {
    return (this.form.get('languages')?.value || []).includes(lang);
  }

  onFileChange(event: Event, type: 'resume' | 'passport' | 'degree') {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    const maxSize = 5 * 1024 * 1024; // 5MB

    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg', 'image/png'];

    if (file) {
      if (file.size > maxSize) {
        this.setFileError(type, 'File too large. Maximum size is 5MB.');
        this.clearFile(type);
        return;
      }
      if (type === 'passport' && !['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
        this.setFileError(type, 'Only PDF, JPG, or PNG accepted.');
        this.clearFile(type);
        return;
      }
      if (!allowed.includes(file.type)) {
        this.setFileError(type, 'Only PDF, DOC, DOCX, JPG, or PNG accepted.');
        this.clearFile(type);
        return;
      }
      this.setFile(type, file);
      this.setFileError(type, '');
    }
  }

  setFile(type: string, file: File) {
    if (type === 'resume') this.resumeFile = file;
    if (type === 'passport') this.passportFile = file;
    if (type === 'degree') this.degreeFile = file;
  }

  clearFile(type: string) {
    if (type === 'resume') this.resumeFile = null;
    if (type === 'passport') this.passportFile = null;
    if (type === 'degree') this.degreeFile = null;
  }

  setFileError(type: string, msg: string) {
    if (type === 'resume') this.resumeError = msg;
    if (type === 'passport') this.passportError = msg;
    if (type === 'degree') this.degreeError = msg;
  }

  removeFile(type: 'resume' | 'passport' | 'degree') {
    this.clearFile(type);
    this.setFileError(type, '');
  }

  formatBytes(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  onSubmit() {
    this.submitted = true;

    if (!this.resumeFile) this.resumeError = 'Resume is required.';
    if (!this.passportFile) this.passportError = 'Passport copy is required.';
    if (!this.degreeFile) this.degreeError = 'Degree certificate is required.';

    if (this.form.invalid || !this.resumeFile || !this.passportFile || !this.degreeFile) {
      const firstError = document.querySelector('.field-error, .has-error');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    this.submitSuccess = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetForm() {
    this.form.reset({ languages: [], declaration: false });
    this.submitted = false;
    this.submitSuccess = false;
    this.resumeFile = null;
    this.passportFile = null;
    this.degreeFile = null;
    this.resumeError = '';
    this.passportError = '';
    this.degreeError = '';
  }
}
