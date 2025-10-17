import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { UserRegisterComponent } from './user-register.component';
import { UserService } from '../services/user.service';

describe('UserRegisterComponent', () => {
  let component: UserRegisterComponent;
  let fixture: ComponentFixture<UserRegisterComponent>;
  let userService: jasmine.SpyObj<UserService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', ['createUser']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [UserRegisterComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: UserService, useValue: userServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    })
    .compileComponents();

    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    fixture = TestBed.createComponent(UserRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with empty values', () => {
    expect(component.registerForm.get('name')?.value).toBe('');
    expect(component.registerForm.get('email')?.value).toBe('');
    expect(component.registerForm.get('password')?.value).toBe('');
    expect(component.registerForm.get('confirmPassword')?.value).toBe('');
  });

  it('should validate required fields', () => {
    const form = component.registerForm;
    expect(form.valid).toBeFalsy();

    form.controls['name'].setValue('');
    form.controls['email'].setValue('');
    form.controls['password'].setValue('');
    form.controls['confirmPassword'].setValue('');

    expect(form.controls['name'].hasError('required')).toBeTruthy();
    expect(form.controls['email'].hasError('required')).toBeTruthy();
    expect(form.controls['password'].hasError('required')).toBeTruthy();
    expect(form.controls['confirmPassword'].hasError('required')).toBeTruthy();
  });

  it('should validate email format', () => {
    const emailControl = component.registerForm.controls['email'];
    
    emailControl.setValue('invalid-email');
    expect(emailControl.hasError('email')).toBeTruthy();

    emailControl.setValue('valid@email.com');
    expect(emailControl.hasError('email')).toBeFalsy();
  });

  it('should validate password minimum length', () => {
    const passwordControl = component.registerForm.controls['password'];
    
    passwordControl.setValue('12345');
    expect(passwordControl.hasError('minlength')).toBeTruthy();

    passwordControl.setValue('123456');
    expect(passwordControl.hasError('minlength')).toBeFalsy();
  });

  it('should validate password match', () => {
    const form = component.registerForm;
    
    form.controls['password'].setValue('password123');
    form.controls['confirmPassword'].setValue('password456');
    
    expect(form.controls['confirmPassword'].hasError('passwordMismatch')).toBeTruthy();

    form.controls['confirmPassword'].setValue('password123');
    expect(form.controls['confirmPassword'].hasError('passwordMismatch')).toBeFalsy();
  });

  it('should submit form with valid data', (done) => {
    const mockUser = {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      createdAt: new Date().toISOString()
    };

    userService.createUser.and.returnValue(of(mockUser));

    component.registerForm.setValue({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123'
    });

    component.onSubmit();

    expect(userService.createUser).toHaveBeenCalledWith({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });

    setTimeout(() => {
      expect(component.successMessage).toBe('User registered successfully! Redirecting to login...');
      expect(component.loading).toBeFalsy();
      done();
    }, 100);
  });

  it('should handle registration error', () => {
    const errorResponse = { error: { message: 'Email already exists' } };
    userService.createUser.and.returnValue(throwError(() => errorResponse));

    component.registerForm.setValue({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123'
    });

    component.onSubmit();

    expect(component.errorMessage).toBe('Email already exists');
    expect(component.loading).toBeFalsy();
  });

  it('should not submit form with invalid data', () => {
    component.registerForm.setValue({
      name: '',
      email: 'invalid-email',
      password: '123',
      confirmPassword: '456'
    });

    component.onSubmit();

    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should navigate to login after successful registration', (done) => {
    const mockUser = {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      createdAt: new Date().toISOString()
    };

    userService.createUser.and.returnValue(of(mockUser));

    component.registerForm.setValue({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123'
    });

    component.onSubmit();

    setTimeout(() => {
      expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
      done();
    }, 2100);
  });
});

