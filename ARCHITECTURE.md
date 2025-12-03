# Architecture Documentation

## System Overview

Portfolio History Service is built on a **distributed workflow orchestration** architecture using Temporal to reliably execute multi-step, long-running processes for generating cryptocurrency portfolio reports.

```
┌─────────────────────────────────────────────────────────────┐
│                    HTTP Client / API Gateway                │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ▼
        ┌─────────────────────┐
        │  Fastify HTTP Server│
        │  (Port 3030)        │
        └──────────┬──────────┘
                   │
        ┌──────────┴──────────────────────────────┐
        │                                         │
        ▼                                         ▼
┌───────────────────┐                    ┌──────────────────┐
│ Job Controller    │                    │ Workflow Manager │
│ (Create/Get/List) │                    │ (Trigger/Monitor)│
└─────────┬─────────┘                    └──────────────────┘
          │
    ┌─────┴────────────────────────┐
    │                              │
    ▼                              ▼
┌──────────────────┐        ┌────────────────────┐
│  JobService      │        │ Temporal Workflow  │
│  (Business Logic)│        │    Orchestration   │
└────────┬─────────┘        └────────┬───────────┘
         │                           │
         ▼                           ▼
    ┌─────────────────────────────────────────────┐
    │      Temporal Activities Execution Chain    │
    │                                             │
    │  ┌────────────────────────────────────┐   │
    │  │ 1. PrepareReportInputDataActivity  │   │
    │  │    - Fetch job config              │   │
    │  │    - Resolve blocks & tokens       │   │
    │  └────────────────────────────────────┘   │
    │                  │                        │
    │                  ▼                        │
    │  ┌────────────────────────────────────┐   │
    │  │ 2. GetTokenBalancesActivity        │   │
    │  │    - Multicall ERC20.balanceOf()   │   │
    │  │    - Save BalanceSnapshots         │   │
    │  └────────────────────────────────────┘   │
    │                  │                        │
    │                  ▼                        │
    │  ┌────────────────────────────────────┐   │
    │  │ 3. GetTokenPricingActivity         │   │
    │  │    - Call Pricing API              │   │
    │  │    - Update fiat values            │   │
    │  └────────────────────────────────────┘   │
    │                  │                        │
    │                  ▼                        │
    │  ┌────────────────────────────────────┐   │
    │  │ 4. SaveReportDataActivity          │   │
    │  │    - Aggregate data                │   │
    │  │    - Upload to S3                  │   │
    │  │    - Send notification             │   │
    │  └────────────────────────────────────┘   │
    │                  │                        │
    │                  ▼                        │
    │  ┌────────────────────────────────────┐   │
    │  │ On Error: CleanupActivity          │   │
    │  │   - Rollback state                 │   │
    │  │   - Clean intermediate files       │   │
    │  └────────────────────────────────────┘   │
    └─────────────────────────────────────────────┘
         │
    ┌────┴─────────────────────────────────┐
    │                                      │
    ▼                                      ▼
┌──────────────┐                  ┌────────────────────┐
│  MySQL DB    │                  │  AWS S3            │
│  Repository  │                  │  Report Storage    │
│  - Jobs      │                  │  (Signed URLs)     │
│  - Balances  │                  │                    │
│  - Blocks    │                  │                    │
└──────────────┘                  └────────────────────┘
    │
    ▼
┌──────────────────────────────────────────────┐
│          External Service Calls              │
│                                              │
│ • Blockchain RPC Nodes (Web3.js)            │
│ • Coinshift Core API (Notifications)        │
│ • Coinshift Pricing API (Token Prices)      │
└──────────────────────────────────────────────┘
```

## Key Architectural Components

### 1. HTTP Server (Fastify)

**Location**: `src/index.ts`, `src/server/`

The Fastify HTTP server provides:
- RESTful API endpoints for job management
- Request/response validation with Joi and class-validator
- Error handling and standardized response format
- Automatic CORS, compression, and security headers

**Request Flow**:
```
Incoming HTTP Request
    ↓
Route Handler
    ↓
Validation (DTO)
    ↓
Service Layer
    ↓
Database/Workflow Operations
    ↓
Response { data, code }
```

### 2. Temporal Workflow Orchestration

**Location**: `src/workflows/`, `src/activities/`

Temporal provides:
- **Fault Tolerance**: Automatic replay and recovery from failures
- **Durable Execution**: Activities are retried with exponential backoff
- **Work Versioning**: Easy updates to workflow logic without breaking in-flight executions
- **Visibility**: Query workflow status and history

**Workflow Lifecycle**:
```
Job Created
    ↓
GenerateReportWorkflow Started
    ├─ Activity 1: PrepareReportInputDataActivity
    │  └─ Output: List of blocks and tokens to query
    │
    ├─ Activity 2: GetTokenBalancesActivity (with retries)
    │  └─ Output: Balance snapshots with zero-balance filtering
    │
    ├─ Activity 3: GetTokenPricingActivity (with retries)
    │  └─ Output: Fiat-valued balances
    │
    ├─ Activity 4: SaveReportDataActivity
    │  └─ Output: S3 file ID, notification sent
    │
    └─ On Failure: CleanupActivity
       └─ Rollback database state
```

**Retry Strategy**:
```typescript
ActivityOptions: {
  startToCloseTimeout: Duration,
  retryPolicy: {
    maximumAttempts: 10,
    nonRetryableErrors: ['NonRetryableActivityError'],
    backoffCoefficient: 2 (exponential)
  }
}
```

### 3. Service Layer

**Location**: `src/services/`

The service layer encapsulates business logic:

#### Core Services:

| Service | Purpose |
|---------|---------|
| `JobService` | Create, update, retrieve jobs |
| `WorkflowService` | Manage Temporal workflow lifecycle |
| `MultiCallService` | Batch ERC20 balance queries via multicall |
| `NetworkTokenPricingService` | Fetch historical token prices |
| `BalanceSnapshotService` | Manage balance records |
| `BlockchainBlocksService` | Cache and resolve block numbers |
| `FileService` | Handle file operations and S3 uploads |
| `NotificationService` | Send completion notifications |

#### Service Architecture:

```typescript
Service Layer
├── Business Logic
├── Validation & Error Handling
├── Repository Injection (Dependency Injection)
└── External Service Calls

Repository Layer
├── Prisma Client Operations
├── Data Transformation
└── Query Optimization
```

### 4. Data Layer (Prisma + MySQL)

**Location**: `src/services/`, `prisma/schema.prisma`

**Repository Pattern**:
```typescript
// JobRepository example
class JobRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateJobDTO) { ... }
  async findById(id: string) { ... }
  async update(id: string, data: UpdateJobDTO) { ... }
  async list(filters) { ... }
}
```

**Three Core Tables**:

1. **Jobs** - Job metadata and status
2. **BalanceSnapshots** - Individual balance records
3. **Blocks** - Cached blockchain block data

See [DATABASE.md](./DATABASE.md) for detailed schema.

### 5. Error Handling Strategy

**Error Hierarchy**:

```
BasePortfolioHistoryServiceError (abstract)
├── PortfolioHistoryServiceNonRetryableError
│   └── Non-transient failures (bad input, account not found)
│
├── InternalError
│   └── Service-level errors
│
└── Temporal Errors
    ├── NonRetryableActivityError → Fail workflow
    └── RetryableActivityError → Retry with backoff
```

**Error Handling Flow**:

```typescript
// Activity level
try {
  await processBalances();
} catch (error) {
  if (isFatalError(error)) {
    throw new NonRetryableActivityError(error);
  } else {
    throw new RetryableActivityError(error); // Will retry
  }
}

// HTTP level
try {
  const job = await jobService.createJob(input);
  return { data: job, code: 200 };
} catch (error) {
  return {
    data: { error: error.message },
    code: error.statusCode || 500
  };
}
```

### 6. External Service Integration

#### Blockchain RPC Calls

```typescript
Web3.js
├── Multicall for batch balance queries
│   └── ethereum-multicall v2.21.0
├── Block resolution by timestamp
│   └── ethereum-block-by-date v1.4.6
└── Individual contract calls
    └── web3.eth.call()
```

**Optimization Strategy**:
- Batch queries to reduce RPC calls
- Cache block numbers in database
- Chunk large requests based on RPC limits

#### External APIs

| API | Purpose | Auth | Retry |
|-----|---------|------|-------|
| Coinshift Pricing API | Token prices at timestamp | API ID/Secret | 10x with 3s backoff |
| Coinshift Core API | Publish notifications | API ID/Secret | Built-in retry |
| AWS S3 | Store reports | IAM credentials | Built-in retry |

**Retry Configuration**:

```typescript
// axios-retry with 3-second linear backoff
axiosRetry(client, {
  retries: 10,
  retryDelay: (retryCount) => retryCount * 3000,
  retryCondition: (error) => !isNonRetryable(error)
});
```

## Deployment Architecture

### Local Development

```
┌──────────────────────────────────┐
│  npm run dev (Nodemon)           │
│  - Watches .ts files             │
│  - Hot-reloads on change         │
│  - Runs on Port 3030             │
└──────────────────────────────────┘
```

### Docker Container

```
┌──────────────────────────────────┐
│  Multi-stage Docker Build        │
│  Stage 1: Node 18 bullseye       │
│  - Build & compile TypeScript    │
│  Stage 2: distroless nodejs:18   │
│  - Lean production image         │
│  - No root, no shell             │
│  Exposed: Port 3030              │
└──────────────────────────────────┘
```

### Production Deployment

```
External Load Balancer
    │
    ├─► Service Instance 1
    ├─► Service Instance 2
    └─► Service Instance N
         │
    ┌────┴────────────────────┐
    │                         │
    ▼                         ▼
Temporal Server Cluster   MySQL Primary
    │                    (+ Read Replicas)
    │
    └─► All instances share:
        - Same Temporal namespace
        - Same database (via connection pooling)
        - Same AWS S3 bucket
        - Same RPC endpoints (with failover)
```

## Performance Considerations

### 1. Database Optimization

- **Composite Indexes**: On (jobsId, hashKey) for fast balance lookups
- **Unique Constraints**: Prevent duplicate balance snapshots
- **Query Caching**: Block data cached to avoid repeated RPC calls
- **Connection Pooling**: Prisma manages pool size automatically

### 2. Blockchain Query Optimization

```typescript
// Bad: N queries
for (const token of tokens) {
  await web3.eth.call(balanceOfCall(token));
}

// Good: 1 multicall query
const results = await multicall.aggregate(calls);
```

### 3. Chunking Strategy

```typescript
// Large requests split into chunks
const chunks = chunk(tokens, MULTICALL_REQUEST_CHUNK_SIZE);
for (const chunkTokens of chunks) {
  await processChunk(chunkTokens);
  // Rate limit friendly, RPC provider friendly
}
```

### 4. Temporal Activity Design

```typescript
// Activities should be idempotent and stateless
// Enables safe retries and parallel execution
const getBalance = async (account, token, block) => {
  // No side effects except database writes
  // Same inputs always produce same output
  // Safe to retry multiple times
}
```

## Scalability Patterns

### Horizontal Scaling

1. **Multiple Service Instances**: All connect to same Temporal cluster
2. **Temporal Worker Distribution**: Each instance can run activities/workflows
3. **Database Scaling**: Read replicas for queries, write to primary
4. **Stateless Design**: No instance-local state

### Temporal Scaling

```
Task Queue: portfolio-history-task-queue
    │
    ├─ Worker 1 (Instance 1)
    ├─ Worker 2 (Instance 2)
    └─ Worker N (Instance N)

All workers compete for activities,
enabling automatic load distribution
```

### Database Scaling

```
Write Operations
├─ Primary MySQL (All writes)
│
Read Operations
├─ Read Replica 1
├─ Read Replica 2
└─ Read Replica N
```

## Monitoring & Observability

### Logging

**Pino Logger Configuration**:
```typescript
pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty', // dev
    // or pino/file (prod)
  },
  serializers: {
    error: pino.stdSerializers.err,
    req: pino.stdSerializers.req,
    res: pino.stdSerializers.res
  }
});
```

**Log Locations**:
- Console in development
- Structured JSON to files/centralized logging in production

### Temporal Observability

```
Temporal Web UI: localhost:8088
├── Workflows: See execution status, history
├── Activities: View activity execution logs
├── Workers: Monitor worker registration
└── Dead Letter Queues: Handle failed activities
```

### Metrics to Monitor

- **Workflow Success Rate**: % of completed workflows
- **Activity Retry Rate**: How often activities need retries
- **Database Query Time**: P50/P95/P99 latencies
- **RPC Provider Latency**: Response times from blockchain nodes
- **S3 Upload Time**: Report file storage latency
- **Job Processing Time**: End-to-end duration

## Security Architecture

### Input Validation

```typescript
// All HTTP inputs validated
class CreateJobDTO {
  @IsString()
  @IsNotEmpty()
  accountAddress: string;

  @IsArray()
  @ArrayNotEmpty()
  tokens: string[];

  @IsDateString()
  startDate: string;
}
```

### Authentication & Authorization

- **API Key Auth**: Via Coinshift Core API headers
- **Tenant Isolation**: Jobs scoped to subTenantId
- **Database Constraints**: Enforce data boundaries

### Data Protection

- **TLS in Transit**: All external API calls use HTTPS
- **Secrets Management**: No secrets in code/git
- **AWS IAM**: Principle of least privilege for S3 access
- **SQL Injection Prevention**: Prisma parameterized queries

### Environment Isolation

```
Development (.env.local)
├── Local Temporal, MySQL, RPC endpoints
│
Staging (.env.staging)
├── Staging Temporal cluster
├── Staging database
│
Production (.env.production)
├── Production Temporal cluster (+ backup)
├── Production MySQL (HA setup)
└── Production RPC providers (redundant)
```

## Testing Strategy

### Unit Tests

- Test business logic in isolation
- Mock external dependencies
- Coverage: 50% minimum

### Integration Tests

- Test service layer with real Prisma client
- Test workflow execution with Temporal test utils
- Use test database

### Example Test

```typescript
describe('JobService', () => {
  let service: JobService;
  let jobRepository: SinonSandbox;

  beforeEach(() => {
    jobRepository = sinon.createSandbox();
    service = new JobService(jobRepository);
  });

  it('should create job with valid input', async () => {
    const job = await service.createJob(validInput);
    expect(job).to.have.property('id');
    expect(jobRepository.create).to.have.been.called();
  });
});
```

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database schema migrated (`prisma migrate deploy`)
- [ ] Temporal server accessible and configured
- [ ] AWS S3 bucket created with appropriate permissions
- [ ] RPC endpoints configured and tested
- [ ] Coinshift API credentials validated
- [ ] Health check endpoint responsive
- [ ] Logging configured for your environment
- [ ] Monitoring/alerting setup complete
- [ ] Load balancer configured (if multi-instance)
- [ ] Backup strategy for database confirmed
