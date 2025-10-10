import { describe, expect, test } from 'vitest';
import { eqMatcher, gteMatcher, gtMatcher, intervalMatcher, lteMatcher, ltMatcher, neqMatcher } from './matchers.definitions';

describe('matchers definitions', () => {
  describe('eqMatcher', () => {
    test('matches when value is equal the condition value', () => {
      expect(eqMatcher({ value: 42, conditionText: '=42' })).toBe(true);
      expect(eqMatcher({ value: '42', conditionText: '=42' })).toBe(true);
      expect(eqMatcher({ value: 'hello', conditionText: '=hello' })).toBe(true);
      expect(eqMatcher({ value: '', conditionText: '=' })).toBe(true);
      expect(eqMatcher({ value: '=42', conditionText: '==42' })).toBe(true);

      expect(eqMatcher({ value: 'hello', conditionText: '=world' })).toBe(false);
      expect(eqMatcher({ value: 42, conditionText: '=43' })).toBe(false);
      expect(eqMatcher({ value: '42', conditionText: '=43' })).toBe(false);
      expect(eqMatcher({ value: 42, conditionText: '=' })).toBe(false);
    });
  });

  describe('neqMatcher', () => {
    test('matches when value is not equal the condition value', () => {
      expect(neqMatcher({ value: 42, conditionText: '!=42' })).toBe(false);
      expect(neqMatcher({ value: '42', conditionText: '!=42' })).toBe(false);
      expect(neqMatcher({ value: 'hello', conditionText: '!=hello' })).toBe(false);
      expect(neqMatcher({ value: '', conditionText: '!=' })).toBe(false);

      expect(neqMatcher({ value: 'hello', conditionText: '!=world' })).toBe(true);
      expect(neqMatcher({ value: 42, conditionText: '!=43' })).toBe(true);
      expect(neqMatcher({ value: '42', conditionText: '!=43' })).toBe(true);
      expect(neqMatcher({ value: 42, conditionText: '!=' })).toBe(true);
    });
  });

  describe('gtMatcher', () => {
    test('matches when value is greater than condition value', () => {
      expect(gtMatcher({ value: 42, conditionText: '>41' })).toBe(true);
      expect(gtMatcher({ value: 100, conditionText: '>99' })).toBe(true);
      expect(gtMatcher({ value: 0, conditionText: '>-1' })).toBe(true);
      expect(gtMatcher({ value: -5, conditionText: '>-10' })).toBe(true);

      expect(gtMatcher({ value: 42, conditionText: '>42' })).toBe(false);
      expect(gtMatcher({ value: 42, conditionText: '>43' })).toBe(false);
      expect(gtMatcher({ value: 0, conditionText: '>0' })).toBe(false);
    });

    test('returns false when value or condition is not a number', () => {
      expect(gtMatcher({ value: 'hello', conditionText: '>10' })).toBe(false);
      expect(gtMatcher({ value: 42, conditionText: '>world' })).toBe(false);
    });

    test('returns null when condition does not start with >', () => {
      expect(gtMatcher({ value: 42, conditionText: '=42' })).toBe(null);
      expect(gtMatcher({ value: 42, conditionText: '<42' })).toBe(null);
    });

    test('returns null when condition starts with >= to avoid conflict', () => {
      expect(gtMatcher({ value: 42, conditionText: '>=42' })).toBe(null);
    });
  });

  describe('gteMatcher', () => {
    test('matches when value is greater than or equal to condition value', () => {
      expect(gteMatcher({ value: 42, conditionText: '>=42' })).toBe(true);
      expect(gteMatcher({ value: 42, conditionText: '>=41' })).toBe(true);
      expect(gteMatcher({ value: 100, conditionText: '>=100' })).toBe(true);
      expect(gteMatcher({ value: 0, conditionText: '>=0' })).toBe(true);
      expect(gteMatcher({ value: -5, conditionText: '>=-10' })).toBe(true);

      expect(gteMatcher({ value: 42, conditionText: '>=43' })).toBe(false);
      expect(gteMatcher({ value: 0, conditionText: '>=1' })).toBe(false);
    });

    test('returns false when value or condition is not a number', () => {
      expect(gteMatcher({ value: 'hello', conditionText: '>=10' })).toBe(false);
      expect(gteMatcher({ value: 42, conditionText: '>=world' })).toBe(false);
    });

    test('returns null when condition does not start with >=', () => {
      expect(gteMatcher({ value: 42, conditionText: '=42' })).toBe(null);
      expect(gteMatcher({ value: 42, conditionText: '>42' })).toBe(null);
    });
  });

  describe('ltMatcher', () => {
    test('matches when value is less than condition value', () => {
      expect(ltMatcher({ value: 41, conditionText: '<42' })).toBe(true);
      expect(ltMatcher({ value: 99, conditionText: '<100' })).toBe(true);
      expect(ltMatcher({ value: -1, conditionText: '<0' })).toBe(true);
      expect(ltMatcher({ value: -10, conditionText: '<-5' })).toBe(true);

      expect(ltMatcher({ value: 42, conditionText: '<42' })).toBe(false);
      expect(ltMatcher({ value: 43, conditionText: '<42' })).toBe(false);
      expect(ltMatcher({ value: 0, conditionText: '<0' })).toBe(false);
    });

    test('returns false when value or condition is not a number', () => {
      expect(ltMatcher({ value: 'hello', conditionText: '<10' })).toBe(false);
      expect(ltMatcher({ value: 42, conditionText: '<world' })).toBe(false);
    });

    test('returns null when condition does not start with <', () => {
      expect(ltMatcher({ value: 42, conditionText: '=42' })).toBe(null);
      expect(ltMatcher({ value: 42, conditionText: '>42' })).toBe(null);
    });

    test('returns null when condition starts with <= to avoid conflict', () => {
      expect(ltMatcher({ value: 42, conditionText: '<=42' })).toBe(null);
    });
  });

  describe('lteMatcher', () => {
    test('matches when value is less than or equal to condition value', () => {
      expect(lteMatcher({ value: 42, conditionText: '<=42' })).toBe(true);
      expect(lteMatcher({ value: 41, conditionText: '<=42' })).toBe(true);
      expect(lteMatcher({ value: 100, conditionText: '<=100' })).toBe(true);
      expect(lteMatcher({ value: 0, conditionText: '<=0' })).toBe(true);
      expect(lteMatcher({ value: -10, conditionText: '<=-5' })).toBe(true);

      expect(lteMatcher({ value: 43, conditionText: '<=42' })).toBe(false);
      expect(lteMatcher({ value: 1, conditionText: '<=0' })).toBe(false);
    });

    test('returns false when value or condition is not a number', () => {
      expect(lteMatcher({ value: 'hello', conditionText: '<=10' })).toBe(false);
      expect(lteMatcher({ value: 42, conditionText: '<=world' })).toBe(false);
    });

    test('returns null when condition does not start with <=', () => {
      expect(lteMatcher({ value: 42, conditionText: '=42' })).toBe(null);
      expect(lteMatcher({ value: 42, conditionText: '<42' })).toBe(null);
    });
  });

  describe('intervalMatcher', () => {
    test('matches when value is within the interval (inclusive)', () => {
      expect(intervalMatcher({ value: 5, conditionText: '[0-10]' })).toBe(true);
      expect(intervalMatcher({ value: 0, conditionText: '[0-10]' })).toBe(true);
      expect(intervalMatcher({ value: 10, conditionText: '[0-10]' })).toBe(true);
      expect(intervalMatcher({ value: 42, conditionText: '[1-100]' })).toBe(true);
      expect(intervalMatcher({ value: -5, conditionText: '[-10-0]' })).toBe(true);
      expect(intervalMatcher({ value: -5, conditionText: '[-10--4]' })).toBe(true);
      expect(intervalMatcher({ value: 0, conditionText: '[-10-10]' })).toBe(true);

      expect(intervalMatcher({ value: 11, conditionText: '[0-10]' })).toBe(false);
      expect(intervalMatcher({ value: -1, conditionText: '[0-10]' })).toBe(false);
      expect(intervalMatcher({ value: 101, conditionText: '[1-100]' })).toBe(false);
      expect(intervalMatcher({ value: -5, conditionText: '[-10--6]' })).toBe(false);
    });

    test('returns null when condition does not match interval pattern', () => {
      expect(intervalMatcher({ value: 5, conditionText: '0-10' })).toBe(null);
      expect(intervalMatcher({ value: 5, conditionText: '[0,10]' })).toBe(null);
      expect(intervalMatcher({ value: 5, conditionText: '=5' })).toBe(null);
      expect(intervalMatcher({ value: 5, conditionText: '>5' })).toBe(null);
      expect(intervalMatcher({ value: 5, conditionText: '[0-10' })).toBe(null);
      expect(intervalMatcher({ value: 5, conditionText: '0-10]' })).toBe(null);
    });
  });
});
