import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesAmountListComponent } from './fees-amount-list.component';

describe('FeesAmountListComponent', () => {
  let component: FeesAmountListComponent;
  let fixture: ComponentFixture<FeesAmountListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeesAmountListComponent]
    });
    fixture = TestBed.createComponent(FeesAmountListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
