import { describe, it, expect } from 'vitest';
import { toTelHref, toPhoneDisplay } from '@/app/_lib/phone';

describe('telèfon clicable', () => {
  it('PH1: href tel: només amb dígits i +', () => {
    expect(toTelHref('+34 600 11 22 33')).toBe('tel:+34600112233');
    expect(toTelHref('938-11.22.33')).toBe('tel:938112233');
  });

  it('PH2: el text visible treu el prefix +34', () => {
    expect(toPhoneDisplay('+34 600 11 22 33')).toBe('600 11 22 33');
    expect(toPhoneDisplay('600 11 22 33')).toBe('600 11 22 33');
  });
});
