import { SERVICES } from '../content/data.js';
import { validateEnquiry } from './enquiry.js';

const good = {
  name: '  Ada  ',
  email: 'ada@example.com',
  organisation: 'Acme',
  service: SERVICES[0].title.en,
  timeline: 'month',
  message: 'We need a new logo and brand guidelines.',
};

describe('validateEnquiry', () => {
  it('accepts a complete enquiry and trims it', () => {
    const r = validateEnquiry(good);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.enquiry.name).toBe('Ada');
      expect(r.bot).toBe(false);
    }
  });

  it('accepts French service names and leaves optional fields empty', () => {
    const r = validateEnquiry({ name: 'B', email: 'b@b.cm', service: SERVICES[2].title.fr, message: 'Un magazine pour notre école.' });
    expect(r.ok).toBe(true);
  });

  it('requires a name, an email and a message', () => {
    const r = validateEnquiry({});
    expect(r).toMatchObject({ ok: false, errors: { name: 'required', email: 'required', message: 'required' } });
  });

  it('checks the email, the lengths and the choices', () => {
    const r = validateEnquiry({ ...good, email: 'not-an-email', name: 'x'.repeat(121), message: 'short', service: 'Hacking', timeline: 'yesterday' });
    expect(r).toMatchObject({ ok: false, errors: { email: 'email', name: 'tooLong', message: 'tooShort', service: 'choice', timeline: 'choice' } });
  });

  it('ignores non-text values', () => {
    const r = validateEnquiry({ ...good, name: ['a', 'b'] });
    expect(r).toMatchObject({ ok: false, errors: { name: 'required' } });
  });

  it('flags the honeypot', () => {
    const r = validateEnquiry({ ...good, website: 'http://spam.example' });
    expect(r).toMatchObject({ ok: true, bot: true });
  });
});
