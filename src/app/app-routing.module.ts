import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { TurbulenceGateComponent } from './components/turbulence-gate/turbulence-gate.component';
import { WelcomePhaseComponent } from './components/welcome-phase/welcome-phase.component';
import { ConfessionComponent } from './components/confession/confession.component';

const routes: Routes = [
  { path: '', component: TurbulenceGateComponent }, // Phase 1
  { path: 'welcome', component: WelcomePhaseComponent }, // Phase 2
  { path: 'confession', component: ConfessionComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
