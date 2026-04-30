import { Component } from '@angular/core';
import { AmexDashboardMenuBarComponent } from '@vn-core-ui-components/ui';

@Component({
  selector: 'app-navbar',
  imports: [AmexDashboardMenuBarComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  activeSection = 'latestStatements';

  [x: string]: string;
}
