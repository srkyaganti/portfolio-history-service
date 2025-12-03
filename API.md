# API Documentation

## Base URL

```
http://localhost:3030/api/v1
```

## Response Format

All API responses follow a consistent format:

```json
{
  "data": {},
  "code": 200
}
```

- **data**: The actual response payload
- **code**: HTTP status code

## Authentication

The service uses API key authentication via Coinshift Core API for external calls. Individual endpoint calls to this service don't require authentication, but should be protected by your infrastructure (API gateway, network security, etc.).

## Error Responses

Errors are returned with appropriate HTTP status codes:

```json
{
  "data": {
    "error": "Error message describing what went wrong"
  },
  "code": 400
}
```

## Endpoints

### Health Check

#### GET /health

Check service health and readiness.

**Response:**
```json
{
  "data": {
    "hello": "world"
  },
  "code": 200
}
```

---

### Jobs

#### GET /jobs

List all jobs for a tenant.

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `tenant` | string | yes | Tenant identifier (default: "DEFAULT") |
| `subTenantId` | string | yes | Organization/sub-tenant ID |

**Example Request:**
```bash
curl "http://localhost:3030/api/v1/jobs?tenant=DEFAULT&subTenantId=org-123"
```

**Response:**
```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "config": {
        "accountAddress": "0x1234...",
        "tokens": ["0x6B175474E89094C44Da98b954EedeAC495271d0F"],
        "dateRange": {
          "start": "2024-01-01",
          "end": "2024-01-31"
        },
        "interval": "DAILY"
      },
      "reportSequence": 1,
      "status": "SUCCESS",
      "workflowId": "workflow-123",
      "s3FileID": "reports/job-123.json",
      "tenant": "DEFAULT",
      "subTenantId": "org-123",
      "clientRefId": "user-456",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T12:00:00Z"
    }
  ],
  "code": 200
}
```

---

#### POST /jobs

Create a new portfolio history job.

**Request Body:**

```json
{
  "accountAddress": "0x1234567890123456789012345678901234567890",
  "tokenAddresses": [
    "0x6B175474E89094C44Da98b954EedeAC495271d0F",
    "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
  ],
  "startDate": "2024-01-01",
  "endDate": "2024-01-31",
  "interval": "DAILY",
  "networkId": 1,
  "tenant": "DEFAULT",
  "subTenantId": "org-123",
  "clientRefId": "user-456"
}
```

**Request Body Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `accountAddress` | string | yes | Ethereum account address (0x...) |
| `tokenAddresses` | string[] | yes | Array of token contract addresses |
| `startDate` | string (ISO 8601) | yes | Report start date (YYYY-MM-DD) |
| `endDate` | string (ISO 8601) | yes | Report end date (YYYY-MM-DD) |
| `interval` | string | yes | Reporting interval (DAILY, WEEKLY, MONTHLY, QUARTERLY, YEARLY) |
| `networkId` | number | yes | Blockchain network ID (1=Ethereum, 137=Polygon, etc.) |
| `tenant` | string | no | Tenant identifier (default: "DEFAULT") |
| `subTenantId` | string | yes | Organization/sub-tenant ID |
| `clientRefId` | string | no | Client reference ID |

**Response:**
```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "config": {
      "accountAddress": "0x1234...",
      "tokens": ["0x6B17..."],
      "dateRange": {
        "start": "2024-01-01",
        "end": "2024-01-31"
      },
      "interval": "DAILY"
    },
    "status": "PENDING",
    "workflowId": "workflow-123",
    "tenant": "DEFAULT",
    "subTenantId": "org-123",
    "clientRefId": "user-456",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  },
  "code": 200
}
```

**Status Codes:**
- `200` - Job created successfully
- `400` - Invalid request (missing required fields, invalid date format, invalid address)
- `500` - Server error

**Response Status Values:**
- `CREATED` - Job record created, workflow pending
- `PENDING` - Workflow in progress
- `COMPLETED` - Workflow completed
- `SUCCESS` - Report generated and stored successfully
- `FAILED` - Workflow execution failed
- `CANCELLED` - Job cancelled by user

---

#### GET /jobs/:id

Get details for a specific job.

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string (UUID) | Job ID |

**Example Request:**
```bash
curl "http://localhost:3030/api/v1/jobs/550e8400-e29b-41d4-a716-446655440000"
```

**Response:**
```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "config": {
      "accountAddress": "0x1234...",
      "tokens": ["0x6B17..."],
      "dateRange": {
        "start": "2024-01-01",
        "end": "2024-01-31"
      },
      "interval": "DAILY"
    },
    "reportSequence": 1,
    "status": "SUCCESS",
    "workflowId": "workflow-123",
    "s3FileID": "reports/job-123.json",
    "tenant": "DEFAULT",
    "subTenantId": "org-123",
    "clientRefId": "user-456",
    "metadata": {},
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T12:00:00Z"
  },
  "code": 200
}
```

**Status Codes:**
- `200` - Job found and returned
- `404` - Job not found
- `500` - Server error

---

#### PUT /jobs/:id

Update a job's status or metadata.

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string (UUID) | Job ID |

**Request Body:**

```json
{
  "status": "CANCELLED",
  "metadata": {
    "notes": "User cancelled"
  }
}
```

**Response:**
```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "status": "CANCELLED",
    "metadata": {
      "notes": "User cancelled"
    },
    "updatedAt": "2024-01-02T10:30:00Z"
  },
  "code": 200
}
```

---

### Workflows

#### POST /workflows/:jobId

Trigger or manage a workflow for a job.

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `jobId` | string (UUID) | Job ID |

**Request Body:**

```json
{
  "action": "start"
}
```

**Request Parameters:**

| Parameter | Type | Values | Description |
|-----------|------|--------|-------------|
| `action` | string | start, pause, resume, cancel | Workflow action |

**Example Request:**
```bash
curl -X POST "http://localhost:3030/api/v1/workflows/550e8400-e29b-41d4-a716-446655440000" \
  -H "Content-Type: application/json" \
  -d '{"action": "start"}'
```

**Response:**
```json
{
  "data": {
    "workflowId": "workflow-123",
    "status": "STARTED",
    "jobId": "550e8400-e29b-41d4-a716-446655440000"
  },
  "code": 200
}
```

**Status Codes:**
- `200` - Workflow action executed
- `400` - Invalid action or job
- `404` - Job not found
- `500` - Server error

---

#### POST /jobs/notification

Test/handle notification endpoint.

**Request Body:**

```json
{
  "jobId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "SUCCESS",
  "s3Url": "https://s3.amazonaws.com/portfolio-history/report-123.json"
}
```

**Response:**
```json
{
  "data": {
    "received": true,
    "processed": true
  },
  "code": 200
}
```

---

## Supported Networks

Jobs can be created for any of these networks using the corresponding `networkId`:

| Network | Chain ID | Network ID |
|---------|----------|-----------|
| Ethereum Mainnet | 1 | 1 |
| Goerli (Testnet) | 5 | 5 |
| Optimism | 10 | 10 |
| Arbitrum | 42161 | 42161 |
| Polygon | 137 | 137 |
| BNB Chain | 56 | 56 |
| Gnosis Chain | 100 | 100 |
| Avalanche | 43114 | 43114 |
| Base | 8453 | 8453 |
| Polygon zkEVM | 1101 | 1101 |
| Celo | 42220 | 42220 |

---

## Supported Intervals

Portfolio history can be generated for these intervals:

- `DAILY` - One entry per day
- `WEEKLY` - One entry per week
- `MONTHLY` - One entry per month
- `QUARTERLY` - One entry per quarter
- `YEARLY` - One entry per year

---

## Common Error Codes

| Code | Message | Meaning |
|------|---------|---------|
| 400 | Invalid account address | Account address is not valid Ethereum address |
| 400 | Invalid token address | Token address is not valid Ethereum address |
| 400 | Invalid date range | Start date after end date or dates in future |
| 400 | Missing required field | Required parameter not provided |
| 404 | Job not found | Job ID does not exist |
| 500 | Workflow execution error | Temporal workflow failed |
| 500 | Database connection lost | MySQL connection error |
| 500 | RPC provider error | Blockchain RPC call failed |

---

## Example Workflow

### 1. Create Job
```bash
curl -X POST "http://localhost:3030/api/v1/jobs" \
  -H "Content-Type: application/json" \
  -d '{
    "accountAddress": "0xd9c2c319cd7e6177336b0a3443199b24edab6e8f",
    "tokenAddresses": [
      "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
    ],
    "startDate": "2024-01-01",
    "endDate": "2024-01-31",
    "interval": "DAILY",
    "networkId": 1,
    "subTenantId": "org-123"
  }'
```

### 2. Start Workflow
```bash
curl -X POST "http://localhost:3030/api/v1/workflows/550e8400-e29b-41d4-a716-446655440000" \
  -H "Content-Type: application/json" \
  -d '{"action": "start"}'
```

### 3. Poll Job Status
```bash
curl "http://localhost:3030/api/v1/jobs/550e8400-e29b-41d4-a716-446655440000"
```

Check the `status` field:
- `PENDING` - Still processing
- `SUCCESS` - Complete, report ready
- `FAILED` - Processing failed

### 4. Download Report
When status is `SUCCESS`, the `s3FileID` contains the S3 object key. Use the signed URL from the notification callback to download.

---

## Rate Limiting

No rate limiting is enforced at the service level. Implement rate limiting via:
- API Gateway (if deployed behind one)
- Nginx/HAProxy reverse proxy
- Fastify middleware

---

## Pagination

List endpoints (`GET /jobs`) don't currently support pagination. All results are returned. For large result sets, implement pagination via:
- Query parameters: `?page=1&limit=50`
- Cursor-based pagination

---

## Testing with cURL

### Health Check
```bash
curl http://localhost:3030/health
```

### List Jobs
```bash
curl "http://localhost:3030/api/v1/jobs?tenant=DEFAULT&subTenantId=org-123"
```

### Create Job
```bash
curl -X POST http://localhost:3030/api/v1/jobs \
  -H "Content-Type: application/json" \
  -d @- << 'EOF'
{
  "accountAddress": "0xd9c2c319cd7e6177336b0a3443199b24edab6e8f",
  "tokenAddresses": ["0x6B175474E89094C44Da98b954EedeAC495271d0F"],
  "startDate": "2024-01-01",
  "endDate": "2024-01-31",
  "interval": "DAILY",
  "networkId": 1,
  "subTenantId": "org-123"
}
EOF
```

### Get Job Details
```bash
curl http://localhost:3030/api/v1/jobs/550e8400-e29b-41d4-a716-446655440000
```

### Update Job
```bash
curl -X PUT http://localhost:3030/api/v1/jobs/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{"status": "CANCELLED"}'
```

### Trigger Workflow
```bash
curl -X POST http://localhost:3030/api/v1/workflows/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{"action": "start"}'
```
