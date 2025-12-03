# Database Schema Documentation

## Overview

Portfolio History Service uses **MySQL** with **Prisma ORM** for data persistence. The database stores job configurations, balance snapshots, and cached block information.

## Connection

**Connection String Format:**
```
mysql://username:password@host:port/database_name
```

**Configuration:**
```typescript
// .env
DATABASE_URL="mysql://root:password@localhost:3306/portfolio_history_service"
```

**Connection Pool:**
- Managed automatically by Prisma
- Default: 1 connection pool per instance

## Migrations

### Initialize Database

```bash
# Create database tables from schema
npx prisma db push

# Generate Prisma client
npx prisma generate

# Run migrations in production
npx prisma migrate deploy
```

### Create Migration

```bash
# Create new migration
npx prisma migrate dev --name add_new_field
```

## Data Models

### 1. Jobs Table

Stores portfolio history job metadata and configuration.

**Schema:**
```prisma
model Job {
  id                String   @id @default(uuid())
  config            Json                        // Job configuration
  reportSequence    Int      @default(1)        // Report sequence number
  status            String                      // Job status
  workflowId        String?  @unique            // Temporal workflow ID
  s3FileID          String?                     // S3 report file location
  tenant            String   @default("DEFAULT")
  subTenantId       String                      // Organization ID
  clientRefId       String?                     // Client reference ID
  metadata          Json     @default("{}")
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  // Relations
  balanceSnapshots  BalanceSnapshot[]

  // Indexes
  @@id([id])
  @@index([subTenantId, tenant])
  @@index([createdAt])
  @@unique([workflowId])
}
```

**Fields:**

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | UUID | No | Primary key, auto-generated |
| `config` | JSON | No | Job configuration (account, tokens, date range, interval) |
| `reportSequence` | Int | No | Report sequence number (default: 1) |
| `status` | String | No | Current job status (CREATED, PENDING, COMPLETED, SUCCESS, FAILED, CANCELLED) |
| `workflowId` | String | Yes | Temporal workflow ID (unique) |
| `s3FileID` | String | Yes | S3 key for stored report file |
| `tenant` | String | No | Tenant identifier (default: "DEFAULT") |
| `subTenantId` | String | No | Organization/sub-tenant ID |
| `clientRefId` | String | Yes | Client reference identifier |
| `metadata` | JSON | No | Additional metadata (default: {}) |
| `createdAt` | DateTime | No | Record creation timestamp |
| `updatedAt` | DateTime | No | Record last update timestamp |

**Example Config JSON:**
```json
{
  "accountAddress": "0x1234567890123456789012345678901234567890",
  "tokens": [
    "0x6B175474E89094C44Da98b954EedeAC495271d0F",
    "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
  ],
  "networkId": 1,
  "dateRange": {
    "start": "2024-01-01",
    "end": "2024-01-31"
  },
  "interval": "DAILY"
}
```

**Indexes:**
- Primary: `id`
- Composite: `(subTenantId, tenant)` - Fast tenant filtering
- Simple: `createdAt` - Timeline queries
- Unique: `workflowId` - One job per workflow

---

### 2. BalanceSnapshots Table

Stores individual balance records for accounts/tokens at specific blocks.

**Schema:**
```prisma
model BalanceSnapshot {
  id                    String   @id @default(uuid())
  accountAddress        String
  accountRefId          String?
  blockNumber           BigInt
  blockTimestamp        DateTime
  endOfDayTimestamp     DateTime
  startOfDayTimestamp   DateTime
  hashKey               String                  // Composite hash key
  tokenPriceHash        String?                 // Price snapshot hash
  networkId             Int
  tokenAddress          String
  tokenBalance          String                  // Raw balance (string for precision)
  fiatBalance           Decimal  @db.Decimal(38, 2)  // USD value
  tokenDetails          Json?                   // Token metadata
  currency              String   @default("USD")
  priceSnapshot         Json?                   // Price API response
  jobsId                String
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt

  // Relations
  job                   Job      @relation(fields: [jobsId], references: [id], onDelete: Cascade)

  // Constraints
  @@unique([networkId, accountAddress, tokenAddress, blockNumber, jobsId])
  @@index([jobsId, hashKey])
  @@index([accountAddress])
  @@index([tokenAddress])
  @@index([networkId])
  @@index([createdAt])
}
```

**Fields:**

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | UUID | No | Primary key |
| `accountAddress` | String | No | Ethereum account address |
| `accountRefId` | String | Yes | Account reference ID |
| `blockNumber` | BigInt | No | Blockchain block number |
| `blockTimestamp` | DateTime | No | Block timestamp |
| `endOfDayTimestamp` | DateTime | No | End of day timestamp for balance snapshot |
| `startOfDayTimestamp` | DateTime | No | Start of day timestamp |
| `hashKey` | String | No | Composite hash for uniqueness validation |
| `tokenPriceHash` | String | Yes | Hash of pricing snapshot |
| `networkId` | Int | No | Network chain ID |
| `tokenAddress` | String | No | Token contract address |
| `tokenBalance` | String | No | Raw token balance (string for precision) |
| `fiatBalance` | Decimal(38,2) | No | USD equivalent value |
| `tokenDetails` | JSON | Yes | Token metadata (name, decimals, symbol) |
| `currency` | String | No | Currency (default: "USD") |
| `priceSnapshot` | JSON | Yes | Price API response |
| `jobsId` | String (FK) | No | Foreign key to Jobs table |
| `createdAt` | DateTime | No | Record creation timestamp |
| `updatedAt` | DateTime | No | Record last update timestamp |

**Example tokenDetails JSON:**
```json
{
  "symbol": "DAI",
  "name": "Dai Stablecoin",
  "decimals": 18,
  "type": "ERC20"
}
```

**Example priceSnapshot JSON:**
```json
{
  "timestamp": "2024-01-15T00:00:00Z",
  "price": "1.005",
  "source": "coinshift-pricing-api",
  "confidence": "high"
}
```

**Constraints:**
- Unique: `(networkId, accountAddress, tokenAddress, blockNumber, jobsId)` - One record per token per block
- Foreign Key: `jobsId` → `Job.id` (cascade delete)

**Indexes:**
- Primary: `id`
- Composite: `(jobsId, hashKey)` - Fast lookups per job
- Simple: `accountAddress`, `tokenAddress`, `networkId`, `createdAt` - Various query patterns

**Storage Considerations:**
- `tokenBalance` is String to preserve precision from blockchain
- `fiatBalance` is Decimal(38,2) for accurate financial calculations
- No varchar limit on addresses/tokens (stored as VARCHAR(255))

---

### 3. Blocks Table

Caches blockchain block information for optimization.

**Schema:**
```prisma
model Block {
  id                  String   @id @default(uuid())
  networkId           Int
  blockNumber         BigInt
  blockTimestamp      DateTime
  endOfDayTimestamp   DateTime
  createdAt           DateTime @default(now())
  updatedAt           DateTime @updatedAt

  // Constraints
  @@unique([networkId, blockNumber])
  @@index([networkId, endOfDayTimestamp, blockTimestamp])
  @@index([networkId, blockNumber])
}
```

**Fields:**

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | UUID | No | Primary key |
| `networkId` | Int | No | Network chain ID |
| `blockNumber` | BigInt | No | Block number on the network |
| `blockTimestamp` | DateTime | No | When block was mined |
| `endOfDayTimestamp` | DateTime | No | End of day for this block |
| `createdAt` | DateTime | No | When cache entry was created |
| `updatedAt` | DateTime | No | When cache entry was updated |

**Purpose:**
- Cache block numbers by date to avoid repeated RPC calls
- Speed up date → block resolution
- Reduce dependency on ethereum-block-by-date API

**Indexes:**
- Unique: `(networkId, blockNumber)` - One entry per block per network
- Composite: `(networkId, endOfDayTimestamp, blockTimestamp)` - Date range queries
- Composite: `(networkId, blockNumber)` - Block lookups

---

## Relationships

```
Jobs (1) ──────── (Many) BalanceSnapshots
  │
  └─ Each job creates multiple balance snapshots
  └─ One snapshot per account/token/block combination
  └─ Delete job cascades to delete all snapshots

Blocks (Reference only)
  └─ Not directly related but referenced by BalanceSnapshot data
  └─ Used for optimization, not a foreign key relationship
```

## Common Queries

### Get All Balances for a Job

```typescript
const snapshots = await prisma.balanceSnapshot.findMany({
  where: {
    jobsId: jobId
  },
  orderBy: {
    blockTimestamp: 'asc'
  }
});
```

### Get Balance for Specific Account/Token/Block

```typescript
const snapshot = await prisma.balanceSnapshot.findUnique({
  where: {
    networkId_accountAddress_tokenAddress_blockNumber_jobsId: {
      networkId,
      accountAddress,
      tokenAddress,
      blockNumber,
      jobsId
    }
  }
});
```

### Get Jobs for Tenant

```typescript
const jobs = await prisma.job.findMany({
  where: {
    subTenantId: tenantId,
    tenant: 'DEFAULT'
  },
  orderBy: {
    createdAt: 'desc'
  }
});
```

### Get Total Fiat Value Per Day

```typescript
const dailyValues = await prisma.balanceSnapshot.groupBy({
  by: ['jobsId', 'endOfDayTimestamp'],
  where: {
    jobsId: jobId
  },
  _sum: {
    fiatBalance: true
  },
  orderBy: {
    endOfDayTimestamp: 'asc'
  }
});
```

### Find Cached Block

```typescript
const block = await prisma.block.findUnique({
  where: {
    networkId_blockNumber: {
      networkId,
      blockNumber
    }
  }
});
```

### Get Balance Timeline for Account

```typescript
const timeline = await prisma.balanceSnapshot.findMany({
  where: {
    accountAddress: account,
    jobsId: jobId
  },
  orderBy: {
    blockTimestamp: 'asc'
  },
  select: {
    blockTimestamp,
    tokenAddress,
    tokenBalance,
    fiatBalance
  }
});
```

## Performance Optimization

### 1. Composite Indexes

The schema uses strategic composite indexes:

```sql
-- Fast job-specific queries
CREATE INDEX idx_balance_snapshot_job_hash
ON BalanceSnapshots(jobsId, hashKey);

-- Fast tenant queries
CREATE INDEX idx_job_tenant
ON Jobs(subTenantId, tenant);

-- Fast date range queries
CREATE INDEX idx_block_network_date
ON Blocks(networkId, endOfDayTimestamp, blockTimestamp);
```

### 2. Query Optimization Tips

```typescript
// ❌ Inefficient: N+1 query
const jobs = await prisma.job.findMany();
for (const job of jobs) {
  const snapshots = await prisma.balanceSnapshot.findMany({
    where: { jobsId: job.id }
  });
}

// ✅ Efficient: Include relations
const jobs = await prisma.job.findMany({
  include: {
    balanceSnapshots: true
  }
});

// ✅ Even better: Selective fields
const jobs = await prisma.job.findMany({
  select: {
    id: true,
    status: true,
    config: true,
    balanceSnapshots: {
      select: {
        tokenAddress: true,
        fiatBalance: true
      }
    }
  }
});
```

### 3. Connection Pooling

Prisma handles connection pooling automatically:
- Each service instance gets its own connection pool
- Connection pool size scales with workload
- Configure in `.env` if needed: `DATABASE_URL="...?connectionLimit=10"`

### 4. Pagination for Large Results

```typescript
// Paginate balance snapshots
const snapshots = await prisma.balanceSnapshot.findMany({
  where: { jobsId: jobId },
  skip: (page - 1) * limit,
  take: limit,
  orderBy: { blockTimestamp: 'asc' }
});
```

## Backup & Recovery

### Backup Strategy

```bash
# Manual backup
mysqldump -u root -p portfolio_history_service > backup.sql

# Automated via AWS RDS (if using managed database)
# Enable automatic backups with 7+ day retention
```

### Restore from Backup

```bash
# Restore from dump file
mysql -u root -p portfolio_history_service < backup.sql

# After restore, regenerate Prisma client
npx prisma generate
```

## Maintenance

### Monitoring

Monitor these database metrics:

| Metric | Target |
|--------|--------|
| Connection Pool Usage | < 80% |
| Query Latency (P99) | < 100ms |
| Slow Query Count | Monitor and investigate |
| Disk Usage | Monitor growth rate |

### Cleanup Stale Data

```typescript
// Clean up old completed jobs (older than 90 days)
await prisma.job.deleteMany({
  where: {
    status: 'SUCCESS',
    createdAt: {
      lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
    }
  }
});
```

### Analyze Query Performance

```typescript
// Use Prisma query logging
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error']
});

// Or MySQL slow query log
// SET GLOBAL slow_query_log = 'ON';
// SET GLOBAL long_query_time = 2;
```

## Data Retention Policy

### Recommended Retention

| Data | Retention Period | Reason |
|------|------------------|--------|
| Successful Jobs | 1 year | Historical records |
| Failed Jobs | 90 days | Troubleshooting |
| Balance Snapshots | Lifetime of job | Part of job record |
| Cached Blocks | 6 months | Performance optimization |

### Deletion Pattern

```typescript
// Archive old jobs before deletion
await archiveOldJobs({ beforeDate: '2023-01-01' });
await prisma.job.deleteMany({
  where: {
    createdAt: { lt: archiveDate }
  }
});
```

## Disaster Recovery

### RTO/RPO Targets
- **RTO (Recovery Time Objective)**: < 4 hours
- **RPO (Recovery Point Objective)**: < 1 hour

### Recovery Procedure

1. Identify failure point
2. Provision new database instance
3. Restore from most recent backup
4. Apply transaction logs if available
5. Verify data integrity
6. Restart services
7. Monitor for issues

## Schema Versioning

Database schema is version-controlled via Prisma migrations:

```bash
# View migration history
ls prisma/migrations/

# Each migration is timestamped and named descriptively
# Example: 20240101120000_add_balance_snapshots
```

Track migrations in git to maintain schema history across environments.
