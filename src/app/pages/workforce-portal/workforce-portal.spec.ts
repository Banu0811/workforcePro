import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkforcePortal } from './workforce-portal';

describe('WorkforcePortal', () => {
  let component: WorkforcePortal;
  let fixture: ComponentFixture<WorkforcePortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkforcePortal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkforcePortal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
