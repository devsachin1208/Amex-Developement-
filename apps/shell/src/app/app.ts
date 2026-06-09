/* eslint-disable @angular-eslint/prefer-inject */
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';

import {
  AmexDashboardMenuBarComponent,
  AmexNavPortalStyle,
  AmexPageShellComponent,
} from '@vn-core-ui-components/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NxWelcome,
    RouterModule,
    AmexDashboardMenuBarComponent,
    AmexPageShellComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  portalStyle: AmexNavPortalStyle = 'onls';

  portalTitle = 'ONLS Portal';

  pageTitle = 'ONLS Dashboard';

  showHeader = true;

  showFooter = true;

  showSidebar = true;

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
        this.portalStyle = 'onls';

        this.portalTitle = 'Home Portal';

        this.pageTitle = 'Home Dashboard';

        this.router.navigate(['/']);

        break;

      case 'oac':
        this.portalStyle = 'onls';

        this.portalTitle = 'Online Account Services';

        this.pageTitle = 'OAC Dashboard';

        this.router.navigate(['/online-account']);

        break;

      case 'bcrb':
        this.portalStyle = 'onls';

        this.portalTitle = 'BCRB Portal';

        this.pageTitle = 'BCRB Dashboard';

        this.router.navigate(['/bcrb']);

        break;

      case 'statement':
        this.portalStyle = 'onls';

        this.portalTitle = 'Statement Portal';

        this.pageTitle = 'Statement Dashboard';

        this.router.navigate(['/statement']);

        break;

      default:
        this.portalStyle = 'onls';

        this.portalTitle = 'My Portal';

        this.pageTitle = 'Dashboard';

        this.router.navigate(['/']);
    }
  }
}
