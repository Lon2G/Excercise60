import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ex28Component } from './ex28.component';

describe('Ex28Component', () => {
  let component: Ex28Component;
  let fixture: ComponentFixture<Ex28Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ex28Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ex28Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
