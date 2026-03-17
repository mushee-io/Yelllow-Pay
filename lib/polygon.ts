import { createPublicClient, custom, formatUnits, http, parseEther, parseUnits } from 'viem';
import { polygon } from 'viem/chains';

export const polygonUsdc = '0x3c499c542cEF5E3811e1192ce70d8cc03d5c3359' as const;

export const erc20Abi = [
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'transfer',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'value', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    type: 'function',
    name: 'decimals',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint8' }],
  },
] as const;

export const publicClient = createPublicClient({ chain: polygon, transport: http() });

export type WalletState = {
  address: `0x${string}` | null;
  chainId: number | null;
};

export type BrowserEthereum = {
  request: (args: { method: string; params?: unknown[] | object }) => Promise<unknown>;
  on?: (event: string, handler: (...args: any[]) => void) => void;
  removeListener?: (event: string, handler: (...args: any[]) => void) => void;
};

export function getEthereum(): BrowserEthereum | null {
  if (typeof window === 'undefined') return null;
  return (window as Window & { ethereum?: BrowserEthereum }).ethereum ?? null;
}

export async function connectWallet() {
  const ethereum = getEthereum();
  if (!ethereum) throw new Error('MetaMask not found');
  const accounts = (await ethereum.request({ method: 'eth_requestAccounts' })) as string[];
  const chainHex = (await ethereum.request({ method: 'eth_chainId' })) as string;
  return { address: accounts[0] as `0x${string}`, chainId: parseInt(chainHex, 16) };
}

export async function currentWalletState(): Promise<WalletState> {
  const ethereum = getEthereum();
  if (!ethereum) return { address: null, chainId: null };
  const accounts = (await ethereum.request({ method: 'eth_accounts' })) as string[];
  const chainHex = (await ethereum.request({ method: 'eth_chainId' })) as string;
  return { address: (accounts[0] as `0x${string}` | undefined) ?? null, chainId: parseInt(chainHex, 16) };
}

export async function ensurePolygonNetwork() {
  const ethereum = getEthereum();
  if (!ethereum) throw new Error('MetaMask not found');
  try {
    await ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x89' }] });
  } catch {
    await ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [{
        chainId: '0x89',
        chainName: 'Polygon Mainnet',
        nativeCurrency: { name: 'POL', symbol: 'POL', decimals: 18 },
        rpcUrls: ['https://polygon-rpc.com'],
        blockExplorerUrls: ['https://polygonscan.com'],
      }],
    });
  }
}

export async function fetchBalances(address: `0x${string}`) {
  const [native, usdcRaw] = await Promise.all([
    publicClient.getBalance({ address }),
    publicClient.readContract({ address: polygonUsdc, abi: erc20Abi, functionName: 'balanceOf', args: [address] }) as Promise<bigint>,
  ]);

  return {
    pol: Number(formatUnits(native, 18)).toFixed(4),
    usdc: Number(formatUnits(usdcRaw, 6)).toFixed(2),
  };
}

export async function sendPol(to: `0x${string}`, amount: string) {
  const ethereum = getEthereum();
  if (!ethereum) throw new Error('MetaMask not found');
  const [{ createWalletClient }] = await Promise.all([import('viem')]);
  const walletClient = createWalletClient({ chain: polygon, transport: custom(ethereum) });
  const [account] = await walletClient.getAddresses();
  return walletClient.sendTransaction({ account, to, value: parseEther(amount) });
}

export async function sendUsdc(to: `0x${string}`, amount: string) {
  const ethereum = getEthereum();
  if (!ethereum) throw new Error('MetaMask not found');
  const [{ createWalletClient }] = await Promise.all([import('viem')]);
  const walletClient = createWalletClient({ chain: polygon, transport: custom(ethereum) });
  const [account] = await walletClient.getAddresses();
  return walletClient.writeContract({ address: polygonUsdc, abi: erc20Abi, functionName: 'transfer', args: [to, parseUnits(amount, 6)], account });
}
