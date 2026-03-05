import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ex27Component } from './ex27.component';

describe('Ex27Component', () => {
  let component: Ex27Component;
  let fixture: ComponentFixture<Ex27Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ex27Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ex27Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
