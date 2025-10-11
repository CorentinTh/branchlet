import type { Matcher, Variables, VariableValue } from './types';
import { defaultMatchers } from './matchers/matchers.definitions';

export function createBranchlet({ matchers = defaultMatchers }: { matchers?: Matcher[] } = {}) {
  const evaluator = createEvaluator({ matchers });
  const expressionParser = createExpressionParser({ evaluator });
  const parse = createParser({ expressionParser });

  return { parse };
}

function createEvaluator({ matchers }: { matchers: Matcher[] }): Matcher {
  return (args) => {
    for (const matcher of matchers) {
      const result = matcher(args);

      if (result !== null) {
        return result;
      }
    }
    return null;
  };
}

function replacePlaceholders({ branch, variableName, value }: {
  branch: { text: string; conditionText?: string };
  variableName: string;
  value: VariableValue;
}) {
  return branch.text.replace(new RegExp(`{\\s*${variableName}\\s*}`, 'g'), String(value));
}

export function splitExpression({ expression }: { expression: string }) {
  return expression.split(/(?<!\\),/).map(part => part.replaceAll('\\,', ',').trim());
}

function createExpressionParser({ evaluator }: { evaluator: Matcher }) {
  return ({ expression, variables }: { expression: string; variables: Variables }) => {
    if (expression === '') {
      return '';
    }

    const parts = splitExpression({ expression });

    const variableName = parts[0].trim();
    const value = variables[variableName];

    if (value === undefined) {
      return `{{ ${variableName} }}`;
    }

    const branches = parts.slice(1).map((part) => {
      if (!part.includes(':')) {
        return { text: part.trim() };
      }

      const [conditionText, ...textParts] = part.split(':');
      return {
        conditionText: conditionText.trim(),
        text: textParts.join(':').trim(),
      };
    });

    for (const branch of branches) {
      if (!branch.conditionText) {
        return replacePlaceholders({ branch, variableName, value });
      }

      const match = evaluator({ conditionText: branch.conditionText, value });

      if (match === true) {
        return replacePlaceholders({ branch, variableName, value });
      }
    }

    // If there are branches but none matched, return an empty string
    if (branches.length > 0) {
      return '';
    }

    return String(value);
  };
}

const bracketedContentRegex = /\{\{((?:[^{}]|\{(?!\{)|\}(?!\}))*)\}\}/g;

export function createParser({ expressionParser }: { expressionParser: (args: { expression: string; variables: Variables }) => string }) {
  return (template: string, variables?: Variables) => {
    if (!variables) {
      return template;
    }

    return template.replace(bracketedContentRegex, (_, expression) => expressionParser({ expression: expression.trim(), variables }));
  };
}
