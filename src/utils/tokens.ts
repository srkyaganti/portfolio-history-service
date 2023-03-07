const tokenList = [
  {
    networkId: 1,
    symbol: 'SLP',
    address: '0xCC8Fa225D80b9c7D42F96e9570156c65D6cAAa25',
    decimal: 0,
    priceSourceId: 'smooth-love-potion'
  },
  {
    networkId: 56,
    symbol: 'FEG',
    address: '0xacFC95585D80Ab62f67A14C566C1b7a49Fe91167',
    decimal: 9,
    priceSourceId: 'feg-token-bsc'
  },
  {
    networkId: 1,
    symbol: 'SNL',
    address: '0xA806B3FEd6891136940cF81c4085661500aa2709',
    decimal: 6,
    priceSourceId: 'sport-and-leisure'
  },
  {
    networkId: 56,
    symbol: 'AMPL',
    address: '0xDB021b1B247fe2F1fa57e0A87C748Cc1E321F07F',
    decimal: 9,
    priceSourceId: 'ampleforth'
  },
  {
    networkId: 1,
    symbol: 'AUCTION',
    address: '0xA9B1Eb5908CfC3cdf91F9B8B3a74108598009096',
    decimal: 18,
    priceSourceId: 'auction'
  },
  {
    networkId: 1,
    symbol: 'SHIRYO-INU',
    address: '0x1E2F15302B90EddE696593607b6bD444B64e8F02',
    decimal: 9,
    priceSourceId: 'shiryo-inu'
  },
  {
    networkId: 1,
    symbol: 'CUBE',
    address: '0xDf801468a808a32656D2eD2D2d80B72A129739f4',
    decimal: 8,
    priceSourceId: 'somnium-space-cubes'
  },
  {
    networkId: 1,
    symbol: 'LTX',
    address: '0xa393473d64d2F9F026B60b6Df7859A689715d092',
    decimal: 8,
    priceSourceId: 'lattice-token'
  },
  {
    networkId: 56,
    symbol: 'DODO',
    address: '0x67ee3Cb086F8a16f34beE3ca72FAD36F7Db929e2',
    decimal: 18,
    priceSourceId: 'dodo'
  },
  {
    networkId: 1,
    symbol: 'FORTH',
    address: '0x77FbA179C79De5B7653F68b5039Af940AdA60ce0',
    decimal: 18,
    priceSourceId: 'ampleforth-governance-token'
  },
  {
    networkId: 1,
    symbol: 'ANC',
    address: '0x0F3ADC247E91c3c50bC08721355A41037E89Bc20',
    decimal: 18,
    priceSourceId: 'anchor-protocol'
  },
  {
    networkId: 56,
    symbol: 'DFG',
    address: '0xB661F4576D5e0B622fEe6ab041Fd5451Fe02BA4C',
    decimal: 18,
    priceSourceId: 'defigram'
  },
  {
    networkId: 1,
    symbol: 'CPOOL',
    address: '0x66761Fa41377003622aEE3c7675Fc7b5c1C2FaC5',
    decimal: 18,
    priceSourceId: 'clearpool'
  },
  {
    networkId: 1,
    symbol: 'SXP',
    address: '0x8CE9137d39326AD0cD6491fb5CC0CbA0e089b6A9',
    decimal: 18,
    priceSourceId: 'swipe'
  },
  {
    networkId: 56,
    symbol: 'TIME',
    address: '0x3b198e26E473b8faB2085b37978e36c9DE5D7f68',
    decimal: 8,
    priceSourceId: 'chronobank'
  },
  {
    networkId: 43114,
    symbol: 'MIM',
    address: '0x130966628846BFd36ff31a822705796e8cb8C18D',
    decimal: 18,
    priceSourceId: 'magic-internet-money'
  },
  {
    networkId: 1,
    symbol: 'OCEAN',
    address: '0x967da4048cD07aB37855c090aAF366e4ce1b9F48',
    decimal: 18,
    priceSourceId: 'ocean-protocol'
  },
  {
    networkId: 56,
    symbol: 'RAMP',
    address: '0x8519EA49c997f50cefFa444d240fB655e89248Aa',
    decimal: 18,
    priceSourceId: 'ramp'
  },
  {
    networkId: 137,
    symbol: 'GCR',
    address: '0xa69d14d6369E414a32a5C7E729B7afbAfd285965',
    decimal: 4,
    priceSourceId: 'global-coin-research'
  },
  {
    networkId: 1,
    symbol: 'GET',
    address: '0x8a854288a5976036A725879164Ca3e91d30c6A1B',
    decimal: 18,
    priceSourceId: 'get-token'
  },
  {
    networkId: 1,
    symbol: 'ASD',
    address: '0xff742d05420B6Aca4481F635aD8341F81A6300C2',
    decimal: 18,
    priceSourceId: 'asd'
  },
  {
    networkId: 56,
    symbol: 'UNCX',
    address: '0x09a6c44c3947B69E2B45F4D51b67E6a39ACfB506',
    decimal: 18,
    priceSourceId: 'unicrypt-2'
  },
  {
    networkId: 1,
    symbol: 'BLZ',
    address: '0x5732046A883704404F284Ce41FfADd5b007FD668',
    decimal: 18,
    priceSourceId: 'bluzelle'
  },
  {
    networkId: 56,
    symbol: 'ZNN',
    address: '0x84b174628911896a3b87Fa6980D05Dbc2eE74836',
    decimal: 8,
    priceSourceId: 'zenon'
  },
  {
    networkId: 1,
    symbol: 'DPX',
    address: '0xEec2bE5c91ae7f8a338e1e5f3b5DE49d07AfdC81',
    decimal: 18,
    priceSourceId: 'dopex'
  },
  {
    networkId: 1,
    symbol: 'POLS',
    address: '0x83e6f1E41cdd28eAcEB20Cb649155049Fac3D5Aa',
    decimal: 18,
    priceSourceId: 'polkastarter'
  },
  {
    networkId: 56,
    symbol: 'PEEL',
    address: '0x734548a9e43d2D564600b1B2ed5bE9C2b911c6aB',
    decimal: 18,
    priceSourceId: 'meta-apes-peel'
  },
  {
    networkId: 137,
    symbol: 'ICHI',
    address: '0x111111517e4929D3dcbdfa7CCe55d30d4B6BC4d6',
    decimal: 18,
    priceSourceId: 'ichi-farm'
  },
  {
    networkId: 43114,
    symbol: 'GMX',
    address: '0x62edc0692BD897D2295872a9FFCac5425011c661',
    decimal: 18,
    priceSourceId: 'gmx'
  },
  {
    networkId: 1,
    symbol: 'ZIG',
    address: '0xb2617246d0c6c0087f18703d576831899ca94f01',
    decimal: 18,
    priceSourceId: 'zignaly'
  },
  {
    networkId: 1,
    symbol: 'RLC',
    address: '0x607F4C5BB672230e8672085532f7e901544a7375',
    decimal: 9,
    priceSourceId: 'iexec-rlc'
  },
  {
    networkId: 1,
    symbol: 'IDRT',
    address: '0x998FFE1E43fAcffb941dc337dD0468d52bA5b48A',
    decimal: 2,
    priceSourceId: 'rupiah-token'
  },
  {
    networkId: 1,
    symbol: 'HUNT',
    address: '0x9AAb071B4129B083B01cB5A0Cb513Ce7ecA26fa5',
    decimal: 18,
    priceSourceId: 'hunt-token'
  },
  {
    networkId: 56,
    symbol: 'XVS',
    address: '0xcF6BB5389c92Bdda8a3747Ddb454cB7a64626C63',
    decimal: 18,
    priceSourceId: 'venus'
  },
  {
    networkId: 1,
    symbol: 'FORT',
    address: '0x41545f8b9472D758bB669ed8EaEEEcD7a9C4Ec29',
    decimal: 18,
    priceSourceId: 'forta'
  },
  {
    networkId: 137,
    symbol: 'UFT',
    address: '0x5B4CF2C120A9702225814E18543ee658c5f8631e',
    decimal: 18,
    priceSourceId: 'unlend-finance'
  },
  {
    networkId: 56,
    symbol: 'CCS',
    address: '0x3e3B357061103DC040759aC7DceEaba9901043aD',
    decimal: 18,
    priceSourceId: 'cloutcontracts'
  },
  {
    networkId: 100,
    symbol: 'USDC',
    address: '0xDDAfbb505ad214D7b80b1f830fcCc89B60fb7A83',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 1,
    symbol: 'AVINOC',
    address: '0xF1cA9cb74685755965c7458528A36934Df52A3EF',
    decimal: 18,
    priceSourceId: 'avinoc'
  },
  {
    networkId: 1,
    symbol: 'SOLVE',
    address: '0x446C9033E7516D820cc9a2ce2d0B7328b579406F',
    decimal: 8,
    priceSourceId: 'solve-care'
  },
  {
    networkId: 1,
    symbol: 'SAITO',
    address: '0xFa14Fa6958401314851A17d6C5360cA29f74B57B',
    decimal: 18,
    priceSourceId: 'saito'
  },
  {
    networkId: 56,
    symbol: 'LUFFY',
    address: '0x3f6B2D68980Db7371D3D0470117393c9262621ea',
    decimal: 9,
    priceSourceId: 'luffy-inu'
  },
  {
    networkId: 43114,
    symbol: 'WBTC',
    address: '0x50b7545627a5162F82A992c33b87aDc75187B218',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 137,
    symbol: 'WHALE',
    address: '0xb9585ec9d4C97Ad9DEd7250Bb9a199fe8eED0ECA',
    decimal: 4,
    priceSourceId: 'whale'
  },
  {
    networkId: 56,
    symbol: 'TORN',
    address: '0x1bA8D3C4c219B124d351F603060663BD1bcd9bbF',
    decimal: 18,
    priceSourceId: 'tornado-cash'
  },
  {
    networkId: 56,
    symbol: '1INCH',
    address: '0x111111111117dC0aa78b770fA6A738034120C302',
    decimal: 18,
    priceSourceId: '1inch'
  },
  {
    networkId: 1,
    symbol: 'PRO',
    address: '0x226bb599a12C826476e3A771454697EA52E9E220',
    decimal: 8,
    priceSourceId: 'propy'
  },
  {
    networkId: 56,
    symbol: 'TABOO',
    address: '0x9abDbA20EdFbA06B782126b4D8d72A5853918FD0',
    decimal: 9,
    priceSourceId: 'taboo-token'
  },
  {
    networkId: 1,
    symbol: 'GCR',
    address: '0x6307B25A665Efc992EC1C1bC403c38F3dDd7c661',
    decimal: 4,
    priceSourceId: 'global-coin-research'
  },
  {
    networkId: 1,
    symbol: 'GRID',
    address: '0x12B19D3e2ccc14Da04FAe33e63652ce469b3F2FD',
    decimal: 12,
    priceSourceId: 'grid'
  },
  {
    networkId: 56,
    symbol: 'MLT',
    address: '0x4518231a8FDF6ac553B9BBD51Bbb86825B583263',
    decimal: 18,
    priceSourceId: 'media-licensing-token'
  },
  {
    networkId: 56,
    symbol: 'ALICE',
    address: '0xAC51066d7bEC65Dc4589368da368b212745d63E8',
    decimal: 6,
    priceSourceId: 'my-neighbor-alice'
  },
  {
    networkId: 1,
    symbol: 'ORN',
    address: '0x0258F474786DdFd37ABCE6df6BBb1Dd5dfC4434a',
    decimal: 8,
    priceSourceId: 'orion-protocol'
  },
  {
    networkId: 1,
    symbol: 'KEEP',
    address: '0x85Eee30c52B0b379b046Fb0F85F4f3Dc3009aFEC',
    decimal: 18,
    priceSourceId: 'keep-network'
  },
  {
    networkId: 1,
    symbol: 'HI',
    address: '0xC4f6E93AEDdc11dc22268488465bAbcAF09399aC',
    decimal: 18,
    priceSourceId: 'hi-dollar'
  },
  {
    networkId: 42161,
    symbol: 'MATH',
    address: '0x99F40b01BA9C469193B360f72740E416B17Ac332',
    decimal: 18,
    priceSourceId: 'math'
  },
  {
    networkId: 1,
    symbol: 'ADS',
    address: '0xcfcEcFe2bD2FED07A9145222E8a7ad9Cf1Ccd22A',
    decimal: 11,
    priceSourceId: 'adshares'
  },
  {
    networkId: 42161,
    symbol: 'COMP',
    address: '0x354A6dA3fcde098F8389cad84b0182725c6C91dE',
    decimal: 18,
    priceSourceId: 'compound-governance-token'
  },
  {
    networkId: 137,
    symbol: 'ELON',
    address: '0xE0339c80fFDE91F3e20494Df88d4206D86024cdF',
    decimal: 18,
    priceSourceId: 'dogelon-mars'
  },
  {
    networkId: 137,
    symbol: 'KNC',
    address: '0x1C954E8fe737F99f68Fa1CCda3e51ebDB291948C',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 1,
    symbol: 'PLA',
    address: '0x3a4f40631a4f906c2BaD353Ed06De7A5D3fCb430',
    decimal: 18,
    priceSourceId: 'playdapp'
  },
  {
    networkId: 56,
    symbol: 'ARV',
    address: '0x6679eB24F59dFe111864AEc72B443d1Da666B360',
    decimal: 8,
    priceSourceId: 'ariva'
  },
  {
    networkId: 56,
    symbol: 'MASK',
    address: '0x2eD9a5C8C13b93955103B9a7C167B67Ef4d568a3',
    decimal: 18,
    priceSourceId: 'mask-network'
  },
  {
    networkId: 56,
    symbol: 'AXS',
    address: '0x715D400F88C167884bbCc41C5FeA407ed4D2f8A0',
    decimal: 18,
    priceSourceId: 'axie-infinity'
  },
  {
    networkId: 1,
    symbol: 'QRDO',
    address: '0x4123a133ae3c521FD134D7b13A2dEC35b56c2463',
    decimal: 8,
    priceSourceId: 'qredo'
  },
  {
    networkId: 56,
    symbol: 'VAI',
    address: '0x4BD17003473389A42DAF6a0a729f6Fdb328BbBd7',
    decimal: 18,
    priceSourceId: 'vai'
  },
  {
    networkId: 1,
    symbol: 'OUSD',
    address: '0x2A8e1E676Ec238d8A992307B495b45B3fEAa5e86',
    decimal: 18,
    priceSourceId: 'origin-dollar'
  },
  {
    networkId: 1,
    symbol: 'FTM',
    address: '0x4E15361FD6b4BB609Fa63C81A2be19d873717870',
    decimal: 18,
    priceSourceId: 'fantom'
  },
  {
    networkId: 1,
    symbol: 'VVS',
    address: '0x839e71613f9aA06E5701CF6de63E303616B0DDE3',
    decimal: 18,
    priceSourceId: 'vvs-finance'
  },
  {
    networkId: 1,
    symbol: 'XPR',
    address: '0xD7EFB00d12C2c13131FD319336Fdf952525dA2af',
    decimal: 4,
    priceSourceId: 'proton'
  },
  {
    networkId: 56,
    symbol: 'METIS',
    address: '0xe552Fb52a4F19e44ef5A967632DBc320B0820639',
    decimal: 18,
    priceSourceId: 'metis-token'
  },
  {
    networkId: 1,
    symbol: 'WAVES',
    address: '0x1cF4592ebfFd730c7dc92c1bdFFDfc3B9EfCf29a',
    decimal: 18,
    priceSourceId: 'waves'
  },
  {
    networkId: 137,
    symbol: 'SUSHI',
    address: '0x0b3F868E0BE5597D5DB7fEB59E1CADBb0fdDa50a',
    decimal: 18,
    priceSourceId: 'sushi'
  },
  {
    networkId: 1,
    symbol: 'FSN',
    address: '0x979aCA85bA37c675e78322ed5d97fa980B9Bdf00',
    decimal: 18,
    priceSourceId: 'fsn'
  },
  {
    networkId: 1,
    symbol: 'BTT',
    address: '0xC669928185DbCE49d2230CC9B0979BE6DC797957',
    decimal: 18,
    priceSourceId: 'bittorrent'
  },
  {
    networkId: 1,
    symbol: 'FRONT',
    address: '0xf8C3527CC04340b208C854E985240c02F7B7793f',
    decimal: 18,
    priceSourceId: 'frontier-token'
  },
  {
    networkId: 1,
    symbol: 'GTC',
    address: '0xDe30da39c46104798bB5aA3fe8B9e0e1F348163F',
    decimal: 18,
    priceSourceId: 'gitcoin'
  },
  {
    networkId: 1,
    symbol: 'BOA',
    address: '0x746DdA2ea243400D5a63e0700F190aB79f06489e',
    decimal: 7,
    priceSourceId: 'bosagora'
  },
  {
    networkId: 42161,
    symbol: 'RDPX',
    address: '0x32Eb7902D4134bf98A28b963D26de779AF92A212',
    decimal: 18,
    priceSourceId: 'dopex-rebate-token'
  },
  {
    networkId: 1,
    symbol: 'SUPER',
    address: '0xe53EC727dbDEB9E2d5456c3be40cFF031AB40A55',
    decimal: 18,
    priceSourceId: 'superfarm'
  },
  {
    networkId: 137,
    symbol: 'SYN',
    address: '0xf8F9efC0db77d8881500bb06FF5D6ABc3070E695',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 137,
    symbol: 'MIM',
    address: '0x49a0400587A7F65072c87c4910449fDcC5c47242',
    decimal: 18,
    priceSourceId: 'magic-internet-money'
  },
  {
    networkId: 1,
    symbol: 'SILO',
    address: '0x6f80310CA7F2C654691D1383149Fa1A57d8AB1f8',
    decimal: 18,
    priceSourceId: 'silo-finance'
  },
  {
    networkId: 56,
    symbol: 'MIM',
    address: '0xfE19F0B51438fd612f6FD59C1dbB3eA319f433Ba',
    decimal: 18,
    priceSourceId: 'magic-internet-money'
  },
  {
    networkId: 1,
    symbol: 'MIX',
    address: '0x5d285F735998F36631F678FF41fb56A10A4d0429',
    decimal: 18,
    priceSourceId: 'mixmarvel'
  },
  {
    networkId: 1,
    symbol: 'GTO',
    address: '0xC5bBaE50781Be1669306b9e001EFF57a2957b09d',
    decimal: 5,
    priceSourceId: 'gifto'
  },
  {
    networkId: 56,
    symbol: 'FXS',
    address: '0xe48A3d7d0Bc88d552f730B62c006bC925eadB9eE',
    decimal: 18,
    priceSourceId: 'frax-share'
  },
  {
    networkId: 1,
    symbol: 'PHA',
    address: '0x6c5bA91642F10282b576d91922Ae6448C9d52f4E',
    decimal: 18,
    priceSourceId: 'pha'
  },
  {
    networkId: 56,
    symbol: 'SAITO',
    address: '0x3c6DAd0475d3a1696B359dc04C99FD401BE134dA',
    decimal: 18,
    priceSourceId: 'saito'
  },
  {
    networkId: 137,
    symbol: 'EURS',
    address: '0xE111178A87A3BFf0c8d18DECBa5798827539Ae99',
    decimal: 2,
    priceSourceId: 'stasis-eurs'
  },
  {
    networkId: 56,
    symbol: 'B2M',
    address: '0x6e2a5EA25B161Befa6A8444C71ae3A89C39933c6',
    decimal: 18,
    priceSourceId: 'bit2me'
  },
  {
    networkId: 137,
    symbol: 'INDEX',
    address: '0xfBd8A3b908e764dBcD51e27992464B4432A1132b',
    decimal: 18,
    priceSourceId: 'index-cooperative'
  },
  {
    networkId: 56,
    symbol: '10SET',
    address: '0x1AE369A6AB222aFF166325B7b87Eb9aF06C86E57',
    decimal: 18,
    priceSourceId: 'tenset'
  },
  {
    networkId: 42161,
    symbol: 'CTSI',
    address: '0x319f865b287fCC10b30d8cE6144e8b6D1b476999',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 1,
    symbol: 'GHST',
    address: '0x3F382DbD960E3a9bbCeaE22651E88158d2791550',
    decimal: 18,
    priceSourceId: 'aavegotchi'
  },
  {
    networkId: 1,
    symbol: 'GRT',
    address: '0xc944E90C64B2c07662A292be6244BDf05Cda44a7',
    decimal: 18,
    priceSourceId: 'the-graph'
  },
  {
    networkId: 56,
    symbol: 'DERC',
    address: '0x373E768f79c820aA441540d254dCA6d045c6d25b',
    decimal: 18,
    priceSourceId: 'derace'
  },
  {
    networkId: 100,
    symbol: 'DPI',
    address: '0xD3D47d5578e55C880505dC40648F7F9307C3e7A8',
    decimal: 18,
    priceSourceId: 'defipulse-index'
  },
  {
    networkId: 43114,
    symbol: 'QI',
    address: '0x8729438EB15e2C8B576fCc6AeCdA6A148776C0F5',
    decimal: 18,
    priceSourceId: 'benqi'
  },
  {
    networkId: 1,
    symbol: 'MASK',
    address: '0x69af81e73A73B40adF4f3d4223Cd9b1ECE623074',
    decimal: 18,
    priceSourceId: 'mask-network'
  },
  {
    networkId: 1,
    symbol: 'GT',
    address: '0xE66747a101bFF2dBA3697199DCcE5b743b454759',
    decimal: 18,
    priceSourceId: 'gatechain-token'
  },
  {
    networkId: 56,
    symbol: 'HFT',
    address: '0x44Ec807ce2F4a6F2737A92e985f318d035883e47',
    decimal: 18,
    priceSourceId: 'hashflow'
  },
  {
    networkId: 1,
    symbol: 'NEXO',
    address: '0xB62132e35a6c13ee1EE0f84dC5d40bad8d815206',
    decimal: 18,
    priceSourceId: 'nexo'
  },
  {
    networkId: 56,
    symbol: 'BLZ',
    address: '0x935a544Bf5816E3A7C13DB2EFe3009Ffda0aCdA2',
    decimal: 18,
    priceSourceId: 'bluzelle'
  },
  {
    networkId: 1,
    symbol: 'CVP',
    address: '0x38e4adB44ef08F22F5B5b76A8f0c2d0dCbE7DcA1',
    decimal: 18,
    priceSourceId: 'concentrated-voting-power'
  },
  {
    networkId: 137,
    symbol: 'DERC',
    address: '0xB35fcBCF1fD489fCe02Ee146599e893FDCdC60e6',
    decimal: 18,
    priceSourceId: 'derace'
  },
  {
    networkId: 1,
    symbol: 'RSV',
    address: '0x196f4727526eA7FB1e17b2071B3d8eAA38486988',
    decimal: 18,
    priceSourceId: 'reserve'
  },
  {
    networkId: 42161,
    symbol: 'FRAX',
    address: '0x17FC002b466eEc40DaE837Fc4bE5c67993ddBd6F',
    decimal: 18,
    priceSourceId: 'frax'
  },
  {
    networkId: 1,
    symbol: 'UOS',
    address: '0xD13c7342e1ef687C5ad21b27c2b65D772cAb5C8c',
    decimal: 4,
    priceSourceId: 'ultra'
  },
  {
    networkId: 56,
    symbol: 'ALEPH',
    address: '0x82D2f8E02Afb160Dd5A480a617692e62de9038C4',
    decimal: 18,
    priceSourceId: 'aleph'
  },
  {
    networkId: 1,
    symbol: 'CET',
    address: '0x081F67aFA0cCF8c7B17540767BBe95DF2bA8D97F',
    decimal: 18,
    priceSourceId: 'coinex-token'
  },
  {
    networkId: 1,
    symbol: 'CVXCRV',
    address: '0x62B9c7356A2Dc64a1969e19C23e4f579F9810Aa7',
    decimal: 18,
    priceSourceId: 'convex-crv'
  },
  {
    networkId: 10,
    symbol: 'RAI',
    address: '0x7FB688CCf682d58f86D7e38e03f9D22e7705448B',
    decimal: 18,
    priceSourceId: 'rai'
  },
  {
    networkId: 56,
    symbol: 'U',
    address: '0x89dB9B433FeC1307d3dc8908f2813e9f7a1d38F0',
    decimal: 18,
    priceSourceId: 'unidef'
  },
  {
    networkId: 56,
    symbol: 'NUM',
    address: '0xeCEB87cF00DCBf2D4E2880223743Ff087a995aD9',
    decimal: 18,
    priceSourceId: 'numbers-protocol'
  },
  {
    networkId: 1,
    symbol: 'FUSE',
    address: '0x970B9bB2C0444F5E81e9d0eFb84C8ccdcdcAf84d',
    decimal: 18,
    priceSourceId: 'fuse-network-token'
  },
  {
    networkId: 1,
    symbol: 'YFII',
    address: '0xa1d0E215a23d7030842FC67cE582a6aFa3CCaB83',
    decimal: 18,
    priceSourceId: 'yfii-finance'
  },
  {
    networkId: 1,
    symbol: 'CETH',
    address: '0x4Ddc2D193948926D02f9B1fE9e1daa0718270ED5',
    decimal: 8,
    priceSourceId: 'compound-ether'
  },
  {
    networkId: 137,
    symbol: 'ARPA',
    address: '0xEE800B277A96B0f490a1A732e1D6395FAD960A26',
    decimal: 18,
    priceSourceId: 'arpa'
  },
  {
    networkId: 1,
    symbol: 'PPC',
    address: '0x044d078F1c86508e13328842Cc75AC021B272958',
    decimal: 6,
    priceSourceId: 'peercoin'
  },
  {
    networkId: 1,
    symbol: 'SOFI',
    address: '0xB49fa25978abf9a248b8212Ab4b87277682301c0',
    decimal: 18,
    priceSourceId: 'rai-finance'
  },
  {
    networkId: 56,
    symbol: 'EGC',
    address: '0xC001BBe2B87079294C63EcE98BdD0a88D761434e',
    decimal: 9,
    priceSourceId: 'evergrowcoin'
  },
  {
    networkId: 1,
    symbol: 'MULTI',
    address: '0x65Ef703f5594D2573eb71Aaf55BC0CB548492df4',
    decimal: 18,
    priceSourceId: 'multichain'
  },
  {
    networkId: 1,
    symbol: 'YLD',
    address: '0xF94b5C5651c888d928439aB6514B93944eEE6F48',
    decimal: 18,
    priceSourceId: 'yield-app'
  },
  {
    networkId: 56,
    symbol: 'MC',
    address: '0x949D48EcA67b17269629c7194F4b727d4Ef9E5d6',
    decimal: 18,
    priceSourceId: 'merit-circle'
  },
  {
    networkId: 137,
    symbol: 'GET',
    address: '0xdb725f82818De83e99F1dAc22A9b5B51d3d04DD4',
    decimal: 18,
    priceSourceId: 'get-token'
  },
  {
    networkId: 1,
    symbol: 'EXRD',
    address: '0x6468e79A80C0eaB0F9A2B574c8d5bC374Af59414',
    decimal: 18,
    priceSourceId: 'e-radix'
  },
  {
    networkId: 1,
    symbol: 'POP',
    address: '0xD0Cd466b34A24fcB2f87676278AF2005Ca8A78c4',
    decimal: 18,
    priceSourceId: 'popcorn'
  },
  {
    networkId: 137,
    symbol: 'UBT',
    address: '0x7FBc10850caE055B27039aF31bD258430e714c62',
    decimal: 8,
    priceSourceId: 'unibright'
  },
  {
    networkId: 43114,
    symbol: 'RAI',
    address: '0x97Cd1CFE2ed5712660bb6c14053C0EcB031Bff7d',
    decimal: 18,
    priceSourceId: 'rai'
  },
  {
    networkId: 1,
    symbol: 'TEMPLE',
    address: '0x470EBf5f030Ed85Fc1ed4C2d36B9DD02e77CF1b7',
    decimal: 18,
    priceSourceId: 'temple'
  },
  {
    networkId: 1,
    symbol: 'BOB',
    address: '0xB0B195aEFA3650A6908f15CdaC7D92F8a5791B0B',
    decimal: 18,
    priceSourceId: 'bob'
  },
  {
    networkId: 137,
    symbol: 'ASK',
    address: '0xaA3717090CDDc9B227e49d0D84A28aC0a996e6Ff',
    decimal: 18,
    priceSourceId: 'permission-coin'
  },
  {
    networkId: 1,
    symbol: 'MANC',
    address: '0xE0c05ec44775e4AD62CDC2eEcdF337aA7A143363',
    decimal: 2,
    priceSourceId: 'mancium'
  },
  {
    networkId: 43114,
    symbol: 'DEP',
    address: '0xD4d026322C88C2d49942A75DfF920FCfbC5614C1',
    decimal: 18,
    priceSourceId: 'deapcoin'
  },
  {
    networkId: 1,
    symbol: 'TOWN',
    address: '0x3Dd98C8A089dBCFF7e8FC8d4f532BD493501Ab7F',
    decimal: 8,
    priceSourceId: 'town-star'
  },
  {
    networkId: 43114,
    symbol: 'MKR',
    address: '0x88128fd4b259552A9A1D457f435a6527AAb72d42',
    decimal: 18,
    priceSourceId: 'maker'
  },
  {
    networkId: 1,
    symbol: 'UFT',
    address: '0x0202Be363B8a4820f3F4DE7FaF5224fF05943AB1',
    decimal: 18,
    priceSourceId: 'unlend-finance'
  },
  {
    networkId: 42161,
    symbol: 'CRV',
    address: '0x11cDb42B0EB46D95f990BeDD4695A6e3fA034978',
    decimal: 18,
    priceSourceId: 'curve-dao-token'
  },
  {
    networkId: 10,
    symbol: 'BOB',
    address: '0xB0B195aEFA3650A6908f15CdaC7D92F8a5791B0B',
    decimal: 18,
    priceSourceId: 'bob'
  },
  {
    networkId: 1,
    symbol: 'CVX',
    address: '0x4e3FBD56CD56c3e72c1403e103b45Db9da5B9D2B',
    decimal: 18,
    priceSourceId: 'convex-finance'
  },
  {
    networkId: 137,
    symbol: 'VEE',
    address: '0xf1c1A3C2481A3a8A3f173A9ab5Ade275292A6fA3',
    decimal: 18,
    priceSourceId: 'blockv'
  },
  {
    networkId: 56,
    symbol: 'IPAD',
    address: '0xA7266989B0DF675cC8257d53B6bc1358fAF6626a',
    decimal: 18,
    priceSourceId: 'infinity-pad-2'
  },
  {
    networkId: 43114,
    symbol: 'ANKR',
    address: '0x20CF1b6E9d856321ed4686877CF4538F2C84B4dE',
    decimal: 18,
    priceSourceId: 'ankr'
  },
  {
    networkId: 1,
    symbol: 'NSBT',
    address: '0x9D79d5B61De59D882ce90125b18F74af650acB93',
    decimal: 6,
    priceSourceId: 'neutrino-system-base-token'
  },
  {
    networkId: 137,
    symbol: 'PYR',
    address: '0x430EF9263E76DAE63c84292C3409D61c598E9682',
    decimal: 18,
    priceSourceId: 'vulcan-forged'
  },
  {
    networkId: 56,
    symbol: 'FET',
    address: '0x031b41e504677879370e9DBcF937283A8691Fa7f',
    decimal: 18,
    priceSourceId: 'fetch-ai'
  },
  {
    networkId: 56,
    symbol: 'MCB',
    address: '0x5fE80d2CD054645b9419657d3d10d26391780A7B',
    decimal: 18,
    priceSourceId: 'mcdex'
  },
  {
    networkId: 1,
    symbol: 'SWFTC',
    address: '0x0bb217E40F8a5Cb79Adf04E1aAb60E5abd0dfC1e',
    decimal: 8,
    priceSourceId: 'swftcoin'
  },
  {
    networkId: 43114,
    symbol: 'PNG',
    address: '0x60781C2586D68229fde47564546784ab3fACA982',
    decimal: 18,
    priceSourceId: 'pangolin'
  },
  {
    networkId: 1,
    symbol: 'AE',
    address: '0x5CA9a71B1d01849C0a95490Cc00559717fCF0D1d',
    decimal: 18,
    priceSourceId: 'aeternity'
  },
  {
    networkId: 1,
    symbol: 'USDD',
    address: '0x0C10bF8FcB7Bf5412187A595ab97a3609160b5c6',
    decimal: 18,
    priceSourceId: 'usdd'
  },
  {
    networkId: 56,
    symbol: 'BANANA',
    address: '0x603c7f932ED1fc6575303D8Fb018fDCBb0f39a95',
    decimal: 18,
    priceSourceId: 'apeswap-finance'
  },
  {
    networkId: 1,
    symbol: 'TKX',
    address: '0x667102BD3413bFEaa3Dffb48fa8288819E480a88',
    decimal: 8,
    priceSourceId: 'tokenize-xchange'
  },
  {
    networkId: 1,
    symbol: 'SWISE',
    address: '0x48C3399719B582dD63eB5AADf12A40B4C3f52FA2',
    decimal: 18,
    priceSourceId: 'stakewise'
  },
  {
    networkId: 1,
    symbol: 'STORJ',
    address: '0xB64ef51C888972c908CFacf59B47C1AfBC0Ab8aC',
    decimal: 8,
    priceSourceId: 'storj'
  },
  {
    networkId: 56,
    symbol: 'CAKE',
    address: '0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82',
    decimal: 18,
    priceSourceId: 'pancakeswap-token'
  },
  {
    networkId: 1,
    symbol: 'XIDO',
    address: '0xF6650117017FFD48B725B4EC5A00B414097108A7',
    decimal: 18,
    priceSourceId: 'xido-finance'
  },
  {
    networkId: 137,
    symbol: 'PSP',
    address: '0x42d61D766B85431666B39B89C43011f24451bFf6',
    decimal: 18,
    priceSourceId: 'paraswap'
  },
  {
    networkId: 56,
    symbol: 'H2O',
    address: '0xAF3287cAe99C982586c07401C0d911Bf7De6CD82',
    decimal: 18,
    priceSourceId: 'h2o-dao'
  },
  {
    networkId: 1,
    symbol: 'MDT',
    address: '0x814e0908b12A99FeCf5BC101bB5d0b8B5cDf7d26',
    decimal: 18,
    priceSourceId: 'measurable-data-token'
  },
  {
    networkId: 43114,
    symbol: 'IDIA',
    address: '0xfCAF13227dcBFa2dc2b1928acFcA03b85e2D25dd',
    decimal: 18,
    priceSourceId: 'idia'
  },
  {
    networkId: 1,
    symbol: 'UMEE',
    address: '0xc0a4Df35568F116C370E6a6A6022Ceb908eedDaC',
    decimal: 6,
    priceSourceId: 'umee'
  },
  {
    networkId: 56,
    symbol: 'MRS',
    address: '0x238D02eE3F80FBf5E381F049616025c186889B68',
    decimal: 18,
    priceSourceId: 'metars-genesis'
  },
  {
    networkId: 56,
    symbol: 'TLM',
    address: '0x2222227E22102Fe3322098e4CBfE18cFebD57c95',
    decimal: 4,
    priceSourceId: 'alien-worlds'
  },
  {
    networkId: 1,
    symbol: 'MUSD',
    address: '0xe2f2a5C287993345a840Db3B0845fbC70f5935a5',
    decimal: 18,
    priceSourceId: 'musd'
  },
  {
    networkId: 1,
    symbol: 'AURABAL',
    address: '0x616e8BfA43F920657B3497DBf40D6b1A02D4608d',
    decimal: 18,
    priceSourceId: 'aura-bal'
  },
  {
    networkId: 1,
    symbol: 'FEI',
    address: '0x956F47F50A910163D8BF957Cf5846D573E7f87CA',
    decimal: 18,
    priceSourceId: 'fei-usd'
  },
  {
    networkId: 1,
    symbol: 'SX',
    address: '0x99fE3B1391503A1bC1788051347A1324bff41452',
    decimal: 18,
    priceSourceId: 'sx-network'
  },
  {
    networkId: 43114,
    symbol: 'COMP',
    address: '0xc3048E19E76CB9a3Aa9d77D8C03c29Fc906e2437',
    decimal: 18,
    priceSourceId: 'compound-governance-token'
  },
  {
    networkId: 1,
    symbol: 'CEEK',
    address: '0xb056c38f6b7Dc4064367403E26424CD2c60655e1',
    decimal: 18,
    priceSourceId: 'ceek'
  },
  {
    networkId: 1,
    symbol: 'MNW',
    address: '0xd3E4Ba569045546D09CF021ECC5dFe42b1d7f6E4',
    decimal: 18,
    priceSourceId: 'morpheus-network'
  },
  {
    networkId: 56,
    symbol: 'ADS',
    address: '0xcfcEcFe2bD2FED07A9145222E8a7ad9Cf1Ccd22A',
    decimal: 11,
    priceSourceId: 'adshares'
  },
  {
    networkId: 1,
    symbol: 'MIMO',
    address: '0x90B831fa3Bebf58E9744A14D638E25B4eE06f9Bc',
    decimal: 18,
    priceSourceId: 'mimo-parallel-governance-token'
  },
  {
    networkId: 1,
    symbol: 'VXV',
    address: '0x7D29A64504629172a429e64183D6673b9dAcbFCe',
    decimal: 18,
    priceSourceId: 'vectorspace'
  },
  {
    networkId: 1,
    symbol: 'VRA',
    address: '0xF411903cbC70a74d22900a5DE66A2dda66507255',
    decimal: 18,
    priceSourceId: 'verasity'
  },
  {
    networkId: 1,
    symbol: 'PAXG',
    address: '0x45804880De22913dAFE09f4980848ECE6EcbAf78',
    decimal: 18,
    priceSourceId: 'pax-gold'
  },
  {
    networkId: 1,
    symbol: 'XAI',
    address: '0x35e78b3982E87ecfD5b3f3265B601c046cDBe232',
    decimal: 18,
    priceSourceId: 'sideshift-token'
  },
  {
    networkId: 1,
    symbol: 'DC',
    address: '0x7B4328c127B85369D9f82ca0503B000D09CF9180',
    decimal: 18,
    priceSourceId: 'dogechain'
  },
  {
    networkId: 100,
    symbol: 'COW',
    address: '0x177127622c4A00F3d409B75571e12cB3c8973d3c',
    decimal: 18,
    priceSourceId: 'cow-protocol'
  },
  {
    networkId: 137,
    symbol: 'BANANA',
    address: '0x5d47bAbA0d66083C52009271faF3F50DCc01023C',
    decimal: 18,
    priceSourceId: 'apeswap-finance'
  },
  {
    networkId: 137,
    symbol: 'RAMP',
    address: '0xaECeBfcF604AD245Eaf0D5BD68459C3a7A6399c2',
    decimal: 18,
    priceSourceId: 'ramp'
  },
  {
    networkId: 1,
    symbol: 'VRO',
    address: '0x10BC518c32fbAE5e38Ecb50A612160571bD81e44',
    decimal: 8,
    priceSourceId: 'veraone'
  },
  {
    networkId: 56,
    symbol: 'USD+',
    address: '0xe80772Eaf6e2E18B651F160Bc9158b2A5caFCA65',
    decimal: 6,
    priceSourceId: 'usd'
  },
  {
    networkId: 56,
    symbol: 'VOLT',
    address: '0x7db5af2B9624e1b3B4Bb69D6DeBd9aD1016A58Ac',
    decimal: 9,
    priceSourceId: 'volt-inu-2'
  },
  {
    networkId: 56,
    symbol: 'REEF',
    address: '0xF21768cCBC73Ea5B6fd3C687208a7c2def2d966e',
    decimal: 18,
    priceSourceId: 'reef'
  },
  {
    networkId: 137,
    symbol: 'STG',
    address: '0x2F6F07CDcf3588944Bf4C42aC74ff24bF56e7590',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 1,
    symbol: 'YDF',
    address: '0x30dcBa0405004cF124045793E1933C798Af9E66a',
    decimal: 18,
    priceSourceId: 'yieldification'
  },
  {
    networkId: 56,
    symbol: 'SUSHI',
    address: '0x947950BcC74888a40Ffa2593C5798F11Fc9124C4',
    decimal: 18,
    priceSourceId: 'sushi'
  },
  {
    networkId: 100,
    symbol: 'LINK',
    address: '0xE2e73A1c69ecF83F464EFCE6A5be353a37cA09b2',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 137,
    symbol: 'OPT2',
    address: '0x9E25126EBCD57C8eb6eb6c2ffC67810d365CFC3E',
    decimal: 18,
    priceSourceId: 'optimus-opt2'
  },
  {
    networkId: 10,
    symbol: 'CRV',
    address: '0x0994206dfE8De6Ec6920FF4D779B0d950605Fb53',
    decimal: 18,
    priceSourceId: 'curve-dao-token'
  },
  {
    networkId: 100,
    symbol: 'HOPR',
    address: '0xD057604A14982FE8D88c5fC25Aac3267eA142a08',
    decimal: 18,
    priceSourceId: 'hopr'
  },
  {
    networkId: 1,
    symbol: 'XCM',
    address: '0x36ac219f90f5A6A3C77f2a7B660E3cC701f68e25',
    decimal: 18,
    priceSourceId: 'coinmetro'
  },
  {
    networkId: 56,
    symbol: 'MDX',
    address: '0x9C65AB58d8d978DB963e63f2bfB7121627e3a739',
    decimal: 18,
    priceSourceId: 'mdex'
  },
  {
    networkId: 1,
    symbol: 'FET',
    address: '0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85',
    decimal: 18,
    priceSourceId: 'fetch-ai'
  },
  {
    networkId: 1,
    symbol: 'YFI',
    address: '0x0bc529c00C6401aEF6D220BE8C6Ea1667F6Ad93e',
    decimal: 18,
    priceSourceId: 'yearn-finance'
  },
  {
    networkId: 1,
    symbol: 'FEG',
    address: '0x389999216860AB8E0175387A0c90E5c52522C945',
    decimal: 9,
    priceSourceId: 'feg-token'
  },
  {
    networkId: 1,
    symbol: 'COTI',
    address: '0xDDB3422497E61e13543BeA06989C0789117555c5',
    decimal: 18,
    priceSourceId: 'coti'
  },
  {
    networkId: 1,
    symbol: 'FIS',
    address: '0xef3A930e1FfFFAcd2fc13434aC81bD278B0ecC8d',
    decimal: 18,
    priceSourceId: 'stafi'
  },
  {
    networkId: 1,
    symbol: 'SETH',
    address: '0x5e74C9036fb86BD7eCdcb084a0673EFc32eA31cb',
    decimal: 18,
    priceSourceId: 'seth'
  },
  {
    networkId: 42161,
    symbol: 'LINK',
    address: '0xf97f4df75117a78c1A5a0DBb814Af92458539FB4',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 42161,
    symbol: 'DODO',
    address: '0x69Eb4FA4a2fbd498C257C57Ea8b7655a2559A581',
    decimal: 18,
    priceSourceId: 'dodo'
  },
  {
    networkId: 43114,
    symbol: 'JOE',
    address: '0x6e84a6216eA6dACC71eE8E6b0a5B7322EEbC0fDd',
    decimal: 18,
    priceSourceId: 'joe'
  },
  {
    networkId: 1,
    symbol: 'MX',
    address: '0x11eeF04c884E24d9B7B4760e7476D06ddF797f36',
    decimal: 18,
    priceSourceId: 'mx-token'
  },
  {
    networkId: 1,
    symbol: 'BFC',
    address: '0x0c7D5ae016f806603CB1782bEa29AC69471CAb9c',
    decimal: 18,
    priceSourceId: 'bifrost'
  },
  {
    networkId: 1,
    symbol: 'BONE',
    address: '0x9813037ee2218799597d83D4a5B6F3b6778218d9',
    decimal: 18,
    priceSourceId: 'bone-shibaswap'
  },
  {
    networkId: 1,
    symbol: 'ELON',
    address: '0x761D38e5ddf6ccf6Cf7c55759d5210750B5D60F3',
    decimal: 18,
    priceSourceId: 'dogelon-mars'
  },
  {
    networkId: 1,
    symbol: 'SURE',
    address: '0xcb86c6A22CB56B6cf40CaFEDb06BA0DF188a416E',
    decimal: 18,
    priceSourceId: 'insure'
  },
  {
    networkId: 42161,
    symbol: 'PREMIA',
    address: '0x51fC0f6660482Ea73330E414eFd7808811a57Fa2',
    decimal: 18,
    priceSourceId: 'premia'
  },
  {
    networkId: 1,
    symbol: 'MYC',
    address: '0x4b13006980aCB09645131b91D259eaA111eaF5Ba',
    decimal: 18,
    priceSourceId: 'mycelium'
  },
  {
    networkId: 1,
    symbol: 'PUNDIX',
    address: '0x0FD10b9899882a6f2fcb5c371E17e70FdEe00C38',
    decimal: 18,
    priceSourceId: 'pundi-x-2'
  },
  {
    networkId: 137,
    symbol: 'WBTC',
    address: '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 43114,
    symbol: 'XETA',
    address: '0x31c994AC062C1970C086260Bc61babB708643fAc',
    decimal: 18,
    priceSourceId: 'xana'
  },
  {
    networkId: 56,
    symbol: 'NWC',
    address: '0x968F6f898a6Df937fC1859b323aC2F14643e3fED',
    decimal: 18,
    priceSourceId: 'newscrypto-coin'
  },
  {
    networkId: 137,
    symbol: 'OVR',
    address: '0x1631244689EC1fEcbDD22fb5916E920dFC9b8D30',
    decimal: 18,
    priceSourceId: 'ovr'
  },
  {
    networkId: 1,
    symbol: 'LOC',
    address: '0x5e3346444010135322268a4630d2ED5F8D09446c',
    decimal: 18,
    priceSourceId: 'lockchain'
  },
  {
    networkId: 42161,
    symbol: 'MIM',
    address: '0xFEa7a6a0B346362BF88A9e4A88416B77a57D6c2A',
    decimal: 18,
    priceSourceId: 'magic-internet-money'
  },
  {
    networkId: 100,
    symbol: 'UNI',
    address: '0x4537e328Bf7e4eFA29D05CAeA260D7fE26af9D74',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 1,
    symbol: 'MPL',
    address: '0x33349B282065b0284d756F0577FB39c158F935e6',
    decimal: 18,
    priceSourceId: 'maple'
  },
  {
    networkId: 1,
    symbol: 'APEX',
    address: '0x52A8845DF664D76C69d2EEa607CD793565aF42B8',
    decimal: 18,
    priceSourceId: 'apex-token-2'
  },
  {
    networkId: 56,
    symbol: 'HOGE',
    address: '0xa4FFfc757e8c4F24E7b209C033c123D20983Ad40',
    decimal: 9,
    priceSourceId: 'hoge-finance'
  },
  {
    networkId: 56,
    symbol: 'SURE',
    address: '0x9b17bAADf0f21F03e35249e0e59723F34994F806',
    decimal: 18,
    priceSourceId: 'insure'
  },
  {
    networkId: 1,
    symbol: 'RAD',
    address: '0x31c8EAcBFFdD875c74b94b077895Bd78CF1E64A3',
    decimal: 18,
    priceSourceId: 'radicle'
  },
  {
    networkId: 1,
    symbol: 'ORBS',
    address: '0xff56Cc6b1E6dEd347aA0B7676C85AB0B3D08B0FA',
    decimal: 18,
    priceSourceId: 'orbs'
  },
  {
    networkId: 56,
    symbol: 'XIDO',
    address: '0x3764Bc0de9B6a68c67929130aaEC16b6060cAb8c',
    decimal: 18,
    priceSourceId: 'xido-finance'
  },
  {
    networkId: 1,
    symbol: 'RMRK',
    address: '0x471Ea49dd8E60E697f4cac262b5fafCc307506e4',
    decimal: 10,
    priceSourceId: 'rmrk'
  },
  {
    networkId: 56,
    symbol: 'TPT',
    address: '0xECa41281c24451168a37211F0bc2b8645AF45092',
    decimal: 4,
    priceSourceId: 'token-pocket'
  },
  {
    networkId: 1,
    symbol: 'DEP',
    address: '0x1A3496C18d558bd9C6C8f609E1B129f67AB08163',
    decimal: 18,
    priceSourceId: 'deapcoin'
  },
  {
    networkId: 1,
    symbol: 'IETH',
    address: '0xc383a3833A87009fD9597F8184979AF5eDFad019',
    decimal: 18,
    priceSourceId: 'instadapp-eth'
  },
  {
    networkId: 56,
    symbol: 'KNC',
    address: '0xfe56d5892BDffC7BF58f2E84BE1b2C32D21C308b',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 1,
    symbol: 'TIME',
    address: '0x485d17A6f1B8780392d53D64751824253011A260',
    decimal: 8,
    priceSourceId: 'chronobank'
  },
  {
    networkId: 42161,
    symbol: 'HEGIC',
    address: '0x431402e8b9dE9aa016C743880e04E517074D8cEC',
    decimal: 18,
    priceSourceId: 'hegic'
  },
  {
    networkId: 42161,
    symbol: 'MKR',
    address: '0x2e9a6Df78E42a30712c10a9Dc4b1C8656f8F2879',
    decimal: 18,
    priceSourceId: 'maker'
  },
  {
    networkId: 137,
    symbol: 'ADX',
    address: '0xdDa7b23D2D72746663E7939743f929a3d85FC975',
    decimal: 18,
    priceSourceId: 'adex'
  },
  {
    networkId: 1,
    symbol: 'YCC',
    address: '0x37E1160184F7dD29f00b78C050Bf13224780b0B0',
    decimal: 8,
    priceSourceId: 'yuan-chain-coin'
  },
  {
    networkId: 1,
    symbol: 'DATA',
    address: '0x8f693ca8D21b157107184d29D398A8D082b38b76',
    decimal: 18,
    priceSourceId: 'streamr'
  },
  {
    networkId: 42161,
    symbol: 'MYC',
    address: '0xC74fE4c715510Ec2F8C61d70D397B32043F55Abe',
    decimal: 18,
    priceSourceId: 'mycelium'
  },
  {
    networkId: 56,
    symbol: 'BSW',
    address: '0x965F527D9159dCe6288a2219DB51fc6Eef120dD1',
    decimal: 18,
    priceSourceId: 'biswap'
  },
  {
    networkId: 56,
    symbol: 'LSS',
    address: '0xf7686F43591302Cd9B4b9c4FE1291473Fae7D9C9',
    decimal: 18,
    priceSourceId: 'lossless'
  },
  {
    networkId: 1,
    symbol: 'BOX',
    address: '0xe1A178B681BD05964d3e3Ed33AE731577d9d96dD',
    decimal: 18,
    priceSourceId: 'box-token'
  },
  {
    networkId: 56,
    symbol: 'CATE',
    address: '0xE4FAE3Faa8300810C835970b9187c268f55D998F',
    decimal: 9,
    priceSourceId: 'catecoin'
  },
  {
    networkId: 43114,
    symbol: 'YUSD',
    address: '0x111111111111ed1D73f860F57b2798b683f2d325',
    decimal: 18,
    priceSourceId: 'yusd-stablecoin'
  },
  {
    networkId: 1,
    symbol: 'PLTC',
    address: '0x429D83Bb0DCB8cdd5311e34680ADC8B12070a07f',
    decimal: 18,
    priceSourceId: 'platoncoin'
  },
  {
    networkId: 1,
    symbol: 'EMAID',
    address: '0x329c6E459FFa7475718838145e5e85802Db2a303',
    decimal: 18,
    priceSourceId: 'maidsafecoin'
  },
  {
    networkId: 1,
    symbol: 'QMALL',
    address: '0x2217e5921B7edfB4BB193a6228459974010D2198',
    decimal: 18,
    priceSourceId: 'qmall'
  },
  {
    networkId: 1,
    symbol: '1INCH',
    address: '0x111111111117dC0aa78b770fA6A738034120C302',
    decimal: 18,
    priceSourceId: '1inch'
  },
  {
    networkId: 1,
    symbol: 'HOO',
    address: '0xD241D7b5cb0eF9fC79D9e4eb9e21F5e209f52f7D',
    decimal: 8,
    priceSourceId: 'hoo-token'
  },
  {
    networkId: 1,
    symbol: 'RACA',
    address: '0x12BB890508c125661E03b09EC06E404bc9289040',
    decimal: 18,
    priceSourceId: 'radio-caca'
  },
  {
    networkId: 56,
    symbol: 'IQ',
    address: '0x0e37d70b51ffA2B98b4D34a5712C5291115464e3',
    decimal: 18,
    priceSourceId: 'everipedia'
  },
  {
    networkId: 1,
    symbol: 'YVE-CRVDAO',
    address: '0xc5bDdf9843308380375a611c18B50Fb9341f502A',
    decimal: 18,
    priceSourceId: 'vecrv-dao-yvault'
  },
  {
    networkId: 1,
    symbol: 'RSS3',
    address: '0xc98D64DA73a6616c42117b582e832812e7B8D57F',
    decimal: 18,
    priceSourceId: 'rss3'
  },
  {
    networkId: 10,
    symbol: 'DAI',
    address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 1,
    symbol: 'ALI',
    address: '0x6B0b3a982b4634aC68dD83a4DBF02311cE324181',
    decimal: 18,
    priceSourceId: 'alethea-artificial-liquid-intelligence-token'
  },
  {
    networkId: 1,
    symbol: 'BLID',
    address: '0x8A7aDc1B690E81c758F1BD0F72DFe27Ae6eC56A5',
    decimal: 18,
    priceSourceId: 'bolide'
  },
  {
    networkId: 56,
    symbol: 'SPRT',
    address: '0x56156Fb7860d7EB0B4b1a5356C5354b295194A45',
    decimal: 18,
    priceSourceId: 'sportium'
  },
  {
    networkId: 1,
    symbol: 'STOS',
    address: '0x08c32b0726C5684024ea6e141C50aDe9690bBdcc',
    decimal: 18,
    priceSourceId: 'stratos'
  },
  {
    networkId: 56,
    symbol: 'BLID',
    address: '0x766AFcf83Fd5eaf884B3d529b432CA27A6d84617',
    decimal: 18,
    priceSourceId: 'bolide'
  },
  {
    networkId: 100,
    symbol: 'DXD',
    address: '0xb90D6bec20993Be5d72A5ab353343f7a0281f158',
    decimal: 18,
    priceSourceId: 'dxdao'
  },
  {
    networkId: 1,
    symbol: 'MIR',
    address: '0x09a3EcAFa817268f77BE1283176B946C4ff2E608',
    decimal: 18,
    priceSourceId: 'mirror-protocol'
  },
  {
    networkId: 56,
    symbol: 'MIMATIC',
    address: '0x3F56e0c36d275367b8C502090EDF38289b3dEa0d',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 56,
    symbol: 'KODA',
    address: '0x8094e772fA4A60bdEb1DfEC56AB040e17DD608D5',
    decimal: 9,
    priceSourceId: 'koda-finance'
  },
  {
    networkId: 1,
    symbol: 'WBTC',
    address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 1,
    symbol: 'GAL',
    address: '0x5fAa989Af96Af85384b8a938c2EdE4A7378D9875',
    decimal: 18,
    priceSourceId: 'project-galaxy'
  },
  {
    networkId: 56,
    symbol: 'NRV',
    address: '0x42F6f551ae042cBe50C739158b4f0CAC0Edb9096',
    decimal: 18,
    priceSourceId: 'nerve-finance'
  },
  {
    networkId: 56,
    symbol: 'SOFI',
    address: '0x1A28ed8472F644E8898A169a644503B779748d6e',
    decimal: 18,
    priceSourceId: 'rai-finance'
  },
  {
    networkId: 1,
    symbol: 'PARA',
    address: '0xD16fd95D949F996e3808EeEa0e3881C59E76EF1E',
    decimal: 18,
    priceSourceId: 'paratoken-2'
  },
  {
    networkId: 1,
    symbol: 'RAE',
    address: '0xE5a3229CCb22b6484594973A03a3851dCd948756',
    decimal: 18,
    priceSourceId: 'rae-token'
  },
  {
    networkId: 1,
    symbol: 'HAPI',
    address: '0xD9c2D319Cd7e6177336b0a9c93c21cb48d84Fb54',
    decimal: 18,
    priceSourceId: 'hapi'
  },
  {
    networkId: 56,
    symbol: 'HAPI',
    address: '0xD9c2D319Cd7e6177336b0a9c93c21cb48d84Fb54',
    decimal: 18,
    priceSourceId: 'hapi'
  },
  {
    networkId: 1,
    symbol: 'CERE',
    address: '0x2dA719DB753dFA10a62E140f436E1d67F2ddB0d6',
    decimal: 10,
    priceSourceId: 'cere-network'
  },
  {
    networkId: 137,
    symbol: 'FYN',
    address: '0x3B56a704C01D650147ADE2b8cEE594066b3F9421',
    decimal: 18,
    priceSourceId: 'affyn'
  },
  {
    networkId: 1,
    symbol: 'BIGSB',
    address: '0x131157c6760f78f7dDF877C0019Eba175BA4b6F6',
    decimal: 18,
    priceSourceId: 'bigshortbets'
  },
  {
    networkId: 1,
    symbol: 'BIT',
    address: '0x1A4b46696b2bB4794Eb3D4c26f1c55F9170fa4C5',
    decimal: 18,
    priceSourceId: 'bitdao'
  },
  {
    networkId: 1,
    symbol: 'USDC',
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 43114,
    symbol: 'DAI',
    address: '0xd586E7F844cEa2F87f50152665BCbc2C279D8d70',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 10,
    symbol: 'AAVE',
    address: '0x76FB31fb4af56892A25e32cFC43De717950c9278',
    decimal: 18,
    priceSourceId: 'aave'
  },
  {
    networkId: 1,
    symbol: 'COPI',
    address: '0x42Baf1f659D765C65ADE5BB7E08eb2C680360d9d',
    decimal: 18,
    priceSourceId: 'cornucopias'
  },
  {
    networkId: 1,
    symbol: 'DAO',
    address: '0x0f51bb10119727a7e5eA3538074fb341F56B09Ad',
    decimal: 18,
    priceSourceId: 'dao-maker'
  },
  {
    networkId: 1,
    symbol: 'POLY',
    address: '0x9992eC3cF6A55b00978cdDF2b27BC6882d88D1eC',
    decimal: 18,
    priceSourceId: 'polymath'
  },
  {
    networkId: 137,
    symbol: 'UNI',
    address: '0xb33EaAd8d922B1083446DC23f610c2567fB5180f',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 56,
    symbol: 'DEGO',
    address: '0x3Da932456D082CBa208FEB0B096d49b202Bf89c8',
    decimal: 18,
    priceSourceId: 'dego-finance'
  },
  {
    networkId: 10,
    symbol: 'SYN',
    address: '0x5A5fFf6F753d7C11A56A52FE47a177a87e431655',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 1,
    symbol: 'GOG',
    address: '0x9AB7bb7FdC60f4357ECFef43986818A2A3569c62',
    decimal: 18,
    priceSourceId: 'guild-of-guardians'
  },
  {
    networkId: 56,
    symbol: 'USDT',
    address: '0x55d398326f99059fF775485246999027B3197955',
    decimal: 18,
    priceSourceId: 'tether'
  },
  {
    networkId: 137,
    symbol: 'VOXEL',
    address: '0xd0258a3fD00f38aa8090dfee343f10A9D4d30D3F',
    decimal: 18,
    priceSourceId: 'voxies'
  },
  {
    networkId: 1,
    symbol: 'ELF',
    address: '0xbf2179859fc6D5BEE9Bf9158632Dc51678a4100e',
    decimal: 18,
    priceSourceId: 'aelf'
  },
  {
    networkId: 1,
    symbol: 'BICO',
    address: '0xF17e65822b568B3903685a7c9F496CF7656Cc6C2',
    decimal: 18,
    priceSourceId: 'biconomy'
  },
  {
    networkId: 1,
    symbol: 'DORA',
    address: '0xbc4171f45EF0EF66E76F979dF021a34B46DCc81d',
    decimal: 18,
    priceSourceId: 'dora-factory'
  },
  {
    networkId: 1,
    symbol: 'GMT',
    address: '0xe3c408BD53c31C085a1746AF401A4042954ff740',
    decimal: 8,
    priceSourceId: 'stepn'
  },
  {
    networkId: 1,
    symbol: 'XCAD',
    address: '0x7659CE147D0e714454073a5dd7003544234b6Aa0',
    decimal: 18,
    priceSourceId: 'xcad-network'
  },
  {
    networkId: 42161,
    symbol: 'DVF',
    address: '0xA7Aa2921618e3D63dA433829d448b58C9445A4c3',
    decimal: 18,
    priceSourceId: 'rhinofi'
  },
  {
    networkId: 1,
    symbol: 'REP',
    address: '0x221657776846890989a759BA2973e427DfF5C9bB',
    decimal: 18,
    priceSourceId: 'augur'
  },
  {
    networkId: 100,
    symbol: 'EWT',
    address: '0x6A8cb6714B1EE5b471a7D2eC4302cb4f5Ff25eC2',
    decimal: 18,
    priceSourceId: 'energy-web-token'
  },
  {
    networkId: 1,
    symbol: 'BAT',
    address: '0x0D8775F648430679A709E98d2b0Cb6250d2887EF',
    decimal: 18,
    priceSourceId: 'basic-attention-token'
  },
  {
    networkId: 1,
    symbol: 'PSP',
    address: '0xcAfE001067cDEF266AfB7Eb5A286dCFD277f3dE5',
    decimal: 18,
    priceSourceId: 'paraswap'
  },
  {
    networkId: 10,
    symbol: 'OP',
    address: '0x4200000000000000000000000000000000000042',
    decimal: 18,
    priceSourceId: 'optimism'
  },
  {
    networkId: 56,
    symbol: 'UNI',
    address: '0xBf5140A22578168FD562DCcF235E5D43A02ce9B1',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 137,
    symbol: 'MVX',
    address: '0x2760E46d9BB43dafCbEcaad1F64b93207f9f0eD7',
    decimal: 18,
    priceSourceId: 'metavault-trade'
  },
  {
    networkId: 43114,
    symbol: 'ALPHA',
    address: '0x2147EFFF675e4A4eE1C2f918d181cDBd7a8E208f',
    decimal: 18,
    priceSourceId: 'alpha-finance'
  },
  {
    networkId: 1,
    symbol: 'SNM',
    address: '0x46d0DAc0926fa16707042CAdC23F1EB4141fe86B',
    decimal: 18,
    priceSourceId: 'sonm'
  },
  {
    networkId: 1,
    symbol: 'CHO',
    address: '0xBBa39Fd2935d5769116ce38d46a71bde9cf03099',
    decimal: 18,
    priceSourceId: 'choise'
  },
  {
    networkId: 1,
    symbol: 'VIDT',
    address: '0x3BE7bF1A5F23BD8336787D0289B70602f1940875',
    decimal: 18,
    priceSourceId: 'vidt-dao'
  },
  {
    networkId: 1,
    symbol: 'LOOMOLD',
    address: '0xA4e8C3Ec456107eA67d3075bF9e3DF3A75823DB0',
    decimal: 18,
    priceSourceId: 'loom-network'
  },
  {
    networkId: 1,
    symbol: 'MXC',
    address: '0x5Ca381bBfb58f0092df149bD3D243b08B9a8386e',
    decimal: 18,
    priceSourceId: 'mxc'
  },
  {
    networkId: 56,
    symbol: 'DOME',
    address: '0x475bFaa1848591ae0E6aB69600f48d828f61a80E',
    decimal: 18,
    priceSourceId: 'everdome'
  },
  {
    networkId: 56,
    symbol: 'FWT',
    address: '0x90a1E4BBADE88366dC44436535f1571d95e666c7',
    decimal: 18,
    priceSourceId: 'freeway'
  },
  {
    networkId: 137,
    symbol: 'LDO',
    address: '0xC3C7d422809852031b44ab29EEC9F1EfF2A58756',
    decimal: 18,
    priceSourceId: 'lido-dao'
  },
  {
    networkId: 56,
    symbol: 'DAI',
    address: '0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 1,
    symbol: 'BTCP',
    address: '0x723CbfC05e2cfcc71d3d89e770D32801A5eEf5Ab',
    decimal: 8,
    priceSourceId: 'bitcoin-pro'
  },
  {
    networkId: 1,
    symbol: 'BEL',
    address: '0xA91ac63D040dEB1b7A5E4d4134aD23eb0ba07e14',
    decimal: 18,
    priceSourceId: 'bella-protocol'
  },
  {
    networkId: 1,
    symbol: 'NEST',
    address: '0x04abEdA201850aC0124161F037Efd70c74ddC74C',
    decimal: 18,
    priceSourceId: 'nest'
  },
  {
    networkId: 56,
    symbol: 'SXP',
    address: '0x47BEAd2563dCBf3bF2c9407fEa4dC236fAbA485A',
    decimal: 18,
    priceSourceId: 'swipe'
  },
  {
    networkId: 1,
    symbol: 'OMI',
    address: '0xeD35af169aF46a02eE13b9d79Eb57d6D68C1749e',
    decimal: 18,
    priceSourceId: 'ecomi'
  },
  {
    networkId: 56,
    symbol: 'FSN',
    address: '0xfA4fA764F15D0f6E20AAEC8E0d696870E5B77c6e',
    decimal: 18,
    priceSourceId: 'fsn'
  },
  {
    networkId: 137,
    symbol: 'PLA',
    address: '0x8765f05ADce126d70bcdF1b0a48Db573316662eB',
    decimal: 18,
    priceSourceId: 'playdapp'
  },
  {
    networkId: 56,
    symbol: 'BIFI',
    address: '0xCa3F508B8e4Dd382eE878A314789373D80A5190A',
    decimal: 18,
    priceSourceId: 'beefy-finance'
  },
  {
    networkId: 1,
    symbol: 'RENBTC',
    address: '0xEB4C2781e4ebA804CE9a9803C67d0893436bB27D',
    decimal: 8,
    priceSourceId: 'renbtc'
  },
  {
    networkId: 137,
    symbol: 'MV',
    address: '0xA3c322Ad15218fBFAEd26bA7f616249f7705D945',
    decimal: 18,
    priceSourceId: 'gensokishis-metaverse'
  },
  {
    networkId: 1,
    symbol: 'ULT',
    address: '0xE884cc2795b9c45bEeac0607DA9539Fd571cCF85',
    decimal: 18,
    priceSourceId: 'ultiledger'
  },
  {
    networkId: 1,
    symbol: 'LUNR',
    address: '0xA87135285Ae208e22068AcDBFf64B11Ec73EAa5A',
    decimal: 4,
    priceSourceId: 'lunr-token'
  },
  {
    networkId: 56,
    symbol: 'LOOT',
    address: '0x14A9A94E555FDd54C21d7f7E328e61D7eBEce54b',
    decimal: 18,
    priceSourceId: 'loot'
  },
  {
    networkId: 43114,
    symbol: 'AAVE',
    address: '0x63a72806098Bd3D9520cC43356dD78afe5D386D9',
    decimal: 18,
    priceSourceId: 'aave'
  },
  {
    networkId: 137,
    symbol: 'WOO',
    address: '0x1B815d120B3eF02039Ee11dC2d33DE7aA4a8C603',
    decimal: 18,
    priceSourceId: 'woo-network'
  },
  {
    networkId: 1,
    symbol: 'GLM',
    address: '0x7DD9c5Cba05E151C895FDe1CF355C9A1D5DA6429',
    decimal: 18,
    priceSourceId: 'golem'
  },
  {
    networkId: 100,
    symbol: 'DAI',
    address: '0x44fA8E6f47987339850636F88629646662444217',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 1,
    symbol: 'IMX',
    address: '0xF57e7e7C23978C3cAEC3C3548E3D615c346e79fF',
    decimal: 18,
    priceSourceId: 'immutable-x'
  },
  {
    networkId: 56,
    symbol: 'ID',
    address: '0x8ea2526C2373BA3fE1D0987F5DB8ac770a42DD51',
    decimal: 18,
    priceSourceId: 'everid'
  },
  {
    networkId: 1,
    symbol: 'DVF',
    address: '0xDDdddd4301A082e62E84e43F474f044423921918',
    decimal: 18,
    priceSourceId: 'rhinofi'
  },
  {
    networkId: 56,
    symbol: 'SDAO',
    address: '0x90Ed8F1dc86388f14b64ba8fb4bbd23099f18240',
    decimal: 18,
    priceSourceId: 'singularitydao'
  },
  {
    networkId: 56,
    symbol: 'FRAX',
    address: '0x90C97F71E18723b0Cf0dfa30ee176Ab653E89F40',
    decimal: 18,
    priceSourceId: 'frax'
  },
  {
    networkId: 137,
    symbol: 'MATIC',
    address: '0x0000000000000000000000000000000000001010',
    decimal: 18,
    priceSourceId: 'matic-network'
  },
  {
    networkId: 56,
    symbol: 'PEAK',
    address: '0x630d98424eFe0Ea27fB1b3Ab7741907DFFEaAd78',
    decimal: 8,
    priceSourceId: 'marketpeak'
  },
  {
    networkId: 137,
    symbol: 'ROUTE',
    address: '0x16ECCfDbb4eE1A85A33f3A9B21175Cd7Ae753dB4',
    decimal: 18,
    priceSourceId: 'route'
  },
  {
    networkId: 43114,
    symbol: 'BETA',
    address: '0x511D35c52a3C244E7b8bd92c0C297755FbD89212',
    decimal: 18,
    priceSourceId: 'beta-finance'
  },
  {
    networkId: 1,
    symbol: 'TAMA',
    address: '0x12b6893cE26Ea6341919FE289212ef77e51688c8',
    decimal: 18,
    priceSourceId: 'tamadoge'
  },
  {
    networkId: 56,
    symbol: 'RISE',
    address: '0xC17c30e98541188614dF99239cABD40280810cA3',
    decimal: 18,
    priceSourceId: 'everrise'
  },
  {
    networkId: 1,
    symbol: 'VEGA',
    address: '0xcB84d72e61e383767C4DFEb2d8ff7f4FB89abc6e',
    decimal: 18,
    priceSourceId: 'vega-protocol'
  },
  {
    networkId: 137,
    symbol: 'XSGD',
    address: '0xDC3326e71D45186F113a2F448984CA0e8D201995',
    decimal: 6,
    priceSourceId: 'xsgd'
  },
  {
    networkId: 1,
    symbol: 'MIM',
    address: '0x99D8a9C45b2ecA8864373A26D1459e3Dff1e17F3',
    decimal: 18,
    priceSourceId: 'magic-internet-money'
  },
  {
    networkId: 1,
    symbol: 'ROOK',
    address: '0xfA5047c9c78B8877af97BDcb85Db743fD7313d4a',
    decimal: 18,
    priceSourceId: 'rook'
  },
  {
    networkId: 43114,
    symbol: 'USDT',
    address: '0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 56,
    symbol: 'FINE',
    address: '0x4e6415a5727ea08aAE4580057187923aeC331227',
    decimal: 18,
    priceSourceId: 'refinable'
  },
  {
    networkId: 1,
    symbol: 'CDT',
    address: '0x177d39AC676ED1C67A2b268AD7F1E58826E5B0af',
    decimal: 18,
    priceSourceId: 'blox'
  },
  {
    networkId: 56,
    symbol: 'AMA',
    address: '0xFC3dA4A1b6faDaB364039525dD2AB7c0c16521cd',
    decimal: 18,
    priceSourceId: 'mrweb-finance'
  },
  {
    networkId: 1,
    symbol: 'ALICE',
    address: '0xAC51066d7bEC65Dc4589368da368b212745d63E8',
    decimal: 6,
    priceSourceId: 'my-neighbor-alice'
  },
  {
    networkId: 1,
    symbol: 'PEAK',
    address: '0x630d98424eFe0Ea27fB1b3Ab7741907DFFEaAd78',
    decimal: 8,
    priceSourceId: 'marketpeak'
  },
  {
    networkId: 56,
    symbol: 'DEXT',
    address: '0xe91a8D2c584Ca93C7405F15c22CdFE53C29896E3',
    decimal: 18,
    priceSourceId: 'dextools'
  },
  {
    networkId: 1,
    symbol: 'MIMATIC',
    address: '0x8D6CeBD76f18E1558D4DB88138e2DeFB3909fAD6',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 1,
    symbol: 'FCT',
    address: '0xE1bAD922F84b198A08292FB600319300ae32471b',
    decimal: 18,
    priceSourceId: 'firmachain'
  },
  {
    networkId: 1,
    symbol: 'CRTS',
    address: '0x678e840C640F619E17848045D23072844224dD37',
    decimal: 18,
    priceSourceId: 'cratos'
  },
  {
    networkId: 1,
    symbol: 'FLX',
    address: '0x6243d8CEA23066d098a15582d81a598b4e8391F4',
    decimal: 18,
    priceSourceId: 'reflexer-ungovernance-token'
  },
  {
    networkId: 1,
    symbol: 'INST',
    address: '0x6f40d4A6237C257fff2dB00FA0510DeEECd303eb',
    decimal: 18,
    priceSourceId: 'instadapp'
  },
  {
    networkId: 1,
    symbol: 'IBEUR',
    address: '0x96E61422b6A9bA0e068B6c5ADd4fFaBC6a4aae27',
    decimal: 18,
    priceSourceId: 'iron-bank-euro'
  },
  {
    networkId: 1,
    symbol: 'TRB',
    address: '0x88dF592F8eb5D7Bd38bFeF7dEb0fBc02cf3778a0',
    decimal: 18,
    priceSourceId: 'tellor'
  },
  {
    networkId: 1,
    symbol: 'LQTY',
    address: '0x6DEA81C8171D0bA574754EF6F8b412F2Ed88c54D',
    decimal: 18,
    priceSourceId: 'liquity'
  },
  {
    networkId: 1,
    symbol: 'OHM',
    address: '0x64aa3364F17a4D01c6f1751Fd97C2BD3D7e7f1D5',
    decimal: 9,
    priceSourceId: 'olympus'
  },
  {
    networkId: 1,
    symbol: 'CRU',
    address: '0x32a7C02e79c4ea1008dD6564b35F131428673c41',
    decimal: 18,
    priceSourceId: 'crust-network'
  },
  {
    networkId: 56,
    symbol: 'KAI',
    address: '0x39Ae8EEFB05138f418Bb27659c21632Dc1DDAb10',
    decimal: 18,
    priceSourceId: 'kardiachain'
  },
  {
    networkId: 1,
    symbol: 'AXS',
    address: '0xBB0E17EF65F82Ab018d8EDd776e8DD940327B28b',
    decimal: 18,
    priceSourceId: 'axie-infinity'
  },
  {
    networkId: 1,
    symbol: 'QSP',
    address: '0x99ea4dB9EE77ACD40B119BD1dC4E33e1C070b80d',
    decimal: 18,
    priceSourceId: 'quantstamp'
  },
  {
    networkId: 56,
    symbol: 'COVAL',
    address: '0xd15CeE1DEaFBad6C0B3Fd7489677Cc102B141464',
    decimal: 8,
    priceSourceId: 'circuits-of-value'
  },
  {
    networkId: 1,
    symbol: 'SIPHER',
    address: '0x9F52c8ecbEe10e00D9faaAc5Ee9Ba0fF6550F511',
    decimal: 18,
    priceSourceId: 'sipher'
  },
  {
    networkId: 1,
    symbol: 'ACH',
    address: '0xEd04915c23f00A313a544955524EB7DBD823143d',
    decimal: 8,
    priceSourceId: 'alchemy-pay'
  },
  {
    networkId: 56,
    symbol: 'CLV',
    address: '0x09E889BB4D5b474f561db0491C38702F367A4e4d',
    decimal: 18,
    priceSourceId: 'clover-finance'
  },
  {
    networkId: 1,
    symbol: 'QNT',
    address: '0x4a220E6096B25EADb88358cb44068A3248254675',
    decimal: 18,
    priceSourceId: 'quant-network'
  },
  {
    networkId: 1,
    symbol: 'PRE',
    address: '0xEC213F83defB583af3A000B1c0ada660b1902A0F',
    decimal: 18,
    priceSourceId: 'presearch'
  },
  {
    networkId: 1,
    symbol: 'FUN',
    address: '0x419D0d8BdD9aF5e606Ae2232ed285Aff190E711b',
    decimal: 8,
    priceSourceId: 'funfair'
  },
  {
    networkId: 1,
    symbol: 'STARL',
    address: '0x8E6cd950Ad6ba651F6DD608Dc70e5886B1AA6B24',
    decimal: 18,
    priceSourceId: 'starlink'
  },
  {
    networkId: 1,
    symbol: 'ZRX',
    address: '0xE41d2489571d322189246DaFA5ebDe1F4699F498',
    decimal: 18,
    priceSourceId: '0x'
  },
  {
    networkId: 43114,
    symbol: 'GDSY',
    address: '0x955e02d81cA94d8Af5A74aC44e19CbE921b9a51B',
    decimal: 18,
    priceSourceId: 'golden-society-token-v2'
  },
  {
    networkId: 1,
    symbol: 'TRIAS',
    address: '0x3A856d4effa670C54585a5D523e96513e148e95d',
    decimal: 18,
    priceSourceId: 'trias-token'
  },
  {
    networkId: 1,
    symbol: 'RAMP',
    address: '0x33D0568941C0C64ff7e0FB4fbA0B11BD37deEd9f',
    decimal: 18,
    priceSourceId: 'ramp'
  },
  {
    networkId: 56,
    symbol: 'ORBS',
    address: '0xeBd49b26169e1b52c04cFd19FCf289405dF55F80',
    decimal: 18,
    priceSourceId: 'orbs'
  },
  {
    networkId: 56,
    symbol: 'POLS',
    address: '0x7e624FA0E1c4AbFD309cC15719b7E2580887f570',
    decimal: 18,
    priceSourceId: 'polkastarter'
  },
  {
    networkId: 43114,
    symbol: 'USDC',
    address: '0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 1,
    symbol: 'KNCL',
    address: '0xdd974D5C2e2928deA5F71b9825b8b646686BD200',
    decimal: 18,
    priceSourceId: 'kyber-network'
  },
  {
    networkId: 137,
    symbol: 'RENBTC',
    address: '0xDBf31dF14B66535aF65AaC99C32e9eA844e14501',
    decimal: 8,
    priceSourceId: 'renbtc'
  },
  {
    networkId: 43114,
    symbol: 'SURE',
    address: '0x5fC17416925789E0852FBFcd81c490ca4abc51F9',
    decimal: 18,
    priceSourceId: 'insure'
  },
  {
    networkId: 56,
    symbol: 'PRQ',
    address: '0xd21d29B38374528675C34936bf7d5Dd693D2a577',
    decimal: 18,
    priceSourceId: 'parsiq'
  },
  {
    networkId: 56,
    symbol: 'XPX',
    address: '0x6F3AAf802F57D045efDD2AC9c06d8879305542aF',
    decimal: 6,
    priceSourceId: 'proximax'
  },
  {
    networkId: 1,
    symbol: 'FOR',
    address: '0x1FCdcE58959f536621d76f5b7FfB955baa5A672F',
    decimal: 18,
    priceSourceId: 'force-protocol'
  },
  {
    networkId: 56,
    symbol: 'MIX',
    address: '0x398f7827DcCbeFe6990478876bBF3612D93baF05',
    decimal: 18,
    priceSourceId: 'mixmarvel'
  },
  {
    networkId: 56,
    symbol: 'EVER',
    address: '0x0A7e7D210C45c4abBA183C1D0551B53AD1756ecA',
    decimal: 9,
    priceSourceId: 'everscale'
  },
  {
    networkId: 1,
    symbol: 'EROWAN',
    address: '0x07baC35846e5eD502aA91AdF6A9e7aA210F2DcbE',
    decimal: 18,
    priceSourceId: 'sifchain'
  },
  {
    networkId: 56,
    symbol: 'DATA',
    address: '0x0864c156b3C5F69824564dEC60c629aE6401bf2a',
    decimal: 18,
    priceSourceId: 'streamr'
  },
  {
    networkId: 1,
    symbol: 'SNX',
    address: '0xC011a73ee8576Fb46F5E1c5751cA3B9Fe0af2a6F',
    decimal: 18,
    priceSourceId: 'havven'
  },
  {
    networkId: 1,
    symbol: 'PREMIA',
    address: '0x6399C842dD2bE3dE30BF99Bc7D1bBF6Fa3650E70',
    decimal: 18,
    priceSourceId: 'premia'
  },
  {
    networkId: 10,
    symbol: 'POP',
    address: '0x6F0fecBC276de8fC69257065fE47C5a03d986394',
    decimal: 18,
    priceSourceId: 'popcorn'
  },
  {
    networkId: 10,
    symbol: 'VEE',
    address: '0xe3C332a5DcE0e1d9bC2cC72A68437790570C28a4',
    decimal: 18,
    priceSourceId: 'blockv'
  },
  {
    networkId: 56,
    symbol: 'PNT',
    address: '0xdaacB0Ab6Fb34d24E8a67BfA14BF4D95D4C7aF92',
    decimal: 18,
    priceSourceId: 'pnetwork'
  },
  {
    networkId: 1,
    symbol: 'BEAN',
    address: '0xBEA0000029AD1c77D3d5D23Ba2D8893dB9d1Efab',
    decimal: 6,
    priceSourceId: 'bean'
  },
  {
    networkId: 43114,
    symbol: 'SNX',
    address: '0xBeC243C995409E6520D7C41E404da5dEba4b209B',
    decimal: 18,
    priceSourceId: 'havven'
  },
  {
    networkId: 1,
    symbol: 'THOR',
    address: '0xa5f2211B9b8170F694421f2046281775E8468044',
    decimal: 18,
    priceSourceId: 'thorswap'
  },
  {
    networkId: 56,
    symbol: 'NMX',
    address: '0xd32d01A43c869EdcD1117C640fBDcfCFD97d9d65',
    decimal: 18,
    priceSourceId: 'nominex'
  },
  {
    networkId: 1,
    symbol: 'LYRA',
    address: '0x01BA67AAC7f75f647D94220Cc98FB30FCc5105Bf',
    decimal: 18,
    priceSourceId: 'lyra-finance'
  },
  {
    networkId: 1,
    symbol: 'DKA',
    address: '0x5dc60C4D5e75D22588FA17fFEB90A63E535efCE0',
    decimal: 18,
    priceSourceId: 'dkargo'
  },
  {
    networkId: 1,
    symbol: 'PROS',
    address: '0x8642A849D0dcb7a15a974794668ADcfbe4794B56',
    decimal: 18,
    priceSourceId: 'prosper'
  },
  {
    networkId: 1,
    symbol: 'HNS',
    address: '0xA771b49064Da011DF051052848477f18DbA1d2Ac',
    decimal: 6,
    priceSourceId: 'handshake'
  },
  {
    networkId: 1,
    symbol: 'STETH',
    address: '0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84',
    decimal: 18,
    priceSourceId: 'staked-ether'
  },
  {
    networkId: 1,
    symbol: 'BOSON',
    address: '0xC477D038d5420C6A9e0b031712f61c5120090de9',
    decimal: 18,
    priceSourceId: 'boson-protocol'
  },
  {
    networkId: 1,
    symbol: 'POWR',
    address: '0x595832F8FC6BF59c85C527fEC3740A1b7a361269',
    decimal: 6,
    priceSourceId: 'power-ledger'
  },
  {
    networkId: 1,
    symbol: 'JPEG',
    address: '0xE80C0cd204D654CEbe8dd64A4857cAb6Be8345a3',
    decimal: 18,
    priceSourceId: 'jpeg-d'
  },
  {
    networkId: 1,
    symbol: 'AGEUR',
    address: '0x1a7e4e63778B4f12a199C062f3eFdD288afCBce8',
    decimal: 18,
    priceSourceId: 'ageur'
  },
  {
    networkId: 1,
    symbol: 'USDP',
    address: '0x8E870D67F660D95d5be530380D0eC0bd388289E1',
    decimal: 18,
    priceSourceId: 'paxos-standard'
  },
  {
    networkId: 1,
    symbol: 'RPL',
    address: '0xD33526068D116cE69F19A9ee46F0bd304F21A51f',
    decimal: 18,
    priceSourceId: 'rocket-pool'
  },
  {
    networkId: 1,
    symbol: 'ALCX',
    address: '0xdBdb4d16EdA451D0503b854CF79D55697F90c8DF',
    decimal: 18,
    priceSourceId: 'alchemix'
  },
  {
    networkId: 1,
    symbol: 'UNCX',
    address: '0xaDB2437e6F65682B85F814fBc12FeC0508A7B1D0',
    decimal: 18,
    priceSourceId: 'unicrypt-2'
  },
  {
    networkId: 1,
    symbol: 'REN',
    address: '0x408e41876cCCDC0F92210600ef50372656052a38',
    decimal: 18,
    priceSourceId: 'republic-protocol'
  },
  {
    networkId: 42161,
    symbol: 'LRC',
    address: '0x46d0cE7de6247b0A95f67b43B589b4041BaE7fbE',
    decimal: 18,
    priceSourceId: 'loopring'
  },
  {
    networkId: 1,
    symbol: 'C98',
    address: '0xAE12C5930881c53715B369ceC7606B70d8EB229f',
    decimal: 18,
    priceSourceId: 'coin98'
  },
  {
    networkId: 42161,
    symbol: 'WOO',
    address: '0xcAFcD85D8ca7Ad1e1C6F82F651fA15E33AEfD07b',
    decimal: 18,
    priceSourceId: 'woo-network'
  },
  {
    networkId: 1,
    symbol: 'TORN',
    address: '0x77777FeDdddFfC19Ff86DB637967013e6C6A116C',
    decimal: 18,
    priceSourceId: 'tornado-cash'
  },
  {
    networkId: 1,
    symbol: 'BMX',
    address: '0x986EE2B944c42D017F52Af21c4c69B84DBeA35d8',
    decimal: 18,
    priceSourceId: 'bitmart-token'
  },
  {
    networkId: 1,
    symbol: 'UFO',
    address: '0x249e38Ea4102D0cf8264d3701f1a0E39C4f2DC3B',
    decimal: 18,
    priceSourceId: 'ufo-gaming'
  },
  {
    networkId: 1,
    symbol: 'CRV',
    address: '0xD533a949740bb3306d119CC777fa900bA034cd52',
    decimal: 18,
    priceSourceId: 'curve-dao-token'
  },
  {
    networkId: 43114,
    symbol: 'TOMB',
    address: '0xb84527D59b6Ecb96F433029ECc890D4492C5dCe1',
    decimal: 18,
    priceSourceId: 'tomb'
  },
  {
    networkId: 56,
    symbol: 'NFT',
    address: '0x20eE7B720f4E4c4FFcB00C4065cdae55271aECCa',
    decimal: 6,
    priceSourceId: 'apenft'
  },
  {
    networkId: 1,
    symbol: 'PEOPLE',
    address: '0x7A58c0Be72BE218B41C608b7Fe7C5bB630736C71',
    decimal: 18,
    priceSourceId: 'constitutiondao'
  },
  {
    networkId: 56,
    symbol: 'GMT',
    address: '0x3019BF2a2eF8040C242C9a4c5c4BD4C81678b2A1',
    decimal: 8,
    priceSourceId: 'stepn'
  },
  {
    networkId: 1,
    symbol: 'MAGIC',
    address: '0xB0c7a3Ba49C7a6EaBa6cD4a96C55a1391070Ac9A',
    decimal: 18,
    priceSourceId: 'magic'
  },
  {
    networkId: 43114,
    symbol: 'KNC',
    address: '0x39fC9e94Caeacb435842FADeDeCB783589F50f5f',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 1,
    symbol: 'ITAMCUBE',
    address: '0xBBaB3bDb291b0F22BC9881895ff488A5Db67BeC8',
    decimal: 18,
    priceSourceId: 'cube'
  },
  {
    networkId: 1,
    symbol: 'ALEPH',
    address: '0x27702a26126e0B3702af63Ee09aC4d1A084EF628',
    decimal: 18,
    priceSourceId: 'aleph'
  },
  {
    networkId: 1,
    symbol: 'SBTC',
    address: '0xfE18be6b3Bd88A2D2A7f928d00292E7a9963CfC6',
    decimal: 18,
    priceSourceId: 'sbtc'
  },
  {
    networkId: 56,
    symbol: 'ANKR',
    address: '0xf307910A4c7bbc79691fD374889b36d8531B08e3',
    decimal: 18,
    priceSourceId: 'ankr'
  },
  {
    networkId: 1,
    symbol: 'IDEX',
    address: '0xB705268213D593B8FD88d3FDEFF93AFF5CbDcfAE',
    decimal: 18,
    priceSourceId: 'aurora-dao'
  },
  {
    networkId: 10,
    symbol: 'STG',
    address: '0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 1,
    symbol: 'USDT',
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 43114,
    symbol: 'TUSD',
    address: '0x1C20E891Bab6b1727d14Da358FAe2984Ed9B59EB',
    decimal: 18,
    priceSourceId: 'true-usd'
  },
  {
    networkId: 43114,
    symbol: 'STG',
    address: '0x2F6F07CDcf3588944Bf4C42aC74ff24bF56e7590',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 43114,
    symbol: 'SB',
    address: '0x7d1232B90D3F809A54eeaeeBC639C62dF8a8942f',
    decimal: 9,
    priceSourceId: 'snowbank'
  },
  {
    networkId: 42161,
    symbol: 'USDT',
    address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 1,
    symbol: 'CTC',
    address: '0xa3EE21C306A700E682AbCdfe9BaA6A08F3820419',
    decimal: 18,
    priceSourceId: 'creditcoin-2'
  },
  {
    networkId: 1,
    symbol: 'ID',
    address: '0xEBd9D99A3982d547C5Bb4DB7E3b1F9F14b67Eb83',
    decimal: 18,
    priceSourceId: 'everid'
  },
  {
    networkId: 1,
    symbol: 'FOLD',
    address: '0xd084944d3c05CD115C09d072B9F44bA3E0E45921',
    decimal: 18,
    priceSourceId: 'manifold-finance'
  },
  {
    networkId: 56,
    symbol: 'MIR',
    address: '0x5B6DcF557E2aBE2323c48445E8CC948910d8c2c9',
    decimal: 18,
    priceSourceId: 'mirror-protocol'
  },
  {
    networkId: 56,
    symbol: 'PALLA',
    address: '0x8F49733210700D38098d7375C221c7d02F700cc8',
    decimal: 18,
    priceSourceId: 'pallapay'
  },
  {
    networkId: 1,
    symbol: 'SUSHI',
    address: '0x6B3595068778DD592e39A122f4f5a5cF09C90fE2',
    decimal: 18,
    priceSourceId: 'sushi'
  },
  {
    networkId: 1,
    symbol: 'WHALE',
    address: '0x9355372396e3F6daF13359B7b607a3374cc638e0',
    decimal: 4,
    priceSourceId: 'whale'
  },
  {
    networkId: 1,
    symbol: 'COVAL',
    address: '0x3D658390460295FB963f54dC0899cfb1c30776Df',
    decimal: 8,
    priceSourceId: 'circuits-of-value'
  },
  {
    networkId: 56,
    symbol: 'COC',
    address: '0xbDC3b3639f7AA19e623A4d603A3Fb7Ab20115A91',
    decimal: 18,
    priceSourceId: 'coin-of-the-champions'
  },
  {
    networkId: 1,
    symbol: 'BAND',
    address: '0xBA11D00c5f74255f56a5E366F4F77f5A186d7f55',
    decimal: 18,
    priceSourceId: 'band-protocol'
  },
  {
    networkId: 1,
    symbol: 'EURT',
    address: '0xC581b735A1688071A1746c968e0798D642EDE491',
    decimal: 6,
    priceSourceId: 'tether-eurt'
  },
  {
    networkId: 1,
    symbol: 'PDT',
    address: '0x375aBB85C329753b1Ba849a601438AE77eEc9893',
    decimal: 18,
    priceSourceId: 'paragonsdao'
  },
  {
    networkId: 1,
    symbol: 'AST',
    address: '0x27054b13b1B798B345b591a4d22e6562d47eA75a',
    decimal: 4,
    priceSourceId: 'airswap'
  },
  {
    networkId: 1,
    symbol: 'RAIL',
    address: '0xe76C6c83af64e4C60245D8C7dE953DF673a7A33D',
    decimal: 18,
    priceSourceId: 'railgun'
  },
  {
    networkId: 10,
    symbol: 'UNI',
    address: '0x6fd9d7AD17242c41f7131d257212c54A0e816691',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 137,
    symbol: 'USDT',
    address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 137,
    symbol: 'AGEUR',
    address: '0xE0B52e49357Fd4DAf2c15e02058DCE6BC0057db4',
    decimal: 18,
    priceSourceId: 'ageur'
  },
  {
    networkId: 137,
    symbol: 'USD+',
    address: '0x236eeC6359fb44CCe8f97E99387aa7F8cd5cdE1f',
    decimal: 6,
    priceSourceId: 'usd'
  },
  {
    networkId: 1,
    symbol: 'GALA',
    address: '0x15D4c048F83bd7e37d49eA4C83a07267Ec4203dA',
    decimal: 8,
    priceSourceId: 'gala'
  },
  {
    networkId: 43114,
    symbol: 'WXT',
    address: '0xfcDe4A87b8b6FA58326BB462882f1778158B02F1',
    decimal: 18,
    priceSourceId: 'wirex'
  },
  {
    networkId: 1,
    symbol: 'ASTRAFER',
    address: '0x97Bbbc5d96875fB78D2F14b7FF8d7a3a74106F17',
    decimal: 18,
    priceSourceId: 'astrafer'
  },
  {
    networkId: 43114,
    symbol: 'SWAP',
    address: '0xc7B5D72C836e718cDA8888eaf03707fAef675079',
    decimal: 18,
    priceSourceId: 'trustswap'
  },
  {
    networkId: 1,
    symbol: 'MUTE',
    address: '0xA49d7499271aE71cd8aB9Ac515e6694C755d400c',
    decimal: 18,
    priceSourceId: 'mute'
  },
  {
    networkId: 1,
    symbol: 'XDATA',
    address: '0x0Cf0Ee63788A0849fE5297F3407f701E122cC023',
    decimal: 18,
    priceSourceId: 'streamr-xdata'
  },
  {
    networkId: 1,
    symbol: 'KRL',
    address: '0x464eBE77c293E473B48cFe96dDCf88fcF7bFDAC0',
    decimal: 18,
    priceSourceId: 'kryll'
  },
  {
    networkId: 1,
    symbol: 'MVL',
    address: '0xA849EaaE994fb86Afa73382e9Bd88c2B6b18Dc71',
    decimal: 18,
    priceSourceId: 'mass-vehicle-ledger'
  },
  {
    networkId: 1,
    symbol: 'LDO',
    address: '0x5A98FcBEA516Cf06857215779Fd812CA3beF1B32',
    decimal: 18,
    priceSourceId: 'lido-dao'
  },
  {
    networkId: 10,
    symbol: 'LYRA',
    address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
    decimal: 18,
    priceSourceId: 'lyra-finance'
  },
  {
    networkId: 137,
    symbol: 'PPC',
    address: '0x91E7E32C710661C44ae44D10Aa86135d91C3Ed65',
    decimal: 6,
    priceSourceId: 'peercoin'
  },
  {
    networkId: 56,
    symbol: 'C98',
    address: '0xaEC945e04baF28b135Fa7c640f624f8D90F1C3a6',
    decimal: 18,
    priceSourceId: 'coin98'
  },
  {
    networkId: 56,
    symbol: 'XPR',
    address: '0x5de3939b2F811A61d830E6F52d13B066881412ab',
    decimal: 4,
    priceSourceId: 'proton'
  },
  {
    networkId: 1,
    symbol: 'XDG',
    address: '0x4f81C790581b240A5C948Afd173620EcC8C71c8d',
    decimal: 18,
    priceSourceId: 'decentral-games-governance'
  },
  {
    networkId: 137,
    symbol: 'FXS',
    address: '0x1a3acf6D19267E2d3e7f898f42803e90C9219062',
    decimal: 18,
    priceSourceId: 'frax-share'
  },
  {
    networkId: 1,
    symbol: 'NKN',
    address: '0x5Cf04716BA20127F1E2297AdDCf4B5035000c9eb',
    decimal: 18,
    priceSourceId: 'nkn'
  },
  {
    networkId: 1,
    symbol: 'SEUR',
    address: '0xD71eCFF9342A5Ced620049e616c5035F1dB98620',
    decimal: 18,
    priceSourceId: 'seur'
  },
  {
    networkId: 42161,
    symbol: 'MAGIC',
    address: '0x539bdE0d7Dbd336b79148AA742883198BBF60342',
    decimal: 18,
    priceSourceId: 'magic'
  },
  {
    networkId: 1,
    symbol: 'ADX',
    address: '0xADE00C28244d5CE17D72E40330B1c318cD12B7c3',
    decimal: 18,
    priceSourceId: 'adex'
  },
  {
    networkId: 1,
    symbol: 'UQC',
    address: '0x8806926Ab68EB5a7b909DcAf6FdBe5d93271D6e2',
    decimal: 18,
    priceSourceId: 'uquid-coin'
  },
  {
    networkId: 1,
    symbol: 'GFARM2',
    address: '0x831091dA075665168E01898c6DAC004A867f1e1B',
    decimal: 18,
    priceSourceId: 'gains-farm'
  },
  {
    networkId: 10,
    symbol: 'SUSD',
    address: '0x8c6f28f2F1A3C87F0f938b96d27520d9751ec8d9',
    decimal: 18,
    priceSourceId: 'nusd'
  },
  {
    networkId: 1,
    symbol: 'CLV',
    address: '0x80C62FE4487E1351b47Ba49809EBD60ED085bf52',
    decimal: 18,
    priceSourceId: 'clover-finance'
  },
  {
    networkId: 1,
    symbol: 'SWAP',
    address: '0xCC4304A31d09258b0029eA7FE63d032f52e44EFe',
    decimal: 18,
    priceSourceId: 'trustswap'
  },
  {
    networkId: 1,
    symbol: 'DNT',
    address: '0x0AbdAce70D3790235af448C88547603b945604ea',
    decimal: 18,
    priceSourceId: 'district0x'
  },
  {
    networkId: 56,
    symbol: 'SFUND',
    address: '0x477bC8d23c634C154061869478bce96BE6045D12',
    decimal: 18,
    priceSourceId: 'seedify-fund'
  },
  {
    networkId: 1,
    symbol: 'QOM',
    address: '0xa71d0588EAf47f12B13cF8eC750430d21DF04974',
    decimal: 18,
    priceSourceId: 'shiba-predator'
  },
  {
    networkId: 1,
    symbol: 'OVR',
    address: '0x21BfBDa47A0B4B5b1248c767Ee49F7caA9B23697',
    decimal: 18,
    priceSourceId: 'ovr'
  },
  {
    networkId: 1,
    symbol: 'LINA',
    address: '0x3E9BC21C9b189C09dF3eF1B824798658d5011937',
    decimal: 18,
    priceSourceId: 'linear'
  },
  {
    networkId: 56,
    symbol: 'ACH',
    address: '0xBc7d6B50616989655AfD682fb42743507003056D',
    decimal: 8,
    priceSourceId: 'alchemy-pay'
  },
  {
    networkId: 137,
    symbol: 'B2M',
    address: '0xE613a914bbb433855378183c3aB13003285da40A',
    decimal: 18,
    priceSourceId: 'bit2me'
  },
  {
    networkId: 1,
    symbol: 'THALES',
    address: '0x8947da500Eb47F82df21143D0C01A29862a8C3c5',
    decimal: 18,
    priceSourceId: 'thales'
  },
  {
    networkId: 1,
    symbol: 'DYDX',
    address: '0x92D6C1e31e14520e676a687F0a93788B716BEff5',
    decimal: 18,
    priceSourceId: 'dydx'
  },
  {
    networkId: 43114,
    symbol: 'QI',
    address: '0xA56F9A54880afBc30CF29bB66d2D9ADCdcaEaDD6',
    decimal: 18,
    priceSourceId: 'qi-dao'
  },
  {
    networkId: 56,
    symbol: 'AMA',
    address: '0xa77d560e34bD6A8d7265F754b4fcd65d9a8e5619',
    decimal: 18,
    priceSourceId: 'mrweb-finance-2'
  },
  {
    networkId: 1,
    symbol: 'LINK',
    address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 1,
    symbol: 'USDX',
    address: '0x2F6081E3552b1c86cE4479B80062A1ddA8EF23E3',
    decimal: 9,
    priceSourceId: 'dollars'
  },
  {
    networkId: 1,
    symbol: 'ILV',
    address: '0x767FE9EDC9E0dF98E07454847909b5E959D7ca0E',
    decimal: 18,
    priceSourceId: 'illuvium'
  },
  {
    networkId: 1,
    symbol: 'STMX',
    address: '0xbE9375C6a420D2eEB258962efB95551A5b722803',
    decimal: 18,
    priceSourceId: 'storm'
  },
  {
    networkId: 1,
    symbol: 'XSGD',
    address: '0x70e8dE73cE538DA2bEEd35d14187F6959a8ecA96',
    decimal: 6,
    priceSourceId: 'xsgd'
  },
  {
    networkId: 56,
    symbol: 'RENBTC',
    address: '0xfCe146bF3146100cfe5dB4129cf6C82b0eF4Ad8c',
    decimal: 8,
    priceSourceId: 'renbtc'
  },
  {
    networkId: 43114,
    symbol: 'USDD',
    address: '0xB514CABD09eF5B169eD3fe0FA8DBd590741E81C2',
    decimal: 18,
    priceSourceId: 'usdd'
  },
  {
    networkId: 1,
    symbol: 'CAW',
    address: '0xf3b9569F82B18aEf890De263B84189bd33EBe452',
    decimal: 18,
    priceSourceId: 'a-hunters-dream'
  },
  {
    networkId: 1,
    symbol: 'TCR',
    address: '0x9C4A4204B79dd291D6b6571C5BE8BbcD0622F050',
    decimal: 18,
    priceSourceId: 'tracer-dao'
  },
  {
    networkId: 56,
    symbol: 'SFM',
    address: '0x42981d0bfbAf196529376EE702F2a9Eb9092fcB5',
    decimal: 9,
    priceSourceId: 'safemoon-2'
  },
  {
    networkId: 1,
    symbol: 'SAFE',
    address: '0x5aFE3855358E112B5647B952709E6165e1c1eEEe',
    decimal: 18,
    priceSourceId: 'safe'
  },
  {
    networkId: 1,
    symbol: 'CMK',
    address: '0x68CFb82Eacb9f198d508B514d898a403c449533E',
    decimal: 18,
    priceSourceId: 'credmark'
  },
  {
    networkId: 1,
    symbol: 'LSS',
    address: '0x3B9BE07d622aCcAEd78f479BC0EDabFd6397E320',
    decimal: 18,
    priceSourceId: 'lossless'
  },
  {
    networkId: 10,
    symbol: 'LUSD',
    address: '0xc40F949F8a4e094D1b49a23ea9241D289B7b2819',
    decimal: 18,
    priceSourceId: 'liquity-usd'
  },
  {
    networkId: 1,
    symbol: 'SHFT',
    address: '0xb17C88bDA07D28B3838E0c1dE6a30eAfBCF52D85',
    decimal: 18,
    priceSourceId: 'shyft-network-2'
  },
  {
    networkId: 56,
    symbol: 'IBAT',
    address: '0x19cd9B8e42d4EF62c3EA124110D5Cfd283CEaC43',
    decimal: 9,
    priceSourceId: 'battle-infinity'
  },
  {
    networkId: 42161,
    symbol: 'BIFI',
    address: '0x99C409E5f62E4bd2AC142f17caFb6810B8F0BAAE',
    decimal: 18,
    priceSourceId: 'beefy-finance'
  },
  {
    networkId: 1,
    symbol: 'MYST',
    address: '0x4Cf89ca06ad997bC732Dc876ed2A7F26a9E7f361',
    decimal: 18,
    priceSourceId: 'mysterium'
  },
  {
    networkId: 56,
    symbol: 'MYST',
    address: '0x2fF0B946A6782190C4Fe5D4971CFE79F0b6E4df2',
    decimal: 18,
    priceSourceId: 'mysterium'
  },
  {
    networkId: 1,
    symbol: 'TEL',
    address: '0x467Bccd9d29f223BcE8043b84E8C8B282827790F',
    decimal: 2,
    priceSourceId: 'telcoin'
  },
  {
    networkId: 137,
    symbol: 'COT',
    address: '0x8d520c8E66091cfD6743fe37Fbe3A09505616C4b',
    decimal: 18,
    priceSourceId: 'cosplay-token-2'
  },
  {
    networkId: 43114,
    symbol: 'YFI',
    address: '0x9eAaC1B23d935365bD7b542Fe22cEEe2922f52dc',
    decimal: 18,
    priceSourceId: 'yearn-finance'
  },
  {
    networkId: 42161,
    symbol: 'CELR',
    address: '0x3a8B787f78D775AECFEEa15706D4221B40F345AB',
    decimal: 18,
    priceSourceId: 'celer-network'
  },
  {
    networkId: 137,
    symbol: 'PROS',
    address: '0x6109cB051c5C64093830121ed76272aB04bBDD7C',
    decimal: 18,
    priceSourceId: 'prosper'
  },
  {
    networkId: 137,
    symbol: 'ASTRAFER',
    address: '0xDfCe1e99A31C4597a3f8A8945cBfa9037655e335',
    decimal: 18,
    priceSourceId: 'astrafer'
  },
  {
    networkId: 1,
    symbol: 'BZZ',
    address: '0x19062190B1925b5b6689D7073fDfC8c2976EF8Cb',
    decimal: 16,
    priceSourceId: 'swarm-bzz'
  },
  {
    networkId: 43114,
    symbol: 'WOO',
    address: '0xaBC9547B534519fF73921b1FBA6E672b5f58D083',
    decimal: 18,
    priceSourceId: 'woo-network'
  },
  {
    networkId: 10,
    symbol: 'LDO',
    address: '0xFdb794692724153d1488CcdBE0C56c252596735F',
    decimal: 18,
    priceSourceId: 'lido-dao'
  },
  {
    networkId: 1,
    symbol: 'TLM',
    address: '0x888888848B652B3E3a0f34c96E00EEC0F3a23F72',
    decimal: 4,
    priceSourceId: 'alien-worlds'
  },
  {
    networkId: 1,
    symbol: 'INV',
    address: '0x41D5D79431A913C4aE7d69a668ecdfE5fF9DFB68',
    decimal: 18,
    priceSourceId: 'inverse-finance'
  },
  {
    networkId: 1,
    symbol: 'SATT',
    address: '0xDf49C9f599A0A9049D97CFF34D0C30E468987389',
    decimal: 18,
    priceSourceId: 'satt'
  },
  {
    networkId: 42161,
    symbol: 'BAL',
    address: '0x040d1EdC9569d4Bab2D15287Dc5A4F10F56a56B8',
    decimal: 18,
    priceSourceId: 'balancer'
  },
  {
    networkId: 137,
    symbol: 'SDT',
    address: '0x361A5a4993493cE00f61C32d4EcCA5512b82CE90',
    decimal: 18,
    priceSourceId: 'stake-dao'
  },
  {
    networkId: 56,
    symbol: 'FOR',
    address: '0x658A109C5900BC6d2357c87549B651670E5b0539',
    decimal: 18,
    priceSourceId: 'force-protocol'
  },
  {
    networkId: 43114,
    symbol: 'BUSD',
    address: '0x9C9e5fD8bbc25984B178FdCE6117Defa39d2db39',
    decimal: 18,
    priceSourceId: 'binance-usd'
  },
  {
    networkId: 1,
    symbol: 'WOZX',
    address: '0x34950Ff2b487d9E5282c5aB342d08A2f712eb79F',
    decimal: 18,
    priceSourceId: 'wozx'
  },
  {
    networkId: 137,
    symbol: 'CIV',
    address: '0x42F6bdCfd82547e89F1069Bf375aa60e6c6c063d',
    decimal: 18,
    priceSourceId: 'civilization'
  },
  {
    networkId: 56,
    symbol: 'VITE',
    address: '0x2794DAD4077602eD25A88d03781528D1637898B4',
    decimal: 18,
    priceSourceId: 'vite'
  },
  {
    networkId: 56,
    symbol: 'CHESS',
    address: '0x20de22029ab63cf9A7Cf5fEB2b737Ca1eE4c82A6',
    decimal: 18,
    priceSourceId: 'tranchess'
  },
  {
    networkId: 10,
    symbol: 'SETH',
    address: '0xE405de8F52ba7559f9df3C368500B6E6ae6Cee49',
    decimal: 18,
    priceSourceId: 'seth'
  },
  {
    networkId: 42161,
    symbol: 'USDC',
    address: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 1,
    symbol: 'CELR',
    address: '0x4F9254C83EB525f9FCf346490bbb3ed28a81C667',
    decimal: 18,
    priceSourceId: 'celer-network'
  },
  {
    networkId: 56,
    symbol: 'SYN',
    address: '0xa4080f1778e69467E905B8d6F72f6e441f9e9484',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 56,
    symbol: 'WOOP',
    address: '0x8b303d5BbfBbf46F1a4d9741E491e06986894e18',
    decimal: 18,
    priceSourceId: 'woonkly-power'
  },
  {
    networkId: 137,
    symbol: 'FSN',
    address: '0x2bF9b864cdc97b08B6D79ad4663e71B8aB65c45c',
    decimal: 18,
    priceSourceId: 'fsn'
  },
  {
    networkId: 1,
    symbol: 'AURA',
    address: '0xC0c293ce456fF0ED870ADd98a0828Dd4d2903DBF',
    decimal: 18,
    priceSourceId: 'aura-finance'
  },
  {
    networkId: 1,
    symbol: 'SPA',
    address: '0xB4A3B0Faf0Ab53df58001804DdA5Bfc6a3D59008',
    decimal: 18,
    priceSourceId: 'sperax'
  },
  {
    networkId: 1,
    symbol: 'CHEQ',
    address: '0x70EDF1c215D0ce69E7F16FD4E6276ba0d99d4de7',
    decimal: 9,
    priceSourceId: 'cheqd-network'
  },
  {
    networkId: 137,
    symbol: 'BAT',
    address: '0x3Cef98bb43d732E2F285eE605a8158cDE967D219',
    decimal: 18,
    priceSourceId: 'basic-attention-token'
  },
  {
    networkId: 137,
    symbol: 'SNX',
    address: '0x50B728D8D964fd00C2d0AAD81718b71311feF68a',
    decimal: 18,
    priceSourceId: 'havven'
  },
  {
    networkId: 56,
    symbol: 'BAKE',
    address: '0xE02dF9e3e622DeBdD69fb838bB799E3F168902c5',
    decimal: 18,
    priceSourceId: 'bakerytoken'
  },
  {
    networkId: 1,
    symbol: 'OMG',
    address: '0xd26114cd6EE289AccF82350c8d8487fedB8A0C07',
    decimal: 18,
    priceSourceId: 'omisego'
  },
  {
    networkId: 1,
    symbol: 'SYLO',
    address: '0xf293d23BF2CDc05411Ca0edDD588eb1977e8dcd4',
    decimal: 18,
    priceSourceId: 'sylo'
  },
  {
    networkId: 1,
    symbol: 'ERN',
    address: '0xBBc2AE13b23d715c30720F079fcd9B4a74093505',
    decimal: 18,
    priceSourceId: 'ethernity-chain'
  },
  {
    networkId: 1,
    symbol: 'RNDR',
    address: '0x6De037ef9aD2725EB40118Bb1702EBb27e4Aeb24',
    decimal: 18,
    priceSourceId: 'render-token'
  },
  {
    networkId: 1,
    symbol: 'KISHU',
    address: '0xA2b4C0Af19cC16a6CfAcCe81F192B024d625817D',
    decimal: 9,
    priceSourceId: 'kishu-inu'
  },
  {
    networkId: 137,
    symbol: 'ULT',
    address: '0xf0059CC2b3E980065A906940fbce5f9Db7ae40A7',
    decimal: 18,
    priceSourceId: 'shardus'
  },
  {
    networkId: 1,
    symbol: 'LEVER',
    address: '0x4B5f49487ea7B3609b1aD05459BE420548789f1f',
    decimal: 18,
    priceSourceId: 'lever'
  },
  {
    networkId: 1,
    symbol: 'FPIS',
    address: '0xc2544A32872A91F4A553b404C6950e89De901fdb',
    decimal: 18,
    priceSourceId: 'frax-price-index-share'
  },
  {
    networkId: 56,
    symbol: 'GAMI',
    address: '0x1236a887ef31B4d32E1F0a2b5e4531F52CeC7E75',
    decimal: 6,
    priceSourceId: 'gami-world'
  },
  {
    networkId: 56,
    symbol: 'GULF',
    address: '0x014a087b646Bd90E7DCEad3993F49EB1F4B5f30a',
    decimal: 18,
    priceSourceId: 'gulfcoin-2'
  },
  {
    networkId: 100,
    symbol: 'GNO',
    address: '0x9C58BAcC331c9aa871AFD802DB6379a98e80CEdb',
    decimal: 18,
    priceSourceId: 'gnosis'
  },
  {
    networkId: 137,
    symbol: 'XDG',
    address: '0xc6480Da81151B2277761024599E8Db2Ad4C388C8',
    decimal: 18,
    priceSourceId: 'decentral-games-governance'
  },
  {
    networkId: 56,
    symbol: 'REVV',
    address: '0x833F307aC507D47309fD8CDD1F835BeF8D702a93',
    decimal: 18,
    priceSourceId: 'revv'
  },
  {
    networkId: 1,
    symbol: 'RARE',
    address: '0xba5BDe662c17e2aDFF1075610382B9B691296350',
    decimal: 18,
    priceSourceId: 'superrare'
  },
  {
    networkId: 56,
    symbol: 'HAI',
    address: '0xaA9E582e5751d703F85912903bacADdFed26484C',
    decimal: 8,
    priceSourceId: 'hackenai'
  },
  {
    networkId: 1,
    symbol: 'VOLT',
    address: '0x7db5af2B9624e1b3B4Bb69D6DeBd9aD1016A58Ac',
    decimal: 9,
    priceSourceId: 'volt-inu-2'
  },
  {
    networkId: 1,
    symbol: 'STPT',
    address: '0xDe7D85157d9714EADf595045CC12Ca4A5f3E2aDb',
    decimal: 18,
    priceSourceId: 'stp-network'
  },
  {
    networkId: 1,
    symbol: 'URUS',
    address: '0xc6DdDB5bc6E61e0841C54f3e723Ae1f3A807260b',
    decimal: 18,
    priceSourceId: 'urus-token'
  },
  {
    networkId: 137,
    symbol: 'LINK',
    address: '0x53E0bca35eC356BD5ddDFebbD1Fc0fD03FaBad39',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 42161,
    symbol: 'SPELL',
    address: '0x3E6648C5a70A150A88bCE65F4aD4d506Fe15d2AF',
    decimal: 18,
    priceSourceId: 'spell-token'
  },
  {
    networkId: 1,
    symbol: 'PHONON',
    address: '0x758B4684BE769E92eeFeA93f60DDA0181eA303Ec',
    decimal: 18,
    priceSourceId: 'phonon-dao'
  },
  {
    networkId: 56,
    symbol: 'SWTH',
    address: '0xC0ECB8499D8dA2771aBCbF4091DB7f65158f1468',
    decimal: 8,
    priceSourceId: 'switcheo'
  },
  {
    networkId: 137,
    symbol: 'YLD',
    address: '0x4CEBdBCB286101A17D3eA1f7fe7bbDeD2B2053dd',
    decimal: 18,
    priceSourceId: 'yield-app'
  },
  {
    networkId: 42161,
    symbol: 'GRT',
    address: '0x23A941036Ae778Ac51Ab04CEa08Ed6e2FE103614',
    decimal: 18,
    priceSourceId: 'the-graph'
  },
  {
    networkId: 56,
    symbol: 'AIOZ',
    address: '0x33d08D8C7a168333a85285a68C0042b39fC3741D',
    decimal: 18,
    priceSourceId: 'aioz-network'
  },
  {
    networkId: 1,
    symbol: 'LOOKS',
    address: '0xf4d2888d29D722226FafA5d9B24F9164c092421E',
    decimal: 18,
    priceSourceId: 'looksrare'
  },
  {
    networkId: 1,
    symbol: 'CCS',
    address: '0x1da4858ad385cc377165A298CC2CE3fce0C5fD31',
    decimal: 18,
    priceSourceId: 'cloutcontracts'
  },
  {
    networkId: 1,
    symbol: 'LTO',
    address: '0xd01409314aCb3b245CEa9500eCE3F6Fd4d70ea30',
    decimal: 8,
    priceSourceId: 'lto-network'
  },
  {
    networkId: 1,
    symbol: 'FLEXUSD',
    address: '0xa774FFB4AF6B0A91331C084E1aebAE6Ad535e6F3',
    decimal: 18,
    priceSourceId: 'flex-usd'
  },
  {
    networkId: 42161,
    symbol: 'SDT',
    address: '0x7bA4a00d54A07461D9DB2aEF539e91409943AdC9',
    decimal: 18,
    priceSourceId: 'stake-dao'
  },
  {
    networkId: 1,
    symbol: 'RAI',
    address: '0x03ab458634910AaD20eF5f1C8ee96F1D6ac54919',
    decimal: 18,
    priceSourceId: 'rai'
  },
  {
    networkId: 137,
    symbol: 'THALES',
    address: '0x692C44990E4F408ba0917f5c78A83160c1557237',
    decimal: 18,
    priceSourceId: 'thales'
  },
  {
    networkId: 1,
    symbol: 'GYEN',
    address: '0xC08512927D12348F6620a698105e1BAac6EcD911',
    decimal: 6,
    priceSourceId: 'gyen'
  },
  {
    networkId: 1,
    symbol: 'BEZOGE',
    address: '0xDC349913d53b446485E98b76800b6254f43Df695',
    decimal: 9,
    priceSourceId: 'bezoge-earth'
  },
  {
    networkId: 1,
    symbol: 'TONE',
    address: '0x2Ab6Bb8408ca3199B8Fa6C92d5b455F820Af03c4',
    decimal: 18,
    priceSourceId: 'te-food'
  },
  {
    networkId: 1,
    symbol: 'TALK',
    address: '0xCAabCaA4ca42e1d86dE1a201c818639def0ba7A7',
    decimal: 18,
    priceSourceId: 'talken'
  },
  {
    networkId: 1,
    symbol: 'MKR',
    address: '0x9f8F72aA9304c8B593d555F12eF6589cC3A579A2',
    decimal: 18,
    priceSourceId: 'maker'
  },
  {
    networkId: 56,
    symbol: 'SCLP',
    address: '0xF2c96E402c9199682d5dED26D3771c6B192c01af',
    decimal: 18,
    priceSourceId: 'scallop'
  },
  {
    networkId: 56,
    symbol: 'INJ',
    address: '0xa2B726B1145A4773F68593CF171187d8EBe4d495',
    decimal: 18,
    priceSourceId: 'injective-protocol'
  },
  {
    networkId: 1,
    symbol: 'BETA',
    address: '0xBe1a001FE942f96Eea22bA08783140B9Dcc09D28',
    decimal: 18,
    priceSourceId: 'beta-finance'
  },
  {
    networkId: 137,
    symbol: 'GFARM2',
    address: '0x7075cAB6bCCA06613e2d071bd918D1a0241379E2',
    decimal: 18,
    priceSourceId: 'gains-farm'
  },
  {
    networkId: 1,
    symbol: 'LOKA',
    address: '0x61E90A50137E1F645c9eF4a0d3A4f01477738406',
    decimal: 18,
    priceSourceId: 'league-of-kingdoms'
  },
  {
    networkId: 1,
    symbol: 'ATA',
    address: '0xA2120b9e674d3fC3875f415A7DF52e382F141225',
    decimal: 18,
    priceSourceId: 'automata'
  },
  {
    networkId: 1,
    symbol: 'ELA',
    address: '0xe6fd75ff38Adca4B97FBCD938c86b98772431867',
    decimal: 18,
    priceSourceId: 'elastos'
  },
  {
    networkId: 56,
    symbol: 'OVR',
    address: '0x7E35D0e9180bF3A1fc47b0d110bE7a21A10B41Fe',
    decimal: 18,
    priceSourceId: 'ovr'
  },
  {
    networkId: 1,
    symbol: 'CUNI',
    address: '0x35A18000230DA775CAc24873d00Ff85BccdeD550',
    decimal: 8,
    priceSourceId: 'compound-uniswap'
  },
  {
    networkId: 137,
    symbol: 'CTSI',
    address: '0x2727Ab1c2D22170ABc9b595177B2D5C6E1Ab7B7B',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 56,
    symbol: 'UFT',
    address: '0x2645d5f59D952ef2317C8e0AaA5A61c392cCd44d',
    decimal: 18,
    priceSourceId: 'unlend-finance'
  },
  {
    networkId: 1,
    symbol: 'ICHI',
    address: '0x111111517e4929D3dcbdfa7CCe55d30d4B6BC4d6',
    decimal: 18,
    priceSourceId: 'ichi-farm'
  },
  {
    networkId: 42161,
    symbol: 'DXD',
    address: '0xC3Ae0333F0F34aa734D5493276223d95B8F9Cb37',
    decimal: 18,
    priceSourceId: 'dxdao'
  },
  {
    networkId: 42161,
    symbol: 'TCR',
    address: '0xA72159FC390f0E3C6D415e658264c7c4051E9b87',
    decimal: 18,
    priceSourceId: 'tracer-dao'
  },
  {
    networkId: 137,
    symbol: 'NOIA',
    address: '0x957d1AD5214468332C5e6C00305a25116f9A46BB',
    decimal: 18,
    priceSourceId: 'noia-network'
  },
  {
    networkId: 1,
    symbol: 'BANANA',
    address: '0x92DF60c51C710a1b1C20E42D85e221f3A1bFc7f2',
    decimal: 18,
    priceSourceId: 'apeswap-finance'
  },
  {
    networkId: 1,
    symbol: 'VIB',
    address: '0x2C974B2d0BA1716E644c1FC59982a89DDD2fF724',
    decimal: 18,
    priceSourceId: 'viberate'
  },
  {
    networkId: 137,
    symbol: 'GNS',
    address: '0xE5417Af564e4bFDA1c483642db72007871397896',
    decimal: 18,
    priceSourceId: 'gains-network'
  },
  {
    networkId: 10,
    symbol: 'USDT',
    address: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 1,
    symbol: 'MBL',
    address: '0xB879DA8b24c9b8685dE8526cF492E954f165D74b',
    decimal: 18,
    priceSourceId: 'moviebloc'
  },
  {
    networkId: 56,
    symbol: 'BOR',
    address: '0x92D7756c60dcfD4c689290E8A9F4d263b3b32241',
    decimal: 18,
    priceSourceId: 'boringdao-[old]'
  },
  {
    networkId: 1,
    symbol: 'LEO',
    address: '0x2AF5D2aD76741191D15Dfe7bF6aC92d4Bd912Ca3',
    decimal: 18,
    priceSourceId: 'leo-token'
  },
  {
    networkId: 43114,
    symbol: 'BAT',
    address: '0x98443B96EA4b0858FDF3219Cd13e98C7A4690588',
    decimal: 18,
    priceSourceId: 'basic-attention-token'
  },
  {
    networkId: 42161,
    symbol: 'SYN',
    address: '0x080F6AEd32Fc474DD5717105Dba5ea57268F46eb',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 56,
    symbol: 'WRX',
    address: '0x8e17ed70334C87eCE574C9d537BC153d8609e2a3',
    decimal: 8,
    priceSourceId: 'wazirx'
  },
  {
    networkId: 1,
    symbol: 'COC',
    address: '0xc4BB7277A74678f053259CB1F96140347efbfd46',
    decimal: 18,
    priceSourceId: 'coin-of-the-champions'
  },
  {
    networkId: 137,
    symbol: 'REVV',
    address: '0x70c006878a5A50Ed185ac4C87d837633923De296',
    decimal: 18,
    priceSourceId: 'revv'
  },
  {
    networkId: 1,
    symbol: 'ADCO',
    address: '0xB6c3DC857845a713d3531cea5ac546F6767992F4',
    decimal: 6,
    priceSourceId: 'advertise-coin'
  },
  {
    networkId: 56,
    symbol: 'AUTO',
    address: '0xa184088a740c695E156F91f5cC086a06bb78b827',
    decimal: 18,
    priceSourceId: 'auto'
  },
  {
    networkId: 1,
    symbol: 'DDX',
    address: '0x3A880652F47bFaa771908C07Dd8673A787dAEd3A',
    decimal: 18,
    priceSourceId: 'derivadao'
  },
  {
    networkId: 1,
    symbol: 'EQUAD',
    address: '0xC28e931814725BbEB9e670676FaBBCb694Fe7DF2',
    decimal: 18,
    priceSourceId: 'quadrant-protocol'
  },
  {
    networkId: 1,
    symbol: 'QANX',
    address: '0xAAA7A10a8ee237ea61E8AC46C50A8Db8bCC1baaa',
    decimal: 18,
    priceSourceId: 'qanplatform'
  },
  {
    networkId: 1,
    symbol: 'GNO',
    address: '0x6810e776880C02933D47DB1b9fc05908e5386b96',
    decimal: 18,
    priceSourceId: 'gnosis'
  },
  {
    networkId: 1,
    symbol: 'CUDOS',
    address: '0x817bbDbC3e8A1204f3691d14bB44992841e3dB35',
    decimal: 18,
    priceSourceId: 'cudos'
  },
  {
    networkId: 1,
    symbol: 'ANKR',
    address: '0x8290333ceF9e6D528dD5618Fb97a76f268f3EDD4',
    decimal: 18,
    priceSourceId: 'ankr'
  },
  {
    networkId: 1,
    symbol: 'DOLA',
    address: '0x865377367054516e17014CcdED1e7d814EDC9ce4',
    decimal: 18,
    priceSourceId: 'dola-usd'
  },
  {
    networkId: 1,
    symbol: 'ICETH',
    address: '0x7C07F7aBe10CE8e33DC6C5aD68FE033085256A84',
    decimal: 18,
    priceSourceId: 'interest-compounding-eth-index'
  },
  {
    networkId: 1,
    symbol: 'SPELL',
    address: '0x090185f2135308BaD17527004364eBcC2D37e5F6',
    decimal: 18,
    priceSourceId: 'spell-token'
  },
  {
    networkId: 1,
    symbol: 'AVT',
    address: '0x0d88eD6E74bbFD96B831231638b66C05571e824F',
    decimal: 18,
    priceSourceId: 'aventus'
  },
  {
    networkId: 137,
    symbol: 'DATA',
    address: '0x3a9A81d576d83FF21f26f325066054540720fC34',
    decimal: 18,
    priceSourceId: 'streamr'
  },
  {
    networkId: 137,
    symbol: 'BOB',
    address: '0xB0B195aEFA3650A6908f15CdaC7D92F8a5791B0B',
    decimal: 18,
    priceSourceId: 'bob'
  },
  {
    networkId: 137,
    symbol: '1INCH',
    address: '0x9c2C5fd7b07E95EE044DDeba0E97a665F142394f',
    decimal: 18,
    priceSourceId: '1inch'
  },
  {
    networkId: 56,
    symbol: 'BRISE',
    address: '0x8FFf93E810a2eDaaFc326eDEE51071DA9d398E83',
    decimal: 9,
    priceSourceId: 'bitrise-token'
  },
  {
    networkId: 1,
    symbol: 'CHR',
    address: '0x8A2279d4A90B6fe1C4B30fa660cC9f926797bAA2',
    decimal: 6,
    priceSourceId: 'chromaway'
  },
  {
    networkId: 1,
    symbol: 'BOBA',
    address: '0x42bBFa2e77757C645eeaAd1655E0911a7553Efbc',
    decimal: 18,
    priceSourceId: 'boba-network'
  },
  {
    networkId: 1,
    symbol: 'TPT',
    address: '0x4161725D019690a3E0de50f6bE67b07a86A9fAe1',
    decimal: 4,
    priceSourceId: 'token-pocket'
  },
  {
    networkId: 10,
    symbol: 'LINK',
    address: '0x350a791Bfc2C21F9Ed5d10980Dad2e2638ffa7f6',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 1,
    symbol: 'SHIB',
    address: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    decimal: 18,
    priceSourceId: 'shiba-inu'
  },
  {
    networkId: 56,
    symbol: 'SHR',
    address: '0x5fb4968fC85868DF3aD2d6e59883a10570f01D18',
    decimal: 18,
    priceSourceId: 'sharering'
  },
  {
    networkId: 56,
    symbol: 'ITAMCUBE',
    address: '0x9B08f10D8C250714F6485212300a7B72f973F1Fd',
    decimal: 18,
    priceSourceId: 'cube'
  },
  {
    networkId: 1,
    symbol: 'HEGIC',
    address: '0x584bC13c7D411c00c01A62e8019472dE68768430',
    decimal: 18,
    priceSourceId: 'hegic'
  },
  {
    networkId: 42161,
    symbol: 'POP',
    address: '0x68eAd55C258d6fa5e46D67fc90f53211Eab885BE',
    decimal: 18,
    priceSourceId: 'popcorn'
  },
  {
    networkId: 42161,
    symbol: 'YFI',
    address: '0x82e3A8F066a6989666b031d916c43672085b1582',
    decimal: 18,
    priceSourceId: 'yearn-finance'
  },
  {
    networkId: 56,
    symbol: 'XEP',
    address: '0xb897D0a0f68800f8Be7D69ffDD1c24b69f57Bf3e',
    decimal: 8,
    priceSourceId: 'electra-protocol'
  },
  {
    networkId: 1,
    symbol: 'MATH',
    address: '0x08d967bb0134F2d07f7cfb6E246680c53927DD30',
    decimal: 18,
    priceSourceId: 'math'
  },
  {
    networkId: 1,
    symbol: 'XYO',
    address: '0x55296f69f40Ea6d20E478533C15A6B08B654E758',
    decimal: 18,
    priceSourceId: 'xyo-network'
  },
  {
    networkId: 56,
    symbol: 'SWAP',
    address: '0x82443A77684A7Da92FdCB639c8d2Bd068a596245',
    decimal: 18,
    priceSourceId: 'trustswap'
  },
  {
    networkId: 137,
    symbol: 'SUPER',
    address: '0xa1428174F516F527fafdD146b883bB4428682737',
    decimal: 18,
    priceSourceId: 'superfarm'
  },
  {
    networkId: 1,
    symbol: 'SETH2',
    address: '0xFe2e637202056d30016725477c5da089Ab0A043A',
    decimal: 18,
    priceSourceId: 'seth2'
  },
  {
    networkId: 1,
    symbol: 'KEY',
    address: '0x4CC19356f2D37338b9802aa8E8fc58B0373296E7',
    decimal: 18,
    priceSourceId: 'selfkey'
  },
  {
    networkId: 1,
    symbol: 'ARPA',
    address: '0xBA50933C268F567BDC86E1aC131BE072C6B0b71a',
    decimal: 18,
    priceSourceId: 'arpa'
  },
  {
    networkId: 1,
    symbol: 'REEF',
    address: '0xFE3E6a25e6b192A42a44ecDDCd13796471735ACf',
    decimal: 18,
    priceSourceId: 'reef'
  },
  {
    networkId: 137,
    symbol: 'TUSD',
    address: '0x2e1AD108fF1D8C782fcBbB89AAd783aC49586756',
    decimal: 18,
    priceSourceId: 'true-usd'
  },
  {
    networkId: 56,
    symbol: 'MULTI',
    address: '0x9Fb9a33956351cf4fa040f65A13b835A3C8764E3',
    decimal: 18,
    priceSourceId: 'multichain'
  },
  {
    networkId: 1,
    symbol: 'SKL',
    address: '0x00c83aeCC790e8a4453e5dD3B0B4b3680501a7A7',
    decimal: 18,
    priceSourceId: 'skale'
  },
  {
    networkId: 100,
    symbol: 'DATA',
    address: '0x256eb8a51f382650B2A1e946b8811953640ee47D',
    decimal: 18,
    priceSourceId: 'streamr'
  },
  {
    networkId: 1,
    symbol: 'STRAX',
    address: '0xa3C22370de5f9544f0c4De126b1e46cEadF0A51B',
    decimal: 18,
    priceSourceId: 'stratis'
  },
  {
    networkId: 56,
    symbol: 'PLT',
    address: '0x631C2f0EdABaC799f07550aEE4fF0Bf7fd35212B',
    decimal: 18,
    priceSourceId: 'poollotto-finance'
  },
  {
    networkId: 56,
    symbol: 'STG',
    address: '0xB0D502E938ed5f4df2E681fE6E419ff29631d62b',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 1,
    symbol: 'REQ',
    address: '0x8f8221aFbB33998d8584A2B05749bA73c37a938a',
    decimal: 18,
    priceSourceId: 'request-network'
  },
  {
    networkId: 10,
    symbol: 'PERP',
    address: '0x9e1028F5F1D5eDE59748FFceE5532509976840E0',
    decimal: 18,
    priceSourceId: 'perpetual-protocol'
  },
  {
    networkId: 1,
    symbol: 'PKF',
    address: '0x8B39B70E39Aa811b69365398e0aACe9bee238AEb',
    decimal: 18,
    priceSourceId: 'polkafoundry'
  },
  {
    networkId: 1,
    symbol: 'RDPX',
    address: '0x0ff5A8451A839f5F0BB3562689D9A44089738D11',
    decimal: 18,
    priceSourceId: 'dopex-rebate-token'
  },
  {
    networkId: 1,
    symbol: 'POND',
    address: '0x57B946008913B82E4dF85f501cbAeD910e58D26C',
    decimal: 18,
    priceSourceId: 'marlin'
  },
  {
    networkId: 56,
    symbol: 'PSTAKE',
    address: '0x4C882ec256823eE773B25b414d36F92ef58a7c0C',
    decimal: 18,
    priceSourceId: 'pstake-finance'
  },
  {
    networkId: 1,
    symbol: 'LUSD',
    address: '0x5f98805A4E8be255a32880FDeC7F6728C6568bA0',
    decimal: 18,
    priceSourceId: 'liquity-usd'
  },
  {
    networkId: 1,
    symbol: 'QASH',
    address: '0x618E75Ac90b12c6049Ba3b27f5d5F8651b0037F6',
    decimal: 6,
    priceSourceId: 'qash'
  },
  {
    networkId: 100,
    symbol: 'BUSD',
    address: '0xdd96B45877d0E8361a4DDb732da741e97f3191Ff',
    decimal: 18,
    priceSourceId: 'binance-usd'
  },
  {
    networkId: 56,
    symbol: 'TPAD',
    address: '0xADCFC6bf853a0a8ad7f9Ff4244140D10cf01363C',
    decimal: 9,
    priceSourceId: 'trustpad'
  },
  {
    networkId: 1,
    symbol: 'INDEX',
    address: '0x0954906da0Bf32d5479e25f46056d22f08464cab',
    decimal: 18,
    priceSourceId: 'index-cooperative'
  },
  {
    networkId: 1,
    symbol: 'DACXI',
    address: '0xEfaB7248D36585e2340E5d25F8a8D243E6e3193F',
    decimal: 18,
    priceSourceId: 'dacxi'
  },
  {
    networkId: 137,
    symbol: 'ORBS',
    address: '0x614389EaAE0A6821DC49062D56BDA3d9d45Fa2ff',
    decimal: 18,
    priceSourceId: 'orbs'
  },
  {
    networkId: 42161,
    symbol: 'KNC',
    address: '0xe4DDDfe67E7164b0FE14E218d80dC4C08eDC01cB',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 56,
    symbol: 'XETA',
    address: '0xBC7370641ddCF16A27eeA11230Af4a9F247B61F9',
    decimal: 18,
    priceSourceId: 'xana'
  },
  {
    networkId: 43114,
    symbol: 'SPELL',
    address: '0xCE1bFFBD5374Dac86a2893119683F4911a2F7814',
    decimal: 18,
    priceSourceId: 'spell-token'
  },
  {
    networkId: 1,
    symbol: 'CQT',
    address: '0xD417144312DbF50465b1C641d016962017Ef6240',
    decimal: 18,
    priceSourceId: 'covalent'
  },
  {
    networkId: 1,
    symbol: 'TT',
    address: '0x1E053D89E08c24aA2CE5C5B4206744Dc2D7BD8F5',
    decimal: 18,
    priceSourceId: 'thunder-token'
  },
  {
    networkId: 137,
    symbol: 'BCT',
    address: '0x2F800Db0fdb5223b3C3f354886d907A671414A7F',
    decimal: 18,
    priceSourceId: 'toucan-protocol-base-carbon-tonne'
  },
  {
    networkId: 1,
    symbol: 'GUSD',
    address: '0x056Fd409E1d7A124BD7017459dFEa2F387b6d5Cd',
    decimal: 2,
    priceSourceId: 'gemini-dollar'
  },
  {
    networkId: 56,
    symbol: 'BUX',
    address: '0x211FfbE424b90e25a15531ca322adF1559779E45',
    decimal: 18,
    priceSourceId: 'blockport'
  },
  {
    networkId: 42161,
    symbol: 'FXS',
    address: '0x9d2F299715D94d8A7E6F5eaa8E654E8c74a988A7',
    decimal: 18,
    priceSourceId: 'frax-share'
  },
  {
    networkId: 42161,
    symbol: 'GMX',
    address: '0xfc5A1A6EB076a2C7aD06eD22C90d7E710E35ad0a',
    decimal: 18,
    priceSourceId: 'gmx'
  },
  {
    networkId: 1,
    symbol: 'VEE',
    address: '0x340D2bdE5Eb28c1eed91B2f790723E3B160613B7',
    decimal: 18,
    priceSourceId: 'blockv'
  },
  {
    networkId: 1,
    symbol: 'WXT',
    address: '0xa02120696c7B8fE16C09C749E4598819b2B0E915',
    decimal: 18,
    priceSourceId: 'wirex'
  },
  {
    networkId: 1,
    symbol: 'LIT',
    address: '0xb59490aB09A0f526Cc7305822aC65f2Ab12f9723',
    decimal: 18,
    priceSourceId: 'litentry'
  },
  {
    networkId: 56,
    symbol: 'ADX',
    address: '0x6bfF4Fb161347ad7de4A625AE5aa3A1CA7077819',
    decimal: 18,
    priceSourceId: 'adex'
  },
  {
    networkId: 1,
    symbol: 'GF',
    address: '0xAaEf88cEa01475125522e117BFe45cF32044E238',
    decimal: 18,
    priceSourceId: 'guildfi'
  },
  {
    networkId: 56,
    symbol: 'MCRT',
    address: '0x4b8285aB433D8f69CB48d5Ad62b415ed1a221e4f',
    decimal: 9,
    priceSourceId: 'magiccraft'
  },
  {
    networkId: 137,
    symbol: 'AVAX',
    address: '0x2C89bbc92BD86F8075d1DEcc58C7F4E0107f286b',
    decimal: 18,
    priceSourceId: 'avalanche-2'
  },
  {
    networkId: 1,
    symbol: 'DF',
    address: '0x431ad2ff6a9C365805eBaD47Ee021148d6f7DBe0',
    decimal: 18,
    priceSourceId: 'dforce-token'
  },
  {
    networkId: 10,
    symbol: 'ALUSD',
    address: '0xCB8FA9a76b8e203D8C3797bF438d8FB81Ea3326A',
    decimal: 18,
    priceSourceId: 'alchemix-usd'
  },
  {
    networkId: 43114,
    symbol: 'UMA',
    address: '0x3Bd2B1c7ED8D396dbb98DED3aEbb41350a5b2339',
    decimal: 18,
    priceSourceId: 'uma'
  },
  {
    networkId: 137,
    symbol: 'VINU',
    address: '0xAFCdd4f666c84Fed1d8BD825aA762e3714F652c9',
    decimal: 18,
    priceSourceId: 'vita-inu'
  },
  {
    networkId: 137,
    symbol: 'AWX',
    address: '0x56A0eFEFC9F1FBb54FBd25629Ac2aA764F1b56F7',
    decimal: 18,
    priceSourceId: 'auruscoin'
  },
  {
    networkId: 43114,
    symbol: 'UNI',
    address: '0x8eBAf22B6F053dFFeaf46f4Dd9eFA95D89ba8580',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 137,
    symbol: 'GEL',
    address: '0x15b7c0c907e4C6b9AdaAaabC300C08991D6CEA05',
    decimal: 18,
    priceSourceId: 'gelato'
  },
  {
    networkId: 1,
    symbol: 'FRAX',
    address: '0x853d955aCEf822Db058eb8505911ED77F175b99e',
    decimal: 18,
    priceSourceId: 'frax'
  },
  {
    networkId: 1,
    symbol: 'LON',
    address: '0x0000000000095413afC295d19EDeb1Ad7B71c952',
    decimal: 18,
    priceSourceId: 'tokenlon'
  },
  {
    networkId: 56,
    symbol: 'TKO',
    address: '0x9f589e3eabe42ebC94A44727b3f3531C0c877809',
    decimal: 18,
    priceSourceId: 'tokocrypto'
  },
  {
    networkId: 1,
    symbol: 'VR',
    address: '0x7d5121505149065b562C789A0145eD750e6E8cdD',
    decimal: 18,
    priceSourceId: 'victoria-vr'
  },
  {
    networkId: 1,
    symbol: 'CORE',
    address: '0x62359Ed7505Efc61FF1D56fEF82158CcaffA23D7',
    decimal: 18,
    priceSourceId: 'cvault-finance'
  },
  {
    networkId: 137,
    symbol: 'FUSE',
    address: '0xF915fDDa4c882731C0456a4214548Cd13A822886',
    decimal: 18,
    priceSourceId: 'fuse-network-token'
  },
  {
    networkId: 1,
    symbol: 'NTVRK',
    address: '0xFc0d6Cf33e38bcE7CA7D89c0E292274031b7157A',
    decimal: 18,
    priceSourceId: 'netvrk'
  },
  {
    networkId: 137,
    symbol: 'BAL',
    address: '0x9a71012B13CA4d3D0Cdc72A177DF3ef03b0E76A3',
    decimal: 18,
    priceSourceId: 'balancer'
  },
  {
    networkId: 137,
    symbol: 'CXO',
    address: '0xf2ae0038696774d65E67892c9D301C5f2CbbDa58',
    decimal: 18,
    priceSourceId: 'cargox'
  },
  {
    networkId: 1,
    symbol: 'PRQ',
    address: '0x362bc847A3a9637d3af6624EeC853618a43ed7D2',
    decimal: 18,
    priceSourceId: 'parsiq'
  },
  {
    networkId: 1,
    symbol: 'XDEFI',
    address: '0x72B886d09C117654aB7dA13A14d603001dE0B777',
    decimal: 18,
    priceSourceId: 'xdefi'
  },
  {
    networkId: 1,
    symbol: 'DUSK',
    address: '0x940a2dB1B7008B6C776d4faaCa729d6d4A4AA551',
    decimal: 18,
    priceSourceId: 'dusk-network'
  },
  {
    networkId: 1,
    symbol: 'NMR',
    address: '0x1776e1F26f98b1A5dF9cD347953a26dd3Cb46671',
    decimal: 18,
    priceSourceId: 'numeraire'
  },
  {
    networkId: 137,
    symbol: 'FOX',
    address: '0x65A05DB8322701724c197AF82C9CaE41195B0aA8',
    decimal: 18,
    priceSourceId: 'shapeshift-fox-token'
  },
  {
    networkId: 56,
    symbol: 'VINU',
    address: '0xfEbe8C1eD424DbF688551D4E2267e7A53698F0aa',
    decimal: 18,
    priceSourceId: 'vita-inu'
  },
  {
    networkId: 56,
    symbol: 'BEL',
    address: '0x8443f091997f06a61670B735ED92734F5628692F',
    decimal: 18,
    priceSourceId: 'bella-protocol'
  },
  {
    networkId: 10,
    symbol: 'QI',
    address: '0x3F56e0c36d275367b8C502090EDF38289b3dEa0d',
    decimal: 18,
    priceSourceId: 'qi-dao'
  },
  {
    networkId: 137,
    symbol: 'FRONT',
    address: '0xa3eD22EEE92a3872709823a6970069e12A4540Eb',
    decimal: 18,
    priceSourceId: 'frontier-token'
  },
  {
    networkId: 10,
    symbol: 'BAL',
    address: '0xFE8B128bA8C78aabC59d4c64cEE7fF28e9379921',
    decimal: 18,
    priceSourceId: 'balancer'
  },
  {
    networkId: 137,
    symbol: 'LUSD',
    address: '0x23001f892c0C82b79303EDC9B9033cD190BB21c7',
    decimal: 18,
    priceSourceId: 'liquity-usd'
  },
  {
    networkId: 1,
    symbol: 'PYR',
    address: '0x430EF9263E76DAE63c84292C3409D61c598E9682',
    decimal: 18,
    priceSourceId: 'vulcan-forged'
  },
  {
    networkId: 1,
    symbol: 'RBN',
    address: '0x6123B0049F904d730dB3C36a31167D9d4121fA6B',
    decimal: 18,
    priceSourceId: 'ribbon-finance'
  },
  {
    networkId: 43114,
    symbol: 'MULTI',
    address: '0x9Fb9a33956351cf4fa040f65A13b835A3C8764E3',
    decimal: 18,
    priceSourceId: 'multichain'
  },
  {
    networkId: 56,
    symbol: 'USDD',
    address: '0xd17479997F34dd9156Deef8F95A52D81D265be9c',
    decimal: 18,
    priceSourceId: 'usdd'
  },
  {
    networkId: 43114,
    symbol: 'FITFI',
    address: '0x714f020C54cc9D104B6F4f6998C63ce2a31D1888',
    decimal: 18,
    priceSourceId: 'step-app-fitfi'
  },
  {
    networkId: 1,
    symbol: 'PNK',
    address: '0x93ED3FBe21207Ec2E8f2d3c3de6e058Cb73Bc04d',
    decimal: 18,
    priceSourceId: 'kleros'
  },
  {
    networkId: 1,
    symbol: 'BADGER',
    address: '0x3472A5A71965499acd81997a54BBA8D852C6E53d',
    decimal: 18,
    priceSourceId: 'badger-dao'
  },
  {
    networkId: 1,
    symbol: 'CYCE',
    address: '0xEaDD9B69F96140283F9fF75DA5FD33bcF54E6296',
    decimal: 6,
    priceSourceId: 'crypto-carbon-energy'
  },
  {
    networkId: 56,
    symbol: 'LINA',
    address: '0x762539b45A1dCcE3D36d080F74d1AED37844b878',
    decimal: 18,
    priceSourceId: 'linear'
  },
  {
    networkId: 1,
    symbol: 'HT',
    address: '0x6f259637dcD74C767781E37Bc6133cd6A68aa161',
    decimal: 18,
    priceSourceId: 'huobi-token'
  },
  {
    networkId: 100,
    symbol: 'COVAL',
    address: '0x8b8407c6184f1f0Fd1082e83d6A3b8349cAcEd12',
    decimal: 8,
    priceSourceId: 'circuits-of-value'
  },
  {
    networkId: 1,
    symbol: 'DERC',
    address: '0x9fa69536d1cda4A04cFB50688294de75B505a9aE',
    decimal: 18,
    priceSourceId: 'derace'
  },
  {
    networkId: 56,
    symbol: 'ARPA',
    address: '0x6F769E65c14Ebd1f68817F5f1DcDb61Cfa2D6f7e',
    decimal: 18,
    priceSourceId: 'arpa'
  },
  {
    networkId: 1,
    symbol: 'ALBT',
    address: '0x00a8b738E453fFd858a7edf03bcCfe20412f0Eb0',
    decimal: 18,
    priceSourceId: 'allianceblock'
  },
  {
    networkId: 43114,
    symbol: 'GRT',
    address: '0x8a0cAc13c7da965a312f08ea4229c37869e85cB9',
    decimal: 18,
    priceSourceId: 'the-graph'
  },
  {
    networkId: 1,
    symbol: 'ALUSD',
    address: '0xBC6DA0FE9aD5f3b0d58160288917AA56653660E9',
    decimal: 18,
    priceSourceId: 'alchemix-usd'
  },
  {
    networkId: 1,
    symbol: 'QUICK',
    address: '0x6c28AeF8977c9B773996d0e8376d2EE379446F2f',
    decimal: 18,
    priceSourceId: 'quick'
  },
  {
    networkId: 42161,
    symbol: 'BADGER',
    address: '0xBfa641051Ba0a0Ad1b0AcF549a89536A0D76472E',
    decimal: 18,
    priceSourceId: 'badger-dao'
  },
  {
    networkId: 56,
    symbol: 'BOB',
    address: '0xB0B195aEFA3650A6908f15CdaC7D92F8a5791B0B',
    decimal: 18,
    priceSourceId: 'bob'
  },
  {
    networkId: 1,
    symbol: 'SAND',
    address: '0x3845badAde8e6dFF049820680d1F14bD3903a5d0',
    decimal: 18,
    priceSourceId: 'the-sandbox'
  },
  {
    networkId: 56,
    symbol: 'PROM',
    address: '0xaF53d56ff99f1322515E54FdDE93FF8b3b7DAFd5',
    decimal: 18,
    priceSourceId: 'prometeus'
  },
  {
    networkId: 56,
    symbol: 'COL',
    address: '0x9ce116224459296abC7858627AbD5879514BC629',
    decimal: 18,
    priceSourceId: 'clash-of-lilliput'
  },
  {
    networkId: 137,
    symbol: 'COMP',
    address: '0x8505b9d2254A7Ae468c0E9dd10Ccea3A837aef5c',
    decimal: 18,
    priceSourceId: 'compound-governance-token'
  },
  {
    networkId: 1,
    symbol: 'UNI',
    address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 56,
    symbol: 'MVL',
    address: '0x5f588EfAf8eB57e3837486e834fC5a4E07768D98',
    decimal: 18,
    priceSourceId: 'mass-vehicle-ledger'
  },
  {
    networkId: 1,
    symbol: 'SOUL',
    address: '0x75858677e27C930FB622759FeafFeE2b754Af07F',
    decimal: 8,
    priceSourceId: 'phantasma'
  },
  {
    networkId: 56,
    symbol: 'DFI',
    address: '0x361C60b7c2828fCAb80988d00D1D542c83387b50',
    decimal: 18,
    priceSourceId: 'defichain'
  },
  {
    networkId: 137,
    symbol: 'MIMO',
    address: '0xADAC33f543267c4D59a8c299cF804c303BC3e4aC',
    decimal: 18,
    priceSourceId: 'mimo-parallel-governance-token'
  },
  {
    networkId: 100,
    symbol: 'YFI',
    address: '0xbf65bfcb5da067446CeE6A706ba3Fe2fB1a9fdFd',
    decimal: 18,
    priceSourceId: 'yearn-finance'
  },
  {
    networkId: 56,
    symbol: 'GZONE',
    address: '0xb6ADB74efb5801160Ff749b1985Fd3bD5000e938',
    decimal: 18,
    priceSourceId: 'gamezone'
  },
  {
    networkId: 42161,
    symbol: 'DF',
    address: '0xaE6aab43C4f3E0cea4Ab83752C278f8dEbabA689',
    decimal: 18,
    priceSourceId: 'dforce-token'
  },
  {
    networkId: 56,
    symbol: 'SANTOS',
    address: '0xA64455a4553C9034236734FadDAddbb64aCE4Cc7',
    decimal: 8,
    priceSourceId: 'santos-fc-fan-token'
  },
  {
    networkId: 1,
    symbol: 'TSUKA',
    address: '0xc5fB36dd2fb59d3B98dEfF88425a3F425Ee469eD',
    decimal: 9,
    priceSourceId: 'dejitaru-tsuka'
  },
  {
    networkId: 1,
    symbol: 'ZCN',
    address: '0xb9EF770B6A5e12E45983C5D80545258aA38F3B78',
    decimal: 10,
    priceSourceId: '0chain'
  },
  {
    networkId: 1,
    symbol: 'PSTAKE',
    address: '0xfB5c6815cA3AC72Ce9F5006869AE67f18bF77006',
    decimal: 18,
    priceSourceId: 'pstake-finance'
  },
  {
    networkId: 137,
    symbol: 'RBLS',
    address: '0xe26cda27c13f4f87cFFc2F437C5900b27eBb5bbB',
    decimal: 8,
    priceSourceId: 'rebel-bots'
  },
  {
    networkId: 56,
    symbol: 'FARM',
    address: '0x4B5C23cac08a567ecf0c1fFcA8372A45a5D33743',
    decimal: 18,
    priceSourceId: 'harvest-finance'
  },
  {
    networkId: 1,
    symbol: 'ONIT',
    address: '0x410e731c2970Dce3AdD351064AcF5cE9E33FDBf0',
    decimal: 18,
    priceSourceId: 'onbuff'
  },
  {
    networkId: 56,
    symbol: 'POP',
    address: '0xE8647Ea19496E87c061bBAD79f457928b2F52b5a',
    decimal: 18,
    priceSourceId: 'popcorn'
  },
  {
    networkId: 137,
    symbol: 'DPI',
    address: '0x85955046DF4668e1DD369D2DE9f3AEB98DD2A369',
    decimal: 18,
    priceSourceId: 'defipulse-index'
  },
  {
    networkId: 1,
    symbol: 'BUSD',
    address: '0x4Fabb145d64652a948d72533023f6E7A623C7C53',
    decimal: 18,
    priceSourceId: 'binance-usd'
  },
  {
    networkId: 1,
    symbol: 'WOO',
    address: '0x4691937a7508860F876c9c0a2a617E7d9E945D4B',
    decimal: 18,
    priceSourceId: 'woo-network'
  },
  {
    networkId: 1,
    symbol: 'SYN',
    address: '0x0f2D719407FdBeFF09D87557AbB7232601FD9F29',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 137,
    symbol: 'INST',
    address: '0xf50D05A1402d0adAfA880D36050736f9f6ee7dee',
    decimal: 18,
    priceSourceId: 'instadapp'
  },
  {
    networkId: 1,
    symbol: 'AURORA',
    address: '0xAaAAAA20D9E0e2461697782ef11675f668207961',
    decimal: 18,
    priceSourceId: 'aurora-near'
  },
  {
    networkId: 1,
    symbol: 'GEL',
    address: '0x15b7c0c907e4C6b9AdaAaabC300C08991D6CEA05',
    decimal: 18,
    priceSourceId: 'gelato'
  },
  {
    networkId: 1,
    symbol: 'TON',
    address: '0x582d872A1B094FC48F5DE31D3B73F2D9bE47def1',
    decimal: 9,
    priceSourceId: 'the-open-network'
  },
  {
    networkId: 56,
    symbol: 'COMP',
    address: '0x52CE071Bd9b1C4B00A0b92D298c512478CaD67e8',
    decimal: 18,
    priceSourceId: 'compound-governance-token'
  },
  {
    networkId: 1,
    symbol: 'AMPL',
    address: '0xD46bA6D942050d489DBd938a2C909A5d5039A161',
    decimal: 9,
    priceSourceId: 'ampleforth'
  },
  {
    networkId: 1,
    symbol: 'RSR',
    address: '0x320623b8E4fF03373931769A31Fc52A4E78B5d70',
    decimal: 18,
    priceSourceId: 'reserve-rights-token'
  },
  {
    networkId: 10,
    symbol: 'THALES',
    address: '0x217D47011b23BB961eB6D93cA9945B7501a5BB11',
    decimal: 18,
    priceSourceId: 'thales'
  },
  {
    networkId: 1,
    symbol: 'XELS',
    address: '0x397Deb686C72384FAd502A81f4d7fDb89e1f1280',
    decimal: 8,
    priceSourceId: 'xels'
  },
  {
    networkId: 1,
    symbol: 'CRO',
    address: '0xA0b73E1Ff0B80914AB6fe0444E65848C4C34450b',
    decimal: 8,
    priceSourceId: 'crypto-com-chain'
  },
  {
    networkId: 1,
    symbol: 'WILD',
    address: '0x2a3bFF78B79A009976EeA096a51A948a3dC00e34',
    decimal: 18,
    priceSourceId: 'wilder-world'
  },
  {
    networkId: 1,
    symbol: 'RFOX',
    address: '0xa1d6Df714F91DeBF4e0802A542E13067f31b8262',
    decimal: 18,
    priceSourceId: 'redfox-labs-2'
  },
  {
    networkId: 1,
    symbol: 'RETH',
    address: '0xae78736Cd615f374D3085123A210448E74Fc6393',
    decimal: 18,
    priceSourceId: 'rocket-pool-eth'
  },
  {
    networkId: 1,
    symbol: 'BOO',
    address: '0x55aF5865807b196bD0197e0902746F31FBcCFa58',
    decimal: 18,
    priceSourceId: 'spookyswap'
  },
  {
    networkId: 137,
    symbol: 'DAI',
    address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 137,
    symbol: 'DODO',
    address: '0xe4Bf2864ebeC7B7fDf6Eeca9BaCAe7cDfDAffe78',
    decimal: 18,
    priceSourceId: 'dodo'
  },
  {
    networkId: 43114,
    symbol: '1INCH',
    address: '0xd501281565bf7789224523144Fe5D98e8B28f267',
    decimal: 18,
    priceSourceId: '1inch'
  },
  {
    networkId: 1,
    symbol: 'MCB',
    address: '0x4e352cF164E64ADCBad318C3a1e222E9EBa4Ce42',
    decimal: 18,
    priceSourceId: 'mcdex'
  },
  {
    networkId: 42161,
    symbol: 'WBTC',
    address: '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 1,
    symbol: 'RVP',
    address: '0x17EF75AA22dD5f6C2763b8304Ab24f40eE54D48a',
    decimal: 18,
    priceSourceId: 'revolution-populi'
  },
  {
    networkId: 56,
    symbol: 'OM',
    address: '0xF78D2e7936F5Fe18308A3B2951A93b6c4a41F5e2',
    decimal: 18,
    priceSourceId: 'mantra-dao'
  },
  {
    networkId: 43114,
    symbol: 'SAVAX',
    address: '0x2b2C81e08f1Af8835a78Bb2A90AE924ACE0eA4bE',
    decimal: 18,
    priceSourceId: 'benqi-liquid-staked-avax'
  },
  {
    networkId: 1,
    symbol: 'CXO',
    address: '0xb6EE9668771a79be7967ee29a63D4184F8097143',
    decimal: 18,
    priceSourceId: 'cargox'
  },
  {
    networkId: 1,
    symbol: 'NU',
    address: '0x4fE83213D56308330EC302a8BD641f1d0113A4Cc',
    decimal: 18,
    priceSourceId: 'nucypher'
  },
  {
    networkId: 1,
    symbol: 'LPT',
    address: '0x58b6A8A3302369DAEc383334672404Ee733aB239',
    decimal: 18,
    priceSourceId: 'livepeer'
  },
  {
    networkId: 137,
    symbol: 'BIFI',
    address: '0xFbdd194376de19a88118e84E279b977f165d01b8',
    decimal: 18,
    priceSourceId: 'beefy-finance'
  },
  {
    networkId: 1,
    symbol: 'BOND',
    address: '0x0391D2021f89DC339F60Fff84546EA23E337750f',
    decimal: 18,
    priceSourceId: 'barnbridge'
  },
  {
    networkId: 1,
    symbol: 'NYM',
    address: '0x525A8F6F3Ba4752868cde25164382BfbaE3990e1',
    decimal: 6,
    priceSourceId: 'nym'
  },
  {
    networkId: 100,
    symbol: 'USDT',
    address: '0x4ECaBa5870353805a9F068101A40E0f32ed605C6',
    decimal: 6,
    priceSourceId: 'tether'
  },
  {
    networkId: 1,
    symbol: 'CHSB',
    address: '0xba9d4199faB4f26eFE3551D490E3821486f135Ba',
    decimal: 8,
    priceSourceId: 'swissborg'
  },
  {
    networkId: 1,
    symbol: 'INARI',
    address: '0xcA75C43f8c9AfD356c585ce7AA4490B48A95C466',
    decimal: 9,
    priceSourceId: 'inari'
  },
  {
    networkId: 1,
    symbol: 'BOR',
    address: '0x3c9d6c1C73b31c837832c72E04D3152f051fc1A9',
    decimal: 18,
    priceSourceId: 'boringdao-[old]'
  },
  {
    networkId: 1,
    symbol: 'TKP',
    address: '0xd31695a1d35E489252CE57b129FD4b1B05E6AcaC',
    decimal: 18,
    priceSourceId: 'tokpie'
  },
  {
    networkId: 137,
    symbol: 'BUSD',
    address: '0xdAb529f40E671A1D4bF91361c21bf9f0C9712ab7',
    decimal: 18,
    priceSourceId: 'binance-usd'
  },
  {
    networkId: 1,
    symbol: 'CRE',
    address: '0x115eC79F1de567eC68B7AE7eDA501b406626478e',
    decimal: 18,
    priceSourceId: 'carry'
  },
  {
    networkId: 56,
    symbol: 'IDIA',
    address: '0x0b15Ddf19D47E6a86A56148fb4aFFFc6929BcB89',
    decimal: 18,
    priceSourceId: 'idia'
  },
  {
    networkId: 1,
    symbol: 'TRAC',
    address: '0xaA7a9CA87d3694B5755f213B5D04094b8d0F0A6F',
    decimal: 18,
    priceSourceId: 'origintrail'
  },
  {
    networkId: 1,
    symbol: 'SWTH',
    address: '0xB4371dA53140417CBb3362055374B10D97e420bB',
    decimal: 8,
    priceSourceId: 'switcheo'
  },
  {
    networkId: 1,
    symbol: 'NGM',
    address: '0xed0d5747A9AB03a75fBfEC3228cd55848245B75d',
    decimal: 6,
    priceSourceId: 'e-money'
  },
  {
    networkId: 56,
    symbol: 'VEED',
    address: '0x16fdd1edb14ac4012395A0617a682D81595dB486',
    decimal: 18,
    priceSourceId: 'veed'
  },
  {
    networkId: 56,
    symbol: 'ATA',
    address: '0xA2120b9e674d3fC3875f415A7DF52e382F141225',
    decimal: 18,
    priceSourceId: 'automata'
  },
  {
    networkId: 43114,
    symbol: 'ALBT',
    address: '0x9E037dE681CaFA6E661e6108eD9c2bd1AA567Ecd',
    decimal: 18,
    priceSourceId: 'allianceblock'
  },
  {
    networkId: 56,
    symbol: 'BGVT',
    address: '0xa03110800894b3CcF8723D991d80875561F96777',
    decimal: 18,
    priceSourceId: 'bit-game-verse-token'
  },
  {
    networkId: 56,
    symbol: 'LUNR',
    address: '0x37807D4fbEB84124347B8899Dd99616090D3e304',
    decimal: 4,
    priceSourceId: 'lunr-token'
  },
  {
    networkId: 1,
    symbol: 'BABYDOGE',
    address: '0xAC57De9C1A09FeC648E93EB98875B212DB0d460B',
    decimal: 9,
    priceSourceId: 'baby-doge-coin'
  },
  {
    networkId: 1,
    symbol: 'VGX',
    address: '0x3C4B6E6e1eA3D4863700D7F76b36B7f3D3f13E3d',
    decimal: 8,
    priceSourceId: 'ethos'
  },
  {
    networkId: 137,
    symbol: 'BTU',
    address: '0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC',
    decimal: 18,
    priceSourceId: 'btu-protocol'
  },
  {
    networkId: 1,
    symbol: 'AQT',
    address: '0x2a9bDCFF37aB68B95A53435ADFd8892e86084F93',
    decimal: 18,
    priceSourceId: 'alpha-quark-token'
  },
  {
    networkId: 1,
    symbol: 'VINU',
    address: '0xAFCdd4f666c84Fed1d8BD825aA762e3714F652c9',
    decimal: 18,
    priceSourceId: 'vita-inu'
  },
  {
    networkId: 1,
    symbol: 'QKC',
    address: '0xEA26c4aC16D4a5A106820BC8AEE85fd0b7b2b664',
    decimal: 18,
    priceSourceId: 'quark-chain'
  },
  {
    networkId: 1,
    symbol: 'SUSD',
    address: '0x57Ab1ec28D129707052df4dF418D58a2D46d5f51',
    decimal: 18,
    priceSourceId: 'nusd'
  },
  {
    networkId: 56,
    symbol: 'XCAD',
    address: '0x431e0cD023a32532BF3969CddFc002c00E98429d',
    decimal: 18,
    priceSourceId: 'xcad-network'
  },
  {
    networkId: 42161,
    symbol: 'MCB',
    address: '0x4e352cF164E64ADCBad318C3a1e222E9EBa4Ce42',
    decimal: 18,
    priceSourceId: 'mcdex'
  },
  {
    networkId: 56,
    symbol: 'SUPER',
    address: '0x51BA0b044d96C3aBfcA52B64D733603CCC4F0d4D',
    decimal: 18,
    priceSourceId: 'superfarm'
  },
  {
    networkId: 1,
    symbol: 'OAX',
    address: '0x701C244b988a513c945973dEFA05de933b23Fe1D',
    decimal: 18,
    priceSourceId: 'openanx'
  },
  {
    networkId: 10,
    symbol: 'KNC',
    address: '0xa00E3A3511aAC35cA78530c85007AFCd31753819',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 1,
    symbol: 'BTRFLY',
    address: '0xc55126051B22eBb829D00368f4B12Bde432de5Da',
    decimal: 18,
    priceSourceId: 'redacted'
  },
  {
    networkId: 43114,
    symbol: 'SYN',
    address: '0x1f1E7c893855525b303f99bDF5c3c05Be09ca251',
    decimal: 18,
    priceSourceId: 'synapse-2'
  },
  {
    networkId: 56,
    symbol: 'WNK',
    address: '0xb160A5F19ebccd8E0549549327e43DDd1D023526',
    decimal: 18,
    priceSourceId: 'the-winkyverse'
  },
  {
    networkId: 137,
    symbol: 'SPHERE',
    address: '0x62F594339830b90AE4C084aE7D223fFAFd9658A7',
    decimal: 18,
    priceSourceId: 'sphere-finance'
  },
  {
    networkId: 1,
    symbol: 'ZCX',
    address: '0xC52C326331E9Ce41F04484d3B5E5648158028804',
    decimal: 18,
    priceSourceId: 'unizen'
  },
  {
    networkId: 1,
    symbol: 'ENS',
    address: '0xC18360217D8F7Ab5e7c516566761Ea12Ce7F9D72',
    decimal: 18,
    priceSourceId: 'ethereum-name-service'
  },
  {
    networkId: 1,
    symbol: 'AAVE',
    address: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    decimal: 18,
    priceSourceId: 'aave'
  },
  {
    networkId: 56,
    symbol: 'FRONT',
    address: '0x928e55daB735aa8260AF3cEDadA18B5f70C72f1b',
    decimal: 18,
    priceSourceId: 'frontier-token'
  },
  {
    networkId: 1,
    symbol: 'GFI',
    address: '0xdab396cCF3d84Cf2D07C4454e10C8A6F5b008D2b',
    decimal: 18,
    priceSourceId: 'goldfinch'
  },
  {
    networkId: 1,
    symbol: 'UTK',
    address: '0xdc9Ac3C20D1ed0B540dF9b1feDC10039Df13F99c',
    decimal: 18,
    priceSourceId: 'utrust'
  },
  {
    networkId: 10,
    symbol: 'MIMATIC',
    address: '0xdFA46478F9e5EA86d57387849598dbFB2e964b02',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 1,
    symbol: 'ZKS',
    address: '0xe4815AE53B124e7263F08dcDBBB757d41Ed658c6',
    decimal: 18,
    priceSourceId: 'zkspace'
  },
  {
    networkId: 10,
    symbol: 'USD+',
    address: '0x73cb180bf0521828d8849bc8CF2B920918e23032',
    decimal: 6,
    priceSourceId: 'usd'
  },
  {
    networkId: 1,
    symbol: 'HBTC',
    address: '0x0316EB71485b0Ab14103307bf65a021042c6d380',
    decimal: 18,
    priceSourceId: 'huobi-btc'
  },
  {
    networkId: 42161,
    symbol: 'UNI',
    address: '0xFa7F8980b0f1E64A2062791cc3b0871572f1F7f0',
    decimal: 18,
    priceSourceId: 'uniswap'
  },
  {
    networkId: 137,
    symbol: 'QI',
    address: '0x580A84C73811E1839F75d86d75d88cCa0c241fF4',
    decimal: 18,
    priceSourceId: 'qi-dao'
  },
  {
    networkId: 1,
    symbol: 'FIDU',
    address: '0x6a445E9F40e0b97c92d0b8a3366cEF1d67F700BF',
    decimal: 18,
    priceSourceId: 'fidu'
  },
  {
    networkId: 56,
    symbol: 'KOGE',
    address: '0xe6DF05CE8C8301223373CF5B969AFCb1498c5528',
    decimal: 18,
    priceSourceId: 'bnb48-club-token'
  },
  {
    networkId: 137,
    symbol: 'YFI',
    address: '0xDA537104D6A5edd53c6fBba9A898708E465260b6',
    decimal: 18,
    priceSourceId: 'yearn-finance'
  },
  {
    networkId: 137,
    symbol: 'QUICK',
    address: '0x831753DD7087CaC61aB5644b308642cc1c33Dc13',
    decimal: 18,
    priceSourceId: 'quick'
  },
  {
    networkId: 137,
    symbol: 'USDN',
    address: '0x013F9c3fAc3e2759d7e90AcA4F9540F75194A0d7',
    decimal: 18,
    priceSourceId: 'neutrino'
  },
  {
    networkId: 1,
    symbol: 'RLY',
    address: '0xf1f955016EcbCd7321c7266BccFB96c68ea5E49b',
    decimal: 18,
    priceSourceId: 'rally-2'
  },
  {
    networkId: 56,
    symbol: 'YOSHI',
    address: '0x4374F26F0148a6331905eDf4cD33B89d8Eed78d1',
    decimal: 18,
    priceSourceId: 'yoshi-exchange'
  },
  {
    networkId: 1,
    symbol: 'API3',
    address: '0x0b38210ea11411557c13457D4dA7dC6ea731B88a',
    decimal: 18,
    priceSourceId: 'api3'
  },
  {
    networkId: 56,
    symbol: 'APX',
    address: '0x78F5d389F5CDCcFc41594aBaB4B0Ed02F31398b3',
    decimal: 18,
    priceSourceId: 'apollox-2'
  },
  {
    networkId: 1,
    symbol: 'OXT',
    address: '0x4575f41308EC1483f3d399aa9a2826d74Da13Deb',
    decimal: 18,
    priceSourceId: 'orchid-protocol'
  },
  {
    networkId: 1,
    symbol: 'DODO',
    address: '0x43Dfc4159D86F3A37A5A4B3D4580b888ad7d4DDd',
    decimal: 18,
    priceSourceId: 'dodo'
  },
  {
    networkId: 43114,
    symbol: 'ZRX',
    address: '0x596fA47043f99A4e0F122243B841E55375cdE0d2',
    decimal: 18,
    priceSourceId: '0x'
  },
  {
    networkId: 1,
    symbol: 'NWC',
    address: '0x968F6f898a6Df937fC1859b323aC2F14643e3fED',
    decimal: 18,
    priceSourceId: 'newscrypto-coin'
  },
  {
    networkId: 137,
    symbol: 'CEL',
    address: '0xD85d1e945766Fea5Eda9103F918Bd915FbCa63E6',
    decimal: 4,
    priceSourceId: 'celsius-degree-token'
  },
  {
    networkId: 1,
    symbol: 'AWX',
    address: '0xA51Fc71422a30FA7FFa605B360c3B283501b5bf6',
    decimal: 18,
    priceSourceId: 'auruscoin'
  },
  {
    networkId: 1,
    symbol: 'KOMPETE',
    address: '0x1E0b2992079B620AA13A7c2E7c88D2e1E18E46E9',
    decimal: 10,
    priceSourceId: 'kompete'
  },
  {
    networkId: 56,
    symbol: 'BABYDOGE',
    address: '0xc748673057861a797275CD8A068AbB95A902e8de',
    decimal: 9,
    priceSourceId: 'baby-doge-coin'
  },
  {
    networkId: 1,
    symbol: 'SAI',
    address: '0x89d24A6b4CcB1B6fAA2625fE562bDD9a23260359',
    decimal: 18,
    priceSourceId: 'sai'
  },
  {
    networkId: 1,
    symbol: 'RFR',
    address: '0xd0929d411954c47438dc1d871dd6081F5C5e149c',
    decimal: 4,
    priceSourceId: 'refereum'
  },
  {
    networkId: 1,
    symbol: 'REVV',
    address: '0x557B933a7C2c45672B610F8954A3deB39a51A8Ca',
    decimal: 18,
    priceSourceId: 'revv'
  },
  {
    networkId: 56,
    symbol: 'CEEK',
    address: '0xe0F94Ac5462997D2BC57287Ac3a3aE4C31345D66',
    decimal: 18,
    priceSourceId: 'ceek'
  },
  {
    networkId: 1,
    symbol: 'SHR',
    address: '0xd98F75b1A3261dab9eEd4956c93F33749027a964',
    decimal: 2,
    priceSourceId: 'sharering'
  },
  {
    networkId: 1,
    symbol: 'B2M',
    address: '0xd7c302fc3ac829C7E896a32c4Bd126f3e8Bd0a1f',
    decimal: 18,
    priceSourceId: 'bit2me'
  },
  {
    networkId: 1,
    symbol: 'LCX',
    address: '0x037A54AaB062628C9Bbae1FDB1583c195585fe41',
    decimal: 18,
    priceSourceId: 'lcx'
  },
  {
    networkId: 10,
    symbol: 'USDC',
    address: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 1,
    symbol: 'BTU',
    address: '0xb683D83a532e2Cb7DFa5275eED3698436371cc9f',
    decimal: 18,
    priceSourceId: 'btu-protocol'
  },
  {
    networkId: 1,
    symbol: 'BAL',
    address: '0xba100000625a3754423978a60c9317c58a424e3D',
    decimal: 18,
    priceSourceId: 'balancer'
  },
  {
    networkId: 1,
    symbol: 'SDT',
    address: '0x73968b9a57c6E53d41345FD57a6E6ae27d6CDB2F',
    decimal: 18,
    priceSourceId: 'stake-dao'
  },
  {
    networkId: 1,
    symbol: 'CEL',
    address: '0xaaAEBE6Fe48E54f431b0C390CfaF0b017d09D42d',
    decimal: 4,
    priceSourceId: 'celsius-degree-token'
  },
  {
    networkId: 137,
    symbol: 'MANA',
    address: '0xA1c57f48F0Deb89f569dFbE6E2B7f46D33606fD4',
    decimal: 18,
    priceSourceId: 'decentraland'
  },
  {
    networkId: 1,
    symbol: 'FWT',
    address: '0x20e7125677311Fca903A8897042b9983f22Ea295',
    decimal: 18,
    priceSourceId: 'freeway'
  },
  {
    networkId: 1,
    symbol: 'CDAI',
    address: '0x5d3a536E4D6DbD6114cc1Ead35777bAB948E3643',
    decimal: 8,
    priceSourceId: 'cdai'
  },
  {
    networkId: 1,
    symbol: 'VITE',
    address: '0xadd5E881984783dD432F80381Fb52F45B53f3e70',
    decimal: 18,
    priceSourceId: 'vite'
  },
  {
    networkId: 1,
    symbol: 'HOT',
    address: '0x6c6EE5e31d828De241282B9606C8e98Ea48526E2',
    decimal: 18,
    priceSourceId: 'holotoken'
  },
  {
    networkId: 56,
    symbol: 'FTM',
    address: '0xAD29AbB318791D579433D831ed122aFeAf29dcfe',
    decimal: 18,
    priceSourceId: 'fantom'
  },
  {
    networkId: 1,
    symbol: 'CBAT',
    address: '0x6C8c6b02E7b2BE14d4fA6022Dfd6d75921D90E4E',
    decimal: 8,
    priceSourceId: 'compound-basic-attention-token'
  },
  {
    networkId: 137,
    symbol: 'SX',
    address: '0x840195888Db4D6A99ED9F73FcD3B225Bb3cB1A79',
    decimal: 18,
    priceSourceId: 'sx-network'
  },
  {
    networkId: 56,
    symbol: 'FIBO',
    address: '0x5067c6e9E6c443372f2E62946273ABbF3Cc2f2B3',
    decimal: 9,
    priceSourceId: 'fibo-token'
  },
  {
    networkId: 1,
    symbol: 'FOX',
    address: '0xc770EEfAd204B5180dF6a14Ee197D99d808ee52d',
    decimal: 18,
    priceSourceId: 'shapeshift-fox-token'
  },
  {
    networkId: 56,
    symbol: 'ALPHA',
    address: '0xa1faa113cbE53436Df28FF0aEe54275c13B40975',
    decimal: 18,
    priceSourceId: 'alpha-finance'
  },
  {
    networkId: 42161,
    symbol: 'MULTI',
    address: '0x9Fb9a33956351cf4fa040f65A13b835A3C8764E3',
    decimal: 18,
    priceSourceId: 'multichain'
  },
  {
    networkId: 56,
    symbol: 'DEXE',
    address: '0x039cB485212f996A9DBb85A9a75d898F94d38dA6',
    decimal: 18,
    priceSourceId: 'dexe'
  },
  {
    networkId: 42161,
    symbol: 'LPT',
    address: '0x289ba1701C2F088cf0faf8B3705246331cB8A839',
    decimal: 18,
    priceSourceId: 'livepeer'
  },
  {
    networkId: 56,
    symbol: 'UNFI',
    address: '0x728C5baC3C3e370E372Fc4671f9ef6916b814d8B',
    decimal: 18,
    priceSourceId: 'unifi-protocol-dao'
  },
  {
    networkId: 1,
    symbol: 'NFT',
    address: '0x198d14F2Ad9CE69E76ea330B374DE4957C3F850a',
    decimal: 6,
    priceSourceId: 'apenft'
  },
  {
    networkId: 1,
    symbol: 'NOIA',
    address: '0xa8c8CfB141A3bB59FEA1E2ea6B79b5ECBCD7b6ca',
    decimal: 18,
    priceSourceId: 'noia-network'
  },
  {
    networkId: 1,
    symbol: 'IUSDC',
    address: '0xc8871267e07408b89aA5aEcc58AdCA5E574557F8',
    decimal: 6,
    priceSourceId: 'instadapp-usdc'
  },
  {
    networkId: 1,
    symbol: 'CTX',
    address: '0x321C2fE4446C7c963dc41Dd58879AF648838f98D',
    decimal: 18,
    priceSourceId: 'cryptex-finance'
  },
  {
    networkId: 1,
    symbol: 'HFT',
    address: '0xb3999F658C0391d94A37f7FF328F3feC942BcADC',
    decimal: 18,
    priceSourceId: 'hashflow'
  },
  {
    networkId: 43114,
    symbol: 'TIME',
    address: '0xb54f16fB19478766A268F172C9480f8da1a7c9C3',
    decimal: 9,
    priceSourceId: 'wonderland'
  },
  {
    networkId: 1,
    symbol: '$ADS',
    address: '0x3106a0a076BeDAE847652F42ef07FD58589E001f',
    decimal: 18,
    priceSourceId: 'alkimi'
  },
  {
    networkId: 10,
    symbol: 'BOND',
    address: '0x3e7eF8f50246f725885102E8238CBba33F276747',
    decimal: 18,
    priceSourceId: 'barnbridge'
  },
  {
    networkId: 1,
    symbol: 'MANA',
    address: '0x0F5D2fB29fb7d3CFeE444a200298f468908cC942',
    decimal: 18,
    priceSourceId: 'decentraland'
  },
  {
    networkId: 43114,
    symbol: 'RISE',
    address: '0xC17c30e98541188614dF99239cABD40280810cA3',
    decimal: 18,
    priceSourceId: 'everrise'
  },
  {
    networkId: 1,
    symbol: 'CIV',
    address: '0x37fE0f067FA808fFBDd12891C0858532CFE7361d',
    decimal: 18,
    priceSourceId: 'civilization'
  },
  {
    networkId: 1,
    symbol: 'BNT',
    address: '0x1F573D6Fb3F13d689FF844B4cE37794d79a7FF1C',
    decimal: 18,
    priceSourceId: 'bancor'
  },
  {
    networkId: 137,
    symbol: 'AXN',
    address: '0x839F1a22A59eAAf26c85958712aB32F80FEA23d9',
    decimal: 18,
    priceSourceId: 'axion'
  },
  {
    networkId: 1,
    symbol: 'FOAM',
    address: '0x4946Fcea7C692606e8908002e55A582af44AC121',
    decimal: 18,
    priceSourceId: 'foam-protocol'
  },
  {
    networkId: 1,
    symbol: 'ULT',
    address: '0x09617F6fD6cF8A71278ec86e23bBab29C04353a7',
    decimal: 18,
    priceSourceId: 'shardus'
  },
  {
    networkId: 1,
    symbol: 'DEXE',
    address: '0xde4EE8057785A7e8e800Db58F9784845A5C2Cbd6',
    decimal: 18,
    priceSourceId: 'dexe'
  },
  {
    networkId: 43114,
    symbol: 'BTC.B',
    address: '0x152b9d0FdC40C096757F570A51E494bd4b943E50',
    decimal: 8,
    priceSourceId: 'bitcoin-avalanche-bridged-btc-b'
  },
  {
    networkId: 1,
    symbol: 'BGB',
    address: '0x19de6b897Ed14A376Dda0Fe53a5420D2aC828a28',
    decimal: 18,
    priceSourceId: 'bitget-token'
  },
  {
    networkId: 1,
    symbol: 'TON',
    address: '0x2be5e8c109e2197D077D13A82dAead6a9b3433C5',
    decimal: 18,
    priceSourceId: 'tokamak-network'
  },
  {
    networkId: 137,
    symbol: 'DEUS',
    address: '0xDE5ed76E7c05eC5e4572CfC88d1ACEA165109E44',
    decimal: 18,
    priceSourceId: 'deus-finance-2'
  },
  {
    networkId: 1,
    symbol: 'XETA',
    address: '0x967Fb0D760ED3ce53AfE2f0A071674cccAe73550',
    decimal: 18,
    priceSourceId: 'xana'
  },
  {
    networkId: 1,
    symbol: 'IQ',
    address: '0x579CEa1889991f68aCc35Ff5c3dd0621fF29b0C9',
    decimal: 18,
    priceSourceId: 'everipedia'
  },
  {
    networkId: 42161,
    symbol: 'DPX',
    address: '0x6C2C06790b3E3E3c38e12Ee22F8183b37a13EE55',
    decimal: 18,
    priceSourceId: 'dopex'
  },
  {
    networkId: 1,
    symbol: 'AGIX',
    address: '0x5B7533812759B45C2B44C19e320ba2cD2681b542',
    decimal: 8,
    priceSourceId: 'singularitynet'
  },
  {
    networkId: 56,
    symbol: 'HI',
    address: '0x77087aB5Df23cFB52449A188e80e9096201c2097',
    decimal: 18,
    priceSourceId: 'hi-dollar'
  },
  {
    networkId: 43114,
    symbol: 'FRAX',
    address: '0xD24C2Ad096400B6FBcd2ad8B24E7acBc21A1da64',
    decimal: 18,
    priceSourceId: 'frax'
  },
  {
    networkId: 1,
    symbol: 'FER',
    address: '0x2f32b39023dA7d6A6486A85d12B346EB9C2A0D19',
    decimal: 18,
    priceSourceId: 'ferro'
  },
  {
    networkId: 1,
    symbol: 'TOKE',
    address: '0x2e9d63788249371f1DFC918a52f8d799F4a38C94',
    decimal: 18,
    priceSourceId: 'tokemak'
  },
  {
    networkId: 1,
    symbol: 'UMA',
    address: '0x04Fa0d235C4abf4BcF4787aF4CF447DE572eF828',
    decimal: 18,
    priceSourceId: 'uma'
  },
  {
    networkId: 1,
    symbol: 'MUSE',
    address: '0xB6Ca7399B4F9CA56FC27cBfF44F4d2e4Eef1fc81',
    decimal: 18,
    priceSourceId: 'muse-2'
  },
  {
    networkId: 56,
    symbol: 'TKP',
    address: '0x7849ed1447250d0B896f89b58f3075B127ca29B3',
    decimal: 18,
    priceSourceId: 'tokpie'
  },
  {
    networkId: 1,
    symbol: 'SAITAMA',
    address: '0xCE3f08e664693ca792caCE4af1364D5e220827B2',
    decimal: 9,
    priceSourceId: 'saitama-inu'
  },
  {
    networkId: 56,
    symbol: 'HERO',
    address: '0xD40bEDb44C081D2935eebA6eF5a3c8A31A1bBE13',
    decimal: 18,
    priceSourceId: 'metahero'
  },
  {
    networkId: 1,
    symbol: 'GODS',
    address: '0xccC8cb5229B0ac8069C51fd58367Fd1e622aFD97',
    decimal: 18,
    priceSourceId: 'gods-unchained'
  },
  {
    networkId: 1,
    symbol: 'NCT',
    address: '0x9E46A38F5DaaBe8683E10793b06749EEF7D733d1',
    decimal: 18,
    priceSourceId: 'polyswarm'
  },
  {
    networkId: 56,
    symbol: 'LAZIO',
    address: '0x77d547256A2cD95F32F67aE0313E450Ac200648d',
    decimal: 8,
    priceSourceId: 'lazio-fan-token'
  },
  {
    networkId: 1,
    symbol: 'MTD',
    address: '0x809E130E10e787139c54e1d12d3D1971b7A675Bf',
    decimal: 18,
    priceSourceId: 'minted'
  },
  {
    networkId: 1,
    symbol: 'JASMY',
    address: '0x7420B4b9a0110cdC71fB720908340C03F9Bc03EC',
    decimal: 18,
    priceSourceId: 'jasmycoin'
  },
  {
    networkId: 1,
    symbol: 'HOPR',
    address: '0xF5581dFeFD8Fb0e4aeC526bE659CFaB1f8c781dA',
    decimal: 18,
    priceSourceId: 'hopr'
  },
  {
    networkId: 137,
    symbol: 'PHNX',
    address: '0x6C997a37f5a1Dca62b58EEB01041f056942966B3',
    decimal: 18,
    priceSourceId: 'phenix-finance-2'
  },
  {
    networkId: 137,
    symbol: 'SWAP',
    address: '0x3809dcDd5dDe24B37AbE64A5a339784c3323c44F',
    decimal: 18,
    priceSourceId: 'trustswap'
  },
  {
    networkId: 56,
    symbol: 'LOV',
    address: '0x2e01A3Df69E387E769cC0429f697fD207c02e2f0',
    decimal: 8,
    priceSourceId: 'lovechain'
  },
  {
    networkId: 1,
    symbol: 'ECOX',
    address: '0xcccD1Ba9f7acD6117834E0D28F25645dECb1736a',
    decimal: 18,
    priceSourceId: 'ecox'
  },
  {
    networkId: 1,
    symbol: 'CUSDT',
    address: '0xf650C3d88D12dB855b8bf7D11Be6C55A4e07dCC9',
    decimal: 8,
    priceSourceId: 'compound-usdt'
  },
  {
    networkId: 1,
    symbol: 'USDN',
    address: '0x674C6Ad92Fd080e4004b2312b45f796a192D27a0',
    decimal: 18,
    priceSourceId: 'neutrino'
  },
  {
    networkId: 1,
    symbol: 'PNT',
    address: '0x89Ab32156e46F46D02ade3FEcbe5Fc4243B9AAeD',
    decimal: 18,
    priceSourceId: 'pnetwork'
  },
  {
    networkId: 1,
    symbol: 'METIS',
    address: '0x9E32b13ce7f2E80A01932B42553652E053D6ed8e',
    decimal: 18,
    priceSourceId: 'metis-token'
  },
  {
    networkId: 137,
    symbol: 'MULTI',
    address: '0x9Fb9a33956351cf4fa040f65A13b835A3C8764E3',
    decimal: 18,
    priceSourceId: 'multichain'
  },
  {
    networkId: 1,
    symbol: 'EDEN',
    address: '0x1559FA1b8F28238FD5D76D9f434ad86FD20D1559',
    decimal: 18,
    priceSourceId: 'eden'
  },
  {
    networkId: 1,
    symbol: 'SUKU',
    address: '0x0763fdCCF1aE541A5961815C0872A8c5Bc6DE4d7',
    decimal: 18,
    priceSourceId: 'suku'
  },
  {
    networkId: 56,
    symbol: 'CRTS',
    address: '0x678e840C640F619E17848045D23072844224dD37',
    decimal: 18,
    priceSourceId: 'cratos'
  },
  {
    networkId: 137,
    symbol: 'ATA',
    address: '0x0df0f72EE0e5c9B7ca761ECec42754992B2Da5BF',
    decimal: 18,
    priceSourceId: 'automata'
  },
  {
    networkId: 56,
    symbol: 'TWT',
    address: '0x4B0F1812e5Df2A09796481Ff14017e6005508003',
    decimal: 18,
    priceSourceId: 'trust-wallet-token'
  },
  {
    networkId: 1,
    symbol: 'IOTX',
    address: '0x6fB3e0A217407EFFf7Ca062D46c26E5d60a14d69',
    decimal: 18,
    priceSourceId: 'iotex'
  },
  {
    networkId: 56,
    symbol: 'FWC',
    address: '0x6D3a160B86eDcD46D8F9bBa25c2F88ccCADe19fc',
    decimal: 9,
    priceSourceId: 'qatar-2022'
  },
  {
    networkId: 1,
    symbol: 'OOKI',
    address: '0x0De05F6447ab4D22c8827449EE4bA2D5C288379B',
    decimal: 18,
    priceSourceId: 'ooki'
  },
  {
    networkId: 1,
    symbol: 'SDAO',
    address: '0x993864E43Caa7F7F12953AD6fEb1d1Ca635B875F',
    decimal: 18,
    priceSourceId: 'singularitydao'
  },
  {
    networkId: 56,
    symbol: 'MTRG',
    address: '0xBd2949F67DcdC549c6Ebe98696449Fa79D988A9F',
    decimal: 18,
    priceSourceId: 'meter'
  },
  {
    networkId: 1,
    symbol: 'MATIC',
    address: '0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0',
    decimal: 18,
    priceSourceId: 'matic-network'
  },
  {
    networkId: 137,
    symbol: 'ZCN',
    address: '0x8bB30E0e67b11b978a5040144c410e1ccDDcba30',
    decimal: 10,
    priceSourceId: '0chain'
  },
  {
    networkId: 56,
    symbol: 'SFP',
    address: '0xD41FDb03Ba84762dD66a0af1a6C8540FF1ba5dfb',
    decimal: 18,
    priceSourceId: 'safepal'
  },
  {
    networkId: 1,
    symbol: 'BEPRO',
    address: '0xCF3C8Be2e2C42331Da80EF210e9B1b307C03d36A',
    decimal: 18,
    priceSourceId: 'bepro-network'
  },
  {
    networkId: 1,
    symbol: 'LRC',
    address: '0xBBbbCA6A901c926F240b89EacB641d8Aec7AEafD',
    decimal: 18,
    priceSourceId: 'loopring'
  },
  {
    networkId: 1,
    symbol: 'TRU',
    address: '0x4C19596f5aAfF459fA38B0f7eD92F11AE6543784',
    decimal: 8,
    priceSourceId: 'truefi'
  },
  {
    networkId: 56,
    symbol: 'SOUL',
    address: '0x298Eff8af1ecEbbB2c034eaA3b9a5d0Cc56c59CD',
    decimal: 8,
    priceSourceId: 'phantasma'
  },
  {
    networkId: 1,
    symbol: 'CRPT',
    address: '0x08389495D7456E1951ddF7c3a1314A4bfb646d8B',
    decimal: 18,
    priceSourceId: 'crypterium'
  },
  {
    networkId: 1,
    symbol: 'AGLD',
    address: '0x32353A6C91143bfd6C7d363B546e62a9A2489A20',
    decimal: 18,
    priceSourceId: 'adventure-gold'
  },
  {
    networkId: 1,
    symbol: 'AUDIO',
    address: '0x18aAA7115705e8be94bfFEBDE57Af9BFc265B998',
    decimal: 18,
    priceSourceId: 'audius'
  },
  {
    networkId: 56,
    symbol: 'NEST',
    address: '0x98f8669F6481EbB341B522fCD3663f79A3d1A6A7',
    decimal: 18,
    priceSourceId: 'nest'
  },
  {
    networkId: 1,
    symbol: 'ROUTE',
    address: '0x16ECCfDbb4eE1A85A33f3A9B21175Cd7Ae753dB4',
    decimal: 18,
    priceSourceId: 'route'
  },
  {
    networkId: 137,
    symbol: 'MASK',
    address: '0x2B9E7ccDF0F4e5B24757c1E1a80e311E34Cb10c7',
    decimal: 18,
    priceSourceId: 'mask-network'
  },
  {
    networkId: 1,
    symbol: 'XSUSHI',
    address: '0x8798249c2E607446EfB7Ad49eC89dD1865Ff4272',
    decimal: 18,
    priceSourceId: 'xsushi'
  },
  {
    networkId: 1,
    symbol: 'HEZ',
    address: '0xEEF9f339514298C6A857EfCfC1A762aF84438dEE',
    decimal: 18,
    priceSourceId: 'hermez-network-token'
  },
  {
    networkId: 137,
    symbol: 'KLIMA',
    address: '0x4e78011Ce80ee02d2c3e649Fb657E45898257815',
    decimal: 9,
    priceSourceId: 'klima-dao'
  },
  {
    networkId: 56,
    symbol: 'EPS',
    address: '0xA7f552078dcC247C2684336020c03648500C6d9F',
    decimal: 18,
    priceSourceId: 'ellipsis'
  },
  {
    networkId: 1,
    symbol: 'COMP',
    address: '0xc00e94Cb662C3520282E6f5717214004A7f26888',
    decimal: 18,
    priceSourceId: 'compound-governance-token'
  },
  {
    networkId: 1,
    symbol: 'BTSE',
    address: '0x666d875C600AA06AC1cf15641361dEC3b00432Ef',
    decimal: 8,
    priceSourceId: 'btse-token'
  },
  {
    networkId: 1,
    symbol: 'DG',
    address: '0x4b520c812E8430659FC9f12f6d0c39026C83588D',
    decimal: 18,
    priceSourceId: 'decentral-games'
  },
  {
    networkId: 56,
    symbol: 'PINKSALE',
    address: '0x602bA546A7B06e0FC7f58fD27EB6996eCC824689',
    decimal: 18,
    priceSourceId: 'pinksale'
  },
  {
    networkId: 1,
    symbol: 'TITAN',
    address: '0x3A8cCCB969a61532d1E6005e2CE12C200caeCe87',
    decimal: 18,
    priceSourceId: 'titanswap'
  },
  {
    networkId: 56,
    symbol: 'COPI',
    address: '0xFeA292e5ea4510881bDB840E3CeC63aBd43f936f',
    decimal: 18,
    priceSourceId: 'cornucopias'
  },
  {
    networkId: 1,
    symbol: 'BTR',
    address: '0xd433138d12beB9929FF6fd583DC83663eea6Aaa5',
    decimal: 18,
    priceSourceId: 'bitrue-token'
  },
  {
    networkId: 1,
    symbol: 'CWEB',
    address: '0x505B5eDa5E25a67E1c24A2BF1a527Ed9eb88Bf04',
    decimal: 18,
    priceSourceId: 'coinweb'
  },
  {
    networkId: 1,
    symbol: 'LYXE',
    address: '0xA8b919680258d369114910511cc87595aec0be6D',
    decimal: 18,
    priceSourceId: 'lukso-token'
  },
  {
    networkId: 42161,
    symbol: 'GNO',
    address: '0xa0b862F60edEf4452F25B4160F177db44DeB6Cf1',
    decimal: 18,
    priceSourceId: 'gnosis'
  },
  {
    networkId: 1,
    symbol: 'PERP',
    address: '0xbC396689893D065F41bc2C6EcbeE5e0085233447',
    decimal: 18,
    priceSourceId: 'perpetual-protocol'
  },
  {
    networkId: 56,
    symbol: 'ZIL',
    address: '0xb86AbCb37C3A4B64f74f59301AFF131a1BEcC787',
    decimal: 12,
    priceSourceId: 'zilliqa'
  },
  {
    networkId: 56,
    symbol: 'PROS',
    address: '0xEd8c8Aa8299C10f067496BB66f8cC7Fb338A3405',
    decimal: 18,
    priceSourceId: 'prosper'
  },
  {
    networkId: 1,
    symbol: 'MOC',
    address: '0x865ec58b06bF6305B886793AA20A2da31D034E68',
    decimal: 18,
    priceSourceId: 'mossland'
  },
  {
    networkId: 56,
    symbol: 'QANX',
    address: '0xAAA7A10a8ee237ea61E8AC46C50A8Db8bCC1baaa',
    decimal: 18,
    priceSourceId: 'qanplatform'
  },
  {
    networkId: 137,
    symbol: 'MIMATIC',
    address: '0xa3Fa99A148fA48D14Ed51d610c367C61876997F1',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 1,
    symbol: 'SPANK',
    address: '0x42d6622deCe394b54999Fbd73D108123806f6a18',
    decimal: 18,
    priceSourceId: 'spankchain'
  },
  {
    networkId: 56,
    symbol: 'USDC',
    address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
    decimal: 18,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 56,
    symbol: 'DIA',
    address: '0x99956D38059cf7bEDA96Ec91Aa7BB2477E0901DD',
    decimal: 18,
    priceSourceId: 'dia-data'
  },
  {
    networkId: 1,
    symbol: 'MTL',
    address: '0xF433089366899D83a9f26A773D59ec7eCF30355e',
    decimal: 8,
    priceSourceId: 'metal'
  },
  {
    networkId: 137,
    symbol: 'TEL',
    address: '0xdF7837DE1F2Fa4631D716CF2502f8b230F1dcc32',
    decimal: 2,
    priceSourceId: 'telcoin'
  },
  {
    networkId: 137,
    symbol: 'AUTO',
    address: '0x7f426F6Dc648e50464a0392E60E1BB465a67E9cf',
    decimal: 18,
    priceSourceId: 'auto'
  },
  {
    networkId: 56,
    symbol: 'GAL',
    address: '0xe4Cc45Bb5DBDA06dB6183E8bf016569f40497Aa5',
    decimal: 18,
    priceSourceId: 'project-galaxy'
  },
  {
    networkId: 1,
    symbol: 'FLOKI',
    address: '0xcf0C122c6b73ff809C693DB761e7BaeBe62b6a2E',
    decimal: 9,
    priceSourceId: 'floki'
  },
  {
    networkId: 137,
    symbol: 'ANKR',
    address: '0x101A023270368c0D50BFfb62780F4aFd4ea79C35',
    decimal: 18,
    priceSourceId: 'ankr'
  },
  {
    networkId: 10,
    symbol: 'CTSI',
    address: '0xEc6adef5E1006bb305bB1975333e8fc4071295bf',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 1,
    symbol: 'EVER',
    address: '0x29d578CEc46B50Fa5C88a99C6A4B70184C062953',
    decimal: 9,
    priceSourceId: 'everscale'
  },
  {
    networkId: 1,
    symbol: 'GBYTE',
    address: '0x31F69dE127C8A0fF10819C0955490a4Ae46fcc2a',
    decimal: 18,
    priceSourceId: 'byteball'
  },
  {
    networkId: 137,
    symbol: 'NEST',
    address: '0x98f8669F6481EbB341B522fCD3663f79A3d1A6A7',
    decimal: 18,
    priceSourceId: 'nest'
  },
  {
    networkId: 43114,
    symbol: 'BOO',
    address: '0xbD83010eB60F12112908774998F65761cf9f6f9a',
    decimal: 18,
    priceSourceId: 'spookyswap'
  },
  {
    networkId: 137,
    symbol: 'MYST',
    address: '0x1379E8886A944d2D9d440b3d88DF536Aea08d9F3',
    decimal: 18,
    priceSourceId: 'mysterium'
  },
  {
    networkId: 1,
    symbol: 'ETH2X-FLI',
    address: '0xAa6E8127831c9DE45ae56bB1b0d4D4Da6e5665BD',
    decimal: 18,
    priceSourceId: 'eth-2x-flexible-leverage-index'
  },
  {
    networkId: 1,
    symbol: 'CHZ',
    address: '0x3506424F91fD33084466F402d5D97f05F8e3b4AF',
    decimal: 18,
    priceSourceId: 'chiliz'
  },
  {
    networkId: 56,
    symbol: 'QMALL',
    address: '0x07e551E31A793E20dc18494ff6b03095A8F8Ee36',
    decimal: 18,
    priceSourceId: 'qmall'
  },
  {
    networkId: 100,
    symbol: 'PNK',
    address: '0x37b60f4E9A31A64cCc0024dce7D0fD07eAA0F7B3',
    decimal: 18,
    priceSourceId: 'kleros'
  },
  {
    networkId: 56,
    symbol: 'VLX',
    address: '0xE9C803F48dFFE50180Bd5B01dC04DA939E3445Fc',
    decimal: 18,
    priceSourceId: 'velas'
  },
  {
    networkId: 1,
    symbol: 'DFI',
    address: '0x8Fc8f8269ebca376D046Ce292dC7eaC40c8D358A',
    decimal: 8,
    priceSourceId: 'defichain'
  },
  {
    networkId: 137,
    symbol: 'BWO',
    address: '0xC1543024DC71247888a7e139c644F44E75E96d38',
    decimal: 18,
    priceSourceId: 'battle-world'
  },
  {
    networkId: 137,
    symbol: 'POP',
    address: '0xC5B57e9a1E7914FDA753A88f24E5703e617Ee50c',
    decimal: 18,
    priceSourceId: 'popcorn'
  },
  {
    networkId: 137,
    symbol: 'WRX',
    address: '0x72d6066F486bd0052eefB9114B66ae40e0A6031a',
    decimal: 8,
    priceSourceId: 'wazirx'
  },
  {
    networkId: 1,
    symbol: 'HOGE',
    address: '0xfAd45E47083e4607302aa43c65fB3106F1cd7607',
    decimal: 9,
    priceSourceId: 'hoge-finance'
  },
  {
    networkId: 1,
    symbol: 'AERGO',
    address: '0x91Af0fBB28ABA7E31403Cb457106Ce79397FD4E6',
    decimal: 18,
    priceSourceId: 'aergo'
  },
  {
    networkId: 56,
    symbol: 'MONSTA',
    address: '0x8A5d7FCD4c90421d21d30fCC4435948aC3618B2f',
    decimal: 18,
    priceSourceId: 'cake-monster'
  },
  {
    networkId: 1,
    symbol: 'FARM',
    address: '0xa0246c9032bC3A600820415aE600c6388619A14D',
    decimal: 18,
    priceSourceId: 'harvest-finance'
  },
  {
    networkId: 1,
    symbol: 'SWEAT',
    address: '0xB4b9DC1C77bdbb135eA907fd5a08094d98883A35',
    decimal: 18,
    priceSourceId: 'sweatcoin'
  },
  {
    networkId: 137,
    symbol: 'RISE',
    address: '0xC17c30e98541188614dF99239cABD40280810cA3',
    decimal: 18,
    priceSourceId: 'everrise'
  },
  {
    networkId: 1,
    symbol: 'CVC',
    address: '0x41e5560054824eA6B0732E656E3Ad64E20e94E45',
    decimal: 8,
    priceSourceId: 'civic'
  },
  {
    networkId: 137,
    symbol: 'IQ',
    address: '0xB9638272aD6998708de56BBC0A290a1dE534a578',
    decimal: 18,
    priceSourceId: 'everipedia'
  },
  {
    networkId: 1,
    symbol: 'UNFI',
    address: '0x441761326490cACF7aF299725B6292597EE822c2',
    decimal: 18,
    priceSourceId: 'unifi-protocol-dao'
  },
  {
    networkId: 137,
    symbol: 'ADS',
    address: '0x598e49f01bEfeB1753737934a5b11fea9119C796',
    decimal: 11,
    priceSourceId: 'adshares'
  },
  {
    networkId: 1,
    symbol: 'DEXT',
    address: '0xfB7B4564402E5500dB5bB6d63Ae671302777C75a',
    decimal: 18,
    priceSourceId: 'dextools'
  },
  {
    networkId: 56,
    symbol: 'BSCPAD',
    address: '0x5A3010d4d8D3B5fB49f8B6E57FB9E48063f16700',
    decimal: 18,
    priceSourceId: 'bscpad'
  },
  {
    networkId: 1,
    symbol: 'NPXS',
    address: '0xA15C7Ebe1f07CaF6bFF097D8a589fb8AC49Ae5B3',
    decimal: 18,
    priceSourceId: 'pundi-x'
  },
  {
    networkId: 1,
    symbol: 'EURS',
    address: '0xdB25f211AB05b1c97D595516F45794528a807ad8',
    decimal: 2,
    priceSourceId: 'stasis-eurs'
  },
  {
    networkId: 43114,
    symbol: 'AMPL',
    address: '0x027dbcA046ca156De9622cD1e2D907d375e53aa7',
    decimal: 9,
    priceSourceId: 'ampleforth'
  },
  {
    networkId: 1,
    symbol: 'LEASH',
    address: '0x27C70Cd1946795B66be9d954418546998b546634',
    decimal: 18,
    priceSourceId: 'leash'
  },
  {
    networkId: 56,
    symbol: 'JADE',
    address: '0x7ad7242A99F21aa543F9650A56D141C57e4F6081',
    decimal: 9,
    priceSourceId: 'jade-protocol'
  },
  {
    networkId: 56,
    symbol: 'TON',
    address: '0x76A797A59Ba2C17726896976B7B3747BfD1d220f',
    decimal: 9,
    priceSourceId: 'the-open-network'
  },
  {
    networkId: 1,
    symbol: 'WCFG',
    address: '0xc221b7E65FfC80DE234bbB6667aBDd46593D34F0',
    decimal: 18,
    priceSourceId: 'wrapped-centrifuge'
  },
  {
    networkId: 1,
    symbol: 'MEDIA',
    address: '0xdb726152680eCe3c9291f1016f1d36f3995f6941',
    decimal: 6,
    priceSourceId: 'media-network'
  },
  {
    networkId: 1,
    symbol: 'PLU',
    address: '0xD8912C10681D8B21Fd3742244f44658dBA12264E',
    decimal: 18,
    priceSourceId: 'pluton'
  },
  {
    networkId: 56,
    symbol: 'BTCST',
    address: '0x78650B139471520656b9E7aA7A5e9276814a38e9',
    decimal: 17,
    priceSourceId: 'btc-standard-hashrate-token'
  },
  {
    networkId: 56,
    symbol: 'FUSE',
    address: '0x5857c96DaE9cF8511B08Cb07f85753C472D36Ea3',
    decimal: 18,
    priceSourceId: 'fuse-network-token'
  },
  {
    networkId: 1,
    symbol: 'RARI',
    address: '0xFca59Cd816aB1eaD66534D82bc21E7515cE441CF',
    decimal: 18,
    priceSourceId: 'rarible'
  },
  {
    networkId: 56,
    symbol: 'DEP',
    address: '0xcaF5191fc480F43e4DF80106c7695ECA56E48B18',
    decimal: 18,
    priceSourceId: 'deapcoin'
  },
  {
    networkId: 56,
    symbol: 'HEC',
    address: '0x638EEBe886B0e9e7C6929E69490064a6C94d204d',
    decimal: 9,
    priceSourceId: 'hector-dao'
  },
  {
    networkId: 137,
    symbol: 'CRV',
    address: '0x172370d5Cd63279eFa6d502DAB29171933a610AF',
    decimal: 18,
    priceSourceId: 'curve-dao-token'
  },
  {
    networkId: 56,
    symbol: 'DOGEDASH',
    address: '0x7AE5709c585cCFB3e61fF312EC632C21A5F03F70',
    decimal: 18,
    priceSourceId: 'doge-dash'
  },
  {
    networkId: 1,
    symbol: 'DAWN',
    address: '0x580c8520dEDA0a441522AEAe0f9F7A5f29629aFa',
    decimal: 18,
    priceSourceId: 'dawn-protocol'
  },
  {
    networkId: 56,
    symbol: 'AAVE',
    address: '0xfb6115445Bff7b52FeB98650C87f44907E58f802',
    decimal: 18,
    priceSourceId: 'aave'
  },
  {
    networkId: 56,
    symbol: 'MBOX',
    address: '0x3203c9E46cA618C8C1cE5dC67e7e9D75f5da2377',
    decimal: 18,
    priceSourceId: 'mobox'
  },
  {
    networkId: 137,
    symbol: 'XCAD',
    address: '0xA55870278d6389ec5B524553D03C04F5677c061E',
    decimal: 18,
    priceSourceId: 'xcad-network'
  },
  {
    networkId: 10,
    symbol: 'SNX',
    address: '0x8700dAec35aF8Ff88c16BdF0418774CB3D7599B4',
    decimal: 18,
    priceSourceId: 'havven'
  },
  {
    networkId: 1,
    symbol: 'APE',
    address: '0x4d224452801ACEd8B2F0aebE155379bb5D594381',
    decimal: 18,
    priceSourceId: 'apecoin'
  },
  {
    networkId: 1,
    symbol: 'LUFFY',
    address: '0x7121D00b4fA18F13Da6c2e30d19C04844E6AfDC8',
    decimal: 9,
    priceSourceId: 'luffy-inu'
  },
  {
    networkId: 100,
    symbol: 'UNCX',
    address: '0x0116e28B43A358162B96f70B4De14C98A4465f25',
    decimal: 18,
    priceSourceId: 'unicrypt-2'
  },
  {
    networkId: 137,
    symbol: 'OM',
    address: '0xC3Ec80343D2bae2F8E680FDADDe7C17E71E114ea',
    decimal: 18,
    priceSourceId: 'mantra-dao'
  },
  {
    networkId: 56,
    symbol: 'HAY',
    address: '0x0782b6d8c4551B9760e74c0545a9bCD90bdc41E5',
    decimal: 18,
    priceSourceId: 'helio-protocol-hay'
  },
  {
    networkId: 56,
    symbol: 'ATOM',
    address: '0x0Eb3a705fc54725037CC9e008bDede697f62F335',
    decimal: 18,
    priceSourceId: 'cosmos'
  },
  {
    networkId: 1,
    symbol: 'APM',
    address: '0xC8C424B91D8ce0137bAB4B832B7F7D154156BA6c',
    decimal: 18,
    priceSourceId: 'apm-coin'
  },
  {
    networkId: 56,
    symbol: 'CHR',
    address: '0xf9CeC8d50f6c8ad3Fb6dcCEC577e05aA32B224FE',
    decimal: 6,
    priceSourceId: 'chromaway'
  },
  {
    networkId: 1,
    symbol: 'ZMT',
    address: '0xaa602dE53347579f86b996D2Add74bb6F79462b2',
    decimal: 18,
    priceSourceId: 'zipmex-token'
  },
  {
    networkId: 56,
    symbol: 'PSP',
    address: '0xcAfE001067cDEF266AfB7Eb5A286dCFD277f3dE5',
    decimal: 18,
    priceSourceId: 'paraswap'
  },
  {
    networkId: 1,
    symbol: 'EVMOS',
    address: '0x93581991f68DBaE1eA105233b67f7FA0D6BDeE7b',
    decimal: 18,
    priceSourceId: 'evmos'
  },
  {
    networkId: 56,
    symbol: 'DF',
    address: '0x4A9A2b2b04549C3927dd2c9668A5eF3fCA473623',
    decimal: 18,
    priceSourceId: 'dforce-token'
  },
  {
    networkId: 56,
    symbol: 'FLOKI',
    address: '0xfb5B838b6cfEEdC2873aB27866079AC55363D37E',
    decimal: 9,
    priceSourceId: 'floki'
  },
  {
    networkId: 42161,
    symbol: 'MIMATIC',
    address: '0x3F56e0c36d275367b8C502090EDF38289b3dEa0d',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 1,
    symbol: 'WNXM',
    address: '0x0d438F3b5175Bebc262bF23753C1E53d03432bDE',
    decimal: 18,
    priceSourceId: 'wrapped-nxm'
  },
  {
    networkId: 56,
    symbol: 'CTSI',
    address: '0x8dA443F84fEA710266C8eB6bC34B71702d033EF2',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 1,
    symbol: 'RISE',
    address: '0xC17c30e98541188614dF99239cABD40280810cA3',
    decimal: 18,
    priceSourceId: 'everrise'
  },
  {
    networkId: 56,
    symbol: 'MATH',
    address: '0xF218184Af829Cf2b0019F8E6F0b2423498a36983',
    decimal: 18,
    priceSourceId: 'math'
  },
  {
    networkId: 1,
    symbol: 'CWBTC',
    address: '0xccF4429DB6322D5C611ee964527D42E5d685DD6a',
    decimal: 8,
    priceSourceId: 'compound-wrapped-btc'
  },
  {
    networkId: 1,
    symbol: 'CUSDC',
    address: '0x39AA39c021dfbaE8faC545936693aC917d5E7563',
    decimal: 8,
    priceSourceId: 'compound-usd-coin'
  },
  {
    networkId: 1,
    symbol: 'ROOT',
    address: '0xCb5f72d37685C3D5aD0bB5F982443BC8FcdF570E',
    decimal: 18,
    priceSourceId: 'rootkit'
  },
  {
    networkId: 56,
    symbol: 'MMPRO',
    address: '0x6067490d05F3cF2fdFFC0e353b1f5Fd6E5CCDF70',
    decimal: 18,
    priceSourceId: 'market-making-pro'
  },
  {
    networkId: 1,
    symbol: 'SRM',
    address: '0x476c5E26a75bd202a9683ffD34359C0CC15be0fF',
    decimal: 6,
    priceSourceId: 'serum'
  },
  {
    networkId: 1,
    symbol: 'OGN',
    address: '0x8207c1FfC5B6804F6024322CcF34F29c3541Ae26',
    decimal: 18,
    priceSourceId: 'origin-protocol'
  },
  {
    networkId: 100,
    symbol: 'WBTC',
    address: '0x8e5bBbb09Ed1ebdE8674Cda39A0c169401db4252',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 137,
    symbol: 'SURE',
    address: '0xF88332547c680F755481Bf489D890426248BB275',
    decimal: 18,
    priceSourceId: 'insure'
  },
  {
    networkId: 1,
    symbol: 'ADP',
    address: '0xc314b0E758D5FF74f63e307A86EbfE183C95767b',
    decimal: 18,
    priceSourceId: 'adappter-token'
  },
  {
    networkId: 56,
    symbol: 'ALPACA',
    address: '0x8F0528cE5eF7B51152A59745bEfDD91D97091d2F',
    decimal: 18,
    priceSourceId: 'alpaca-finance'
  },
  {
    networkId: 1,
    symbol: 'MLN',
    address: '0xec67005c4E498Ec7f55E092bd1d35cbC47C91892',
    decimal: 18,
    priceSourceId: 'melon'
  },
  {
    networkId: 1,
    symbol: 'XAUT',
    address: '0x68749665FF8D2d112Fa859AA293F07A622782F38',
    decimal: 6,
    priceSourceId: 'tether-gold'
  },
  {
    networkId: 1,
    symbol: 'SNT',
    address: '0x744d70FDBE2Ba4CF95131626614a1763DF805B9E',
    decimal: 18,
    priceSourceId: 'status'
  },
  {
    networkId: 56,
    symbol: 'TRIAS',
    address: '0xa4838122c683f732289805FC3C207Febd55BabDD',
    decimal: 18,
    priceSourceId: 'trias-token'
  },
  {
    networkId: 1,
    symbol: 'OKB',
    address: '0x75231F58b43240C9718Dd58B4967c5114342a86c',
    decimal: 18,
    priceSourceId: 'okb'
  },
  {
    networkId: 1,
    symbol: 'COW',
    address: '0xDEf1CA1fb7FBcDC777520aa7f396b4E015F497aB',
    decimal: 18,
    priceSourceId: 'cow-protocol'
  },
  {
    networkId: 1,
    symbol: 'ALPHA',
    address: '0xa1faa113cbE53436Df28FF0aEe54275c13B40975',
    decimal: 18,
    priceSourceId: 'alpha-finance'
  },
  {
    networkId: 43114,
    symbol: 'BIFI',
    address: '0xd6070ae98b8069de6B494332d1A1a81B6179D960',
    decimal: 18,
    priceSourceId: 'beefy-finance'
  },
  {
    networkId: 1,
    symbol: 'ZZ',
    address: '0xC91a71A1fFA3d8B22ba615BA1B9c01b2BBBf55ad',
    decimal: 18,
    priceSourceId: 'zigzag-2'
  },
  {
    networkId: 1,
    symbol: 'AMP',
    address: '0xfF20817765cB7f73d4bde2e66e067E58D11095C2',
    decimal: 18,
    priceSourceId: 'amp-token'
  },
  {
    networkId: 1,
    symbol: 'LEND',
    address: '0x80fB784B7eD66730e8b1DBd9820aFD29931aab03',
    decimal: 18,
    priceSourceId: 'ethlend'
  },
  {
    networkId: 56,
    symbol: 'ALPINE',
    address: '0x287880Ea252b52b63Cc5f40a2d3E5A44aa665a76',
    decimal: 8,
    priceSourceId: 'alpine-f1-team-fan-token'
  },
  {
    networkId: 100,
    symbol: 'BADGER',
    address: '0xdfc20AE04ED70bd9c7D720F449eEDAe19F659D65',
    decimal: 18,
    priceSourceId: 'badger-dao'
  },
  {
    networkId: 56,
    symbol: 'PHB',
    address: '0x0409633A72D846fc5BBe2f98D88564D35987904D',
    decimal: 18,
    priceSourceId: 'phoenix-global'
  },
  {
    networkId: 56,
    symbol: 'OPUL',
    address: '0x686318000d982bc8dCC1cdCF8fFd22322F0960Ed',
    decimal: 18,
    priceSourceId: 'opulous'
  },
  {
    networkId: 1,
    symbol: 'EFI',
    address: '0x656C00e1BcD96f256F224AD9112FF426Ef053733',
    decimal: 18,
    priceSourceId: 'efinity'
  },
  {
    networkId: 1,
    symbol: 'DAI',
    address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 1,
    symbol: 'CTSI',
    address: '0x491604c0FDF08347Dd1fa4Ee062a822A5DD06B5D',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 42161,
    symbol: 'STG',
    address: '0x6694340fc020c5E6B96567843da2df01b2CE1eb6',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 1,
    symbol: 'ABT',
    address: '0xB98d4C97425d9908E66E53A6fDf673ACcA0BE986',
    decimal: 18,
    priceSourceId: 'arcblock'
  },
  {
    networkId: 1,
    symbol: 'COT',
    address: '0x5CAc718A3AE330d361e39244BF9e67AB17514CE8',
    decimal: 18,
    priceSourceId: 'cosplay-token-2'
  },
  {
    networkId: 1,
    symbol: 'EUL',
    address: '0xd9Fcd98c322942075A5C3860693e9f4f03AAE07b',
    decimal: 18,
    priceSourceId: 'euler'
  },
  {
    networkId: 56,
    symbol: 'RFOX',
    address: '0x0a3A21356793B49154Fd3BbE91CBc2A16c0457f5',
    decimal: 18,
    priceSourceId: 'redfox-labs-2'
  },
  {
    networkId: 1,
    symbol: 'STRK',
    address: '0x74232704659ef37c08995e386A2E26cc27a8d7B1',
    decimal: 18,
    priceSourceId: 'strike'
  },
  {
    networkId: 43114,
    symbol: 'SUSHI',
    address: '0x37B608519F91f70F2EeB0e5Ed9AF4061722e4F76',
    decimal: 18,
    priceSourceId: 'sushi'
  },
  {
    networkId: 56,
    symbol: 'DAO',
    address: '0x4d2d32d8652058Bf98c772953E1Df5c5c85D9F45',
    decimal: 18,
    priceSourceId: 'dao-maker'
  },
  {
    networkId: 1,
    symbol: 'LOOT',
    address: '0x721A1B990699eE9D90b6327FaaD0A3E840aE8335',
    decimal: 18,
    priceSourceId: 'loot'
  },
  {
    networkId: 1,
    symbol: 'MNTL',
    address: '0x2C4F1DF9c7DE0C59778936C9b145fF56813F3295',
    decimal: 6,
    priceSourceId: 'assetmantle'
  },
  {
    networkId: 1,
    symbol: 'TRIBE',
    address: '0xc7283b66Eb1EB5FB86327f08e1B5816b0720212B',
    decimal: 18,
    priceSourceId: 'tribe-2'
  },
  {
    networkId: 43114,
    symbol: 'LINK',
    address: '0x5947BB275c521040051D82396192181b413227A3',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 137,
    symbol: 'RNDR',
    address: '0x61299774020dA444Af134c82fa83E3810b309991',
    decimal: 18,
    priceSourceId: 'render-token'
  },
  {
    networkId: 137,
    symbol: 'COVAL',
    address: '0x4597c8A59Ab28B36840B82B3A674994A279593D0',
    decimal: 8,
    priceSourceId: 'circuits-of-value'
  },
  {
    networkId: 56,
    symbol: 'BETA',
    address: '0xBe1a001FE942f96Eea22bA08783140B9Dcc09D28',
    decimal: 18,
    priceSourceId: 'beta-finance'
  },
  {
    networkId: 56,
    symbol: 'BUSD',
    address: '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56',
    decimal: 18,
    priceSourceId: 'binance-usd'
  },
  {
    networkId: 1,
    symbol: 'MLT',
    address: '0x9506d37f70eB4C3d79C398d326C871aBBf10521d',
    decimal: 18,
    priceSourceId: 'media-licensing-token'
  },
  {
    networkId: 1,
    symbol: 'OPUL',
    address: '0x80D55c03180349Fff4a229102F62328220A96444',
    decimal: 18,
    priceSourceId: 'opulous'
  },
  {
    networkId: 137,
    symbol: 'GHST',
    address: '0x385Eeac5cB85A38A9a07A70c73e0a3271CfB54A7',
    decimal: 18,
    priceSourceId: 'aavegotchi'
  },
  {
    networkId: 42161,
    symbol: 'PHONON',
    address: '0x39A49bc5017Fc668299Cd32e734C9269aCc35295',
    decimal: 18,
    priceSourceId: 'phonon-dao'
  },
  {
    networkId: 56,
    symbol: 'LTO',
    address: '0x857B222Fc79e1cBBf8Ca5f78CB133d1b7CF34BBd',
    decimal: 18,
    priceSourceId: 'lto-network'
  },
  {
    networkId: 1,
    symbol: 'USDK',
    address: '0x1c48f86ae57291F7686349F12601910BD8D470bb',
    decimal: 18,
    priceSourceId: 'usdk'
  },
  {
    networkId: 42161,
    symbol: 'DAI',
    address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
    decimal: 18,
    priceSourceId: 'dai'
  },
  {
    networkId: 56,
    symbol: 'SPS',
    address: '0x1633b7157e7638C4d6593436111Bf125Ee74703F',
    decimal: 18,
    priceSourceId: 'splinterlands'
  },
  {
    networkId: 1,
    symbol: 'CULT',
    address: '0xf0f9D895aCa5c8678f706FB8216fa22957685A13',
    decimal: 18,
    priceSourceId: 'cult-dao'
  },
  {
    networkId: 1,
    symbol: 'MFT',
    address: '0xDF2C7238198Ad8B389666574f2d8bc411A4b7428',
    decimal: 18,
    priceSourceId: 'mainframe'
  },
  {
    networkId: 42161,
    symbol: 'CAP',
    address: '0x031d35296154279DC1984dCD93E392b1f946737b',
    decimal: 18,
    priceSourceId: 'cap'
  },
  {
    networkId: 1,
    symbol: 'INJ',
    address: '0xe28b3B32B6c345A34Ff64674606124Dd5Aceca30',
    decimal: 18,
    priceSourceId: 'injective-protocol'
  },
  {
    networkId: 1,
    symbol: 'HAI',
    address: '0x05Fb86775Fd5c16290f1E838F5caaa7342bD9a63',
    decimal: 8,
    priceSourceId: 'hackenai'
  },
  {
    networkId: 1,
    symbol: 'PROM',
    address: '0xfc82bb4ba86045Af6F327323a46E80412b91b27d',
    decimal: 18,
    priceSourceId: 'prometeus'
  },
  {
    networkId: 56,
    symbol: 'SAFEMOON',
    address: '0x8076C74C5e3F5852037F31Ff0093Eeb8c8ADd8D3',
    decimal: 9,
    priceSourceId: 'safemoon'
  },
  {
    networkId: 56,
    symbol: 'GBYTE',
    address: '0xeb34De0C4B2955CE0ff1526CDf735c9E6d249D09',
    decimal: 18,
    priceSourceId: 'byteball'
  },
  {
    networkId: 56,
    symbol: 'PTS',
    address: '0xFA53a4778431712af31a11621eDee4D0926dF1aC',
    decimal: 18,
    priceSourceId: 'petals'
  },
  {
    networkId: 42161,
    symbol: 'TUSD',
    address: '0x4D15a3A2286D883AF0AA1B3f21367843FAc63E07',
    decimal: 18,
    priceSourceId: 'true-usd'
  },
  {
    networkId: 137,
    symbol: 'USDC',
    address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    decimal: 6,
    priceSourceId: 'usd-coin'
  },
  {
    networkId: 1,
    symbol: 'VLX',
    address: '0x8C543AED163909142695f2d2aCd0D55791a9Edb9',
    decimal: 18,
    priceSourceId: 'velas'
  },
  {
    networkId: 137,
    symbol: 'GBYTE',
    address: '0xAB5F7a0e20b0d056Aed4Aa4528C78da45BE7308b',
    decimal: 18,
    priceSourceId: 'byteball'
  },
  {
    networkId: 137,
    symbol: 'REQ',
    address: '0xB25e20De2F2eBb4CfFD4D16a55C7B395e8a94762',
    decimal: 18,
    priceSourceId: 'request-network'
  },
  {
    networkId: 1,
    symbol: 'WOOP',
    address: '0xaAD483F97f13C6A20B9D05d07c397CE85c42C393',
    decimal: 18,
    priceSourceId: 'woonkly-power'
  },
  {
    networkId: 1,
    symbol: 'PDEX',
    address: '0xF59ae934f6fe444afC309586cC60a84a0F89Aaea',
    decimal: 18,
    priceSourceId: 'polkadex'
  },
  {
    networkId: 100,
    symbol: 'MIMATIC',
    address: '0x3F56e0c36d275367b8C502090EDF38289b3dEa0d',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 1,
    symbol: 'DENT',
    address: '0x3597bfD533a99c9aa083587B074434E61Eb0A258',
    decimal: 8,
    priceSourceId: 'dent'
  },
  {
    networkId: 56,
    symbol: 'RACA',
    address: '0x12BB890508c125661E03b09EC06E404bc9289040',
    decimal: 18,
    priceSourceId: 'radio-caca'
  },
  {
    networkId: 1,
    symbol: 'MCRT',
    address: '0xde16Ce60804a881e9F8c4eBB3824646EDecd478D',
    decimal: 9,
    priceSourceId: 'magiccraft'
  },
  {
    networkId: 43114,
    symbol: 'FXS',
    address: '0x214DB107654fF987AD859F34125307783fC8e387',
    decimal: 18,
    priceSourceId: 'frax-share'
  },
  {
    networkId: 42161,
    symbol: 'SUSD',
    address: '0xA970AF1a584579B618be4d69aD6F73459D112F95',
    decimal: 18,
    priceSourceId: 'nusd'
  },
  {
    networkId: 1,
    symbol: 'UPP',
    address: '0xC86D054809623432210c107af2e3F619DcFbf652',
    decimal: 18,
    priceSourceId: 'sentinel-protocol'
  },
  {
    networkId: 1,
    symbol: 'MAP',
    address: '0x9E976F211daea0D652912AB99b0Dc21a7fD728e4',
    decimal: 18,
    priceSourceId: 'marcopolo'
  },
  {
    networkId: 56,
    symbol: 'KUNCI',
    address: '0x6cf271270662be1C4fc1b7BB7D7D7Fc60Cc19125',
    decimal: 6,
    priceSourceId: 'kunci-coin'
  },
  {
    networkId: 1,
    symbol: 'TVK',
    address: '0xd084B83C305daFD76AE3E1b4E1F1fe2eCcCb3988',
    decimal: 18,
    priceSourceId: 'the-virtua-kolect'
  },
  {
    networkId: 1,
    symbol: 'UBT',
    address: '0x8400D94A5cb0fa0D041a3788e395285d61c9ee5e',
    decimal: 8,
    priceSourceId: 'unibright'
  },
  {
    networkId: 137,
    symbol: 'EROWAN',
    address: '0xa7051C5a22d963b81D71C2BA64D46a877fBc1821',
    decimal: 18,
    priceSourceId: 'sifchain'
  },
  {
    networkId: 1,
    symbol: 'AIOZ',
    address: '0x626E8036dEB333b408Be468F951bdB42433cBF18',
    decimal: 18,
    priceSourceId: 'aioz-network'
  },
  {
    networkId: 137,
    symbol: 'AAVE',
    address: '0xD6DF932A45C0f255f85145f286eA0b292B21C90B',
    decimal: 18,
    priceSourceId: 'aave'
  },
  {
    networkId: 56,
    symbol: 'MATIC',
    address: '0xCC42724C6683B7E57334c4E856f4c9965ED682bD',
    decimal: 18,
    priceSourceId: 'matic-network'
  },
  {
    networkId: 1,
    symbol: 'DIA',
    address: '0x84cA8bc7997272c7CfB4D0Cd3D55cd942B3c9419',
    decimal: 18,
    priceSourceId: 'dia-data'
  },
  {
    networkId: 56,
    symbol: 'QUACK',
    address: '0xD74b782E05AA25c50e7330Af541d46E18f36661C',
    decimal: 9,
    priceSourceId: 'richquack'
  },
  {
    networkId: 1,
    symbol: 'DPI',
    address: '0x1494CA1F11D487c2bBe4543E90080AeBa4BA3C2b',
    decimal: 18,
    priceSourceId: 'defipulse-index'
  },
  {
    networkId: 1,
    symbol: 'MITH',
    address: '0x3893b9422Cd5D70a81eDeFfe3d5A1c6A978310BB',
    decimal: 18,
    priceSourceId: 'mithril'
  },
  {
    networkId: 1,
    symbol: 'EUROC',
    address: '0x1aBaEA1f7C830bD89Acc67eC4af516284b1bC33c',
    decimal: 6,
    priceSourceId: 'euro-coin'
  },
  {
    networkId: 43114,
    symbol: 'CTSI',
    address: '0x6b289CCeAA8639e3831095D75A3e43520faBf552',
    decimal: 18,
    priceSourceId: 'cartesi'
  },
  {
    networkId: 1,
    symbol: 'CAP',
    address: '0x43044f861ec040DB59A7e324c40507adDb673142',
    decimal: 18,
    priceSourceId: 'cap'
  },
  {
    networkId: 42161,
    symbol: 'LDO',
    address: '0x13Ad51ed4F1B7e9Dc168d8a00cB3f4dDD85EfA60',
    decimal: 18,
    priceSourceId: 'lido-dao'
  },
  {
    networkId: 56,
    symbol: 'TOR',
    address: '0x1d6Cbdc6b29C6afBae65444a1f65bA9252b8CA83',
    decimal: 18,
    priceSourceId: 'tor'
  },
  {
    networkId: 1,
    symbol: 'BZRX',
    address: '0x56d811088235F11C8920698a204A5010a788f4b3',
    decimal: 18,
    priceSourceId: 'bzx-protocol'
  },
  {
    networkId: 137,
    symbol: 'SAND',
    address: '0xBbba073C31bF03b8ACf7c28EF0738DeCF3695683',
    decimal: 18,
    priceSourceId: 'the-sandbox'
  },
  {
    networkId: 1,
    symbol: 'KP3R',
    address: '0x1cEB5cB57C4D4E2b2433641b95Dd330A33185A44',
    decimal: 18,
    priceSourceId: 'keep3rv1'
  },
  {
    networkId: 100,
    symbol: 'FOX',
    address: '0x21a42669643f45Bc0e086b8Fc2ed70c23D67509d',
    decimal: 18,
    priceSourceId: 'shapeshift-fox-token'
  },
  {
    networkId: 1,
    symbol: 'COCOS',
    address: '0xc4c7Ea4FAB34BD9fb9a5e1B1a98Df76E26E6407c',
    decimal: 18,
    priceSourceId: 'cocos-bcx'
  },
  {
    networkId: 1,
    symbol: 'NXM',
    address: '0xd7c49CEE7E9188cCa6AD8FF264C1DA2e69D4Cf3B',
    decimal: 18,
    priceSourceId: 'nxm'
  },
  {
    networkId: 43114,
    symbol: 'MIMATIC',
    address: '0x3B55E45fD6bd7d4724F5c47E0d1bCaEdd059263e',
    decimal: 18,
    priceSourceId: 'mimatic'
  },
  {
    networkId: 43114,
    symbol: 'USD+',
    address: '0xe80772Eaf6e2E18B651F160Bc9158b2A5caFCA65',
    decimal: 6,
    priceSourceId: 'usd'
  },
  {
    networkId: 1,
    symbol: 'ELG',
    address: '0xA2085073878152aC3090eA13D1e41bD69e60Dc99',
    decimal: 18,
    priceSourceId: 'escoin-token'
  },
  {
    networkId: 1,
    symbol: 'XFUND',
    address: '0x892A6f9dF0147e5f079b0993F486F9acA3c87881',
    decimal: 9,
    priceSourceId: 'xfund'
  },
  {
    networkId: 56,
    symbol: 'ELON',
    address: '0x7bd6FaBD64813c48545C9c0e312A0099d9be2540',
    decimal: 18,
    priceSourceId: 'dogelon-mars'
  },
  {
    networkId: 56,
    symbol: 'LINK',
    address: '0xF8A0BF9cF54Bb92F17374d9e9A321E6a111a51bD',
    decimal: 18,
    priceSourceId: 'chainlink'
  },
  {
    networkId: 1,
    symbol: 'OM',
    address: '0x3593D125a4f7849a1B059E64F4517A86Dd60c95d',
    decimal: 18,
    priceSourceId: 'mantra-dao'
  },
  {
    networkId: 1,
    symbol: 'SSV',
    address: '0x9D65fF81a3c488d585bBfb0Bfe3c7707c7917f54',
    decimal: 18,
    priceSourceId: 'ssv-network'
  },
  {
    networkId: 137,
    symbol: 'IXT',
    address: '0xE06Bd4F5aAc8D0aA337D13eC88dB6defC6eAEefE',
    decimal: 18,
    priceSourceId: 'ix-token'
  },
  {
    networkId: 1,
    symbol: 'VERI',
    address: '0x8f3470A7388c05eE4e7AF3d01D8C722b0FF52374',
    decimal: 18,
    priceSourceId: 'veritaseum'
  },
  {
    networkId: 1,
    symbol: 'AETHC',
    address: '0xE95A203B1a91a908F9B9CE46459d101078c2c3cb',
    decimal: 18,
    priceSourceId: 'ankreth'
  },
  {
    networkId: 1,
    symbol: 'FX',
    address: '0x8c15Ef5b4B21951d50E53E4fbdA8298FFAD25057',
    decimal: 18,
    priceSourceId: 'fx-coin'
  },
  {
    networkId: 56,
    symbol: 'BNBX',
    address: '0x1bdd3Cf7F79cfB8EdbB955f20ad99211551BA275',
    decimal: 18,
    priceSourceId: 'stader-bnbx'
  },
  {
    networkId: 42161,
    symbol: 'SPA',
    address: '0x5575552988A3A80504bBaeB1311674fCFd40aD4B',
    decimal: 18,
    priceSourceId: 'sperax'
  },
  {
    networkId: 1,
    symbol: 'HXRO',
    address: '0x4bD70556ae3F8a6eC6C4080A0C327B24325438f3',
    decimal: 18,
    priceSourceId: 'hxro'
  },
  {
    networkId: 1,
    symbol: 'VITA',
    address: '0x81f8f0bb1cB2A06649E51913A151F0E7Ef6FA321',
    decimal: 18,
    priceSourceId: 'vitadao'
  },
  {
    networkId: 56,
    symbol: 'KRD',
    address: '0xb020805e0Bc7F0e353D1343d67A239F417D57Bbf',
    decimal: 18,
    priceSourceId: 'krypton-dao'
  },
  {
    networkId: 1,
    symbol: 'YGG',
    address: '0x25f8087EAD173b73D6e8B84329989A8eEA16CF73',
    decimal: 18,
    priceSourceId: 'yield-guild-games'
  },
  {
    networkId: 1,
    symbol: 'XOR',
    address: '0x40FD72257597aA14C7231A7B1aaa29Fce868F677',
    decimal: 18,
    priceSourceId: 'sora'
  },
  {
    networkId: 56,
    symbol: 'SWFTC',
    address: '0xE64E30276C2F826FEbd3784958d6Da7B55DfbaD3',
    decimal: 18,
    priceSourceId: 'swftcoin'
  },
  {
    networkId: 10,
    symbol: 'WBTC',
    address: '0x68f180fcCe6836688e9084f035309E29Bf0A2095',
    decimal: 8,
    priceSourceId: 'wrapped-bitcoin'
  },
  {
    networkId: 1,
    symbol: 'DEGO',
    address: '0x3Da932456D082CBa208FEB0B096d49b202Bf89c8',
    decimal: 18,
    priceSourceId: 'dego-finance'
  },
  {
    networkId: 56,
    symbol: 'URUS',
    address: '0xc6DdDB5bc6E61e0841C54f3e723Ae1f3A807260b',
    decimal: 18,
    priceSourceId: 'urus-token'
  },
  {
    networkId: 1,
    symbol: 'META',
    address: '0xDE2F7766C8BF14CA67193128535E5c7454f8387C',
    decimal: 18,
    priceSourceId: 'metadium'
  },
  {
    networkId: 1,
    symbol: 'KNC',
    address: '0xdeFA4e8a7bcBA345F687a2f1456F5Edd9CE97202',
    decimal: 18,
    priceSourceId: 'kyber-network-crystal'
  },
  {
    networkId: 1,
    symbol: 'DXD',
    address: '0xa1d65E8fB6e87b60FECCBc582F7f97804B725521',
    decimal: 18,
    priceSourceId: 'dxdao'
  },
  {
    networkId: 1,
    symbol: 'XMON',
    address: '0x3aaDA3e213aBf8529606924d8D1c55CbDc70Bf74',
    decimal: 18,
    priceSourceId: 'xmon'
  },
  {
    networkId: 137,
    symbol: 'APE',
    address: '0xB7b31a6BC18e48888545CE79e83E06003bE70930',
    decimal: 18,
    priceSourceId: 'apecoin'
  },
  {
    networkId: 1,
    symbol: 'NUM',
    address: '0x3496B523e5C00a4b4150D6721320CdDb234c3079',
    decimal: 18,
    priceSourceId: 'numbers-protocol'
  },
  {
    networkId: 137,
    symbol: 'DG',
    address: '0xef938b6da8576a896f6E0321ef80996F4890f9c4',
    decimal: 18,
    priceSourceId: 'decentral-games'
  },
  {
    networkId: 1,
    symbol: 'ENJ',
    address: '0xF629cBd94d3791C9250152BD8dfBDF380E2a3B9c',
    decimal: 18,
    priceSourceId: 'enjincoin'
  },
  {
    networkId: 137,
    symbol: 'FRAX',
    address: '0x45c32fA6DF82ead1e2EF74d17b76547EDdFaFF89',
    decimal: 18,
    priceSourceId: 'frax'
  },
  {
    networkId: 137,
    symbol: 'RAI',
    address: '0x00e5646f60AC6Fb446f621d146B6E1886f002905',
    decimal: 18,
    priceSourceId: 'rai'
  },
  {
    networkId: 42161,
    symbol: 'SUSHI',
    address: '0xd4d42F0b6DEF4CE0383636770eF773390d85c61A',
    decimal: 18,
    priceSourceId: 'sushi'
  },
  {
    networkId: 1,
    symbol: 'STG',
    address: '0xAf5191B0De278C7286d6C7CC6ab6BB8A73bA2Cd6',
    decimal: 18,
    priceSourceId: 'stargate-finance'
  },
  {
    networkId: 1,
    symbol: 'DEUS',
    address: '0xDE5ed76E7c05eC5e4572CfC88d1ACEA165109E44',
    decimal: 18,
    priceSourceId: 'deus-finance-2'
  },
  {
    networkId: 56,
    symbol: 'TUSD',
    address: '0x14016E85a25aeb13065688cAFB43044C2ef86784',
    decimal: 18,
    priceSourceId: 'true-usd'
  },
  {
    networkId: 1,
    symbol: 'FXS',
    address: '0x3432B6A60D23Ca0dFCa7761B7ab56459D9C964D0',
    decimal: 18,
    priceSourceId: 'frax-share'
  },
  {
    networkId: 1,
    symbol: 'XCN',
    address: '0xA2cd3D43c775978A96BdBf12d733D5A1ED94fb18',
    decimal: 18,
    priceSourceId: 'chain-2'
  },
  {
    networkId: 1,
    symbol: 'TUSD',
    address: '0x0000000000085d4780B73119b644AE5ecd22b376',
    decimal: 18,
    priceSourceId: 'true-usd'
  },
  {
    networkId: 1,
    symbol: 'HUSD',
    address: '0xdF574c24545E5FfEcb9a659c229253D4111d87e1',
    decimal: 8,
    priceSourceId: 'husd'
  },
  {
    networkId: 1,
    symbol: 'MC',
    address: '0x949D48EcA67b17269629c7194F4b727d4Ef9E5d6',
    decimal: 18,
    priceSourceId: 'merit-circle'
  },
  {
    networkId: 43114,
    symbol: 'SWAPXI',
    address: '0x312eE43Df66d1Fd1EA28e5b28F355Da84dCA13C2',
    decimal: 12,
    priceSourceId: 'swapxi-token'
  },
  {
    networkId: 137,
    symbol: 'GRT',
    address: '0x5fe2B58c013d7601147DcdD68C143A77499f5531',
    decimal: 18,
    priceSourceId: 'the-graph'
  },
  {
    networkId: 1,
    symbol: 'WAS',
    address: '0x0c572544a4Ee47904d54aaA6A970AF96B6f00E1b',
    decimal: 18,
    priceSourceId: 'wasder'
  },
  {
    networkId: 1,
    symbol: 'ANT',
    address: '0xa117000000f279D81A1D3cc75430fAA017FA5A2e',
    decimal: 18,
    priceSourceId: 'aragon'
  },
  {
    networkId: 1,
    symbol: 'WNK',
    address: '0xE1BDA0c3Bfa2bE7f740f0119B6a34F057BD58Eba',
    decimal: 18,
    priceSourceId: 'the-winkyverse'
  },
  {
    networkId: 56,
    symbol: 'WOO',
    address: '0x4691937a7508860F876c9c0a2a617E7d9E945D4B',
    decimal: 18,
    priceSourceId: 'woo-network'
  },
  {
    networkId: 137,
    symbol: 'TOMB',
    address: '0x0e98C977B943f06075b2D795794238fBfB9b9a34',
    decimal: 18,
    priceSourceId: 'tomb'
  },
  {
    networkId: 1,
    symbol: 'REV',
    address: '0x2ef52Ed7De8c5ce03a4eF0efbe9B7450F2D7Edc9',
    decimal: 6,
    priceSourceId: 'revain'
  }
]
export { tokenList }
