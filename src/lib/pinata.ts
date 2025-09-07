// Pinata IPFS service for decentralized file storage

const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY!
const PINATA_SECRET_KEY = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY!
const PINATA_BASE_URL = 'https://api.pinata.cloud'

export interface PinataResponse {
  IpfsHash: string
  PinSize: number
  Timestamp: string
}

export interface PinataMetadata {
  name?: string
  keyvalues?: Record<string, string>
}

export class PinataService {
  private headers: HeadersInit

  constructor() {
    this.headers = {
      'pinata_api_key': PINATA_API_KEY,
      'pinata_secret_api_key': PINATA_SECRET_KEY,
    }
  }

  /**
   * Upload a file to IPFS via Pinata
   */
  async uploadFile(file: File, metadata?: PinataMetadata): Promise<PinataResponse> {
    const formData = new FormData()
    formData.append('file', file)

    if (metadata) {
      const pinataMetadata = {
        name: metadata.name || file.name,
        keyvalues: metadata.keyvalues || {}
      }
      formData.append('pinataMetadata', JSON.stringify(pinataMetadata))
    }

    const response = await fetch(`${PINATA_BASE_URL}/pinning/pinFileToIPFS`, {
      method: 'POST',
      headers: this.headers,
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to upload file to IPFS: ${error}`)
    }

    return response.json()
  }

  /**
   * Upload JSON data to IPFS via Pinata
   */
  async uploadJSON(data: any, metadata?: PinataMetadata): Promise<PinataResponse> {
    const body = {
      pinataContent: data,
      pinataMetadata: metadata || {}
    }

    const response = await fetch(`${PINATA_BASE_URL}/pinning/pinJSONToIPFS`, {
      method: 'POST',
      headers: {
        ...this.headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to upload JSON to IPFS: ${error}`)
    }

    return response.json()
  }

  /**
   * Get list of pinned files
   */
  async getPinnedFiles(limit = 10, offset = 0) {
    const params = new URLSearchParams({
      pageLimit: limit.toString(),
      pageOffset: offset.toString(),
    })

    const response = await fetch(`${PINATA_BASE_URL}/data/pinList?${params}`, {
      headers: this.headers,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to get pinned files: ${error}`)
    }

    return response.json()
  }

  /**
   * Unpin a file from IPFS
   */
  async unpinFile(ipfsHash: string): Promise<void> {
    const response = await fetch(`${PINATA_BASE_URL}/pinning/unpin/${ipfsHash}`, {
      method: 'DELETE',
      headers: this.headers,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Failed to unpin file: ${error}`)
    }
  }

  /**
   * Get IPFS gateway URL for a hash
   */
  getGatewayUrl(ipfsHash: string): string {
    return `https://gateway.pinata.cloud/ipfs/${ipfsHash}`
  }

  /**
   * Test authentication with Pinata
   */
  async testAuthentication(): Promise<boolean> {
    try {
      const response = await fetch(`${PINATA_BASE_URL}/data/testAuthentication`, {
        headers: this.headers,
      })
      return response.ok
    } catch {
      return false
    }
  }
}

// Export singleton instance
export const pinata = new PinataService()

// Utility functions for common operations
export async function uploadStudyMaterial(
  file: File,
  title: string,
  description: string,
  tags: string[]
): Promise<{ ipfsHash: string; gatewayUrl: string }> {
  const metadata: PinataMetadata = {
    name: title,
    keyvalues: {
      description,
      tags: tags.join(','),
      type: 'study-material',
      uploadedAt: new Date().toISOString(),
    }
  }

  const result = await pinata.uploadFile(file, metadata)
  
  return {
    ipfsHash: result.IpfsHash,
    gatewayUrl: pinata.getGatewayUrl(result.IpfsHash)
  }
}

export async function uploadProfileData(
  profileData: any
): Promise<{ ipfsHash: string; gatewayUrl: string }> {
  const metadata: PinataMetadata = {
    name: `profile-${profileData.userId}`,
    keyvalues: {
      type: 'user-profile',
      userId: profileData.userId,
      uploadedAt: new Date().toISOString(),
    }
  }

  const result = await pinata.uploadJSON(profileData, metadata)
  
  return {
    ipfsHash: result.IpfsHash,
    gatewayUrl: pinata.getGatewayUrl(result.IpfsHash)
  }
}
