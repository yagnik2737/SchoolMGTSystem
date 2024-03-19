import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeePayAdminDetailComponent } from './fee-pay-admin-detail.component';

describe('FeePayAdminDetailComponent', () => {
  let component: FeePayAdminDetailComponent;
  let fixture: ComponentFixture<FeePayAdminDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeePayAdminDetailComponent]
    });
    fixture = TestBed.createComponent(FeePayAdminDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
