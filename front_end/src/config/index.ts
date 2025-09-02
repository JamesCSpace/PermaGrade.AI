export const config = {
  // AO Network Configuration
  aoProcessId: 'dPfAHR_Xd0p2duFDtYUVNr6nM21xRrSkLwLmDfOHN8s', // TODO: Replace with your AO process ID
  
  // APUS HyperBEAM Node Configuration
  apusHyperbeamNodeUrl: 'http://72.46.85.207:8734',
  
  // App Configuration
  appName: 'content-rating-system',
  appLogo: undefined,
  
  // Attestation Configuration
  defaultAttestedBy: ['NVIDIA', 'AMD'],
  
  // UI Configuration
  theme: {
    accent: { r: 9, g: 29, b: 255 },
  },
  
  // Wallet Configuration
  walletPermissions: ['ACCESS_ADDRESS', 'SIGN_TRANSACTION', 'DISPATCH'] as const,
  ensurePermissions: true,
} as const; 