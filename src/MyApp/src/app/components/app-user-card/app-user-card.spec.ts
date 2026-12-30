import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppUserCard } from './app-user-card';

describe('AppUserCard', () => {
  let component: AppUserCard;
  let fixture: ComponentFixture<AppUserCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppUserCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppUserCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
