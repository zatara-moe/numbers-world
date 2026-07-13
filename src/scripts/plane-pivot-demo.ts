/**
 * plane-pivot-demo.ts (island) — the interactive grid on the /planes hub.
 *
 * A 3x3 grid. The four corners (1,3,7,9) start present but with their link
 * cells empty, so they read as isolated. Toggling the centre 5 on connects
 * every corner (no corner can isolate when the 5 is present); toggling it off
 * isolates them again. This demonstrates the pivot mechanic from isolation.ts
 * without recomputing it: the isolation rule (present 5 => no isolation) is the
 * single fact the demo shows.
 */

// Grid positions, matching planes.ts GRID_POS.
const LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
const CORNERS = [1, 3, 7, 9];

class PlanePivotDemo extends HTMLElement {
  private fiveOn = false;

  connectedCallback() {
    this.innerHTML = `
      <div class="pd">
        <div class="pd-grid" role="img" aria-label="A three by three numerology grid with a togglable centre 5.">
          ${LAYOUT.map(
            (row) =>
              `<div class="pd-row">${row
                .map((n) => {
                  const isCorner = CORNERS.includes(n);
                  const isFive = n === 5;
                  return `<div class="pd-cell${isCorner ? ' pd-corner' : ''}${isFive ? ' pd-five' : ''}" data-n="${n}">${n}</div>`;
                })
                .join('')}</div>`,
          ).join('')}
        </div>
        <div class="pd-controls">
          <button class="pd-toggle" type="button" aria-pressed="false">
            <span class="pd-toggle-track"><span class="pd-toggle-knob"></span></span>
            <span class="pd-toggle-lab">Place a 5 at the centre</span>
          </button>
          <p class="pd-status" aria-live="polite"></p>
        </div>
      </div>`;

    const btn = this.querySelector('.pd-toggle') as HTMLButtonElement;
    btn.addEventListener('click', () => {
      this.fiveOn = !this.fiveOn;
      btn.setAttribute('aria-pressed', String(this.fiveOn));
      this.paint();
    });
    this.paint();
  }

  private paint() {
    const cells = Array.from(this.querySelectorAll('.pd-cell')) as HTMLElement[];
    const five = cells.find((c) => c.dataset.n === '5')!;
    five.classList.toggle('pd-five-on', this.fiveOn);

    // Corners: connected when the 5 is present, isolated when absent.
    for (const c of cells) {
      const n = Number(c.dataset.n);
      if (CORNERS.includes(n)) {
        c.classList.toggle('pd-isolated', !this.fiveOn);
        c.classList.toggle('pd-connected', this.fiveOn);
      }
    }

    const status = this.querySelector('.pd-status') as HTMLElement;
    const lab = this.querySelector('.pd-toggle-lab') as HTMLElement;
    if (this.fiveOn) {
      lab.textContent = 'Remove the 5';
      status.textContent =
        'With the 5 present, no corner can isolate. Every corner is in reach of the rest of the grid.';
    } else {
      lab.textContent = 'Place a 5 at the centre';
      status.textContent =
        'With no 5, the corners can cut off from the chart. Each is left on its own.';
    }
  }
}

customElements.define('plane-pivot-demo', PlanePivotDemo);
