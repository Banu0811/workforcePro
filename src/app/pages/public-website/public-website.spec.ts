import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicWebsite } from './public-website';

describe('PublicWebsite', () => {
  let component: PublicWebsite;
  let fixture: ComponentFixture<PublicWebsite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicWebsite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicWebsite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
