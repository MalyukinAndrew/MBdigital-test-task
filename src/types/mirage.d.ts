import { ModelInstance } from 'miragejs';
import { UserWithPassword } from '../mirage';

declare module 'miragejs' {
  interface Registry {
    user: ModelInstance<UserWithPassword>;
  }
}

export {};
