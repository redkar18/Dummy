import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TurbulenceGateComponent } from './components/turbulence-gate/turbulence-gate.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { WelcomePhaseComponent } from './components/welcome-phase/welcome-phase.component';
import { ConfessionComponent } from './components/confession/confession.component';

@NgModule({
  declarations: [
    AppComponent,
    TurbulenceGateComponent,
    WelcomePhaseComponent,
    ConfessionComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
