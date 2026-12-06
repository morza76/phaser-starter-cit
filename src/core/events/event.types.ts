export type EventCallback<T = unknown> = (payload: T) => void;

export type EventMap = Record<string, unknown>;
