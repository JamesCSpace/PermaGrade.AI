# PermaGrade.AI

A decentralized content rating and verification system built on Arweave blockchain and AO (Arweave Operating System) that provides verifiable content analysis with trusted execution environment (TEE) attestation.

## Project Overview

PermaGrade.AI transforms the way content is evaluated by combining blockchain technology with AI-powered content analysis. The system provides transparent, verifiable ratings for user-generated content while maintaining privacy and security through trusted execution environments.

## Key Features

- **🔐 Blockchain Security**: Built on Arweave for permanent, immutable content verification
- **🤖 AI-Powered Analysis**: Advanced content rating using trusted AI models
- **🔒 TEE Attestation**: Runtime environment verification for trust and transparency
- **💳 Token Economics**: APUS token-based payment system for content analysis
- **📱 Modern Web3 UI**: React-based frontend with seamless wallet integration

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   AO Network     │    │   AI Services   │
│   (React)       │◄──►│   (Lua)          │◄──►│   (TEE)         │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│ Arweave Wallet  │    │ Content Rating   │    │ Attestation     │
│ Integration     │    │ Smart Contracts  │    │ Verification    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Project Structure

- **`front_end/`**: React-based web application
- **`ao_agent/`**: AO network smart contracts and agents
- **`README.md`**: Project documentation

## Getting Started

1. **Frontend Development**: See [front_end/README.md](front_end/README.md) for detailed setup
2. **AO Agent Setup**: See [ao_agent/](ao_agent/) for blockchain integration
3. **Configuration**: Update process IDs and endpoints in configuration files

## Technology Stack

- **Blockchain**: Arweave + AO Network
- **Frontend**: React 18 + TypeScript + Ant Design
- **Smart Contracts**: Lua (AO)
- **Security**: TEE Attestation + JWT Verification

## License

This project is licensed under the MIT License.

## Contributing

We welcome contributions! Please see our contributing guidelines and code of conduct for more details.
