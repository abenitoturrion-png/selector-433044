(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,849694,124141,a=>{var b=a.i(365801),c=a.i(742710),d=a.i(675457),e=a.i(564126),f=a.i(360334),g=a.i(227302),h=a.i(150576),i=a.i(82283);let j={eip155:{native:{assetNamespace:"slip44",assetReference:"60"},defaultTokenNamespace:"erc20"},solana:{native:{assetNamespace:"slip44",assetReference:"501"},defaultTokenNamespace:"token"}},k={56:"714",204:"714"};class l extends Error{}async function m(a,b){let c=function(){let{sdkType:a,sdkVersion:b,projectId:c}=i.f.getSnapshot(),d=new URL("https://rpc.walletconnect.org/v1/json-rpc");return d.searchParams.set("projectId",c),d.searchParams.set("st",a),d.searchParams.set("sv",b),d.searchParams.set("source","fund-wallet"),d.toString()}(),{projectId:d}=i.f.getSnapshot(),e={jsonrpc:"2.0",id:1,method:a,params:{...b||{},projectId:d}},f=await fetch(c,{method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"application/json"}}),g=await f.json();if(g.error)throw new l(g.error.message);return g}async function n(a){return(await m("reown_getExchanges",a)).result}async function o(a){return(await m("reown_getExchangePayUrl",a)).result}async function p(a){return(await m("reown_getExchangeBuyStatus",a)).result}function q(a,b){let{chainNamespace:c,chainId:d}=h.f.parseCaipNetworkId(a),e=j[c];if(!e)throw Error(`Unsupported chain namespace for CAIP-19 formatting: ${c}`);let f=e.native.assetNamespace,g=e.native.assetReference;"native"!==b?(f=e.defaultTokenNamespace,g=b):"eip155"===c&&k[d]&&(g=k[d]);let i=`${c}:${d}`;return`${i}/${f}:${g}`}let r={network:"eip155:8453",asset:"0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},s={ethereumETH:{network:"eip155:1",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},baseETH:{network:"eip155:8453",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},baseUSDC:r,baseSepoliaETH:{network:"eip155:84532",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},ethereumUSDC:{network:"eip155:1",asset:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},arbitrumUSDC:{network:"eip155:42161",asset:"0xaf88d065e77c8cC2239327C5EDb3A432268e5831",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},polygonUSDC:{network:"eip155:137",asset:"0x2791bca1f2de4661ed88a30c99a7a9449aa84174",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},solanaUSDC:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},ethereumUSDT:{network:"eip155:1",asset:"0xdAC17F958D2ee523a2206206994597C13D831ec7",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},optimismUSDT:{network:"eip155:10",asset:"0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},arbitrumUSDT:{network:"eip155:42161",asset:"0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},polygonUSDT:{network:"eip155:137",asset:"0xc2132d05d31c914a87c6611c10748aeb04b58e8f",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},solanaUSDT:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},solanaSOL:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"native",metadata:{name:"Solana",symbol:"SOL",decimals:9}}};function t(a){return Object.values(s).filter(b=>b.network===a)}a.s(["B",0,{network:"eip155:84532",asset:"0x036CbD53842c5426634e7929541eC2318f3dCF7e",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},"M",0,n,"O",0,t,"V",0,o,"W",0,p,"_",0,r,"k",0,q],124141);var u=a.i(24742),v=a.i(960398),w=a.i(653157),x=a.i(811424);let y={paymentAsset:null,amount:null,tokenAmount:0,priceLoading:!1,error:null,exchanges:[],isLoading:!1,currentPayment:void 0,isPaymentInProgress:!1,paymentId:"",assets:[]},z=(0,b.s)(y),A={state:z,subscribe:a=>(0,b.i)(z,()=>a(z)),subscribeKey:(a,b)=>(0,c.T)(z,a,b),resetState(){Object.assign(z,{...y})},async getAssetsForNetwork(a){let b=t(a),c=await A.getAssetsImageAndPrice(b),d=b.map(a=>{let b="native"===a.asset?(0,e.f)():`${a.network}:${a.asset}`,d=c.find(a=>a.fungibles?.[0]?.address?.toLowerCase()===b.toLowerCase());return{...a,price:d?.fungibles?.[0]?.price||1,metadata:{...a.metadata,iconUrl:d?.fungibles?.[0]?.iconUrl}}});return z.assets=d,d},async getAssetsImageAndPrice(a){let b=a.map(a=>"native"===a.asset?(0,e.f)():`${a.network}:${a.asset}`);return await Promise.all(b.map(a=>u.f.fetchTokenPrice({addresses:[a]})))},getTokenAmount(){if(!z?.paymentAsset?.price)throw Error("Cannot get token price");let a=d.f.bigNumber(z.amount??0).round(8),b=d.f.bigNumber(z.paymentAsset.price).round(8);return a.div(b).round(8).toNumber()},setAmount(a){z.amount=a,z.paymentAsset?.price&&(z.tokenAmount=A.getTokenAmount())},setPaymentAsset(a){z.paymentAsset=a},isPayWithExchangeEnabled:()=>i.f.state.remoteFeatures?.payWithExchange,isPayWithExchangeSupported:()=>A.isPayWithExchangeEnabled()&&v.f.state.activeCaipNetwork&&f.W.PAY_WITH_EXCHANGE_SUPPORTED_CHAIN_NAMESPACES.includes(v.f.state.activeCaipNetwork.chainNamespace),async fetchExchanges(){try{let a=A.isPayWithExchangeSupported();if(!z.paymentAsset||!a){z.exchanges=[],z.isLoading=!1;return}z.isLoading=!0;let b=await n({page:0,asset:q(z.paymentAsset.network,z.paymentAsset.asset),amount:z.amount?.toString()??"0"});z.exchanges=b.exchanges.slice(0,2)}catch(a){throw x.f.showError("Unable to get exchanges"),Error("Unable to get exchanges")}finally{z.isLoading=!1}},async getPayUrl(a,b){try{let c=Number(b.amount),d=await o({exchangeId:a,asset:q(b.network,b.asset),amount:c.toString(),recipient:`${b.network}:${b.recipient}`});return w.f.sendEvent({type:"track",event:"PAY_EXCHANGE_SELECTED",properties:{exchange:{id:a},configuration:{network:b.network,asset:b.asset,recipient:b.recipient,amount:c},currentPayment:{type:"exchange",exchangeId:a},source:"fund-from-exchange",headless:!1}}),d}catch(a){if(a instanceof Error&&a.message.includes("is not supported"))throw Error("Asset not supported");throw Error(a.message)}},async handlePayWithExchange(a){try{let b=v.f.getAccountData()?.address;if(!b)throw Error("No account connected");if(!z.paymentAsset)throw Error("No payment asset selected");let c=g.f.returnOpenHref("","popupWindow","scrollbar=yes,width=480,height=720");if(!c)throw Error("Could not create popup window");z.isPaymentInProgress=!0,z.paymentId=crypto.randomUUID(),z.currentPayment={type:"exchange",exchangeId:a};let{network:d,asset:e}=z.paymentAsset,f={network:d,asset:e,amount:z.tokenAmount,recipient:b},h=await A.getPayUrl(a,f);if(!h){try{c.close()}catch(a){console.error("Unable to close popup window",a)}throw Error("Unable to initiate payment")}z.currentPayment.sessionId=h.sessionId,z.currentPayment.status="IN_PROGRESS",z.currentPayment.exchangeId=a,c.location.href=h.url}catch(a){z.error="Unable to initiate payment",x.f.showError(z.error)}},async waitUntilComplete({exchangeId:a,sessionId:b,paymentId:c,retries:d=20}){let e=await A.getBuyStatus(a,b,c);if("SUCCESS"===e.status||"FAILED"===e.status)return e;if(0===d)throw Error("Unable to get deposit status");return await new Promise(a=>{setTimeout(a,5e3)}),A.waitUntilComplete({exchangeId:a,sessionId:b,paymentId:c,retries:d-1})},async getBuyStatus(a,b,c){try{if(!z.currentPayment)throw Error("No current payment");let d=await p({sessionId:b,exchangeId:a});if(z.currentPayment.status=d.status,"SUCCESS"===d.status||"FAILED"===d.status){let a=v.f.getAccountData()?.address;z.currentPayment.result=d.txHash,z.isPaymentInProgress=!1,w.f.sendEvent({type:"track",event:"SUCCESS"===d.status?"PAY_SUCCESS":"PAY_ERROR",properties:{message:"FAILED"===d.status?g.f.parseError(z.error):void 0,source:"fund-from-exchange",paymentId:c,configuration:{network:z.paymentAsset?.network||"",asset:z.paymentAsset?.asset||"",recipient:a||"",amount:z.amount??0},currentPayment:{type:"exchange",exchangeId:z.currentPayment?.exchangeId,sessionId:z.currentPayment?.sessionId,result:d.txHash}}})}return d}catch(a){return{status:"UNKNOWN",txHash:""}}},reset(){z.currentPayment=void 0,z.isPaymentInProgress=!1,z.paymentId="",z.paymentAsset=null,z.amount=0,z.tokenAmount=0,z.priceLoading=!1,z.error=null,z.exchanges=[],z.isLoading=!1}};a.s(["f",0,A],849694)},455587,729084,595157,a=>{var b=a.i(365801),c=a.i(742710);let d=(0,b.s)({isLegalCheckboxChecked:!1}),e={state:d,subscribe:a=>(0,b.i)(d,()=>a(d)),subscribeKey:(a,b)=>(0,c.T)(d,a,b),setIsLegalCheckboxChecked(a){d.isLegalCheckboxChecked=a}};a.s(["f",0,e],455587),a.i(812207);var f=a.i(108285),g=a.i(654479);a.i(374576);var h=a.i(56350),i=a.i(82283);a.i(404041);var j=a.i(645975),k=f,l=a.i(120119);a.i(234051);var m=a.i(829389);a.i(684326);var n=a.i(765090);a.i(852634),a.i(839009);var o=a.i(459088),p=a.i(162611);let q=p.m`
  label {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    user-select: none;
    column-gap: ${({spacing:a})=>a[2]};
  }

  label > input[type='checkbox'] {
    height: 0;
    width: 0;
    opacity: 0;
    position: absolute;
  }

  label > span {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    border: 1px solid ${({colors:a})=>a.neutrals400};
    color: ${({colors:a})=>a.white};
    background-color: transparent;
    will-change: border-color, background-color;
  }

  label > span > wui-icon {
    opacity: 0;
    will-change: opacity;
  }

  label > input[type='checkbox']:checked + span > wui-icon {
    color: ${({colors:a})=>a.white};
  }

  label > input[type='checkbox']:not(:checked) > span > wui-icon {
    color: ${({colors:a})=>a.neutrals900};
  }

  label > input[type='checkbox']:checked + span > wui-icon {
    opacity: 1;
  }

  /* -- Sizes --------------------------------------------------- */
  label[data-size='lg'] > span {
    width: 24px;
    height: 24px;
    min-width: 24px;
    min-height: 24px;
    border-radius: ${({borderRadius:a})=>a[10]};
  }

  label[data-size='md'] > span {
    width: 20px;
    height: 20px;
    min-width: 20px;
    min-height: 20px;
    border-radius: ${({borderRadius:a})=>a[2]};
  }

  label[data-size='sm'] > span {
    width: 16px;
    height: 16px;
    min-width: 16px;
    min-height: 16px;
    border-radius: ${({borderRadius:a})=>a[1]};
  }

  /* -- Focus states --------------------------------------------------- */
  label > input[type='checkbox']:focus-visible + span,
  label > input[type='checkbox']:focus + span {
    border: 1px solid ${({tokens:a})=>a.core.borderAccentPrimary};
    box-shadow: 0px 0px 0px 4px rgba(9, 136, 240, 0.2);
  }

  /* -- Checked states --------------------------------------------------- */
  label > input[type='checkbox']:checked + span {
    background-color: ${({tokens:a})=>a.core.iconAccentPrimary};
    border: 1px solid transparent;
  }

  /* -- Hover states --------------------------------------------------- */
  input[type='checkbox']:not(:checked):not(:disabled) + span:hover {
    border: 1px solid ${({colors:a})=>a.neutrals700};
    background-color: ${({colors:a})=>a.neutrals800};
    box-shadow: none;
  }

  input[type='checkbox']:checked:not(:disabled) + span:hover {
    border: 1px solid transparent;
    background-color: ${({colors:a})=>a.accent080};
    box-shadow: none;
  }

  /* -- Disabled state --------------------------------------------------- */
  label > input[type='checkbox']:checked:disabled + span {
    border: 1px solid transparent;
    opacity: 0.3;
  }

  label > input[type='checkbox']:not(:checked):disabled + span {
    border: 1px solid ${({colors:a})=>a.neutrals700};
  }

  label:has(input[type='checkbox']:disabled) {
    cursor: auto;
  }

  label > input[type='checkbox']:disabled + span {
    cursor: not-allowed;
  }
`;var r=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let s={lg:"md",md:"sm",sm:"sm"},t=class extends k.f{constructor(){super(...arguments),this.inputElementRef=(0,n.J)(),this.checked=void 0,this.disabled=!1,this.size="md"}render(){let a=s[this.size];return g.c`
      <label data-size=${this.size}>
        <input
          ${(0,n.C)(this.inputElementRef)}
          ?checked=${(0,m.f)(this.checked)}
          ?disabled=${this.disabled}
          type="checkbox"
          @change=${this.dispatchChangeEvent}
        />
        <span>
          <wui-icon name="checkmarkBold" size=${a}></wui-icon>
        </span>
        <slot></slot>
      </label>
    `}dispatchChangeEvent(){this.dispatchEvent(new CustomEvent("checkboxChange",{detail:this.inputElementRef.value?.checked,bubbles:!0,composed:!0}))}};t.styles=[o.e,q],r([(0,l.f)({type:Boolean})],t.prototype,"checked",void 0),r([(0,l.f)({type:Boolean})],t.prototype,"disabled",void 0),r([(0,l.f)()],t.prototype,"size",void 0),t=r([(0,j.f)("wui-checkbox")],t),a.i(249536);let u=p.m`
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  wui-checkbox {
    padding: ${({spacing:a})=>a["3"]};
  }
  a {
    text-decoration: none;
    color: ${({tokens:a})=>a.theme.textSecondary};
    font-weight: 500;
  }
`;var v=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let w=class extends f.f{constructor(){super(),this.unsubscribe=[],this.checked=e.state.isLegalCheckboxChecked,this.unsubscribe.push(e.subscribeKey("isLegalCheckboxChecked",a=>{this.checked=a}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let{termsConditionsUrl:a,privacyPolicyUrl:b}=i.f.state,c=i.f.state.features?.legalCheckbox;return(a||b)&&c?g.c`
      <wui-checkbox
        ?checked=${this.checked}
        @checkboxChange=${this.onCheckboxChange.bind(this)}
        data-testid="wui-checkbox"
      >
        <wui-text color="secondary" variant="sm-regular" align="left">
          I agree to our ${this.termsTemplate()} ${this.andTemplate()} ${this.privacyTemplate()}
        </wui-text>
      </wui-checkbox>
    `:null}andTemplate(){let{termsConditionsUrl:a,privacyPolicyUrl:b}=i.f.state;return a&&b?"and":""}termsTemplate(){let{termsConditionsUrl:a}=i.f.state;return a?g.c`<a rel="noreferrer" target="_blank" href=${a}>terms of service</a>`:null}privacyTemplate(){let{privacyPolicyUrl:a}=i.f.state;return a?g.c`<a rel="noreferrer" target="_blank" href=${a}>privacy policy</a>`:null}onCheckboxChange(){e.setIsLegalCheckboxChecked(!this.checked)}};w.styles=[u],v([(0,h.f)()],w.prototype,"checked",void 0),w=v([(0,j.f)("w3m-legal-checkbox")],w),a.s([],729084);var x=f;let y=p.m`
  :host {
    display: block;
    width: 100px;
    height: 100px;
  }

  svg {
    width: 100px;
    height: 100px;
  }

  rect {
    fill: none;
    stroke: ${a=>a.colors.accent100};
    stroke-width: 3px;
    stroke-linecap: round;
    animation: dash 1s linear infinite;
  }

  @keyframes dash {
    to {
      stroke-dashoffset: 0px;
    }
  }
`;var z=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let A=class extends x.f{constructor(){super(...arguments),this.radius=36}render(){return this.svgLoaderTemplate()}svgLoaderTemplate(){let a=this.radius>50?50:this.radius,b=36-a;return g.c`
      <svg viewBox="0 0 110 110" width="110" height="110">
        <rect
          x="2"
          y="2"
          width="106"
          height="106"
          rx=${a}
          stroke-dasharray="${116+b} ${245+b}"
          stroke-dashoffset=${360+1.75*b}
        />
      </svg>
    `}};A.styles=[o.e,y],z([(0,l.f)({type:Number})],A.prototype,"radius",void 0),A=z([(0,j.f)("wui-loading-thumbnail")],A),a.s([],595157)},39299,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119);a.i(234051);var e=a.i(829389);a.i(852634),a.i(839009);var f=a.i(459088),g=a.i(645975);a.i(835902);var h=a.i(315193);let i=h.m`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`;var j=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let k=class extends b.f{constructor(){super(...arguments),this.disabled=!1}render(){return c.c`
      <wui-input-text
        type="email"
        placeholder="Email"
        icon="mail"
        size="lg"
        .disabled=${this.disabled}
        .value=${this.value}
        data-testid="wui-email-input"
        tabIdx=${(0,e.f)(this.tabIdx)}
      ></wui-input-text>
      ${this.templateError()}
    `}templateError(){return this.errorMessage?c.c`<wui-text variant="sm-regular" color="error">${this.errorMessage}</wui-text>`:null}};k.styles=[f.e,i],j([(0,d.f)()],k.prototype,"errorMessage",void 0),j([(0,d.f)({type:Boolean})],k.prototype,"disabled",void 0),j([(0,d.f)()],k.prototype,"value",void 0),j([(0,d.f)()],k.prototype,"tabIdx",void 0),k=j([(0,g.f)("wui-email-input")],k),a.s([],39299)},746650,a=>{a.i(912190),a.s([])},6957,a=>{a.i(835902),a.s([])},923838,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119),e=a.i(56350),f=a.i(675457);a.i(852634),a.i(864380),a.i(839009),a.i(73944);var g=a.i(459088),h=a.i(645975),i=a.i(162611);let j=i.m`
  :host {
    width: 100%;
  }

  button {
    padding: ${({spacing:a})=>a[3]};
    display: flex;
    gap: ${({spacing:a})=>a[3]};
    justify-content: space-between;
    width: 100%;
    border-radius: ${({borderRadius:a})=>a[4]};
    background-color: transparent;
  }

  @media (hover: hover) {
    button:hover:enabled {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }
  }

  button:focus-visible:enabled {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:a})=>a.core.foregroundAccent040};
  }

  button[data-clickable='false'] {
    pointer-events: none;
    background-color: transparent;
  }

  wui-image,
  wui-icon {
    width: ${({spacing:a})=>a[10]};
    height: ${({spacing:a})=>a[10]};
  }

  wui-image {
    border-radius: ${({borderRadius:a})=>a[16]};
  }

  .token-name-container {
    flex: 1;
  }
`;var k=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let l=class extends b.f{constructor(){super(...arguments),this.tokenName="",this.tokenImageUrl="",this.tokenValue=0,this.tokenAmount="0.0",this.tokenCurrency="",this.clickable=!1,this.imageError=!1}render(){return c.c`
      <button data-clickable=${String(this.clickable)}>
        <wui-flex gap="2" alignItems="center">
          ${this.visualTemplate()}
          <wui-flex
            flexDirection="column"
            justifyContent="space-between"
            gap="1"
            class="token-name-container"
          >
            <wui-text variant="md-regular" color="primary" lineClamp="1">
              ${this.tokenName}
            </wui-text>
            <wui-text variant="sm-regular-mono" color="secondary">
              ${f.f.formatNumberToLocalString(this.tokenAmount,4)} ${this.tokenCurrency}
            </wui-text>
          </wui-flex>
        </wui-flex>
        <wui-flex
          flexDirection="column"
          justifyContent="space-between"
          gap="1"
          alignItems="flex-end"
          width="auto"
        >
          <wui-text variant="md-regular-mono" color="primary"
            >$${this.tokenValue.toFixed(2)}</wui-text
          >
          <wui-text variant="sm-regular-mono" color="secondary">
            ${f.f.formatNumberToLocalString(this.tokenAmount,4)}
          </wui-text>
        </wui-flex>
      </button>
    `}updated(a){a.has("tokenImageUrl")&&(this.imageError=!1)}visualTemplate(){return this.tokenName&&this.tokenImageUrl&&!this.imageError?c.c`<wui-image
        alt=${this.tokenName}
        src=${this.tokenImageUrl}
        @onLoadError=${this.handleImageError}
      ></wui-image>`:c.c`<wui-icon name="coinPlaceholder" color="default"></wui-icon>`}handleImageError(){this.imageError=!0}};l.styles=[g.e,g.j,j],k([(0,d.f)()],l.prototype,"tokenName",void 0),k([(0,d.f)()],l.prototype,"tokenImageUrl",void 0),k([(0,d.f)({type:Number})],l.prototype,"tokenValue",void 0),k([(0,d.f)()],l.prototype,"tokenAmount",void 0),k([(0,d.f)()],l.prototype,"tokenCurrency",void 0),k([(0,d.f)({type:Boolean})],l.prototype,"clickable",void 0),k([(0,e.f)()],l.prototype,"imageError",void 0),l=k([(0,h.f)("wui-list-token")],l),a.s([],923838)},221803,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119);a.i(864380);var e=a.i(459088),f=a.i(112699),g=a.i(645975),h=a.i(162611);let i=h.m`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
    border-radius: ${({borderRadius:a})=>a[16]};
    overflow: hidden;
    position: relative;
  }

  :host([data-variant='generated']) {
    --mixed-local-color-1: var(--local-color-1);
    --mixed-local-color-2: var(--local-color-2);
    --mixed-local-color-3: var(--local-color-3);
    --mixed-local-color-4: var(--local-color-4);
    --mixed-local-color-5: var(--local-color-5);
  }

  :host([data-variant='generated']) {
    background: radial-gradient(
      var(--local-radial-circle),
      #fff 0.52%,
      var(--mixed-local-color-5) 31.25%,
      var(--mixed-local-color-3) 51.56%,
      var(--mixed-local-color-2) 65.63%,
      var(--mixed-local-color-1) 82.29%,
      var(--mixed-local-color-4) 100%
    );
  }

  :host([data-variant='default']) {
    background: radial-gradient(
      75.29% 75.29% at 64.96% 24.36%,
      #fff 0.52%,
      #f5ccfc 31.25%,
      #dba4f5 51.56%,
      #9a8ee8 65.63%,
      #6493da 82.29%,
      #6ebdea 100%
    );
  }
`;var j=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let k=class extends b.f{constructor(){super(...arguments),this.imageSrc=void 0,this.alt=void 0,this.address=void 0,this.size="xl"}render(){let a={inherit:"inherit",xxs:"3",xs:"5",sm:"6",md:"8",mdl:"8",lg:"10",xl:"16",xxl:"20"};return this.style.cssText=`
    --local-width: var(--apkt-spacing-${a[this.size??"xl"]});
    --local-height: var(--apkt-spacing-${a[this.size??"xl"]});
    `,c.c`${this.visualTemplate()}`}visualTemplate(){if(this.imageSrc)return this.dataset.variant="image",c.c`<wui-image src=${this.imageSrc} alt=${this.alt??"avatar"}></wui-image>`;if(this.address){this.dataset.variant="generated";let a=f.f.generateAvatarColors(this.address);return this.style.cssText+=`
 ${a}`,null}return this.dataset.variant="default",null}};k.styles=[e.e,i],j([(0,d.f)()],k.prototype,"imageSrc",void 0),j([(0,d.f)()],k.prototype,"alt",void 0),j([(0,d.f)()],k.prototype,"address",void 0),j([(0,d.f)()],k.prototype,"size",void 0),k=j([(0,g.f)("wui-avatar")],k),a.s([],221803)},835902,a=>{a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119);a.i(234051);var e=a.i(829389);a.i(684326);var f=a.i(765090);a.i(852634),a.i(839009);var g=a.i(459088),h=a.i(645975),i=a.i(162611);let j=i.m`
  :host {
    position: relative;
    width: 100%;
    display: inline-flex;
    flex-direction: column;
    gap: ${({spacing:a})=>a[3]};
    color: ${({tokens:a})=>a.theme.textPrimary};
    caret-color: ${({tokens:a})=>a.core.textAccentPrimary};
  }

  .wui-input-text-container {
    position: relative;
    display: flex;
  }

  input {
    width: 100%;
    border-radius: ${({borderRadius:a})=>a[4]};
    color: inherit;
    background: transparent;
    border: 1px solid ${({tokens:a})=>a.theme.borderPrimary};
    caret-color: ${({tokens:a})=>a.core.textAccentPrimary};
    padding: ${({spacing:a})=>a[3]} ${({spacing:a})=>a[3]}
      ${({spacing:a})=>a[3]} ${({spacing:a})=>a[10]};
    font-size: ${({textSize:a})=>a.large};
    line-height: ${({typography:a})=>a["lg-regular"].lineHeight};
    letter-spacing: ${({typography:a})=>a["lg-regular"].letterSpacing};
    font-weight: ${({fontWeight:a})=>a.regular};
    font-family: ${({fontFamily:a})=>a.regular};
  }

  input[data-size='lg'] {
    padding: ${({spacing:a})=>a[4]} ${({spacing:a})=>a[3]}
      ${({spacing:a})=>a[4]} ${({spacing:a})=>a[10]};
  }

  @media (hover: hover) and (pointer: fine) {
    input:hover:enabled {
      border: 1px solid ${({tokens:a})=>a.theme.borderSecondary};
    }
  }

  input:disabled {
    cursor: unset;
    border: 1px solid ${({tokens:a})=>a.theme.borderPrimary};
  }

  input::placeholder {
    color: ${({tokens:a})=>a.theme.textSecondary};
  }

  input:focus:enabled {
    border: 1px solid ${({tokens:a})=>a.theme.borderSecondary};
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    -webkit-box-shadow: 0px 0px 0px 4px ${({tokens:a})=>a.core.foregroundAccent040};
    -moz-box-shadow: 0px 0px 0px 4px ${({tokens:a})=>a.core.foregroundAccent040};
    box-shadow: 0px 0px 0px 4px ${({tokens:a})=>a.core.foregroundAccent040};
  }

  div.wui-input-text-container:has(input:disabled) {
    opacity: 0.5;
  }

  wui-icon.wui-input-text-left-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    left: ${({spacing:a})=>a[4]};
    color: ${({tokens:a})=>a.theme.iconDefault};
  }

  button.wui-input-text-submit-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: ${({spacing:a})=>a[3]};
    width: 24px;
    height: 24px;
    border: none;
    background: transparent;
    border-radius: ${({borderRadius:a})=>a[2]};
    color: ${({tokens:a})=>a.core.textAccentPrimary};
  }

  button.wui-input-text-submit-button:disabled {
    opacity: 1;
  }

  button.wui-input-text-submit-button.loading wui-icon {
    animation: spin 1s linear infinite;
  }

  button.wui-input-text-submit-button:hover {
    background: ${({tokens:a})=>a.core.foregroundAccent010};
  }

  input:has(+ .wui-input-text-submit-button) {
    padding-right: ${({spacing:a})=>a[12]};
  }

  input[type='number'] {
    -moz-appearance: textfield;
  }

  input[type='search']::-webkit-search-decoration,
  input[type='search']::-webkit-search-cancel-button,
  input[type='search']::-webkit-search-results-button,
  input[type='search']::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  /* -- Keyframes --------------------------------------------------- */
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;var k=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let l=class extends b.f{constructor(){super(...arguments),this.inputElementRef=(0,f.J)(),this.disabled=!1,this.loading=!1,this.placeholder="",this.type="text",this.value="",this.size="md"}render(){return c.c` <div class="wui-input-text-container">
        ${this.templateLeftIcon()}
        <input
          data-size=${this.size}
          ${(0,f.C)(this.inputElementRef)}
          data-testid="wui-input-text"
          type=${this.type}
          enterkeyhint=${(0,e.f)(this.enterKeyHint)}
          ?disabled=${this.disabled}
          placeholder=${this.placeholder}
          @input=${this.dispatchInputChangeEvent.bind(this)}
          @keydown=${this.onKeyDown}
          .value=${this.value||""}
        />
        ${this.templateSubmitButton()}
        <slot class="wui-input-text-slot"></slot>
      </div>
      ${this.templateError()} ${this.templateWarning()}`}templateLeftIcon(){return this.icon?c.c`<wui-icon
        class="wui-input-text-left-icon"
        size="md"
        data-size=${this.size}
        color="inherit"
        name=${this.icon}
      ></wui-icon>`:null}templateSubmitButton(){return this.onSubmit?c.c`<button
        class="wui-input-text-submit-button ${this.loading?"loading":""}"
        @click=${this.onSubmit?.bind(this)}
        ?disabled=${this.disabled||this.loading}
      >
        ${this.loading?c.c`<wui-icon name="spinner" size="md"></wui-icon>`:c.c`<wui-icon name="chevronRight" size="md"></wui-icon>`}
      </button>`:null}templateError(){return this.errorText?c.c`<wui-text variant="sm-regular" color="error">${this.errorText}</wui-text>`:null}templateWarning(){return this.warningText?c.c`<wui-text variant="sm-regular" color="warning">${this.warningText}</wui-text>`:null}dispatchInputChangeEvent(){this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value?.value,bubbles:!0,composed:!0}))}};l.styles=[g.e,g.j,j],k([(0,d.f)()],l.prototype,"icon",void 0),k([(0,d.f)({type:Boolean})],l.prototype,"disabled",void 0),k([(0,d.f)({type:Boolean})],l.prototype,"loading",void 0),k([(0,d.f)()],l.prototype,"placeholder",void 0),k([(0,d.f)()],l.prototype,"type",void 0),k([(0,d.f)()],l.prototype,"value",void 0),k([(0,d.f)()],l.prototype,"errorText",void 0),k([(0,d.f)()],l.prototype,"warningText",void 0),k([(0,d.f)()],l.prototype,"onSubmit",void 0),k([(0,d.f)()],l.prototype,"size",void 0),k([(0,d.f)({attribute:!1})],l.prototype,"onKeyDown",void 0),l=k([(0,h.f)("wui-input-text")],l),a.s([],835902)},245953,(a,b,c)=>{var d={single_source_shortest_paths:function(a,b,c){var e,f,g,h,i,j,k,l={},m={};m[b]=0;var n=d.PriorityQueue.make();for(n.push(b,0);!n.empty();)for(g in f=(e=n.pop()).value,h=e.cost,i=a[f]||{})i.hasOwnProperty(g)&&(j=h+i[g],k=m[g],(void 0===m[g]||k>j)&&(m[g]=j,n.push(g,j),l[g]=f));if(void 0!==c&&void 0===m[c])throw Error(["Could not find a path from ",b," to ",c,"."].join(""));return l},extract_shortest_path_from_predecessor_list:function(a,b){for(var c=[],d=b;d;)c.push(d),a[d],d=a[d];return c.reverse(),c},find_path:function(a,b,c){var e=d.single_source_shortest_paths(a,b,c);return d.extract_shortest_path_from_predecessor_list(e,c)},PriorityQueue:{make:function(a){var b,c=d.PriorityQueue,e={};for(b in a=a||{},c)c.hasOwnProperty(b)&&(e[b]=c[b]);return e.queue=[],e.sorter=a.sorter||c.default_sorter,e},default_sorter:function(a,b){return a.cost-b.cost},push:function(a,b){this.queue.push({value:a,cost:b}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};b.exports=d},84770,(a,b,c)=>{b.exports=function(a){for(var b=[],c=a.length,d=0;d<c;d++){var e=a.charCodeAt(d);if(e>=55296&&e<=56319&&c>d+1){var f=a.charCodeAt(d+1);f>=56320&&f<=57343&&(e=(e-55296)*1024+f-56320+65536,d+=1)}if(e<128){b.push(e);continue}if(e<2048){b.push(e>>6|192),b.push(63&e|128);continue}if(e<55296||e>=57344&&e<65536){b.push(e>>12|224),b.push(e>>6&63|128),b.push(63&e|128);continue}if(e>=65536&&e<=1114111){b.push(e>>18|240),b.push(e>>12&63|128),b.push(e>>6&63|128),b.push(63&e|128);continue}b.push(239,191,189)}return new Uint8Array(b).buffer}},684326,765090,a=>{var b=a.i(654479);let{I:c}=b.e;var d=a.i(391909);let e=(a,b)=>{let c=a._$AN;if(void 0===c)return!1;for(let a of c)a._$AO?.(b,!1),e(a,b);return!0},f=a=>{let b,c;do{if(void 0===(b=a._$AM))break;(c=b._$AN).delete(a),a=b}while(0===c?.size)},g=a=>{for(let b;b=a._$AM;a=b){let c=b._$AN;if(void 0===c)b._$AN=c=new Set;else if(c.has(a))break;c.add(a),j(b)}};function h(a){void 0!==this._$AN?(f(this),this._$AM=a,g(this)):this._$AM=a}function i(a,b=!1,c=0){let d=this._$AH,g=this._$AN;if(void 0!==g&&0!==g.size)if(b)if(Array.isArray(d))for(let a=c;a<d.length;a++)e(d[a],!1),f(d[a]);else null!=d&&(e(d,!1),f(d));else e(this,a)}let j=a=>{a.type==d.x.CHILD&&(a._$AP??=i,a._$AQ??=h)};class k extends d.C{constructor(){super(...arguments),this._$AN=void 0}_$AT(a,b,c){super._$AT(a,b,c),g(this),this.isConnected=a._$AU}_$AO(a,b=!0){a!==this.isConnected&&(this.isConnected=a,a?this.reconnected?.():this.disconnected?.()),b&&(e(this,a),f(this))}setValue(a){if(void 0===this._$Ct.strings)this._$Ct._$AI(a,this);else{let b=[...this._$Ct._$AH];b[this._$Ci]=a,this._$Ct._$AI(b,this,0)}}disconnected(){}reconnected(){}}class l{}let m=new WeakMap,n=(0,d.l)(class extends k{render(a){return b.i}update(a,[c]){let d=c!==this.G;return d&&this.rt(void 0),(d||this.lt!==this.ct)&&(this.G=c,this.ht=a.options?.host,this.rt(this.ct=a.element)),b.i}rt(a){if(void 0!==this.G)if(this.isConnected||(a=void 0),"function"==typeof this.G){let b=this.ht??globalThis,c=m.get(b);void 0===c&&(c=new WeakMap,m.set(b,c)),void 0!==c.get(this.G)&&this.G.call(this.ht,void 0),c.set(this.G,a),void 0!==a&&this.G.call(this.ht,a)}else this.G.value=a}get lt(){return"function"==typeof this.G?m.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});a.s(["C",0,n,"J",0,()=>new l],765090),a.s([],684326)}]);})()