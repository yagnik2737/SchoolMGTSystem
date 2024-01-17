import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ESchedualDetailComponent } from './eschedual-detail.component';

describe('ESchedualDetailComponent', () => {
  let component: ESchedualDetailComponent;
  let fixture: ComponentFixture<ESchedualDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ESchedualDetailComponent]
    });
    fixture = TestBed.createComponent(ESchedualDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
