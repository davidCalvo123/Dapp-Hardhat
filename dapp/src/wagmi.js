import { custom, createConfig } from 'wagmi'
import { hardhat } from 'wagmi/chains'

export const config = createConfig({
  chains: [hardhat],
  connectors: [
  ],
  transports: {
    [hardhat.id]: custom(window.ethereum)
  },
})
