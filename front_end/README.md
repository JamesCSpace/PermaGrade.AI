# Content Rating & Verification System

A decentralized content rating system built on Arweave blockchain and AO (Arweave Operating System) that provides verifiable content analysis with trusted execution environment (TEE) attestation.

## Features

### 🔐 **Wallet Integration**
- Arweave wallet connection for user authentication
- Secure message signing for all rating requests
- Permission-based access control

### 📝 **Content Analysis**
- **Text Content**: Analyze written content for sensitivity
- **Image/Video Descriptions**: Rate media content descriptions
- **User Comments**: Evaluate user-generated content
- **Product Reviews**: Assess review content appropriateness

### 🎯 **Rating System**
- **Safe**: Content is appropriate and safe
- **Warning**: Content may be sensitive, requires attention
- **Blocked**: Content violates guidelines, should be removed

### 🔒 **Security & Verification**
- Trusted Execution Environment (TEE) attestation
- Runtime measurement verification
- TLS fingerprint validation
- Multi-vendor attestation (NVIDIA, AMD)

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **UI Framework**: Ant Design
- **Blockchain**: Arweave + AO Network
- **Build Tool**: Vite
- **Wallet Integration**: arweave-wallet-kit

## Getting Started

### Prerequisites
- Node.js 16+ 
- Arweave wallet (ArConnect, etc.)

### Installation

```bash
cd front_end
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Usage

1. **Connect Wallet**: Click the wallet connect button in the top-right corner
2. **Select Content Type**: Choose the type of content you want to analyze
3. **Enter Content**: Input your text content in the analysis area
4. **Analyze**: Click "Analyze Content" to submit for rating
5. **View Results**: See the rating result with detailed reasoning
6. **Check Verification**: View attestation data in the right panel

## Configuration

Update the following in `src/config/index.ts`:

- `aoProcessId`: Your AO process ID for content rating
- `apusHyperbeamNodeUrl`: APUS HyperBEAM node URL
- `defaultAttestedBy`: List of attestation providers

## API Integration

The system integrates with AO processes using the following message structure:

```typescript
{
  process: 'your-ao-process-id',
  tags: [
    { name: 'Action', value: 'RateContent' },
    { name: 'Content-Type', value: 'text' },
    { name: 'X-Reference', value: 'unique-reference' }
  ],
  data: 'content-to-analyze'
}
```

Expected response format:

```typescript
{
  grade: "Safe" | "Warning" | "Blocked",
  reason: "Detailed explanation of the rating"
}
```

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   User Input    │───▶│  AO Network      │───▶│  Rating Result  │
│                 │    │  (TEE)           │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│ Wallet Connect  │    │ Attestation      │    │ History Display │
│                 │    │ Verification     │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Security Features

- **Wallet Authentication**: All requests require wallet signature
- **TEE Attestation**: Runtime environment verification
- **TLS Fingerprinting**: Secure connection validation
- **Multi-Vendor Trust**: Multiple attestation providers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions and support, please refer to the project documentation or create an issue in the repository.

