import { TestBed } from '@angular/core/testing';
import { NgxThemeToggleComponent } from './ngx-theme-toggle.component';

describe('NgxThemeToggleComponent', () => {
  it('centers the reveal on the button and reaches the opposite corner using percentages', async () => {
    const fixture = TestBed.createComponent(NgxThemeToggleComponent);
    fixture.detectChanges();
    const button = fixture.componentInstance.buttonRef.nativeElement;
    spyOn(button, 'getBoundingClientRect').and.returnValue(
      new DOMRect(window.innerWidth * 0.75 - 20, window.innerHeight * 0.75 - 10, 40, 20)
    );
    spyOn(document, 'startViewTransition').and.returnValue({
      ready: Promise.resolve(),
    } as ViewTransition);
    const animate = spyOn(document.documentElement, 'animate');

    fixture.componentInstance.toggleTheme();
    await Promise.resolve();

    const frames = animate.calls.mostRecent().args[0] as Keyframe[];
    expect(frames[0]['clipPath']).toBe('circle(0% at 75% 75%)');
    const end = String(frames[1]['clipPath']).match(/^circle\(([\d.]+)% at 75% 75%\)$/);
    expect(Number(end?.[1])).toBeCloseTo(75 * Math.SQRT2);
  });
});
