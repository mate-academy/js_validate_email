'use strict';

describe(`Function 'validateEmail':`, () => {
  const validateEmail = require('./validateEmail');

  it(`should be declared`, () => {
    expect(validateEmail).toBeInstanceOf(Function);
  });

  it(`should return boolean`, () => {
    const result = validateEmail('t@q.c');

    expect(typeof result).toBe('boolean');
  });

  it(`should return 'true' for the valid email`, () => {
    const result = validateEmail('test838@gmail.com');

    expect(result).toBe(true);
  });

  it(`should return 'true' for a short email`, () => {
    const result = validateEmail('t@q.c');

    expect(result).toBe(true);
  });

  it(`should return 'true' for an email with numbers`, () => {
    const result = validateEmail('user123@example123.com');

    expect(result).toBe(true);
  });

  it(`should return 'true' for an email with dots in personal info`, () => {
    const result = validateEmail('john.doe@example.com');

    expect(result).toBe(true);
  });

  it(`should return 'true' for an email with hyphens and underscores`, () => {
    const result = validateEmail('john_doe-123@example.com');

    expect(result).toBe(true);
  });

  it(`should return 'true' for an email with a subdomain`, () => {
    const result = validateEmail('user@mail.example.com');

    expect(result).toBe(true);
  });

  it(`should return 'false' for an email without @ symbol`, () => {
    const result = validateEmail('testexample.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email without personal info`, () => {
    const result = validateEmail('@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email without domain`, () => {
    const result = validateEmail('test@');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email without a dot in domain`, () => {
    const result = validateEmail('false@email');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email starting with a dot`, () => {
    const result = validateEmail('.test@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email with a domain starting with a dot`, () => {
    const result = validateEmail('test@.example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email with personal info ending with a dot`, () => {
    const result = validateEmail('test.@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email with consecutive dots`, () => {
    const result = validateEmail('test..user@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email with spaces`, () => {
    const result = validateEmail('test user@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an email with forbidden characters`, () => {
    const result = validateEmail('test!user@example.com');

    expect(result).toBe(false);
  });

  it(`should return 'false' for an empty string`, () => {
    const result = validateEmail('');

    expect(result).toBe(false);
  });
});
