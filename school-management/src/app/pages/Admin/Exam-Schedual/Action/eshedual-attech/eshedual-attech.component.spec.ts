import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EshedualAttechComponent } from './eshedual-attech.component';

describe('EshedualAttechComponent', () => {
  let component: EshedualAttechComponent;
  let fixture: ComponentFixture<EshedualAttechComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EshedualAttechComponent]
    });
    fixture = TestBed.createComponent(EshedualAttechComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
