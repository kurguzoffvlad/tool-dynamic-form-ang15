import { TestBed } from '@angular/core/testing';

import { ToolDynamicFormAng15Service } from './tool-dynamic-form-ang15.service';

describe('ToolDynamicFormAng15Service', () => {
  let service: ToolDynamicFormAng15Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToolDynamicFormAng15Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
