import { 
  getX402Config, 
  isValidEthereumAddress, 
  usdcToWei, 
  weiToUsdc,
  X402_ERROR_CODES 
} from '@/lib/x402-config';

describe('x402 Configuration', () => {
  describe('getX402Config', () => {
    it('should return mainnet config by default', () => {
      const config = getX402Config();
      expect(config.chainId).toBe(8453); // Base mainnet
      expect(config.usdcContractAddress).toBe('0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913');
    });
  });

  describe('isValidEthereumAddress', () => {
    it('should validate correct Ethereum addresses', () => {
      expect(isValidEthereumAddress('0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913')).toBe(true);
      expect(isValidEthereumAddress('0x0000000000000000000000000000000000000000')).toBe(true);
    });

    it('should reject invalid Ethereum addresses', () => {
      expect(isValidEthereumAddress('invalid')).toBe(false);
      expect(isValidEthereumAddress('0x123')).toBe(false);
      expect(isValidEthereumAddress('')).toBe(false);
    });
  });

  describe('USDC conversion functions', () => {
    it('should convert USDC to wei correctly', () => {
      expect(usdcToWei('1')).toBe(1000000n);
      expect(usdcToWei('0.5')).toBe(500000n);
      expect(usdcToWei('100')).toBe(100000000n);
    });

    it('should convert wei to USDC correctly', () => {
      expect(weiToUsdc(1000000n)).toBe('1');
      expect(weiToUsdc(500000n)).toBe('0.5');
      expect(weiToUsdc(100000000n)).toBe('100');
    });

    it('should handle edge cases', () => {
      expect(() => usdcToWei('0')).toThrow('Invalid amount');
      expect(() => usdcToWei('-1')).toThrow('Invalid amount');
      expect(() => usdcToWei('invalid')).toThrow('Invalid amount');
    });
  });

  describe('Error codes', () => {
    it('should have all required error codes', () => {
      expect(X402_ERROR_CODES.WALLET_NOT_CONNECTED).toBe('WALLET_NOT_CONNECTED');
      expect(X402_ERROR_CODES.INSUFFICIENT_BALANCE).toBe('INSUFFICIENT_BALANCE');
      expect(X402_ERROR_CODES.TRANSACTION_FAILED).toBe('TRANSACTION_FAILED');
    });
  });
});
