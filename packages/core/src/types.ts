export type VariableValue = string | number;
export type Variables = Record<string, VariableValue>;
export type Matcher = (args: { conditionText: string; value: VariableValue }) => boolean | null;
