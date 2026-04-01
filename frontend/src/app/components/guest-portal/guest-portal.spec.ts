import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestPortalComponent } from './guest-portal';

describe('GuestPortalComponent', () => {
  let component: GuestPortalComponent;
  let fixture: ComponentFixture<GuestPortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuestPortalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GuestPortalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
