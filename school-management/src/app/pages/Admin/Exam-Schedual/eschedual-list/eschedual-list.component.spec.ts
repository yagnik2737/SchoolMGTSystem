import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ESchedualListComponent } from './eschedual-list.component';

describe('ESchedualListComponent', () => {
  let component: ESchedualListComponent;
  let fixture: ComponentFixture<ESchedualListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ESchedualListComponent]
    });
    fixture = TestBed.createComponent(ESchedualListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
