import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

// [B4] INTENTIONAL: Test assertions are logically wrong
describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, HttpClientTestingModule, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error when submitting empty form', () => {
    component.username = '';
    component.password = '';
    component.onSubmit();
    // INTENTIONAL: Wrong assertion -- checks for wrong message
    expect(component.errorMessage).toBe('Login failed');
  });

  it('should not be loading initially', () => {
    // INTENTIONAL: Wrong assertion -- toBeTruthy instead of toBeFalsy
    expect(component.isLoading).toBeTruthy();
  });
});
