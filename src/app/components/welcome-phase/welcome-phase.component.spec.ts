import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomePhaseComponent } from './welcome-phase.component';

describe('WelcomePhaseComponent', () => {
  let component: WelcomePhaseComponent;
  let fixture: ComponentFixture<WelcomePhaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WelcomePhaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WelcomePhaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
