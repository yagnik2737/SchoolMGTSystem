import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeAmountDetailComponent } from './fee-amount-detail.component';

describe('FeeAmountDetailComponent', () => {
  let component: FeeAmountDetailComponent;
  let fixture: ComponentFixture<FeeAmountDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeeAmountDetailComponent]
    });
    fixture = TestBed.createComponent(FeeAmountDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
