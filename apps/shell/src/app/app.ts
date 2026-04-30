/* eslint-disable @angular-eslint/prefer-inject */
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { AmexDashboardMenuBarComponent } from '@vn-core-ui-components/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NxWelcome, RouterModule, AmexDashboardMenuBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'shell';

  activeLinkId = 'oac';

  links = [
    { id: 'home', label: 'HOME' },
    { id: 'oac', label: 'ONLINE ACCOUNT SERVICES' },
    { id: 'bcrb', label: 'BCRB' },
    { id: 'statement', label: 'STATEMENT' },
  ];

  constructor(private router: Router) {}

  onMenuClick(linkId: string): void {
    this.activeLinkId = linkId;

    switch (linkId) {
      case 'home':
        this.router.navigate(['/']);
        break;

      case 'oac':
        this.router.navigate(['/online-account']);
        break;

      case 'bcrb':
        this.router.navigate(['/bcrb']);
        break;

      case 'statement':
        this.router.navigate(['/statement']);
        break;

      default:
        this.router.navigate(['/']);
    }
  }
}
