'use strict';

describe('Function "validateEmail":', () => {
  const validateEmail = require('./validateEmail');

  it('should be declared', () => {
    expect(validateEmail).toBeInstanceOf(Function);
  });

  it('should return boolean', () => {
    expect(typeof validateEmail('')).toBe('boolean');
  });

  it('should return true for the valid email', () => {
    expect(validateEmail('test838@gmail.com')).toBe(true);
  });

  it('should return false for the invalid email', () => {
    expect(validateEmail('test838@gmail')).toBe(false);
  });

  it('should return false if @ is missing', () => {
    expect(validateEmail('test838gmail.com')).toBe(false);
  });

  it('should return false if dot is missing', () => {
    expect(validateEmail('test838@gmailcom')).toBe(false);
  });

  it('should return true if email is short', () => {
    expect(validateEmail('t@q.c')).toBe(true);
  });

  it('should return true if email contains a dot in personal info', () => {
    expect(validateEmail('te.st@q.c')).toBe(true);
  });

  it(
    'should return true if email contains letters, digits, hyphens' +
      ' and dots in domain',
    () => {
      expect(validateEmail('test@q.c.c')).toBe(true);
    },
  );

  it(
    'should return false if email contains invalid characters in' +
      ' personal info',
    () => {
      expect(validateEmail('te#st@q.c.c')).toBe(false);
      expect(validateEmail('te st@q.c.c')).toBe(false);
      expect(validateEmail('te%st@q.c.c')).toBe(false);
      expect(validateEmail('te!st@q.c.c')).toBe(false);
      expect(validateEmail('te&st@q.c.c')).toBe(false);
      expect(validateEmail('тест@q.c.c')).toBe(false);
    },
  );

  it('should return false if personal_info and domain start with dot', () => {
    expect(validateEmail('.test@q.c.c')).toBe(false);
    expect(validateEmail('test@.q.c.c.')).toBe(false);
  });

  it('should return false if personal info contains two dots', () => {
    expect(validateEmail('te..st@q.c.c')).toBe(false);
  });

  it('should return false if personal info ends with dot', () => {
    expect(validateEmail('test.@q.c.c')).toBe(false);
  });

  it('should return false if two @ symbols are present', () => {
    expect(validateEmail('test@@q.c.c')).toBe(false);
    expect(validateEmail('test@q@c.c')).toBe(false);
  });

  it('should return true if email contains hyphens and underscores', () => {
    expect(validateEmail('te-st@q.c.c')).toBe(true);
    expect(validateEmail('te_st@q.c.c')).toBe(true);
  });

  it('should return false if before or after @ is empty', () => {
    expect(validateEmail('@q.c.c')).toBe(false);
    expect(validateEmail('test@')).toBe(false);
  });

  it('should return false if personal info is empty', () => {
    expect(validateEmail('@q.c.c')).toBe(false);
  });
});
