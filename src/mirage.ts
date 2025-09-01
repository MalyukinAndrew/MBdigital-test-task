import { createServer, Model, Response } from 'miragejs';
import type { User, Course } from './types';

export interface UserWithPassword extends User {
  password: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

function findUserByEmail(schema: any, email: string): UserWithPassword | null {
  try {
    const user = schema.users.findBy({ email });
    return user || null;
  } catch {
    return null;
  }
}

export function makeServer(environment = 'development') {
  return createServer({
    environment,

    models: {
      user: Model.extend<Partial<UserWithPassword>>({}),
      course: Model.extend<Partial<Course>>({}),
    },

    seeds(server) {
      server.create('course', {
        id: '1',
        title: 'React for Beginners',
        description: 'Learn React from scratch',
        price: 49.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '2',
        title: 'Advanced TypeScript',
        description: 'Master TypeScript with real projects',
        price: 69.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '3',
        title: 'Node.js & Express',
        description: 'Backend development with Node',
        price: 59.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '4',
        title: 'GraphQL Essentials',
        description: 'Learn how to build GraphQL APIs',
        price: 79.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '5',
        title: 'Docker & Kubernetes',
        description: 'Containerize and deploy applications',
        price: 89.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '6',
        title: 'React Native Basics',
        description: 'Build mobile apps with React Native',
        price: 59.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
      server.create('course', {
        id: '7',
        title: 'Fullstack Project',
        description: 'Build a fullstack project with MERN',
        price: 99.99,
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      });
    },

    routes() {
      this.namespace = 'api';

      this.get('/courses', (schema) => {
        return schema.courses.all().models;
      });

      // Register endpoint
      this.post('/register', (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as RegisterRequest;
        const { name, email, password } = attrs;

        const existingUser = findUserByEmail(schema, email);
        if (existingUser) {
          return new Response(
            400,
            {},
            {
              error: 'User with this email already exists',
              field: 'email',
            }
          );
        }

        // Create new user
        const user = schema.users.create({
          id: Date.now().toString(),
          name,
          email,
          password,
        });

        return new Response(
          201,
          {},
          {
            message: 'User registered successfully',
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
            },
          }
        );
      });

      // Login endpoint
      this.post('/login', (schema, request) => {
        const attrs = JSON.parse(request.requestBody) as LoginRequest;
        const { email, password } = attrs;

        // Find user by email
        const user = findUserByEmail(schema, email);

        if (!user) {
          return new Response(
            401,
            {},
            {
              error: 'Invalid email or password',
              field: 'email',
            }
          );
        }

        // Check password
        if (user.password !== password) {
          return new Response(
            401,
            {},
            {
              error: 'Invalid email or password',
              field: 'password',
            }
          );
        }

        return new Response(
          200,
          {},
          {
            message: 'Login successful',
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
            },
          }
        );
      });
    },
  });
}
