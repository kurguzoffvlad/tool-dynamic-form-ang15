import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolDynamicFormAng15Component } from './tool-dynamic-form-ang15.component';

describe('ToolDynamicFormAng15Component', () => {
  let component: ToolDynamicFormAng15Component;
  let fixture: ComponentFixture<ToolDynamicFormAng15Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ToolDynamicFormAng15Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolDynamicFormAng15Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
