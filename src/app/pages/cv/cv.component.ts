import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TerminalChromeComponent } from '../../components/terminal-chrome/terminal-chrome.component';
import { cvProfile } from '../../data/cv.data';
import { groupExperiencesByCompany } from '../../data/experience.data';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [RouterLink, TerminalChromeComponent],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent implements OnDestroy {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  profile = cvProfile;
  experienceGroups = groupExperiencesByCompany(this.profile.experiences);
  copied = signal(false);

  printCv(): void {
    if (!this.isBrowser) return;
    window.print();
  }

  async copyShareLink(): Promise<void> {
    if (!this.isBrowser) return;
    const url = this.profile.shareUrl;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
      this.copied.set(true);
      if (this.copyResetTimer) clearTimeout(this.copyResetTimer);
      this.copyResetTimer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }

  ngOnDestroy(): void {
    if (this.copyResetTimer) clearTimeout(this.copyResetTimer);
  }
}
