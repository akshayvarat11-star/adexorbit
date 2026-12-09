import { ChangeDetectionStrategy, Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

interface NavigationItem {
  label: string;
  route: string;
  fragment?: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;
  private fragmentResetPending = false;
  private fragmentWasReached = false;
  private readonly homeNavigationSections = [
    { id: 'hero', label: 'Home' },
    { id: 'intro', label: 'Home' },
    { id: 'platform', label: 'Platform' },
    { id: 'how-it-works', label: 'Platform' },
    { id: 'why', label: 'Platform' },
    { id: 'audiences', label: 'Platform' },
    { id: 'about', label: 'About' },
    { id: 'cta', label: 'Contact Us' },
    { id: 'contact', label: 'Contact Us' }
  ];
  readonly mobileOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeLabel = signal('Home');
  readonly navItems: NavigationItem[] = [
    { label: 'Home', route: '/' },
    { label: 'About', route: '/', fragment: 'about' },
    { label: 'Platform', route: '/', fragment: 'platform' },
    { label: 'Creative Engine', route: '/creative-engine' },
    { label: "Services", route: '/future' },
    { label: 'Contact Us', route: '/', fragment: 'contact' }
  ];

  constructor(private readonly router: Router) {
    let clearFragmentAfterReload = this.wasPageReloaded();
    this.updateActiveLink(this.router.url);
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(event => {
        this.updateActiveLink(event.urlAfterRedirects);
        if (clearFragmentAfterReload) {
          clearFragmentAfterReload = false;
          this.clearHomeSectionFragment(event.urlAfterRedirects);
        }
      });
  }

  private wasPageReloaded(): boolean {
    const navigationEntry = performance.getEntriesByType('navigation').find(
      (entry): entry is PerformanceNavigationTiming => 'type' in entry
    );
    return navigationEntry?.type === 'reload';
  }

  private clearHomeSectionFragment(url: string): void {
    const [pathWithQuery, fragment] = url.split('#', 2);
    const path = pathWithQuery.split('?')[0] || '/';
    if (path !== '/' || !this.homeNavigationSections.some(section => section.id === fragment)) return;
    this.clearFragment(url);
  }

  private clearFragment(url: string): void {
    const fragmentIndex = url.indexOf('#');
    if (fragmentIndex === -1 || this.fragmentResetPending) return;

    this.fragmentResetPending = true;
    void this.router.navigateByUrl(url.slice(0, fragmentIndex), { replaceUrl: true })
      .catch(error => console.error('Unable to clear the URL fragment at the top of the page.', error))
      .finally(() => this.fragmentResetPending = false);
  }

  private updateActiveLink(url: string): void {
    const [pathWithQuery, fragment] = url.split('#', 2);
    this.fragmentWasReached = false;
    const path = pathWithQuery.split('?')[0] || '/';
    if (path === '/creative-engine') {
      this.activeLabel.set('Creative Engine');
      return;
    }
    if (path === '/future') {
      this.activeLabel.set('Services');
      return;
    }
    if (path === '/') {
      this.activeLabel.set(this.homeNavigationSections.find(section => section.id === fragment)?.label ?? this.getActiveHomeSection());
      return;
    }
    this.activeLabel.set('');
  }

  private getActiveHomeSection(): string {
    const headerHeight = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 80;
    const activationLine = headerHeight + 32;
    let activeSection = 'Home';

    for (const section of this.homeNavigationSections) {
      const element = document.getElementById(section.id);
      if (element && element.getBoundingClientRect().top <= activationLine) activeSection = section.label;
    }

    return activeSection;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollY = window.scrollY;
    this.scrolled.set(scrollY > 8);
    const [pathWithQuery] = this.router.url.split('#', 2);
    const path = pathWithQuery.split('?')[0] || '/';
    if (path !== '/') return;

    this.activeLabel.set(this.getActiveHomeSection());
    if (!this.router.url.includes('#') || this.fragmentResetPending) return;
    if (scrollY > 8) {
      this.fragmentWasReached = true;
      return;
    }
    if (!this.fragmentWasReached) return;

    this.clearFragment(this.router.url);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileOpen()) {
      this.closeMenu(true);
    }
  }

  toggleMenu(): void {
    this.mobileOpen.update(open => !open);
  }

  closeMenu(restoreFocus = false): void {
    if (!this.mobileOpen()) return;
    this.mobileOpen.set(false);
    if (restoreFocus) this.menuButton?.nativeElement.focus();
  }

  onMenuKeydown(event: KeyboardEvent): void {
    if (!this.mobileOpen() || event.key !== 'Tab') return;
    const menu = event.currentTarget as HTMLElement;
    const items = Array.from(menu.querySelectorAll<HTMLElement>('a[href]'));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
