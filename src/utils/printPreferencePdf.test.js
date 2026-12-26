import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildPreferencePdfHtml, printPreferencePdf } from './printPreferencePdf.js';

const sampleShortlist = [
  {
    id: '010G',
    uniCode: '010G',
    courseCode: '010',
    courseName: 'ENGINEERING (TM) <Test>',
    university: 'UNIVERSITY OF MORATUWA',
    isAllIsland: false,
    hasAptitudeTest: false,
    duration: '4 years',
    medium: 'English',
    olRequirements: null,
    cutoffs: { Colombo: 1.6254 },
  },
  {
    id: '019A',
    uniCode: '019A',
    courseCode: '019',
    courseName: 'ARTS',
    university: 'UNIVERSITY OF COLOMBO',
    isAllIsland: true,
    hasAptitudeTest: true,
    duration: '3 years / 4 years (Hons)',
    medium: 'Sinhala / Tamil / English',
    olRequirements: 'O/L: English (C)',
    cutoffs: { Colombo: 1.6852 },
  },
];

describe('printPreferencePdf utilities', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('renders structured A4 PDF HTML with profile, ordered rows, margins, and XSS escaping', () => {
    const html = buildPreferencePdfHtml({
      shortlist: sampleShortlist,
      district: 'Colombo',
      stream: 'Physical Science',
      selectedSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      zScore: 1.65,
      borderlineMargin: 0.1,
      metadata: {
        cutoffYear: '2024/2025 (G.C.E. A/L Examination 2024, after re-scrutiny)',
        disclaimer: 'Cut-off marks may vary between years.',
      },
      generatedAt: new Date('2026-12-26T00:00:00Z'),
    });

    expect(html).toContain('@page');
    expect(html).toContain('A4 portrait');
    expect(html).toContain('Colombo');
    expect(html).toContain('Physical Science');
    expect(html).toContain('Combined Mathematics • Physics • Chemistry');
    expect(html).toContain('1.6500');

    // Ordered prefs & Uni-Codes
    expect(html).toContain('>01<');
    expect(html).toContain('>02<');
    expect(html).toContain('010G');
    expect(html).toContain('019A');

    // Cutoffs & Margins
    expect(html).toContain('1.6254');
    expect(html).toContain('+0.0246');
    expect(html).toContain('Eligible');
    expect(html).toContain('1.6852');
    expect(html).toContain('-0.0352');
    expect(html).toContain('Borderline');

    // Tags & O/L notes
    expect(html).toContain('All-Island (*)');
    expect(html).toContain('Aptitude Test (#)');
    expect(html).toContain('O/L: English (C)');

    // XSS escaping
    expect(html).not.toContain('<Test>');
    expect(html).toContain('&lt;Test&gt;');
  });

  it('mounts #ugc-print-root & #ugc-print-style, calls window.print, and cleans up on afterprint', () => {
    vi.useFakeTimers();

    const elementsById = new Map();
    const makeEl = (tag) => {
      const el = {
        tagName: tag.toUpperCase(),
        id: '',
        textContent: '',
        innerHTML: '',
        attrs: {},
        setAttribute(k, v) {
          this.attrs[k] = v;
        },
        remove() {
          if (this.id) elementsById.delete(this.id);
        },
      };
      return el;
    };

    const append = (el) => {
      if (el.id) elementsById.set(el.id, el);
    };

    const listeners = {};
    const printSpy = vi.fn();

    vi.stubGlobal('document', {
      title: 'Original Title',
      head: { appendChild: append },
      body: { appendChild: append },
      getElementById: (id) => elementsById.get(id) || null,
      createElement: makeEl,
    });

    vi.stubGlobal('window', {
      print: printSpy,
      addEventListener: (event, fn) => {
        listeners[event] = fn;
      },
      requestAnimationFrame: (cb) => cb(),
    });

    printPreferencePdf({
      shortlist: sampleShortlist,
      district: 'Colombo',
      stream: 'Physical Science',
      selectedSubjects: ['Combined Mathematics', 'Physics', 'Chemistry'],
      zScore: 1.65,
      borderlineMargin: 0.1,
      metadata: {},
    });

    const styleEl = elementsById.get('ugc-print-style');
    const rootEl = elementsById.get('ugc-print-root');

    expect(styleEl).toBeTruthy();
    expect(styleEl.textContent).toContain('@media print');
    expect(styleEl.textContent).toContain('body > *:not(#ugc-print-root)');
    expect(styleEl.textContent).toContain('display: none !important');
    expect(rootEl).toBeTruthy();
    expect(rootEl.innerHTML).toContain('010G');
    expect(rootEl.innerHTML).toContain('019A');
    expect(document.title).toBe('UGC_Preference_List_Colombo_Physical_Science');
    expect(printSpy).toHaveBeenCalledTimes(1);

    // Cleanup on afterprint
    listeners.afterprint();
    expect(elementsById.get('ugc-print-root')).toBeUndefined();
    expect(elementsById.get('ugc-print-style')).toBeUndefined();
    expect(document.title).toBe('Original Title');
  });
});
