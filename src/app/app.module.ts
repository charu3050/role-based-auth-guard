import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router';
import { Menu1Component } from './Menu1/menu1.component';
import { Menu2Component } from './Menu2/menu2.component';
import { AuthGuard } from './guards/auth.guard.component';
import { DashBoardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  { path: '', component: DashBoardComponent },
  {
    path: 'menu1',
    component: Menu1Component,
    data: { role: 'user1' },
    canActivate: [AuthGuard],
  },
  {
    path: 'menu2',
    component: Menu2Component,
    data: { role: 'user2' },
    canActivate: [AuthGuard],
  },
];

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, FormsModule, RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
