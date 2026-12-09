import { AfterViewChecked, ChangeDetectionStrategy, Component, ElementRef, ViewChild, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer implements AfterViewChecked {
  @ViewChild('legalDialog') private legalDialog?: ElementRef<HTMLDialogElement>;
  readonly activeLegal = signal<'privacy' | 'terms' | 'cookies' | null>(null);

  openLegal(document: 'privacy' | 'terms' | 'cookies'): void {
    this.activeLegal.set(document);
  }

  closeLegal(): void {
    this.legalDialog?.nativeElement.close();
    this.activeLegal.set(null);
  }

  onLegalDialogClose(): void {
    this.activeLegal.set(null);
  }

  onLegalDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeLegal();
  }

  ngAfterViewChecked(): void {
    const dialog = this.legalDialog?.nativeElement;
    if (this.activeLegal() && dialog && !dialog.open) dialog.showModal();
  }
}
