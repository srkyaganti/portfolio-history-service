# Portfolio History Service

A robust Node.js/TypeScript backend service that generates comprehensive cryptocurrency portfolio history reports for organizations. This service orchestrates complex multi-step workflows to capture token balances at specific blockchain timestamps, enrich them with pricing data, and produce downloadable reports.

## Overview

Portfolio History Service enables cryptocurrency platforms and organizations to:

- **Capture Portfolio Snapshots**: Record token balances for accounts at specific blockchain blocks and timestamps
- **Multi-Chain Support**: Query balances across 10+ EVM-compatible blockchains (Ethereum, Polygon, Arbitrum, Optimism, etc.)
- **Price Enrichment**: Augment balance data with historical token prices at specific timestamps
- **Report Generation**: Create comprehensive portfolio history reports with fiat value calculations
- **Secure Distribution**: Export reports to AWS S3 with signed URLs for secure access
- **Event Notifications**: Notify users when reports are ready via external APIs

## Key Features

- ✅ **Temporal Workflow Orchestration**: Reliable distributed workflow execution with automatic retries
- ✅ **Multi-Chain Support**: 10+ EVM-compatible blockchains with configurable RPC endpoints
- ✅ **BigNumber Precision**: Arbitrary-precision arithmetic for accurate token value calculations
- ✅ **Batch Processing**: Efficient multicall queries for balance retrieval
- ✅ **Database Caching**: Smart block caching to optimize repeated queries
- ✅ **Error Resilience**: Comprehensive error handling with retryable vs non-retryable distinctions
- ✅ **Structured Logging**: JSON logging with Pino for operational insights
- ✅ **Type Safety**: Full TypeScript with strict mode enabled
- ✅ **AWS Integration**: S3 storage with signed URLs and presigned downloads
- ✅ **Test Coverage**: Comprehensive test suite with Mocha and Chai

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Runtime** | Node.js 18+, TypeScript 4.9 |
| **Framework** | Fastify 4.13 |
| **Workflow Engine** | Temporal 1.6 |
| **Database** | MySQL + Prisma 4.13 ORM |
| **Blockchain** | Web3.js 1.8, ethereum-multicall, ethereum-block-by-date |
| **AWS** | S3 SDK with presigned URLs |
| **Validation** | Joi, class-validator, class-transformer |
| **Logging** | Pino 8.11 |
| **Testing** | Mocha 10.2, Chai 4.3, Sinon 15 |

## Quick Start

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **MySQL**: 5.7 or higher
- **Temporal Server**: Running locally or accessible via network
- **Environment Variables**: See `.env.example`

### Installation

```bash
# Clone the repository
git clone https://github.com/coinshift/portfolio-history-service.git
cd portfolio-history-service

# Install dependencies
yarn install

# Configure environment
cp .env.example .env
# Edit .env with your configuration
```

### Development

```bash
# Start in development mode (with hot reload)
yarn dev

# Run tests
yarn test

# Run tests with coverage
yarn test:coverage

# Lint code
yarn lint

# Format code
yarn lint:format
```

### Production

```bash
# Build
yarn build

# Start
yarn start
```

## Configuration

### Required Environment Variables

#### Node.js
```
NODE_ENV=production|development
PORT=3030
```

#### Temporal Server
```
TEMPORAL_CLUSTER_ADDRESS=localhost:7233
TEMPORAL_DEFAULT_NAMESPACE=default
TEMPORAL_DEFAULT_TASK_QUEUE=portfolio-history-task-queue
TEMPORAL_CONCURRENT_ACTIVITIES=1
TEMPORAL_WORKER_COUNT=1
TEMPORAL_CLIENT_CRT=/path/to/client.crt
TEMPORAL_CLIENT_KEY=/path/to/client.key
TEMPORAL_SERVER_CRT=/path/to/server.crt
```

#### Blockchain RPC Endpoints
```
MAINNET_RPC_URL=https://eth.llamarpc.com
OPTIMISM_RPC_URL=https://mainnet.optimism.io
POLYGON_RPC_URL=https://polygon-rpc.com
ARBITRUM_RPC_URL=https://arb1.arbitrum.io/rpc
BNB_CHAIN_RPC_URL=https://bsc-dataseed1.bnbchain.org
GNOSIS_CHAIN_RPC_URL=https://rpc.gnosischain.com
AVALANCHE_RPC_URL=https://api.avax.network/ext/bc/C/rpc
BASE_RPC_URL=https://mainnet.base.org
POLYGON_ZKEVM_RPC_URL=https://zkevm-rpc.com
CELO_RPC_URL=https://forno.celo.org
GOERLI_RPC_URL=https://goerli.infura.io/v3/YOUR-KEY
```

#### Database
```
DATABASE_URL=mysql://user:password@localhost:3306/portfolio_history_service
```

#### External APIs
```
COINSHIFT_CORE_BASE_URL=https://api.coinshift.xyz/api/V1
COINSHIFT_CORE_API_ID=your-client-id
COINSHIFT_CORE_API_SECRET=your-client-secret
COINSHIFT_PRICING_API_BASE_URL=https://pricing-api.coinshift.xyz/v1
COINSHIFT_PRICING_API_ID=your-pricing-api-id
COINSHIFT_PRICING_API_SECRET=your-pricing-api-secret
```

#### AWS
```
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_PORTFOLIO_HISTORY_BUCKET_NAME=portfolio-history
```

#### Processing Configuration
```
PRICING_REQUEST_CHUNK_SIZE=10
MULTICALL_REQUEST_CHUNK_SIZE=50
```

## API Endpoints

All endpoints are prefixed with `/api/v1`.

### Jobs

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/jobs` | List all jobs |
| `POST` | `/jobs` | Create new portfolio history job |
| `GET` | `/jobs/:id` | Get job details |
| `PUT` | `/jobs/:id` | Update job status |

### Workflows

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/workflows/:jobId` | Trigger workflow for a job |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Service health check |

See [API.md](./API.md) for detailed endpoint documentation.

## Architecture

The service uses a **Temporal Workflow** pattern for orchestrating portfolio report generation:

```
User Request
    ↓
[HTTP POST /api/v1/jobs]
    ↓
[Job Created in Database]
    ↓
[Temporal Workflow Started]
    ↓
Activity 1: Prepare Report Input
    ↓
Activity 2: Get Token Balances
    ↓
Activity 3: Get Token Pricing
    ↓
Activity 4: Save Report Data
    ↓
[Report Stored in S3]
    ↓
[Notification Sent to User]
```

### Core Components

- **HTTP Server (Fastify)**: Handles incoming requests, delegates to services
- **Temporal Worker**: Executes workflows and activities with reliability guarantees
- **Services**: Business logic for balance queries, pricing lookups, report generation
- **Repository Layer**: Prisma-based data access with MySQL
- **Error Handler**: Distinguishes retryable vs non-retryable errors

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design.

## Database Schema

The service uses MySQL with three main entities:

- **Jobs**: Portfolio history job records with status and metadata
- **BalanceSnapshots**: Individual account/token balance records with pricing
- **Blocks**: Cached blockchain block information for optimization

See [DATABASE.md](./DATABASE.md) for complete schema documentation.

## Development

### Project Structure

```
src/
├── abis/                    # Smart contract ABIs for EVM
├── activities/              # Temporal workflow activities
├── clients/                 # HTTP, Web3, AWS clients
├── config/                  # Configuration management
├── constants/               # Application constants
├── enums/                   # TypeScript enums
├── errors/                  # Custom error classes
├── infra/                   # Infrastructure (Temporal, Database)
├── interfaces/              # TypeScript interfaces
├── logger/                  # Logging utilities
├── server/                  # Fastify HTTP server
├── services/                # Business logic (43 files)
├── utils/                   # Utility functions
├── workflows/               # Temporal workflows
└── index.ts                 # Application entry point
```

### Testing

```bash
# Run all tests
yarn test

# Run tests with file watch
yarn test --watch

# Generate coverage report
yarn test:coverage

# Run specific test file
yarn test src/services/Job/JobService.test.ts
```

Test files use Mocha, Chai, and Sinon with TypeScript support. Coverage minimum is 50%.

### Code Quality

```bash
# Lint code
yarn lint

# Fix linting issues
yarn lint:format

# Format code with Prettier
yarn lint:format
```

The project uses ESLint with TypeScript support and Prettier for code formatting. Pre-commit hooks are configured via Husky.

## Docker

Build and run in Docker:

```bash
# Build image
docker build -t portfolio-history-service:latest .

# Run container
docker run -p 3030:3030 \
  --env-file .env \
  portfolio-history-service:latest
```

## Deployment

### Prerequisites

- Temporal Server running and accessible
- MySQL database provisioned
- AWS S3 bucket created and credentials configured
- Coinshift APIs accessible from service

### Environment Setup

1. Configure all environment variables (see Configuration section)
2. Run database migrations: `npx prisma migrate deploy`
3. Start Temporal worker: Service includes integrated worker
4. Deploy application using your standard process

### Health Checks

- **Readiness**: `GET /health` returns `{ hello: 'world' }`
- **Liveness**: Temporal worker heartbeats

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on:

- Code style and conventions
- Pull request process
- Testing requirements
- Commit message format

## Support for Multiple Blockchains

The service supports the following EVM-compatible blockchains:

| Network | Chain ID | Primary RPC Env Var |
|---------|----------|-------------------|
| Ethereum Mainnet | 1 | `MAINNET_RPC_URL` |
| Goerli (Testnet) | 5 | `GOERLI_RPC_URL` |
| Optimism | 10 | `OPTIMISM_RPC_URL` |
| Arbitrum One | 42161 | `ARBITRUM_RPC_URL` |
| Polygon | 137 | `POLYGON_RPC_URL` |
| BNB Chain | 56 | `BNB_CHAIN_RPC_URL` |
| Gnosis Chain | 100 | `GNOSIS_CHAIN_RPC_URL` |
| Avalanche C-Chain | 43114 | `AVALANCHE_RPC_URL` |
| Base | 8453 | `BASE_RPC_URL` |
| Polygon zkEVM | 1101 | `POLYGON_ZKEVM_RPC_URL` |
| Celo | 42220 | `CELO_RPC_URL` |

## Common Issues

### Temporal Connection Failed
- Verify Temporal server is running on `TEMPORAL_CLUSTER_ADDRESS`
- Check TLS certificates if using secure connection
- Ensure network connectivity between service and Temporal

### Database Connection Error
- Verify MySQL is running and accessible
- Check `DATABASE_URL` format and credentials
- Run `npx prisma db push` to sync schema

### RPC Rate Limiting
- Implement backoff in retry logic via `PRICING_REQUEST_CHUNK_SIZE` and `MULTICALL_REQUEST_CHUNK_SIZE`
- Use multiple RPC endpoints if possible
- Consider using dedicated RPC providers

## Security

- All external API calls use TLS
- Database credentials should be managed via secrets manager
- AWS credentials should follow IAM best practices
- Input validation on all HTTP endpoints
- Error messages don't leak sensitive information

## License

ISC

## Author

Rakesh Peela

## Acknowledgments

- Temporal for workflow orchestration
- Web3.js for blockchain interaction
- Prisma for database abstraction
- Fastify for HTTP framework
