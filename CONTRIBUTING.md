# Contributing Guide

Welcome! This guide will help you contribute to Portfolio History Service. We appreciate your help in making this service better.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the problem, not the person
- Help others learn and grow

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- MySQL 5.7 or higher
- Git
- Familiarity with TypeScript
- Understanding of async/await and Temporal workflows

### Fork & Clone

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR_USERNAME/portfolio-history-service.git
cd portfolio-history-service

# Add upstream remote
git remote add upstream https://github.com/coinshift/portfolio-history-service.git
```

## Development Setup

### 1. Install Dependencies

```bash
yarn install
```

### 2. Configure Environment

```bash
# Copy example config
cp .env.example .env.local

# Edit .env.local with local values
# Make sure Temporal and MySQL are accessible
```

### 3. Initialize Database

```bash
# Push schema to database
npx prisma db push

# Generate Prisma client
npx prisma generate
```

### 4. Start Development Server

```bash
# In one terminal: Start the service
yarn dev

# The server will run on http://localhost:3030
# Hot reload is enabled - changes auto-reload
```

### 5. Verify Setup

```bash
# Test the health endpoint
curl http://localhost:3030/health

# Should return: {"data":{"hello":"world"},"code":200}
```

## Making Changes

### Branch Naming

Create feature branches with descriptive names:

```bash
# Feature
git checkout -b feature/add-ethereum-support

# Bug fix
git checkout -b fix/zero-balance-filtering

# Documentation
git checkout -b docs/update-api-documentation

# Refactoring
git checkout -b refactor/simplify-error-handling
```

### Code Style

This project uses:
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Strict mode enabled

### Before Writing Code

```bash
# Ensure your branch is up to date
git fetch upstream
git rebase upstream/main

# Install latest dependencies
yarn install
```

### TypeScript Guidelines

**Always use TypeScript features:**

```typescript
// ✅ Good: Explicit types
interface CreateJobRequest {
  accountAddress: string;
  tokenAddresses: string[];
  startDate: string;
  endDate: string;
}

async function createJob(request: CreateJobRequest): Promise<Job> {
  // ...
}

// ❌ Avoid: any type
async function createJob(request: any): any {
  // ...
}
```

**Use strict mode benefits:**

```typescript
// ✅ Good: Handle null/undefined
const token = balances.get(address);
if (token === null || token === undefined) {
  throw new Error('Token not found');
}

// ❌ Avoid: Assume values exist
const token = balances.get(address)!;
```

### File Organization

Place new code in appropriate directories:

```
src/
├── services/     # Business logic
├── controllers/  # HTTP handlers
├── repositories/ # Database access
├── activities/   # Temporal activities
├── workflows/    # Temporal workflows
├── utils/        # Helper functions
├── errors/       # Custom errors
└── types.ts      # Type definitions
```

### Naming Conventions

```typescript
// Classes: PascalCase
class JobService { }
class MultiCallService { }

// Functions/Methods: camelCase
async function fetchBalance() { }
private validateInput() { }

// Constants: UPPER_SNAKE_CASE
const MAX_RETRIES = 10;
const RPC_TIMEOUT_MS = 5000;

// Types/Interfaces: PascalCase
interface JobDTO { }
type BalanceSnapshot = { ... };

// Enums: PascalCase with PascalCase values
enum JobStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS'
}
```

### Error Handling

Use custom error classes:

```typescript
// ✅ Good: Custom error with context
if (balance === null) {
  throw new PortfolioHistoryServiceNonRetryableError({
    errorCode: 'ACCOUNT_NOT_FOUND',
    message: `Account ${address} not found`,
    statusCode: 404
  });
}

// ❌ Avoid: Generic errors
throw new Error('Not found');
```

### Logging

Use Pino logger:

```typescript
import { logger } from './logger';

// ✅ Good: Structured logging
logger.info({
  jobId,
  action: 'balance_retrieval_started',
  tokenCount: tokens.length,
  networkId
});

logger.error({
  jobId,
  action: 'balance_retrieval_failed',
  error: err.message
}, 'Failed to retrieve balances');

// ❌ Avoid: String concatenation
console.log(`Processing job: ${jobId}`);
```

## Testing

### Running Tests

```bash
# Run all tests with watch mode
yarn test

# Run tests once
yarn test --no-watch

# Run specific test file
yarn test src/services/Job/JobService.test.ts

# Generate coverage report
yarn test:coverage
```

### Writing Tests

Tests use Mocha, Chai, and Sinon:

```typescript
import { expect } from 'chai';
import * as sinon from 'sinon';
import { JobService } from './JobService';

describe('JobService', () => {
  let service: JobService;
  let repository: sinon.SinonSandbox;

  beforeEach(() => {
    repository = sinon.createSandbox();
    // Create service with mocked dependencies
    service = new JobService(jobRepository);
  });

  afterEach(() => {
    repository.restore();
  });

  it('should create job with valid input', async () => {
    // Arrange
    const input = {
      accountAddress: '0x1234...',
      tokenAddresses: ['0xdac17f958d2ee523a2206206994597c13d831ec7'],
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      interval: 'DAILY',
      networkId: 1,
      subTenantId: 'org-123'
    };

    // Act
    const job = await service.createJob(input);

    // Assert
    expect(job).to.have.property('id');
    expect(job.status).to.equal('PENDING');
  });

  it('should reject invalid account address', async () => {
    // Arrange
    const input = {
      accountAddress: 'invalid-address',
      // ... other fields
    };

    // Act & Assert
    expect(service.createJob(input)).to.be.rejectedWith('Invalid account address');
  });
});
```

### Test Coverage

- Target: 50% minimum
- Coverage report: `.nyc_coverage/index.html`
- Excluded from coverage: interfaces, configs, constants, DTOs, errors, index.ts

### Mocking External Dependencies

```typescript
// Mock Prisma
const mockJobRepository = {
  create: sinon.stub().resolves({ id: 'job-123', status: 'PENDING' }),
  findById: sinon.stub().resolves(null),
  update: sinon.stub().resolves({ })
};

// Mock Web3 calls
const mockWeb3 = {
  eth: {
    call: sinon.stub().resolves('0x0000000000000000000000000000000000000001')
  }
};
```

## Code Quality

### Linting

```bash
# Check for linting errors
yarn lint

# Auto-fix linting errors
yarn lint:format
```

### Formatting

```bash
# Format all files
yarn lint:format

# Check specific file
npx prettier src/services/JobService.ts --check

# Format specific file
npx prettier src/services/JobService.ts --write
```

### Pre-commit Hooks

Husky automatically runs Prettier on staged files:

```bash
# This runs automatically before each commit
# You can also run manually:
npx husky install
```

### Unused Imports

ESLint will warn about unused imports - clean them up:

```typescript
// ❌ Unused import
import { someFunction } from './utils';

// ✅ Remove it or use it
import { someFunction } from './utils';
const result = someFunction();
```

## Commit Guidelines

### Commit Message Format

Use clear, descriptive commit messages:

```
<type>: <subject>

<body>

<footer>
```

### Types

- `feat:` - New feature
- `fix:` - Bug fix
- `refactor:` - Code refactoring
- `test:` - Tests only
- `docs:` - Documentation
- `chore:` - Build/dependency updates
- `perf:` - Performance improvements
- `ci:` - CI/CD changes

### Examples

```bash
git commit -m "feat: add support for Celo chain"

git commit -m "fix: filter zero-balance tokens

Previously, zero-balance tokens were included in reports,
creating noise in the data. Now they are filtered out
during balance snapshot processing."

git commit -m "docs: update API documentation with examples"

git commit -m "test: add test coverage for balance snapshot service"
```

### Best Practices

- Write commits that represent logical units of work
- Keep commits focused - one feature or fix per commit
- Don't mix formatting and functionality in one commit
- Reference issues in commit body: `Fixes #123`

```bash
git commit -m "fix: prevent duplicate balance snapshots

When processing multiple dates, balance snapshots were being
duplicated due to incorrect hashKey calculation.

Fixes #456"
```

## Pull Request Process

### Before Submitting

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests**
   ```bash
   yarn test
   yarn test:coverage
   ```

3. **Lint code**
   ```bash
   yarn lint
   ```

4. **Update documentation** (if needed)
   - Update README.md for new features
   - Update API.md for new endpoints
   - Update ARCHITECTURE.md for structural changes

### Creating a Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name

# Go to GitHub and create a PR
# Use the PR template below
```

### PR Description Template

```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Refactoring
- [ ] Performance improvement

## Related Issues
Fixes #123
Related to #456

## Changes
- Item 1
- Item 2
- Item 3

## Testing
Describe how you tested these changes.
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Manual testing completed

## Checklist
- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation is updated
- [ ] No new warnings from linter
- [ ] Changes don't break existing functionality

## Screenshots (if applicable)
Add screenshots for UI changes.
```

### PR Review Process

1. **Automated Checks**
   - Linting passes
   - Tests pass
   - Coverage threshold met

2. **Code Review**
   - One maintainer approval required
   - Feedback addressed
   - Discussions resolved

3. **Merge**
   - Squash commits (unless multiple logical commits)
   - Merge to main

## Reporting Issues

### Bug Report Template

```markdown
## Description
Brief description of the bug.

## Reproduction Steps
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen.

## Actual Behavior
What actually happened.

## Environment
- Node version: 18.x
- MySQL version: 5.7
- Service version: 1.0.0

## Logs
Include relevant error logs or stack traces.

## Additional Context
Any other relevant information.
```

### Feature Request Template

```markdown
## Description
Description of the requested feature.

## Use Case
Why this feature is needed.

## Proposed Solution
How you envision this feature working.

## Alternatives
Other approaches considered.

## Additional Context
Any other relevant information.
```

## Performance Optimization Guidelines

When optimizing code:

1. **Profile First** - Use logging to identify bottlenecks
2. **Measure Impact** - Compare before/after metrics
3. **Test Coverage** - Ensure optimizations don't break functionality
4. **Document Changes** - Explain why optimization was needed

```typescript
// ❌ Premature optimization
const array = [];
for (let i = 0; i < bigNumber; i++) {
  // ...
}

// ✅ Optimize after profiling
// Use batch processing, connection pooling, etc.
const batches = chunk(items, BATCH_SIZE);
for (const batch of batches) {
  await processBatch(batch);
}
```

## Security Guidelines

When making changes:

- **Validate Inputs** - All HTTP input must be validated
- **Sanitize Output** - Don't expose sensitive information in error messages
- **Use Secrets** - Never commit credentials or API keys
- **SQL Injection** - Use Prisma parameterized queries (it does this automatically)
- **XSS Prevention** - Properly escape user input if rendered
- **Rate Limiting** - Consider adding rate limits for expensive operations

## Documentation

### Update README for
- New features
- New environment variables
- New endpoints
- Breaking changes

### Update API.md for
- New endpoints
- Endpoint changes
- New response formats
- New status codes

### Update ARCHITECTURE.md for
- Architectural changes
- New service layers
- Workflow changes
- Performance considerations

### Update DATABASE.md for
- Schema changes
- New tables
- New indexes
- Query optimization

## Questions?

- Check existing issues on GitHub
- Review the documentation
- Ask in pull request comments
- Contact maintainers

Thank you for contributing! 🙏
