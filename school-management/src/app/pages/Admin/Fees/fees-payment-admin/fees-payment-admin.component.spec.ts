import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesPaymentAdminComponent } from './fees-payment-admin.component';

describe('FeesPaymentAdminComponent', () => {
  let component: FeesPaymentAdminComponent;
  let fixture: ComponentFixture<FeesPaymentAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeesPaymentAdminComponent]
    });
    fixture = TestBed.createComponent(FeesPaymentAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
