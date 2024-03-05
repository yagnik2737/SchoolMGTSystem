import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultMarkConfigComponent } from './result-mark-config.component';

describe('ResultMarkConfigComponent', () => {
  let component: ResultMarkConfigComponent;
  let fixture: ComponentFixture<ResultMarkConfigComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResultMarkConfigComponent]
    });
    fixture = TestBed.createComponent(ResultMarkConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
