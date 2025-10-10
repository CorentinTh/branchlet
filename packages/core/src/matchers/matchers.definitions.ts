import { coerceNumber, createPrefixedMatcher, createRegexMatcher } from './matchers.helpers';

export const eqMatcher = createPrefixedMatcher({
  prefix: '=',
  isConditionMet: ({ value, conditionValue }) => String(value) === conditionValue,
});

export const neqMatcher = createPrefixedMatcher({
  prefix: '!=',
  isConditionMet: ({ value, conditionValue }) => String(value) !== conditionValue,
});

export const gtMatcher = createPrefixedMatcher({
  prefix: '>',
  butNot: ['>='], // to avoid conflict with gteMatcher
  isConditionMet: coerceNumber(({ value, conditionValue }) => value > conditionValue),
});

export const gteMatcher = createPrefixedMatcher({
  prefix: '>=',
  isConditionMet: coerceNumber(({ value, conditionValue }) => value >= conditionValue),
});

export const ltMatcher = createPrefixedMatcher({
  prefix: '<',
  butNot: ['<='], // to avoid conflict with lteMatcher
  isConditionMet: coerceNumber(({ value, conditionValue }) => value < conditionValue),
});

export const lteMatcher = createPrefixedMatcher({
  prefix: '<=',
  isConditionMet: coerceNumber(({ value, conditionValue }) => value <= conditionValue),
});

export const intervalMatcher = createRegexMatcher({
  regex: /^\[(-?\d+)-(-?\d+)\]$/,
  isConditionMet: ({ value, match }) => {
    const numValue = Number(value);
    const min = Number(match[1]);
    const max = Number(match[2]);

    return numValue >= min && numValue <= max;
  },
});

export const defaultMatchers = [
  eqMatcher,
  neqMatcher,
  gtMatcher,
  gteMatcher,
  ltMatcher,
  lteMatcher,
  intervalMatcher,
];
