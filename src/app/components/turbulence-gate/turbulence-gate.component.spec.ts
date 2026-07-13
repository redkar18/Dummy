import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurbulenceGateComponent } from './turbulence-gate.component';

describe('TurbulenceGateComponent', () => {
  let component: TurbulenceGateComponent;
  let fixture: ComponentFixture<TurbulenceGateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TurbulenceGateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurbulenceGateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
