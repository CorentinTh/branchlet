import { describe, expect, test } from 'vitest';
import { createBranchlet, createParser, splitExpression } from './branchlet';
import { eqMatcher } from './matchers/matchers.definitions';

describe('branchlet', () => {
  describe('createBranchlet', () => {
    const branchlet = createBranchlet({ matchers: [eqMatcher] });

    test('the variables in the template are replaced by the values provided', () => {
      expect(
        branchlet.parse(
          'Hello {{ name }}, you are {{ age }} years old.',
          { name: 'John', age: 30 },
        ),
      ).toEqual(
        'Hello John, you are 30 years old.',
      );
    });

    test('when no variables are provided, no interpolation is done, the template is returned as is', () => {
      expect(
        branchlet.parse(
          'Hello {{ name }}, you are {{ age }} years old.',
        ),
      ).toEqual(
        'Hello {{ name }}, you are {{ age }} years old.',
      );

      expect(
        branchlet.parse(
          'Hello {{ name }}, you are {{ age }} years old.',
          {},
        ),
      ).toEqual(
        'Hello {{ name }}, you are {{ age }} years old.',
      );

      expect(
        branchlet.parse(
          'Hello {{ name }}, you are {{ age }} years old.',
          { foo: 'bar' },
        ),
      ).toEqual(
        'Hello {{ name }}, you are {{ age }} years old.',
      );
    });

    test('conditional branches gets evaluated, and the first matching branch gets its value to replace the expression', () => {
      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, many items }} in cart.',
          { count: 0 },
        ),
      ).toEqual('You have no items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, many items }} in cart.',
          { count: 1 },
        ),
      ).toEqual('You have one item in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, many items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have many items in cart.');
    });

    test('the variable value can be used in the replacement text using { variableName }', () => {
      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, { count } items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, {count } items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, {count} items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, {      count} items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item, { count } items\\, and { count } is a lot of items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 items, and 42 is a lot of items in cart.');
    });

    test('when no branch matches, the variable value is used as the replacement', () => {
      expect(
        branchlet.parse(
          'You have {{ count, =0:no items, =1:one item }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 in cart.');
    });

    test('a condition value can be empty', () => {
      expect(
        branchlet.parse(
          'Their is {{ count }} item{{ count, =1:, s }} in your cart.',
          { count: 1 },
        ),
      ).toEqual('Their is 1 item in your cart.');

      expect(
        branchlet.parse(
          'Their is {{ count }} item{{ count, =1:, s }} in your cart.',
          { count: 42 },
        ),
      ).toEqual('Their is 42 items in your cart.');
    });

    test('when no matcher is found for a condition, the branch is ignored', () => {
      expect(
        branchlet.parse(
          'You have {{ count, foobar:some items, many items }} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have many items in cart.');

      expect(
        branchlet.parse(
          'You have {{ count, foobar:some items}} in cart.',
          { count: 42 },
        ),
      ).toEqual('You have 42 in cart.');
    });

    test('an empty expressions is replaced by an empty string if variables are provided', () => {
      expect(
        branchlet.parse(
          'Hello {{}}!',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello !');

      expect(
        branchlet.parse(
          'Hello {{   }}!',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello !');
    });

    test('if no variables are provided, empty expression stay as is', () => {
      expect(
        branchlet.parse(
          'Hello {{}}!',
        ),
      ).toEqual('Hello {{}}!');

      expect(
        branchlet.parse(
          'Hello {{   }}!',
        ),
      ).toEqual('Hello {{   }}!');
    });

    test('when multiple expressions without conditions are present, the first one is replaced by the value', () => {
      expect(
        branchlet.parse(
          'Hello {{ name, friend, world }}!',
          { name: 'John' },
        ),
      ).toEqual('Hello friend!');
    });
  });

  describe('createParser', () => {
    const mockExpressionParser = ({ expression }: { expression: string }) => `[${expression}]`;
    const parse = createParser({ expressionParser: mockExpressionParser });

    test('creates a parser which extract expressions between {{ and }} and replace them with the result of the expression parser', () => {
      expect(
        parse(
          'Hello {{ name }}, you are {{ age }} years old.',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello [name], you are [age] years old.');
    });

    test('the spaces around the expressions are trimmed', () => {
      expect(
        parse(
          'Hello {{    name}}, you are {{age   }} years old.',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello [name], you are [age] years old.');
    });

    test('an expression can contain single curly braces', () => {
      expect(
        parse(
          'Hello {{ foo { name } }}.',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello [foo { name }].');
    });

    test('an expression can be empty', () => {
      expect(
        parse(
          'Hello {{}}.',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello [].');
    });

    test('an expression that contains only whitespace is considered empty', () => {
      expect(
        parse(
          'Hello {{   }}.',
          { name: 'John', age: 30 },
        ),
      ).toEqual('Hello [].');
    });
  });

  describe('splitExpression', () => {
    test('splits an expression into parts using commas as separators, ignoring escaped commas, replacing them with a single comma and trimming whitespace', () => {
      expect(
        splitExpression({ expression: 'variable, =0:no items, =1:one item, many\\, many items' }),
      ).toEqual(
        ['variable', '=0:no items', '=1:one item', 'many, many items'],
      );
    });
  });
});
