import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTimeTableComponent } from './manage-time-table.component';

describe('ManageTimeTableComponent', () => {
  let component: ManageTimeTableComponent;
  let fixture: ComponentFixture<ManageTimeTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManageTimeTableComponent]
    });
    fixture = TestBed.createComponent(ManageTimeTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
