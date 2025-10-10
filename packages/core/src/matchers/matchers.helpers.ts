import type { Matcher, VariableValue } from '../types';

export function createPrefixedMatcher({
  prefix,
  butNot = [],
  isConditionMet,
}: {
  prefix: string;
  butNot?: string[];
  isConditionMet: (args: { conditionText: string; value: VariableValue; conditionValue: string }) => boolean;
}): Matcher {
  return (args) => {
    if (args.conditionText.startsWith(prefix) && !butNot.some(bn => args.conditionText.startsWith(bn))) {
      return isConditionMet({
        ...args,
        conditionValue: args.conditionText.slice(prefix.length),
      });
    }

    return null;
  };
}

export function coerceNumber(condition: (args: { value: number; conditionValue: number }) => boolean) {
  return (args: { value: VariableValue; conditionValue: string }) => {
    const numValue = Number(args.value);
    const numCondition = Number(args.conditionValue);
    return !Number.isNaN(numValue) && !Number.isNaN(numCondition) && condition({ value: numValue, conditionValue: numCondition });
  };
}

export function createRegexMatcher({
  regex,
  isConditionMet,
}: {
  regex: RegExp;
  isConditionMet: (args: { conditionText: string; value: VariableValue; match: RegExpMatchArray }) => boolean;
}): Matcher {
  return (args) => {
    const match = args.conditionText.match(regex);
    if (match) {
      return isConditionMet({
        ...args,
        match,
      });
    }

    return null;
  };
}
