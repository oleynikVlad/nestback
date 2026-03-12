import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity.js';
import { Badge } from '../entities/badge.entity.js';
import { Post } from '../entities/post.entity.js';
import { TodoIdea } from '../entities/todo-idea.entity.js';
import { BADGE_DEFINITIONS } from '../gamification/constants.js';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Badge)
    private readonly badgeRepository: Repository<Badge>,
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(TodoIdea)
    private readonly todoIdeaRepository: Repository<TodoIdea>,
  ) {}

  async onModuleInit() {
    await this.seedBadges();
    await this.seedUsers();
    await this.seedPosts();
    await this.seedTodoIdeas();
  }

  private async seedBadges() {
    const count = await this.badgeRepository.count();
    if (count > 0) return;

    for (const def of BADGE_DEFINITIONS) {
      const badge = this.badgeRepository.create({
        id: def.id,
        name: def.name,
        description: def.description,
        icon: def.icon,
      });
      await this.badgeRepository.save(badge);
    }
    console.log('Seeded badges');
  }

  private async seedUsers() {
    const count = await this.userRepository.count();
    if (count > 0) return;

    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = [
      {
        username: 'johndoe',
        displayName: 'John Doe',
        email: 'john@example.com',
        password: hashedPassword,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=johndoe',
        bio: 'Full-stack developer passionate about web technologies',
        xp: 450,
        level: 3,
        streak: 5,
      },
      {
        username: 'janedoe',
        displayName: 'Jane Doe',
        email: 'jane@example.com',
        password: hashedPassword,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=janedoe',
        bio: 'UX designer and frontend enthusiast',
        xp: 1200,
        level: 5,
        streak: 12,
      },
      {
        username: 'devmaster',
        displayName: 'Dev Master',
        email: 'devmaster@example.com',
        password: hashedPassword,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=devmaster',
        bio: 'Senior software engineer with 10+ years experience',
        xp: 2800,
        level: 7,
        streak: 30,
      },
      {
        username: 'techwriter',
        displayName: 'Tech Writer',
        email: 'techwriter@example.com',
        password: hashedPassword,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=techwriter',
        bio: 'Technical writer and documentation specialist',
        xp: 750,
        level: 4,
        streak: 3,
      },
    ];

    for (const userData of users) {
      const user = this.userRepository.create(userData);
      await this.userRepository.save(user);
    }
    console.log('Seeded users');
  }

  private async seedPosts() {
    const count = await this.postRepository.count();
    if (count > 0) return;

    const users = await this.userRepository.find();
    if (users.length === 0) return;

    const posts = [
      {
        title: 'Getting Started with NestJS',
        slug: 'getting-started-with-nestjs',
        preview:
          'Learn the fundamentals of NestJS and how to build scalable server-side applications.',
        content:
          "# Getting Started with NestJS\n\nNestJS is a progressive Node.js framework for building efficient and scalable server-side applications. It uses modern JavaScript, is built with TypeScript, and combines elements of OOP, FP, and FRP.\n\n## Why NestJS?\n\n- **TypeScript Support**: Built with and fully supports TypeScript\n- **Modular Architecture**: Organize your code into modules\n- **Dependency Injection**: Built-in DI container\n- **Express/Fastify**: Use your favorite HTTP framework under the hood\n\n## Installation\n\n```bash\nnpm i -g @nestjs/cli\nnest new my-project\n```\n\n## Creating Your First Controller\n\n```typescript\nimport { Controller, Get } from '@nestjs/common';\n\n@Controller('hello')\nexport class HelloController {\n  @Get()\n  getHello(): string {\n    return 'Hello World!';\n  }\n}\n```\n\nThis is just the beginning. NestJS offers much more including guards, pipes, interceptors, and middleware.",
        coverImage:
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
        category: 'programming',
        tags: ['nestjs', 'typescript', 'nodejs', 'backend'],
        readingTime: 5,
        likes: 42,
        views: 1250,
        authorId: users[0].id,
        publishedAt: new Date('2025-12-01'),
      },
      {
        title: 'Modern CSS Techniques for 2026',
        slug: 'modern-css-techniques-2026',
        preview:
          'Explore the latest CSS features that are transforming web design.',
        content:
          '# Modern CSS Techniques for 2026\n\nCSS continues to evolve with powerful new features. Here are the top techniques you should know.\n\n## Container Queries\n\nContainer queries allow you to style elements based on the size of their parent container.\n\n```css\n@container (min-width: 400px) {\n  .card {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}\n```\n\n## CSS Nesting\n\nNative CSS nesting is now widely supported.\n\n```css\n.card {\n  background: white;\n  \n  & .title {\n    font-size: 1.5rem;\n  }\n  \n  &:hover {\n    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  }\n}\n```\n\n## Scroll-Driven Animations\n\nCreate animations that respond to scroll position without JavaScript.',
        coverImage:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
        category: 'design',
        tags: ['css', 'web-design', 'frontend'],
        readingTime: 7,
        likes: 38,
        views: 980,
        authorId: users[1].id,
        publishedAt: new Date('2025-12-15'),
      },
      {
        title: 'Building AI-Powered Applications with LangChain',
        slug: 'building-ai-powered-apps-langchain',
        preview:
          'A comprehensive guide to integrating AI into your applications using LangChain.',
        content:
          '# Building AI-Powered Applications with LangChain\n\nLangChain is a framework for developing applications powered by large language models.\n\n## Key Concepts\n\n- **Chains**: Sequences of calls to LLMs or other utilities\n- **Agents**: LLMs that can use tools\n- **Memory**: Persisting state between calls\n\n## Getting Started\n\n```python\nfrom langchain import OpenAI, LLMChain, PromptTemplate\n\ntemplate = "What is a good name for a company that makes {product}?"\nprompt = PromptTemplate(template=template, input_variables=["product"])\n\nllm = OpenAI(temperature=0.9)\nchain = LLMChain(llm=llm, prompt=prompt)\n\nresult = chain.run("eco-friendly water bottles")\nprint(result)\n```\n\nThis is the future of application development.',
        coverImage:
          'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
        category: 'ai',
        tags: ['ai', 'langchain', 'llm', 'python'],
        readingTime: 10,
        likes: 95,
        views: 3200,
        authorId: users[2].id,
        publishedAt: new Date('2026-01-10'),
      },
      {
        title: 'Docker and Kubernetes: A Practical Guide',
        slug: 'docker-kubernetes-practical-guide',
        preview:
          'Master containerization and orchestration for modern deployment workflows.',
        content:
          '# Docker and Kubernetes: A Practical Guide\n\nContainerization has revolutionized how we deploy and manage applications.\n\n## Docker Basics\n\n```dockerfile\nFROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nEXPOSE 3000\nCMD ["node", "dist/main.js"]\n```\n\n## Kubernetes Deployment\n\n```yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-app\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: my-app\n  template:\n    metadata:\n      labels:\n        app: my-app\n    spec:\n      containers:\n      - name: my-app\n        image: my-app:latest\n        ports:\n        - containerPort: 3000\n```\n\nLearn more about scaling, health checks, and rolling updates.',
        coverImage:
          'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800',
        category: 'devops',
        tags: ['docker', 'kubernetes', 'devops', 'deployment'],
        readingTime: 12,
        likes: 67,
        views: 2100,
        authorId: users[2].id,
        publishedAt: new Date('2026-01-20'),
      },
      {
        title: 'React Server Components Explained',
        slug: 'react-server-components-explained',
        preview:
          'Understand how React Server Components work and when to use them.',
        content:
          "# React Server Components Explained\n\nReact Server Components (RSC) represent a fundamental shift in how we build React applications.\n\n## What are Server Components?\n\nServer Components render exclusively on the server and send their output as HTML to the client. They can:\n\n- Access databases directly\n- Read files from the filesystem\n- Keep sensitive logic on the server\n\n## Client vs Server Components\n\n```tsx\n// Server Component (default)\nasync function BlogPost({ id }) {\n  const post = await db.post.findUnique({ where: { id } });\n  return <article>{post.content}</article>;\n}\n\n// Client Component\n'use client';\nfunction LikeButton({ postId }) {\n  const [liked, setLiked] = useState(false);\n  return <button onClick={() => setLiked(!liked)}>Like</button>;\n}\n```\n\nThis paradigm improves performance and developer experience.",
        coverImage:
          'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
        category: 'web',
        tags: ['react', 'nextjs', 'web', 'frontend'],
        readingTime: 8,
        likes: 54,
        views: 1800,
        authorId: users[0].id,
        publishedAt: new Date('2026-02-01'),
      },
      {
        title: 'Mobile Development with React Native in 2026',
        slug: 'mobile-development-react-native-2026',
        preview:
          'The state of React Native and best practices for mobile development.',
        content:
          '# Mobile Development with React Native in 2026\n\nReact Native continues to be one of the most popular frameworks for cross-platform mobile development.\n\n## New Architecture\n\nThe new architecture brings significant performance improvements:\n\n- **Fabric**: New rendering system\n- **TurboModules**: Lazy-loaded native modules\n- **Codegen**: Type-safe native code generation\n\n## Getting Started\n\n```bash\nnpx react-native init MyApp\ncd MyApp\nnpx react-native run-ios\n```\n\n## Best Practices\n\n1. Use TypeScript for type safety\n2. Implement proper navigation with React Navigation\n3. Optimize images and assets\n4. Use Flipper for debugging',
        coverImage:
          'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
        category: 'mobile',
        tags: ['react-native', 'mobile', 'ios', 'android'],
        readingTime: 6,
        likes: 31,
        views: 850,
        authorId: users[3].id,
        publishedAt: new Date('2026-02-10'),
      },
      {
        title: 'Career Growth Tips for Software Engineers',
        slug: 'career-growth-tips-software-engineers',
        preview:
          'Practical advice for advancing your software engineering career.',
        content:
          '# Career Growth Tips for Software Engineers\n\nGrowing your career in software engineering requires more than just technical skills.\n\n## Technical Growth\n\n- Learn system design principles\n- Contribute to open source projects\n- Build side projects to explore new technologies\n\n## Soft Skills\n\n- Improve your communication skills\n- Learn to mentor junior developers\n- Practice writing technical documentation\n\n## Leadership\n\n- Take ownership of projects\n- Drive technical decisions\n- Build relationships across teams\n\n## Networking\n\n- Attend meetups and conferences\n- Write blog posts and share knowledge\n- Engage with the developer community',
        coverImage:
          'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
        category: 'career',
        tags: ['career', 'growth', 'software-engineering'],
        readingTime: 5,
        likes: 73,
        views: 2500,
        authorId: users[1].id,
        publishedAt: new Date('2026-02-15'),
      },
      {
        title: 'TypeScript Advanced Patterns',
        slug: 'typescript-advanced-patterns',
        preview:
          'Master advanced TypeScript patterns for better type safety and code quality.',
        content:
          '# TypeScript Advanced Patterns\n\nTypeScript offers powerful type system features. Here are advanced patterns every developer should know.\n\n## Discriminated Unions\n\n```typescript\ntype Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "square"; sideLength: number };\n\nfunction getArea(shape: Shape): number {\n  switch (shape.kind) {\n    case "circle":\n      return Math.PI * shape.radius ** 2;\n    case "square":\n      return shape.sideLength ** 2;\n  }\n}\n```\n\n## Template Literal Types\n\n```typescript\ntype EventName = `on${Capitalize<string>}`;\ntype CSSValue = `${number}${"px" | "em" | "rem"}`;\n```\n\n## Conditional Types\n\n```typescript\ntype IsString<T> = T extends string ? true : false;\n```',
        coverImage:
          'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
        category: 'tutorial',
        tags: ['typescript', 'programming', 'tutorial'],
        readingTime: 9,
        likes: 61,
        views: 1900,
        authorId: users[2].id,
        publishedAt: new Date('2026-02-20'),
      },
      {
        title: 'The Future of Web Assembly',
        slug: 'future-of-web-assembly',
        preview:
          'How WebAssembly is changing the landscape of web development.',
        content:
          '# The Future of Web Assembly\n\nWebAssembly (Wasm) is a binary instruction format that enables high-performance applications on the web.\n\n## Current State\n\nWasm is now supported by all major browsers and is being used for:\n\n- Video/audio editing in the browser\n- 3D gaming\n- Scientific computing\n- Cryptography\n\n## WASI\n\nWebAssembly System Interface extends Wasm beyond the browser:\n\n- Server-side applications\n- Edge computing\n- Plugin systems\n\n## Getting Started with Rust + Wasm\n\n```rust\nuse wasm_bindgen::prelude::*;\n\n#[wasm_bindgen]\npub fn greet(name: &str) -> String {\n    format!("Hello, {}!", name)\n}\n```',
        coverImage:
          'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800',
        category: 'technology',
        tags: ['webassembly', 'wasm', 'rust', 'performance'],
        readingTime: 8,
        likes: 48,
        views: 1500,
        authorId: users[0].id,
        publishedAt: new Date('2026-03-01'),
      },
      {
        title: 'Why Clean Code Matters',
        slug: 'why-clean-code-matters',
        preview:
          'An opinionated take on writing maintainable and readable code.',
        content:
          "# Why Clean Code Matters\n\nWriting clean code is not just about aesthetics — it is about maintainability, collaboration, and long-term productivity.\n\n## Key Principles\n\n1. **Meaningful Names**: Use descriptive variable and function names\n2. **Small Functions**: Each function should do one thing\n3. **DRY**: Don't Repeat Yourself\n4. **SOLID**: Follow SOLID principles\n\n## Code Smells to Avoid\n\n- Long methods\n- Deep nesting\n- Magic numbers\n- God classes\n\n## Practical Tips\n\n- Write tests first (TDD)\n- Refactor regularly\n- Review your own code before submitting\n- Keep dependencies up to date",
        coverImage:
          'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
        category: 'opinion',
        tags: ['clean-code', 'best-practices', 'opinion'],
        readingTime: 6,
        likes: 89,
        views: 3100,
        authorId: users[3].id,
        publishedAt: new Date('2026-03-05'),
      },
    ];

    for (const postData of posts) {
      const post = this.postRepository.create(postData);
      await this.postRepository.save(post);
    }
    console.log('Seeded posts');
  }

  private async seedTodoIdeas() {
    const count = await this.todoIdeaRepository.count();
    if (count > 0) return;

    const users = await this.userRepository.find();
    if (users.length === 0) return;

    const ideas = [
      {
        title: 'Dark Mode Support',
        description:
          'Add a dark mode toggle to the entire platform with system preference detection.',
        category: 'design',
        likes: 45,
        authorId: users[0].id,
      },
      {
        title: 'Real-time Collaborative Editing',
        description:
          'Allow multiple users to edit a blog post simultaneously with conflict resolution.',
        category: 'programming',
        likes: 38,
        authorId: users[1].id,
      },
      {
        title: 'AI-Powered Content Suggestions',
        description:
          'Use AI to suggest topics, improve writing, and auto-generate summaries.',
        category: 'ai',
        likes: 62,
        authorId: users[2].id,
      },
      {
        title: 'Mobile App',
        description:
          'Build native iOS and Android apps for the DevBlog platform.',
        category: 'mobile',
        likes: 33,
        authorId: users[3].id,
      },
      {
        title: 'Code Playground Integration',
        description:
          'Embed interactive code playgrounds in blog posts for hands-on examples.',
        category: 'web',
        likes: 51,
        authorId: users[0].id,
      },
      {
        title: 'Newsletter Feature',
        description:
          'Allow users to subscribe to weekly or daily digests of top blog posts.',
        category: 'technology',
        likes: 27,
        authorId: users[1].id,
      },
      {
        title: 'CI/CD Pipeline Templates',
        description:
          'Share and discover CI/CD pipeline configurations for common project types.',
        category: 'devops',
        likes: 19,
        authorId: users[2].id,
      },
      {
        title: 'Mentorship Matching',
        description:
          'Match junior developers with experienced mentors based on interests and skills.',
        category: 'career',
        likes: 41,
        authorId: users[3].id,
      },
      {
        title: 'Interactive Tutorials',
        description:
          'Create step-by-step interactive tutorials with progress tracking.',
        category: 'tutorial',
        likes: 56,
        authorId: users[0].id,
      },
      {
        title: 'Comment System with Threading',
        description:
          'Add nested comments with upvoting and markdown support to blog posts.',
        category: 'programming',
        likes: 44,
        authorId: users[2].id,
      },
    ];

    for (const ideaData of ideas) {
      const idea = this.todoIdeaRepository.create(ideaData);
      await this.todoIdeaRepository.save(idea);
    }
    console.log('Seeded todo ideas');
  }
}
