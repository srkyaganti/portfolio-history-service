# Documentation Index

Welcome to Portfolio History Service documentation! This index helps you find the right documentation for your needs.

## 📚 Quick Navigation

| Document | Purpose | Audience |
|----------|---------|----------|
| [README.md](./README.md) | **Start here!** Overview, quick start, features | Everyone |
| [GETTING_STARTED.md](#getting-started) | Installation and first steps | New users |
| [API.md](./API.md) | HTTP API endpoints and requests | API consumers |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design and components | Developers |
| [DATABASE.md](./DATABASE.md) | Schema, models, and queries | Database admins, Developers |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Local development setup | Developers |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contributing guidelines and code style | Contributors |

## 🎯 Documentation by Role

### I'm a New User/Evaluator

Read in this order:
1. [README.md](./README.md) - Get an overview
2. [API.md](./API.md) - See what the service can do
3. [ARCHITECTURE.md](./ARCHITECTURE.md) - Understand how it works

### I'm Deploying This Service

Read:
1. [README.md](./README.md) - Configuration section
2. [DEVELOPMENT.md](./DEVELOPMENT.md) - Setup section
3. [DATABASE.md](./DATABASE.md) - Database setup
4. [ARCHITECTURE.md](./ARCHITECTURE.md) - Deployment architecture section

### I'm an API Consumer

Read:
1. [API.md](./API.md) - All endpoints documented
2. [README.md](./README.md) - Quick start section

### I'm a Contributor/Developer

Read in this order:
1. [README.md](./README.md) - Overview
2. [CONTRIBUTING.md](./CONTRIBUTING.md) - Guidelines and code style
3. [DEVELOPMENT.md](./DEVELOPMENT.md) - Setup and workflows
4. [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
5. [DATABASE.md](./DATABASE.md) - Data models
6. [API.md](./API.md) - Endpoints for testing

### I'm Maintaining This Service

Read:
1. [ARCHITECTURE.md](./ARCHITECTURE.md) - Full system design
2. [DATABASE.md](./DATABASE.md) - Schema and optimization
3. [DEVELOPMENT.md](./DEVELOPMENT.md) - Development workflows
4. [API.md](./API.md) - Endpoint documentation

## 📖 Complete Documentation Overview

### README.md
**Overview of the entire service**

Covers:
- Service purpose and features
- Technology stack
- Quick start guide
- Configuration reference
- API endpoints summary
- Multi-blockchain support
- Common issues
- License and authors

**Start here if you're new to the project.**

### API.md
**Complete HTTP API Reference**

Covers:
- Base URL and response format
- Health check endpoint
- Job management endpoints (GET, POST, PUT)
- Workflow endpoints
- Supported networks and intervals
- Error codes and examples
- Testing with cURL

**Use this when integrating with the service.**

### ARCHITECTURE.md
**System design and component documentation**

Covers:
- System architecture diagram
- HTTP server (Fastify) details
- Temporal workflow orchestration
- Service layer architecture
- Data layer and repository pattern
- Error handling strategy
- External service integrations
- Deployment architecture
- Performance considerations
- Scalability patterns
- Monitoring and observability
- Security architecture
- Testing strategy
- Deployment checklist

**Use this to understand how the system works.**

### DATABASE.md
**Complete database schema documentation**

Covers:
- Connection setup
- Database migrations
- Three core tables:
  - Jobs (metadata and status)
  - BalanceSnapshots (balance records)
  - Blocks (cache)
- Table relationships
- Common query patterns
- Performance optimization
- Backup and recovery
- Monitoring metrics
- Data retention policy
- Disaster recovery procedures

**Use this for database-related tasks.**

### DEVELOPMENT.md
**Local development setup and workflows**

Covers:
- System requirements
- Step-by-step setup (5 steps)
- Running the service in dev/prod modes
- Development workflows (feature, bug fix, refactoring)
- Debugging techniques
- Common development tasks
- Troubleshooting guide
- Performance testing
- Environment-specific notes
- IDE setup recommendations

**Use this to set up local development.**

### CONTRIBUTING.md
**Guidelines for contributing to the project**

Covers:
- Code of conduct
- Getting started (fork/clone)
- Development setup
- Code style and naming conventions
- Error handling patterns
- Logging practices
- File organization
- Testing requirements
- Code quality tools (ESLint, Prettier)
- Commit guidelines
- Pull request process
- Issue reporting templates
- Performance optimization guidelines
- Security guidelines

**Use this before submitting contributions.**

## 🔍 Finding Information by Topic

### Deployment
- [README.md](./README.md) - Configuration section
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Deployment architecture
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Setup instructions

### API Usage
- [API.md](./API.md) - Complete reference
- [README.md](./README.md) - Quick start
- [ARCHITECTURE.md](./ARCHITECTURE.md) - HTTP server details

### Database
- [DATABASE.md](./DATABASE.md) - Schema and queries
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Data layer section

### Development
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Full setup and workflows
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Code style and guidelines
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design

### Error Handling
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Error handling strategy section
- [API.md](./API.md) - Error codes
- [README.md](./README.md) - Common issues section

### Performance & Optimization
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Performance considerations & scalability
- [DATABASE.md](./DATABASE.md) - Query optimization
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Performance testing

### Security
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Security architecture section
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Security guidelines
- [README.md](./README.md) - Security section

### Testing
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Testing requirements
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Test debugging
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Testing strategy

## 💡 Common Tasks and Where to Find Help

### "How do I get started?"
→ [README.md](./README.md) Quick Start section

### "How do I make an API request?"
→ [API.md](./API.md) Examples section

### "How do I set up local development?"
→ [DEVELOPMENT.md](./DEVELOPMENT.md)

### "How do I add a new feature?"
→ [CONTRIBUTING.md](./CONTRIBUTING.md) + [DEVELOPMENT.md](./DEVELOPMENT.md)

### "How does workflow orchestration work?"
→ [ARCHITECTURE.md](./ARCHITECTURE.md) Temporal section

### "What's the database schema?"
→ [DATABASE.md](./DATABASE.md)

### "How do I debug an issue?"
→ [DEVELOPMENT.md](./DEVELOPMENT.md) Debugging section

### "What are the configuration options?"
→ [README.md](./README.md) Configuration section

### "How do I deploy this?"
→ [ARCHITECTURE.md](./ARCHITECTURE.md) Deployment section

### "How do I contribute?"
→ [CONTRIBUTING.md](./CONTRIBUTING.md)

### "What's the system architecture?"
→ [ARCHITECTURE.md](./ARCHITECTURE.md)

## 📊 Documentation Statistics

| Document | Size | Topics | Purpose |
|----------|------|--------|---------|
| README.md | Comprehensive | 12+ | Entry point & reference |
| API.md | Detailed | 30+ | API reference |
| ARCHITECTURE.md | Extensive | 40+ | System design |
| DATABASE.md | Detailed | 25+ | Schema & optimization |
| DEVELOPMENT.md | Extensive | 35+ | Development setup |
| CONTRIBUTING.md | Comprehensive | 30+ | Contribution guide |

**Total Documentation**: 150+ topics across 6 core documents

## 🔄 Document Relationships

```
README.md (Entry Point)
├── API.md (What you can do)
├── ARCHITECTURE.md (How it works)
│   ├── DATABASE.md (Data layer)
│   └── DEVELOPMENT.md (Development)
│       └── CONTRIBUTING.md (Code style)
└── DEVELOPMENT.md (Getting started)
    └── CONTRIBUTING.md (Guidelines)
```

## 🚀 Getting Help

### If you get stuck:

1. **Check the FAQ in README.md** - Common issues section
2. **Search the documentation** - Use Ctrl+F (or Cmd+F on macOS)
3. **Check DEVELOPMENT.md** - Troubleshooting section
4. **Review CONTRIBUTING.md** - For development questions
5. **Check existing issues on GitHub** - You might find answers there

### Specific areas with troubleshooting:

- **Setup issues** → [DEVELOPMENT.md](./DEVELOPMENT.md) Troubleshooting
- **Database issues** → [DATABASE.md](./DATABASE.md) + Troubleshooting in [DEVELOPMENT.md](./DEVELOPMENT.md)
- **API issues** → [API.md](./API.md) Error codes
- **Code/style issues** → [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📝 Documentation Maintenance

### Keeping documentation up to date:

- Update README.md for major changes
- Update API.md for endpoint changes
- Update ARCHITECTURE.md for structural changes
- Update DATABASE.md for schema changes
- Update DEVELOPMENT.md for setup changes
- Update CONTRIBUTING.md for code style changes

See [CONTRIBUTING.md](./CONTRIBUTING.md) for update guidelines.

## 🎓 Learning Path

### Beginner (New to the project)
1. README.md - Overview
2. API.md - See capabilities
3. DEVELOPMENT.md - Set up locally
4. Explore code in src/

### Intermediate (Want to contribute)
1. CONTRIBUTING.md - Learn guidelines
2. ARCHITECTURE.md - Understand design
3. DATABASE.md - Learn data models
4. DEVELOPMENT.md - Development workflows

### Advanced (Maintaining/optimizing)
1. ARCHITECTURE.md - Deep dive
2. DATABASE.md - Optimization section
3. Source code - Explore implementation
4. ARCHITECTURE.md - Performance & Scalability

## ✅ Checklist for New Developers

- [ ] Read README.md
- [ ] Read CONTRIBUTING.md
- [ ] Run through DEVELOPMENT.md setup
- [ ] Make a test API call (API.md)
- [ ] Review ARCHITECTURE.md
- [ ] Understand DATABASE.md schema
- [ ] Clone repo and run locally
- [ ] Review sample code in src/
- [ ] Read a test file to understand testing patterns
- [ ] Make your first contribution!

## 📮 Feedback on Documentation

If you find:
- **Missing documentation** - File an issue
- **Unclear explanations** - Open a PR to improve
- **Outdated information** - File an issue
- **Better examples needed** - Contribute!

See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to contribute.

---

**Last Updated**: December 2024
**Documentation Version**: 1.0
**Service Version**: 1.0.0
