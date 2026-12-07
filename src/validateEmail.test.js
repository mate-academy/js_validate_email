'use strict';

describe(`Function 'validateEmail':`, () => {
  const validateEmail = require('./validateEmail');

  it('should be declared', () => {
    expect(validateEmail).toBeInstanceOf(Function);
  });

  it('should return boolean', () => {
    expect(typeof validateEmail('test@mail.com')).toBe('boolean');
  });

  it('should accept a valid email', () => {
    expect(validateEmail('test@mail.com')).toBe(true);
  });

  it('should accept a short valid email', () => {
    expect(validateEmail('t@q.c')).toBe(true);
  });

  it('should accept an email with digits', () => {
    expect(validateEmail('test123@mail.com')).toBe(true);
  });

  it('should accept hyphen and underscore', () => {
    expect(validateEmail('test-user_1@mail.com')).toBe(true);
  });

  it('should accept a dot in personal info', () => {
    expect(validateEmail('first.last@mail.com')).toBe(true);
  });

  it('should reject an email without @', () => {
    expect(validateEmail('testmail.com')).toBe(false);
  });

  it('should reject an email without a domain', () => {
    expect(validateEmail('test@')).toBe(false);
  });

  it('should reject an email without a domain extension', () => {
    expect(validateEmail('false@email')).toBe(false);
  });

  it('should reject an email without personal info', () => {
    expect(validateEmail('@mail.com')).toBe(false);
  });

  it('should reject a dot at the beginning', () => {
    expect(validateEmail('.test@mail.com')).toBe(false);
  });

  it('should reject a dot at the end of personal info', () => {
    expect(validateEmail('test.@mail.com')).toBe(false);
  });

  it('should reject double dots', () => {
    expect(validateEmail('test..user@mail.com')).toBe(false);
  });

  it('should reject a dot at the start of domain', () => {
    expect(validateEmail('test@.mail.com')).toBe(false);
  });

  it('should reject an exclamation mark', () => {
    expect(validateEmail('test!user@mail.com')).toBe(false);
  });

  it('should reject a plus sign', () => {
    expect(validateEmail('test+user@mail.com')).toBe(false);
  });

  it('should reject spaces', () => {
    expect(validateEmail('test user@mail.com')).toBe(false);
  });
});
