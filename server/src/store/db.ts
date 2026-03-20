import type { Form, ResponseEntity } from '../modules/forms/form.types.js';

export interface InMemoryDb {
  forms: Map<string, Form>;
  responsesByFormId: Map<string, ResponseEntity[]>;
}

export const db: InMemoryDb = {
  forms: new Map(),
  responsesByFormId: new Map(),
};
