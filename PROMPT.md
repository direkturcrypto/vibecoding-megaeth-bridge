# ETH Bridge Integration (Ethereum → MegaETH Mainnet)

Use the following context as a complete setup reference before starting AI-assisted (vibes) coding.

---

## Chain Information

### Ethereum
- Chain Name: Ethereum
- Chain ID: 1
- RPC URL: https://ethereum-rpc.publicnode.com
- Explorer URL: https://etherscan.io
- Native Token: ETH

### MegaETH
- Chain Name: MegaETH
- Chain ID: 4326
- RPC URL: https://mainnet.megaeth.com/rpc
- Explorer URL: https://megaeth.blockscout.com
- Native Token: ETH

---

## Smart Contract Address & ABI

### Ethereum Network (Bridge Contract)

**Contract Address**
`0x7f82f57F0Dd546519324392e408b01fcC7D709e8`

**ABI (Trimmed to Used Function Only)**
```json
[
  {
    "inputs": [
      { "internalType": "address", "name": "_to", "type": "address" },
      { "internalType": "uint256", "name": "_value", "type": "uint256" },
      { "internalType": "uint64", "name": "_gasLimit", "type": "uint64" },
      { "internalType": "bool", "name": "_isCreation", "type": "bool" },
      { "internalType": "bytes", "name": "_data", "type": "bytes" }
    ],
    "name": "depositTransaction",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  }
]
```

---

## Required Modules

* **RainbowKit**
  Used for browser-based wallet connection and account management.

* **wagmi / viem**
  For contract interaction, balance queries, and gas price fetching.

* **Tailwind CSS**
  For styling with MegaETH brand colors.

---

## Contract Function Details

### `depositTransaction`

**Purpose**
Bridges ETH from Ethereum to the MegaETH network.

**Parameters**

* `_to` (address): Recipient address on the destination chain
* `_value` (uint256): Amount of ETH to bridge (in wei)
* `_gasLimit` (uint64): Gas limit allocated for execution on L2 (recommended: 200000)
* `_isCreation` (bool): Indicates whether the transaction deploys a contract (use `false` for ETH transfers)
* `_data` (bytes): Optional calldata (use `0x` for simple transfers)

**Notes**

* The function is `payable`
* The `value` field in the transaction must match `_value`

---

## Brand Kit (MegaETH)

Reference: https://www.megaeth.com/brand-kit

### Colors
- **Night Sky** (Background): `#19191A`
- **Moon White** (Primary Text): `#ECE8E8`
- **Full Moon** (Secondary Text): `#DFD9D9`
- **Accent Colors**:
  - Cyan: `#70BAD2`
  - Pink: `#FF8AA8`
  - Peach: `#F5AF94`
  - Magenta: `#F786C6`
  - Mint: `#90D79F`
  - Teal: `#6DD0A9`

### Fonts
- **Helvetica Neue**: For titles, body text, and buttons
- **Monospace**: For balances and numerical values

---

## Application Flow

1. User opens the Home page
2. User connects their wallet
   * If the wallet is not connected, prompt the user to connect
   * Display wallet connection button in the top-right corner (fixed header)
3. Display ETH balances:
   * Ethereum network balance
   * MegaETH network balance
   * Refresh balances every 60 seconds
4. Provide an input field for the ETH amount to bridge
5. Display the user's available ETH balance below the input field
6. Fetch and display current gas price dynamically (refresh every 30 seconds)
7. Provide a **MAX** button that fills the maximum bridgeable amount:
   * Calculate: balance - (estimated gas cost + 20% buffer)
8. User clicks the **"Bridge to MegaETH"** button
9. The application calls `depositTransaction` on the Ethereum bridge contract
10. If the transaction is confirmed:
    * Display a success popup
    * Show the transaction hash with link to Etherscan
    * Inform the user that ETH will arrive on MegaETH within approximately 10–30 minutes
11. If the transaction fails:
    * Display an error popup
    * Show the error message or revert reason if available

---

## UI/UX Requirements

### Layout
* Fixed header with logo on the left and wallet connection on the right
* Centered bridge card (not inside header container)
* Glass morphism card style with gradient border

### Animations
* Animated gradient background
* Floating particles with brand colors
* Pulse glow effect on main card
* Shimmer effect on hover
* Smooth fade-in animations
* Loading spinners for pending states

### Visual Elements
* Chain icons for Ethereum and MegaETH
* Bridge direction indicator (Ethereum → MegaETH)
* Gradient buttons with hover effects

---

## Implementation Expectations

* Use Next.js 14 with App Router
* Validate user input before submitting the transaction
* Handle wallet connection and network switching gracefully
* Provide clear loading and error states
* Show estimated gas fee before transaction
* Do not assume immediate fund arrival on the destination chain
* Handle SSR properly (use dynamic imports with `ssr: false` for wallet components)

---

## Credits

Vibes Coding by **direkturcrypto**
