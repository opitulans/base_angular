import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../models/users/user';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  private fb = inject(FormBuilder);

  user = input<User | null>(null);

  submitted = output<any>();

  form = this.fb.group({
    name: ['', Validators.required],
    username: ['', Validators.required],
    password: [''],
  });

  constructor() {
    effect(() => {
      const user = this.user();

      if (!user) return;

      this.form.patchValue({
        name: user.name,
        username: user.username,
      });
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
