import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GallaryListComponent } from './gallary-list.component';

describe('GallaryListComponent', () => {
  let component: GallaryListComponent;
  let fixture: ComponentFixture<GallaryListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GallaryListComponent]
    });
    fixture = TestBed.createComponent(GallaryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
