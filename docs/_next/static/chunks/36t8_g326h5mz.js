(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,576599,a=>{a.s(["f",0,{URLS:{FAQ:"https://walletconnect.com/faq"}}])},313730,a=>{var b=a.i(365801),c=a.i(742710);let d={convertEVMChainIdToCoinType(a){if(a>=0x80000000)throw Error("Invalid chainId");return(0x80000000|a)>>>0}};var e=a.i(758331),f=a.i(592279),g=a.i(24742),h=a.i(960398),i=a.i(971080),j=a.i(149454),k=a.i(221728);let l=(0,b.s)({suggestions:[],loading:!1}),m=(0,f.O)({state:l,subscribe:a=>(0,b.i)(l,()=>a(l)),subscribeKey:(a,b)=>(0,c.T)(l,a,b),async resolveName(a){try{return await g.f.lookupEnsName(a)}catch(a){throw Error(a?.reasons?.[0]?.description||"Error resolving name")}},async isNameRegistered(a){try{return await g.f.lookupEnsName(a),!0}catch{return!1}},async getSuggestions(a){try{return l.loading=!0,l.suggestions=[],l.suggestions=(await g.f.getEnsNameSuggestions(a)).suggestions||[],l.suggestions}catch(a){throw Error(m.parseEnsApiError(a,"Error fetching name suggestions"))}finally{l.loading=!1}},async getNamesForAddress(a){try{if(!h.f.state.activeCaipNetwork)return[];let b=e.f.getEnsFromCacheForAddress(a);if(b)return b;let c=await g.f.reverseLookupEnsName({address:a});return e.f.updateEnsCache({address:a,ens:c,timestamp:Date.now()}),c}catch(a){throw Error(m.parseEnsApiError(a,"Error fetching names for address"))}},async registerName(a){let b=h.f.state.activeCaipNetwork,c=h.f.getAccountData(b?.chainNamespace)?.address,f=j.f.getAuthConnector();if(!b)throw Error("Network not found");if(!c||!f)throw Error("Address or auth connector not found");l.loading=!0;try{let f=JSON.stringify({name:a,attributes:{},timestamp:Math.floor(Date.now()/1e3)});k.f.pushTransactionStack({onCancel(){k.f.replace("RegisterAccountName")}});let j=await i.f.signMessage(f);l.loading=!1;let m=b.id;if(!m)throw Error("Network not found");let n=d.convertEVMChainIdToCoinType(Number(m));await g.f.registerEnsName({coinType:n,address:c,signature:j,message:f}),h.f.setAccountProp("profileName",a,b.chainNamespace),e.f.updateEnsCache({address:c,ens:[{name:a,registered_at:new Date().toISOString(),updated_at:void 0,addresses:{},attributes:[]}],timestamp:Date.now()}),k.f.replace("RegisterAccountNameSuccess")}catch(c){let b=m.parseEnsApiError(c,`Error registering name ${a}`);throw k.f.replace("RegisterAccountName"),Error(b)}finally{l.loading=!1}},validateName:a=>/^[a-zA-Z0-9-]{4,}$/u.test(a),parseEnsApiError:(a,b)=>a?.reasons?.[0]?.description||b});a.s(["f",0,m],313730)},230121,a=>{var b=a.i(365801),c=a.i(742710),d=a.i(401564),e=a.i(360334),f=a.i(592279),g=a.i(886259),h=a.i(24742),i=a.i(960398);let j={id:"2b92315d-eab7-5bef-84fa-089a131333f5",name:"USD Coin",symbol:"USDC",networks:[{name:"ethereum-mainnet",display_name:"Ethereum",chain_id:"1",contract_address:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"},{name:"polygon-mainnet",display_name:"Polygon",chain_id:"137",contract_address:"0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"}]},k={id:"USD",payment_method_limits:[{id:"card",min:"10.00",max:"7500.00"},{id:"ach_bank_account",min:"10.00",max:"25000.00"}]},l={providers:e.F,selectedProvider:null,error:null,purchaseCurrency:j,paymentCurrency:k,purchaseCurrencies:[j],paymentCurrencies:[],quotesLoading:!1},m=(0,b.s)(l),n=(0,f.O)({state:m,subscribe:a=>(0,b.i)(m,()=>a(m)),subscribeKey:(a,b)=>(0,c.T)(m,a,b),async setSelectedProvider(a){if(a&&"meld"===a.name){let b=i.f.state.activeChain,c=b===d.f.CHAIN.SOLANA?"SOL":"USDC",e=b?i.f.state.chains.get(b)?.accountState?.address??"":"",f=await h.f.getOnrampWidgetUrl({destinationCurrencyCode:c,walletAddress:e});m.selectedProvider={...a,url:f}}else m.selectedProvider=a},setOnrampProviders(a){Array.isArray(a)&&a.every(a=>"string"==typeof a)?m.providers=e.F.filter(b=>a.includes(b.name)):m.providers=[]},setPurchaseCurrency(a){m.purchaseCurrency=a},setPaymentCurrency(a){m.paymentCurrency=a},setPurchaseAmount(a){n.state.purchaseAmount=a},setPaymentAmount(a){n.state.paymentAmount=a},async getAvailableCurrencies(){let a=await h.f.getOnrampOptions();m.purchaseCurrencies=a.purchaseCurrencies,m.paymentCurrencies=a.paymentCurrencies,m.paymentCurrency=a.paymentCurrencies[0]||k,m.purchaseCurrency=a.purchaseCurrencies[0]||j,await g.f.fetchCurrencyImages(a.paymentCurrencies.map(a=>a.id)),await g.f.fetchTokenImages(a.purchaseCurrencies.map(a=>a.symbol))},async getQuote(){m.quotesLoading=!0;try{let a=await h.f.getOnrampQuote({purchaseCurrency:m.purchaseCurrency,paymentCurrency:m.paymentCurrency,amount:m.paymentAmount?.toString()||"0",network:m.purchaseCurrency?.symbol});return m.quotesLoading=!1,m.purchaseAmount=Number(a?.purchaseAmount.amount),a}catch(a){return m.error=a.message,m.quotesLoading=!1,null}finally{m.quotesLoading=!1}},resetState(){m.selectedProvider=null,m.error=null,m.purchaseCurrency=j,m.paymentCurrency=k,m.purchaseCurrencies=[j],m.paymentCurrencies=[],m.paymentAmount=void 0,m.purchaseAmount=void 0,m.quotesLoading=!1}});a.s(["f",0,n])},542904,a=>{var b=a.i(247167);let c={ACCOUNT_TABS:[{label:"Tokens"},{label:"Activity"}],SECURE_SITE_ORIGIN:(void 0!==b.default&&void 0!==b.default.env?b.default.env.NEXT_PUBLIC_SECURE_SITE_ORIGIN:void 0)||"https://secure.walletconnect.org",VIEW_DIRECTION:{Next:"next",Prev:"prev"},ANIMATION_DURATIONS:{HeaderText:120,ModalHeight:150,ViewTransition:150},VIEWS_WITH_LEGAL_FOOTER:["Connect","ConnectWallets","OnRampTokenSelect","OnRampFiatSelect","OnRampProviders"],VIEWS_WITH_DEFAULT_FOOTER:["Networks"]};a.s(["f",0,c])},305840,a=>{var b=a.i(401564),c=a.i(82283),d=a.i(221728),e=a.i(542904);a.s(["f",0,{getTabsByNamespace:a=>a&&a===b.f.CHAIN.EVM?c.f.state.remoteFeatures?.activity===!1?e.f.ACCOUNT_TABS.filter(a=>"Activity"!==a.label):e.f.ACCOUNT_TABS:[],isValidReownName:a=>/^[a-zA-Z0-9]+$/gu.test(a),isValidEmail:a=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/gu.test(a),validateReownName:a=>a.replace(/\^/gu,"").toLowerCase().replace(/[^a-zA-Z0-9]/gu,""),hasFooter(){let a=d.f.state.view;if(e.f.VIEWS_WITH_LEGAL_FOOTER.includes(a)){let{termsConditionsUrl:a,privacyPolicyUrl:b}=c.f.state,d=c.f.state.features?.legalCheckbox;return(!!a||!!b)&&!d}return e.f.VIEWS_WITH_DEFAULT_FOOTER.includes(a)}}])},210380,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119);a.i(852634),a.i(839009);var e=a.i(459088),f=a.i(645975),g=a.i(162611);let h=g.m`
  button {
    border: none;
    background: transparent;
    height: 20px;
    padding: ${({spacing:a})=>a[2]};
    column-gap: ${({spacing:a})=>a[1]};
    border-radius: ${({borderRadius:a})=>a[1]};
    padding: 0 ${({spacing:a})=>a[1]};
    border-radius: ${({spacing:a})=>a[1]};
  }

  /* -- Variants --------------------------------------------------------- */
  button[data-variant='accent'] {
    color: ${({tokens:a})=>a.core.textAccentPrimary};
  }

  button[data-variant='secondary'] {
    color: ${({tokens:a})=>a.theme.textSecondary};
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    box-shadow: 0px 0px 0px 4px rgba(9, 136, 240, 0.2);
  }

  button[data-variant='accent']:focus-visible:enabled {
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
  }

  button[data-variant='secondary']:focus-visible:enabled {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  button[data-variant='accent']:hover:enabled {
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
  }

  button[data-variant='secondary']:hover:enabled {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  button[data-variant='accent']:focus-visible {
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
  }

  button[data-variant='secondary']:focus-visible {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    box-shadow: 0px 0px 0px 4px rgba(9, 136, 240, 0.2);
  }

  button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j={sm:"sm-medium",md:"md-medium"},k={accent:"accent-primary",secondary:"secondary"},l=class extends b.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.variant="accent",this.icon=void 0}render(){return c.c`
      <button ?disabled=${this.disabled} data-variant=${this.variant}>
        <slot name="iconLeft"></slot>
        <wui-text
          color=${k[this.variant]}
          variant=${j[this.size]}
        >
          <slot></slot>
        </wui-text>
        ${this.iconTemplate()}
      </button>
    `}iconTemplate(){return this.icon?c.c`<wui-icon name=${this.icon} size="sm"></wui-icon>`:null}};l.styles=[e.e,e.j,h],i([(0,d.f)()],l.prototype,"size",void 0),i([(0,d.f)({type:Boolean})],l.prototype,"disabled",void 0),i([(0,d.f)()],l.prototype,"variant",void 0),i([(0,d.f)()],l.prototype,"icon",void 0),l=i([(0,f.f)("wui-link")],l),a.s([],210380)},421147,a=>{a.i(383227),a.s([])},630352,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119);a.i(852634),a.i(839009);var e=a.i(459088),f=a.i(645975),g=a.i(162611);let h=g.m`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: ${({spacing:a})=>a[1]};
    text-transform: uppercase;
    white-space: nowrap;
  }

  :host([data-variant='accent']) {
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
    color: ${({tokens:a})=>a.core.textAccentPrimary};
  }

  :host([data-variant='info']) {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    color: ${({tokens:a})=>a.theme.textSecondary};
  }

  :host([data-variant='success']) {
    background-color: ${({tokens:a})=>a.core.backgroundSuccess};
    color: ${({tokens:a})=>a.core.textSuccess};
  }

  :host([data-variant='warning']) {
    background-color: ${({tokens:a})=>a.core.backgroundWarning};
    color: ${({tokens:a})=>a.core.textWarning};
  }

  :host([data-variant='error']) {
    background-color: ${({tokens:a})=>a.core.backgroundError};
    color: ${({tokens:a})=>a.core.textError};
  }

  :host([data-variant='certified']) {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    color: ${({tokens:a})=>a.theme.textSecondary};
  }

  :host([data-size='md']) {
    height: 30px;
    padding: 0 ${({spacing:a})=>a[2]};
    border-radius: ${({borderRadius:a})=>a[2]};
  }

  :host([data-size='sm']) {
    height: 20px;
    padding: 0 ${({spacing:a})=>a[1]};
    border-radius: ${({borderRadius:a})=>a[1]};
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j=class extends b.f{constructor(){super(...arguments),this.variant="accent",this.size="md",this.icon=void 0}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;let a="md"===this.size?"md-medium":"sm-medium",b="md"===this.size?"md":"sm";return c.c`
      ${this.icon?c.c`<wui-icon size=${b} name=${this.icon}></wui-icon>`:null}
      <wui-text
        display="inline"
        data-variant=${this.variant}
        variant=${a}
        color="inherit"
      >
        <slot></slot>
      </wui-text>
    `}};j.styles=[e.e,h],i([(0,d.f)()],j.prototype,"variant",void 0),i([(0,d.f)()],j.prototype,"size",void 0),i([(0,d.f)()],j.prototype,"icon",void 0),j=i([(0,f.f)("wui-tag")],j),a.s([],630352)},377349,a=>{var b=a.i(191346);class c extends b.f{constructor(){super("Provider not found."),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"ProviderNotFoundError"})}}class d extends b.f{constructor({connector:a}){super(`"${a.name}" does not support programmatic chain switching.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"SwitchChainNotSupportedError"})}}a.s(["c",0,d,"n",0,c])},103476,a=>{let b=function(a){if(a.length>=255)throw TypeError("Alphabet too long");let b=new Uint8Array(256);for(let a=0;a<b.length;a++)b[a]=255;for(let c=0;c<a.length;c++){let d=a.charAt(c),e=d.charCodeAt(0);if(255!==b[e])throw TypeError(d+" is ambiguous");b[e]=c}let c=a.length,d=a.charAt(0),e=Math.log(c)/Math.log(256),f=Math.log(256)/Math.log(c);function g(a){if("string"!=typeof a)throw TypeError("Expected String");if(0===a.length)return new Uint8Array;let f=0,g=0,h=0;for(;a[f]===d;)g++,f++;let i=(a.length-f)*e+1>>>0,j=new Uint8Array(i);for(;f<a.length;){let d=a.charCodeAt(f);if(d>255)return;let e=b[d];if(255===e)return;let g=0;for(let a=i-1;(0!==e||g<h)&&-1!==a;a--,g++)e+=c*j[a]>>>0,j[a]=e%256>>>0,e=e/256>>>0;if(0!==e)throw Error("Non-zero carry");h=g,f++}let k=i-h;for(;k!==i&&0===j[k];)k++;let l=new Uint8Array(g+(i-k)),m=g;for(;k!==i;)l[m++]=j[k++];return l}return{encode:function(b){if(b instanceof Uint8Array||(ArrayBuffer.isView(b)?b=new Uint8Array(b.buffer,b.byteOffset,b.byteLength):Array.isArray(b)&&(b=Uint8Array.from(b))),!(b instanceof Uint8Array))throw TypeError("Expected Uint8Array");if(0===b.length)return"";let e=0,g=0,h=0,i=b.length;for(;h!==i&&0===b[h];)h++,e++;let j=(i-h)*f+1>>>0,k=new Uint8Array(j);for(;h!==i;){let a=b[h],d=0;for(let b=j-1;(0!==a||d<g)&&-1!==b;b--,d++)a+=256*k[b]>>>0,k[b]=a%c>>>0,a=a/c>>>0;if(0!==a)throw Error("Non-zero carry");g=d,h++}let l=j-g;for(;l!==j&&0===k[l];)l++;let m=d.repeat(e);for(;l<j;++l)m+=a.charAt(k[l]);return m},decodeUnsafe:g,decode:function(a){let b=g(a);if(b)return b;throw Error("Non-base"+c+" character")}}}("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz");a.s(["f",0,b],103476)},236983,a=>{let b=(0,a.i(538463).f)({id:42161,name:"Arbitrum One",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},blockTime:250,rpcUrls:{default:{http:["https://arb1.arbitrum.io/rpc"]}},blockExplorers:{default:{name:"Arbiscan",url:"https://arbiscan.io",apiUrl:"https://api.arbiscan.io/api"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:7654707}}});a.s(["f",0,b])},140080,a=>{let b=(0,a.i(538463).f)({id:43114,name:"Avalanche",blockTime:1700,nativeCurrency:{decimals:18,name:"Avalanche",symbol:"AVAX"},rpcUrls:{default:{http:["https://api.avax.network/ext/bc/C/rpc"]}},blockExplorers:{default:{name:"SnowTrace",url:"https://snowtrace.io",apiUrl:"https://api.snowtrace.io"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:0xb5b35e}}});a.s(["f",0,b])},297197,86479,a=>{var b=a.i(450323),c=a.i(557874),d=a.i(982191),e=a.i(839080);let f={block:{exclude:void 0,format:(a,e)=>{let f=Array.isArray(a.transactions)?a.transactions.map(a=>"string"==typeof a?a:(0,d.F)(a)):void 0,g=(0,c.f)(f?{...a,transactions:[]}:a,e);for(let c=0;f&&c<f.length;c++){let d=f[c],e=a.transactions[c];if("string"!=typeof d){if("0x7d"===d.typeHex){d.type="postExec";continue}"0x7e"===d.typeHex&&(e.mint&&(d.mint=(0,b.K)(e.mint)),d.sourceHash=e.sourceHash,d.type="deposit")}}return{...g,transactions:f,stateRoot:a.stateRoot}},type:"block"},transaction:(0,d.K)({format(a){let c={};return"0x7e"===a.type&&(a.mint&&(c.mint=(0,b.K)(a.mint)),c.sourceHash=a.sourceHash,c.type="deposit"),"0x7d"===a.type&&(c.type="postExec"),c}}),transactionReceipt:(0,e.l)({format:a=>({...a.depositNonce?{depositNonce:(0,b.K)(a.depositNonce)}:{},...a.depositReceiptVersion?{depositReceiptVersion:(0,b.T)(a.depositReceiptVersion)}:{},...void 0!==a.opGasRefund?{opGasRefund:null===a.opGasRefund?null:(0,b.K)(a.opGasRefund)}:{},l1GasPrice:a.l1GasPrice?(0,b.K)(a.l1GasPrice):null,l1GasUsed:a.l1GasUsed?(0,b.K)(a.l1GasUsed):null,l1Fee:a.l1Fee?(0,b.K)(a.l1Fee):null,l1FeeScalar:a.l1FeeScalar?Number(a.l1FeeScalar):null,..."string"==typeof a.l1BlobBaseFee?{l1BlobBaseFee:(0,b.K)(a.l1BlobBaseFee)}:{},..."string"==typeof a.l1BaseFeeScalar?{l1BaseFeeScalar:(0,b.K)(a.l1BaseFeeScalar)}:{},..."string"==typeof a.l1BlobBaseFeeScalar?{l1BlobBaseFeeScalar:(0,b.K)(a.l1BlobBaseFeeScalar)}:{},..."string"==typeof a.operatorFeeScalar?{operatorFeeScalar:(0,b.K)(a.operatorFeeScalar)}:{},..."string"==typeof a.operatorFeeConstant?{operatorFeeConstant:(0,b.K)(a.operatorFeeConstant)}:{},..."string"==typeof a.daFootprintGasScalar?{daFootprintGasScalar:(0,b.K)(a.daFootprintGasScalar)}:{}})})};var g=a.i(608861),h=a.i(796516),i=a.i(147526),j=a.i(675107),k=a.i(70326),l=a.i(393702),m=a.i(94371),n=a.i(49810),o=a.i(883031),p=a.i(310538),q=a.i(8406),r=a.i(556047),s=a.i(674768),t=a.i(569934),u=a.i(86741),v=a.i(505880),w=a.i(400564),x=a.i(853532),y=a.i(401319),z=a.i(790063);function A(a){let{chainId:b,maxPriorityFeePerGas:c,maxFeePerGas:d,to:e}=a;if(b<=0)throw new v.O({chainId:b});if(e&&!(0,h.f)(e))throw new g.f({address:e});if(d&&d>s.f)throw new x.k({maxFeePerGas:d});if(B(a.gas),B(a.value),"bigint"==typeof c&&"bigint"==typeof d&&c>d)throw new x.M({maxFeePerGas:d,maxPriorityFeePerGas:c})}function B(a){if("bigint"==typeof a&&a>s.f)throw new w.d({max:s.f.toString(),min:"0",size:32,value:a.toString()})}var C=a.i(576213);function D(a){if(!a||0===a.length)return[];let b=[];for(let c=0;c<a.length;c++){let{address:d,storageKeys:e}=a[c];for(let a=0;a<e.length;a++)if(e[a].length-2!=64)throw new l.J({storageKey:e[a]});if(!(0,h.f)(d,{strict:!1}))throw new g.f({address:d});b.push([d,e])}return b}function E(a,b){let c=b??a,{v:d,yParity:e}=c;if(void 0===c.r||void 0===c.s||void 0===d&&void 0===e)return[];let f=(0,q.f)(c.r),g=(0,q.f)(c.s);return["number"==typeof e?e?(0,j.N)(1):"0x":0n===d?"0x":1n===d?(0,j.N)(1):27n===d?"0x":(0,j.N)(1),"0x00"===f?"0x":f,"0x00"===g?"0x":g]}let F={blockTime:2e3,contracts:{gasPriceOracle:{address:"0x420000000000000000000000000000000000000F"},l1Block:{address:"0x4200000000000000000000000000000000000015"},l2CrossDomainMessenger:{address:"0x4200000000000000000000000000000000000007"},l2Erc721Bridge:{address:"0x4200000000000000000000000000000000000014"},l2StandardBridge:{address:"0x4200000000000000000000000000000000000010"},l2ToL1MessagePasser:{address:"0x4200000000000000000000000000000000000016"}},formatters:f,serializers:{transaction:function(a,c){var d,e;let f;if("deposit"===(d=a).type||void 0!==d.sourceHash)return function(a){!function(a){let{from:b,to:c}=a;if(b&&!(0,h.f)(b))throw new g.f({address:b});if(c&&!(0,h.f)(c))throw new g.f({address:c})}(a);let{sourceHash:b,data:c,from:d,gas:e,isSystemTx:f,mint:l,to:m,value:n}=a,o=[b,d,m??"0x",l?(0,j.g)(l):"0x",n?(0,j.g)(n):"0x",e?(0,j.g)(e):"0x",f?"0x1":"0x",c??"0x"];return(0,i.s)(["0x7e",(0,k.f)(o)])}(a);if("postExec"===a.type){return e=a,(0,i.s)(["0x7d",e.data])}return"eip1559"===(f=(0,C.f)(a))?function(a,b){let{chainId:c,gas:d,nonce:e,to:f,value:g,maxFeePerGas:h,maxPriorityFeePerGas:l,accessList:m,data:n}=a;A(a);let o=D(m),p=[(0,j.N)(c),e?(0,j.N)(e):"0x",l?(0,j.N)(l):"0x",h?(0,j.N)(h):"0x",d?(0,j.N)(d):"0x",f??"0x",g?(0,j.N)(g):"0x",n??"0x",o,...E(a,b)];return(0,i.s)(["0x02",(0,k.f)(p)])}(a,c):"eip2930"===f?function(a,b){let{chainId:c,gas:d,data:e,nonce:f,to:l,value:m,accessList:n,gasPrice:o}=a;!function(a){let{chainId:b,maxPriorityFeePerGas:c,gasPrice:d,maxFeePerGas:e,to:f}=a;if(b<=0)throw new v.O({chainId:b});if(f&&!(0,h.f)(f))throw new g.f({address:f});if(c||e)throw new t.f("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute.");if(d&&d>s.f)throw new x.k({maxFeePerGas:d});B(a.gas),B(a.value)}(a);let p=D(n),q=[(0,j.N)(c),f?(0,j.N)(f):"0x",o?(0,j.N)(o):"0x",d?(0,j.N)(d):"0x",l??"0x",m?(0,j.N)(m):"0x",e??"0x",p,...E(a,b)];return(0,i.s)(["0x01",(0,k.f)(q)])}(a,c):"eip4844"===f?function(a,c){let{chainId:d,gas:e,nonce:f,to:g,value:h,maxFeePerBlobGas:l,maxFeePerGas:q,maxPriorityFeePerGas:s,accessList:t,data:v}=a;!function(a){let{blobVersionedHashes:c}=a;if(c){if(0===c.length)throw new u.h;for(let a of c){let c=(0,y.f)(a),d=(0,b.T)((0,z.M)(a,0,1));if(32!==c)throw new u.S({hash:a,size:c});if(d!==r.f)throw new u.t({hash:a,version:d})}}A(a)}(a);let w=a.blobVersionedHashes,x=a.sidecars;if(a.blobs&&(void 0===w||void 0===x)){let b="string"==typeof a.blobs[0]?a.blobs:a.blobs.map(a=>(0,j.v)(a)),c=a.kzg,d=(0,m.f)({blobs:b,kzg:c});if(void 0===w&&(w=(0,o.f)({commitments:d})),void 0===x){let a=(0,n.f)({blobs:b,commitments:d,kzg:c});x=(0,p.f)({blobs:b,commitments:d,proofs:a})}}let B=D(t),C=[(0,j.N)(d),f?(0,j.N)(f):"0x",s?(0,j.N)(s):"0x",q?(0,j.N)(q):"0x",e?(0,j.N)(e):"0x",g??"0x",h?(0,j.N)(h):"0x",v??"0x",B,l?(0,j.N)(l):"0x",w??[],...E(a,c)],F=[],G=[],H=[];if(x)for(let a=0;a<x.length;a++){let{blob:b,commitment:c,proof:d}=x[a];F.push(b),G.push(c),H.push(d)}return(0,i.s)(["0x03",x?(0,k.f)([C,F,G,H]):(0,k.f)(C)])}(a,c):"eip7702"===f?function(a,b){let{authorizationList:c,chainId:d,gas:e,nonce:f,to:l,value:m,maxFeePerGas:n,maxPriorityFeePerGas:o,accessList:p,data:q}=a;!function(a){let{authorizationList:b}=a;if(b)for(let a of b){let{chainId:b}=a,c=a.address;if(!(0,h.f)(c))throw new g.f({address:c});if(b<0)throw new v.O({chainId:b})}A(a)}(a);let r=D(p),s=function(a){if(!a||0===a.length)return[];let b=[];for(let c of a){let{chainId:a,nonce:d,...e}=c,f=c.address,g=E({},e);g.length>0&&e.yParity&&(g[0]=(0,j.g)(e.yParity)),b.push([a?(0,j.g)(a):"0x",f,d?(0,j.g)(d):"0x",...g])}return b}(c);return(0,i.s)(["0x04",(0,k.f)([(0,j.N)(d),f?(0,j.N)(f):"0x",o?(0,j.N)(o):"0x",n?(0,j.N)(n):"0x",e?(0,j.N)(e):"0x",l??"0x",m?(0,j.N)(m):"0x",q??"0x",r,s,...E(a,b)])])}(a,c):function(a,b){let{chainId:c=0,gas:d,data:e,nonce:f,to:i,value:m,gasPrice:n}=a,o=b??(void 0!==a.r&&void 0!==a.s&&void 0!==a.v?{r:a.r,s:a.s,v:a.v}:void 0);!function(a){let{chainId:b,maxPriorityFeePerGas:c,gasPrice:d,maxFeePerGas:e,to:f}=a;if(f&&!(0,h.f)(f))throw new g.f({address:f});if(void 0!==b&&b<=0)throw new v.O({chainId:b});if(c||e)throw new t.f("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute.");if(d&&d>s.f)throw new x.k({maxFeePerGas:d});B(a.gas),B(a.value)}(a);let p=[f?(0,j.N)(f):"0x",n?(0,j.N)(n):"0x",d?(0,j.N)(d):"0x",i??"0x",m?(0,j.N)(m):"0x",e??"0x"];if(o){let a=(()=>{if(o.v>=35n)return(o.v-35n)/2n>0?o.v:27n+(35n===o.v?0n:1n);if(c>0)return BigInt(2*c)+BigInt(35n+o.v-27n);let a=27n+(27n===o.v?0n:1n);if(o.v!==a)throw new l.t({v:o.v});return a})(),b=(0,q.f)(o.r),d=(0,q.f)(o.s);p=[...p,(0,j.N)(a),"0x00"===b?"0x":b,"0x00"===d?"0x":d]}else c>0&&(p=[...p,(0,j.N)(c),"0x","0x"]);return(0,k.f)(p)}(a,c)}}};a.s(["f",0,F],86479);let G=(0,a.i(538463).f)({...F,id:8453,name:"Base",blockTime:200,nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://mainnet.base.org"]}},blockExplorers:{default:{name:"Basescan",url:"https://basescan.org",apiUrl:"https://api.basescan.org/api"}},contracts:{...F.contracts,disputeGameFactory:{1:{address:"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"}},l2OutputOracle:{1:{address:"0x56315b90c40730925ec5485cf004d835058518A0"}},multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:5022},portal:{1:{address:"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e",blockCreated:0x10ac19f}},l1StandardBridge:{1:{address:"0x3154Cf16ccdb4C6d922629664174b904d80F2C35",blockCreated:0x10ac19f}}},sourceId:1});a.s(["f",0,G],297197)},746256,a=>{let b=(0,a.i(538463).f)({id:56,name:"BNB Smart Chain",blockTime:750,nativeCurrency:{decimals:18,name:"BNB",symbol:"BNB"},rpcUrls:{default:{http:["https://56.rpc.thirdweb.com"]}},blockExplorers:{default:{name:"BscScan",url:"https://bscscan.com",apiUrl:"https://api.bscscan.com/api"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:0xf2f12c}}});a.s(["f",0,b])},321960,a=>{let b=(0,a.i(538463).f)({id:1,name:"Ethereum",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},blockTime:12e3,rpcUrls:{default:{http:["https://ethereum.reth.rs/rpc"]}},blockExplorers:{default:{name:"Etherscan",url:"https://etherscan.io",apiUrl:"https://api.etherscan.io/api"}},contracts:{ensUniversalResolver:{address:"0xeeeeeeee14d718c2b47d9923deab1335e144eeee",blockCreated:0x16041f6},multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:0xdb04c1}}});a.s(["f",0,b])},316383,792890,a=>{var b=a.i(86479),c=a.i(538463);let d=(0,c.f)({...b.f,id:10,name:"OP Mainnet",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://mainnet.optimism.io"]}},blockExplorers:{default:{name:"Optimism Explorer",url:"https://optimistic.etherscan.io",apiUrl:"https://api-optimistic.etherscan.io/api"}},contracts:{...b.f.contracts,disputeGameFactory:{1:{address:"0xe5965Ab5962eDc7477C8520243A95517CD252fA9"}},l2OutputOracle:{1:{address:"0xdfe97868233d1aa22e815a266982f2cf17685a27"}},multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:4286263},portal:{1:{address:"0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"}},l1StandardBridge:{1:{address:"0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1"}}},sourceId:1});a.s(["f",0,d],316383);let e=(0,c.f)({id:137,name:"Polygon",blockTime:2e3,nativeCurrency:{name:"POL",symbol:"POL",decimals:18},rpcUrls:{default:{http:["https://polygon.drpc.org"]}},blockExplorers:{default:{name:"PolygonScan",url:"https://polygonscan.com",apiUrl:"https://api.etherscan.io/v2/api"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:0x18938b0}}});a.s(["f",0,e],792890)}]);})()