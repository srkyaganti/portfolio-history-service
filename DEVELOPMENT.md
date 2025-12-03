# Development Guide

This guide provides detailed instructions for setting up and developing Portfolio History Service locally.

## Table of Contents

- [System Requirements](#system-requirements)
- [Local Development Setup](#local-development-setup)
- [Running the Service](#running-the-service)
- [Development Workflows](#development-workflows)
- [Debugging](#debugging)
- [Common Tasks](#common-tasks)
- [Troubleshooting](#troubleshooting)

## System Requirements

### Required

- **Node.js** 18.0.0 or higher
  ```bash
  # Check version
  node --version
  # Should output: v18.x.x or higher
  ```

- **npm** or **yarn**
  ```bash
  # Using yarn (recommended)
  npm install -g yarn
  yarn --version
  ```

- **MySQL** 5.7 or higher
  ```bash
  # Check version
  mysql --version
  ```

- **Git**
  ```bash
  git --version
  ```

### Optional

- **Docker** & **Docker Compose** (for Temporal locally)
- **Temporal** server (for workflow testing)
- **VS Code** with TypeScript extension

## Local Development Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/coinshift/portfolio-history-service.git
cd portfolio-history-service
```

### Step 2: Install Dependencies

```bash
# Install all dependencies
yarn install

# Verify installation
yarn --version
```

### Step 3: Configure Environment

```bash
# Copy template
cp .env.example .env.local

# Edit with your configuration
# Important: Set valid RPC URLs and API credentials
nano .env.local  # or use your preferred editor
```

**Minimal .env.local for development:**

```bash
# Node
NODE_ENV=development
PORT=3030

# Temporal (local instance or remote)
TEMPORAL_CLUSTER_ADDRESS=127.0.0.1:7233
TEMPORAL_DEFAULT_NAMESPACE=default
TEMPORAL_DEFAULT_TASK_QUEUE=portfolio-history-task-queue
TEMPORAL_CONCURRENT_ACTIVITIES=1

# Database
DATABASE_URL="mysql://root:password@localhost:3306/portfolio_history_service_dev"

# RPC URLs (get from services like Infura, Alchemy, or public endpoints)
MAINNET_RPC_URL=https://eth.llamarpc.com
POLYGON_RPC_URL=https://polygon-rpc.com
ARBITRUM_RPC_URL=https://arb1.arbitrum.io/rpc
# ... add others as needed

# Coinshift APIs
COINSHIFT_CORE_BASE_URL=https://stage-api.coinshift.xyz/api/V1
COINSHIFT_CORE_API_ID=your-api-id
COINSHIFT_CORE_API_SECRET=your-api-secret
COINSHIFT_PRICING_API_BASE_URL=http://localhost:9010/v1
COINSHIFT_PRICING_API_ID=your-pricing-id
COINSHIFT_PRICING_API_SECRET=your-pricing-secret

# AWS
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_PORTFOLIO_HISTORY_BUCKET_NAME=portfolio-history-dev
```

### Step 4: Set Up Database

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE portfolio_history_service_dev;"

# Set up tables
npx prisma db push

# Generate Prisma client
npx prisma generate
```

### Step 5: Start Temporal Server (if using locally)

**Option A: Docker Compose**

Create `docker-compose.temporal.yml`:

```yaml
version: '3'
services:
  temporal:
    image: temporalio/auto-setup:latest
    ports:
      - "7233:7233"
      - "8088:8088"
    environment:
      - SERVICES=frontend,history,matching,worker
      - LOG_LEVEL=info
      - DBNAME=temporal
      - MYSQL_USER=root
      - MYSQL_PASSWORD=password
      - MYSQL_SEEDS=mysql
      - DB=mysql
      - MYSQL_DB=temporal

  mysql:
    image: mysql:8
    environment:
      - MYSQL_ROOT_PASSWORD=password
      - MYSQL_DATABASES=temporal
    ports:
      - "3306:3306"
```

```bash
docker-compose -f docker-compose.temporal.yml up -d

# Verify it's running
curl http://localhost:8088/  # Should return Temporal UI
```

**Option B: Remote Temporal**

If using a remote Temporal cluster, just point to it in `.env.local`.

### Step 6: Verify Setup

```bash
# Check database connection
mysql -u root -p portfolio_history_service_dev -e "SELECT 1;"

# Check Node.js setup
yarn --version

# Test health endpoint (start the service first)
curl http://localhost:3030/health
```

## Running the Service

### Development Mode (with hot reload)

```bash
# Terminal 1: Start the service
yarn dev

# Output should show:
# [nodemon] watching extensions: ts,json,js
# ✨  [webpack] Compiled successfully in XXXms
# Listening on port 3030
```

The service will:
- Watch for `.ts` file changes
- Automatically reload on changes
- Show TypeScript errors immediately

### Production Mode

```bash
# Build
yarn build

# Run
yarn start

# Or in one command
yarn start
```

### One-Time Test Run

```bash
# Compile and run once
node dist/src/index.js
```

## Development Workflows

### Adding a New Feature

#### 1. Create Feature Branch

```bash
git checkout -b feature/new-blockchain-support
```

#### 2. Make Changes

```bash
# Edit/add files
# Changes are auto-reloaded in dev mode

# Watch logs for errors
```

#### 3. Test Locally

```bash
# In separate terminal, test your changes
curl -X POST http://localhost:3030/api/v1/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "accountAddress": "0x1234...",
    "tokenAddresses": ["0x6B17..."],
    "startDate": "2024-01-01",
    "endDate": "2024-01-31",
    "interval": "DAILY",
    "networkId": 1,
    "subTenantId": "test-org"
  }'
```

#### 4. Write Tests

```bash
# Create test file
touch src/services/MyFeature/MyFeature.test.ts

# Add test code
# Run tests in watch mode
yarn test

# When satisfied, ensure coverage passes
yarn test:coverage
```

#### 5. Lint and Format

```bash
# Format code
yarn lint:format

# Verify no linting errors
yarn lint
```

#### 6. Commit and Push

```bash
git add .
git commit -m "feat: add support for new blockchain"
git push origin feature/new-blockchain-support
```

### Fixing a Bug

#### 1. Create Bug Branch

```bash
git checkout -b fix/zero-balance-filtering
```

#### 2. Reproduce Bug

```bash
# Use curl, Postman, or your test tools
# Create conditions that trigger the bug
```

#### 3. Debug with Logging

```typescript
// Add targeted logging
logger.info({
  action: 'balance_check',
  address,
  balance,
  isZero: balance === '0'
});
```

#### 4. Implement Fix

```typescript
// Fix the issue
if (balance === '0' || balance === '0x0') {
  // Filter it out
  continue;
}
```

#### 5. Test Fix

```bash
# Run tests to ensure no regression
yarn test

# Manual test to confirm fix
curl http://localhost:3030/api/v1/jobs/test-id
```

#### 6. Commit

```bash
git commit -m "fix: filter zero balances correctly"
```

### Refactoring Code

#### 1. Create Refactor Branch

```bash
git checkout -b refactor/simplify-error-handling
```

#### 2. Make Changes

```bash
# Edit code while maintaining functionality
# Ensure tests still pass
yarn test
```

#### 3. Verify No Regressions

```bash
# Run all tests
yarn test

# Check coverage doesn't decrease
yarn test:coverage

# Manual smoke test
curl http://localhost:3030/health
```

#### 4. Commit

```bash
git commit -m "refactor: simplify error handling hierarchy"
```

## Debugging

### Enable Debug Logging

```bash
# Set log level to debug
export LOG_LEVEL=debug
yarn dev
```

### Use Node Debugger

```bash
# Start with debugger
node --inspect dist/src/index.js

# Open Chrome DevTools
# Navigate to chrome://inspect
```

### VS Code Debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Start Service",
      "program": "${workspaceFolder}/dist/src/index.js",
      "preLaunchTask": "build",
      "outFiles": ["${workspaceFolder}/dist/**/*.js"]
    }
  ]
}
```

### Debug Tests

```bash
# Run tests with debugger
node --inspect-brk ./node_modules/.bin/mocha --require ts-node/register src/**/*.test.ts

# Open Chrome DevTools
# Navigate to chrome://inspect
```

### Database Debugging

```bash
# Connect to MySQL directly
mysql -u root -p portfolio_history_service_dev

# View jobs
SELECT id, status, created_at FROM Jobs LIMIT 10;

# View balance snapshots
SELECT * FROM BalanceSnapshots WHERE jobsId = 'job-id' LIMIT 5;

# Check for errors
SELECT error, COUNT(*) FROM ErrorLogs GROUP BY error;
```

### Temporal Debugging

```bash
# View Temporal UI
# Open http://localhost:8088

# Query workflow status
tctl workflow show \
  --workflow-id=workflow-123 \
  --namespace=default
```

## Common Tasks

### Reset Database

```bash
# Drop and recreate database
mysql -u root -p -e "DROP DATABASE portfolio_history_service_dev;"
mysql -u root -p -e "CREATE DATABASE portfolio_history_service_dev;"

# Recreate schema
npx prisma db push
```

### Generate New Migration

```bash
# After schema changes
npx prisma migrate dev --name add_new_field

# This creates a migration file and applies it
```

### View Database Schema

```bash
# Using Prisma Studio
npx prisma studio

# Opens http://localhost:5555 with visual editor
```

### Run Specific Tests

```bash
# By file
yarn test src/services/Job/JobService.test.ts

# By pattern
yarn test --grep "should create job"

# Single test
yarn test --grep "^JobService should create job"
```

### Generate Coverage Report

```bash
# Generate HTML report
yarn test:coverage

# Open in browser
open .nyc_coverage/index.html
```

### Add New Dependencies

```bash
# Add production dependency
yarn add package-name

# Add dev dependency
yarn add -D package-name

# Update lock file
yarn install

# Commit lock file
git add yarn.lock
git commit -m "chore: add dependency"
```

### Update Dependencies

```bash
# Check for updates
yarn upgrade-interactive

# Update all
yarn upgrade

# Commit
git add yarn.lock
git commit -m "chore: update dependencies"
```

## Troubleshooting

### Issue: "Cannot find module"

```bash
# Reinstall dependencies
rm -rf node_modules yarn.lock
yarn install

# Regenerate Prisma client
npx prisma generate
```

### Issue: "Database connection failed"

```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# Check database exists
mysql -u root -p -e "SHOW DATABASES;"

# Check CONNECTION_URL format
echo $DATABASE_URL

# Recreate database if needed
npx prisma db push
```

### Issue: "Temporal connection refused"

```bash
# Check Temporal is running
curl http://localhost:8088/

# If using Docker
docker-compose ps
docker-compose logs temporal

# If remote, verify TEMPORAL_CLUSTER_ADDRESS in .env.local
```

### Issue: "TypeScript compilation errors"

```bash
# Check tsconfig.json
# Run compiler in watch mode
yarn tsc --watch

# Clear compiled files and rebuild
yarn clean
yarn build
```

### Issue: "Tests failing randomly"

```bash
# Run tests multiple times
for i in {1..5}; do yarn test; done

# Check for timing issues
# Check for database state issues - ensure cleanup between tests
```

### Issue: "Memory heap exceeded"

```bash
# Increase Node memory limit
node --max-old-space-size=4096 dist/src/index.js

# Or via yarn
NODE_OPTIONS=--max-old-space-size=4096 yarn start
```

### Issue: "Port 3030 already in use"

```bash
# Find process using port
lsof -i :3030

# Kill process
kill -9 PID

# Or use different port
PORT=3031 yarn dev
```

## Performance Testing

### Load Testing

```bash
# Using Apache Bench
ab -n 100 -c 10 http://localhost:3030/health

# Using hey
go get -u github.com/rakyll/hey
hey -n 100 -c 10 http://localhost:3030/health
```

### Query Performance

```bash
# Enable MySQL slow query log
mysql -u root -p -e "SET GLOBAL slow_query_log = 'ON';"
mysql -u root -p -e "SET GLOBAL long_query_time = 2;"

# View slow queries
# On macOS: /usr/local/var/mysql/localhost-slow.log
# On Linux: /var/log/mysql/slow.log
```

### Memory Profiling

```bash
# Generate memory snapshot
node --heap-prof dist/src/index.js

# Analyze with Chrome DevTools
# Navigate to chrome://inspect
```

## Environment-Specific Notes

### macOS

```bash
# Install dependencies with Homebrew
brew install node mysql

# Start MySQL
brew services start mysql

# Create database user
mysql -u root
> CREATE USER 'dev'@'localhost' IDENTIFIED BY 'password';
> GRANT ALL PRIVILEGES ON portfolio_history_service_dev.* TO 'dev'@'localhost';
> FLUSH PRIVILEGES;
```

### Linux (Ubuntu)

```bash
# Install dependencies
sudo apt-get install nodejs mysql-server

# Start MySQL
sudo systemctl start mysql

# Create database user
sudo mysql
> CREATE USER 'dev'@'localhost' IDENTIFIED BY 'password';
> GRANT ALL PRIVILEGES ON portfolio_history_service_dev.* TO 'dev'@'localhost';
> FLUSH PRIVILEGES;
```

### Windows

```bash
# Install Node from nodejs.org
# Install MySQL from mysql.com
# Use WSL2 for better compatibility (recommended)

# In WSL2:
sudo apt-get update
sudo apt-get install nodejs npm mysql-server
```

## IDE Setup

### VS Code

**Recommended Extensions:**
- TypeScript Vue Plugin (Volar)
- ESLint
- Prettier - Code formatter
- Thunder Client or REST Client (for API testing)
- MySQL syntax

**Settings (.vscode/settings.json):**

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "eslint.validate": ["typescript"],
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

### WebStorm

- Built-in TypeScript support
- Database tools for MySQL
- Temporal workflow debugging support

## Next Steps

1. Read the [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines
2. Check [ARCHITECTURE.md](./ARCHITECTURE.md) to understand system design
3. Review [API.md](./API.md) for endpoint documentation
4. Explore existing code and tests
5. Start contributing!

Happy developing! 🚀
