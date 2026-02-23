import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, Validators, FormGroup, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatCheckboxModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  formdata: FormGroup = new FormGroup({
    userName: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', [Validators.required]),
    birthDate: new FormControl(null, [Validators.required]),
    address: new FormControl(''),
    angularSkillLevel: new FormControl(5),
  });

  submitted = false;
  userName = '';
  email = '';
  password = '';
  gender = '';
  address = '';
  angularSkillLevel = 0;
  birthDate: Date | null = null;
  loading = false;

  // Dark mode toggle state required by the template
  isDarkMode = false;

  constructor() {
    const initial = this.formdata.get('angularSkillLevel')?.value;
    this.angularSkillLevel = typeof initial === 'number' ? initial : 0;
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  onSubmit() {
    if (this.formdata.valid) {
      console.log('Submitted', this.formdata.value);
      alert('Form submitted — check console');
    } else {
      this.formdata.markAllAsTouched();
      console.log('Form invalid', this.formdata.value);
    }
  }

  onSliderChange(event: any) {
    const value = event && ('value' in event) ? event.value : event;
    this.angularSkillLevel = value;
    this.formdata.get('angularSkillLevel')?.setValue(value);
  }

  onClickSubmit(data: {
    userName: string;
    email: string;
    password: string;
    gender: string;
    address: string;
    birthDate: Date;
    angularSkillLevel: number;
  }) {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this.submitted = true;
      this.userName = data.userName;
      this.email = data.email;
      this.password = data.password;
      this.gender = data.gender;
      this.address = data.address;
      const controlLevel = this.formdata.get('angularSkillLevel')?.value;
      this.angularSkillLevel = typeof controlLevel === 'number' ? controlLevel : data.angularSkillLevel;
      this.birthDate = data.birthDate;

      if (this.formdata.valid) {
        console.log('Form Submitted!', this.formdata.value);
      } else {
        console.log('Form is not valid!');
      }
    }, 700);
  }
}
