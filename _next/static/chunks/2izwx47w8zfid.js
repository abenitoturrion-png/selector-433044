(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,814323,a=>{"use strict";a.i(812207);var b=a.i(108285),c=a.i(654479);a.i(374576);var d=a.i(120119),e=a.i(56350);a.i(234051);var f=a.i(829389),g=a.i(34146),h=a.i(825520),i=a.i(555456),j=a.i(35999),k=a.i(733094),l=a.i(582083),m=a.i(512871);let n={isUnsupportedChainView:()=>"UnsupportedChain"===l.f.state.view||"SwitchNetwork"===l.f.state.view&&l.f.state.history.includes("UnsupportedChain"),async safeClose(){this.isUnsupportedChainView()||await m.f.isSIWXCloseDisabled()?j.f.shake():(("DataCapture"===l.f.state.view||"DataCaptureOtpConfirm"===l.f.state.view)&&k.f.disconnect(),j.f.close())}};var o=a.i(90570),p=a.i(193085),q=a.i(365801),r=a.i(742710),s=a.i(447583),t=a.i(431315),u=a.i(357875),v=a.i(973653),w=a.i(885021),x=a.i(148934),y=a.i(429926),z=a.i(141836);let A={getGasPriceInEther:(a,b)=>Number(b*a)/1e18,getGasPriceInUSD(a,b,c){let d=A.getGasPriceInEther(b,c);return s.f.bigNumber(a).times(d).toNumber()},getPriceImpact({sourceTokenAmount:a,sourceTokenPriceInUSD:b,toTokenPriceInUSD:c,toTokenAmount:d}){let e=s.f.bigNumber(a).times(b),f=s.f.bigNumber(d).times(c);return e.minus(f).div(e).times(100).toNumber()},getMaxSlippage(a,b){let c=s.f.bigNumber(a).div(100);return s.f.multiply(b,c).toNumber()},getProviderFee:(a,b=.0085)=>s.f.bigNumber(a).times(b).toString(),isInsufficientNetworkTokenForGas:(a,b)=>!!s.f.bigNumber(a).eq(0)||s.f.bigNumber(s.f.bigNumber(b||"0")).gt(a),isInsufficientSourceTokenForSwap(a,b,c){let d=c?.find(a=>a.address===b)?.quantity?.numeric;return s.f.bigNumber(d||"0").lt(a)}};var B=a.i(740579),C=a.i(540187),D=a.i(843747),E=a.i(506634);let F={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:x.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},G=(0,q.s)({...F}),H={state:G,subscribe:a=>(0,q.i)(G,()=>a(G)),subscribeKey:(a,b)=>(0,r.T)(G,a,b),getParams(){let a=h.f.state.activeChain,b=h.f.getAccountData(a)?.caipAddress??h.f.state.activeCaipAddress,c=y.f.getPlainAddress(b),d=(0,w.f)(),e=i.f.getConnectorId(h.f.state.activeChain);if(!c)throw Error("No address found to swap the tokens from.");let f=!G.toToken?.address||!G.toToken?.decimals,g=!G.sourceToken?.address||!G.sourceToken?.decimals||!s.f.bigNumber(G.sourceTokenAmount).gt(0),j=!G.sourceTokenAmount;return{networkAddress:d,fromAddress:c,fromCaipAddress:b,sourceTokenAddress:G.sourceToken?.address,toTokenAddress:G.toToken?.address,toTokenAmount:G.toTokenAmount,toTokenDecimals:G.toToken?.decimals,sourceTokenAmount:G.sourceTokenAmount,sourceTokenDecimals:G.sourceToken?.decimals,invalidToToken:f,invalidSourceToken:g,invalidSourceTokenAmount:j,availableToSwap:b&&!f&&!g&&!j,isAuthConnector:e===t.f.CONNECTOR_ID.AUTH}},async setSourceToken(a){if(!a){G.sourceToken=a,G.sourceTokenAmount="",G.sourceTokenPriceInUSD=0;return}G.sourceToken=a,await I.setTokenPrice(a.address,"sourceToken")},setSourceTokenAmount(a){G.sourceTokenAmount=a},async setToToken(a){if(!a){G.toToken=a,G.toTokenAmount="",G.toTokenPriceInUSD=0;return}G.toToken=a,await I.setTokenPrice(a.address,"toToken")},setToTokenAmount(a){G.toTokenAmount=a?s.f.toFixed(a,6):""},async setTokenPrice(a,b){let c=G.tokensPriceMap[a]||0;c||(G.loadingPrices=!0,c=await I.getAddressPrice(a)),"sourceToken"===b?G.sourceTokenPriceInUSD=c:"toToken"===b&&(G.toTokenPriceInUSD=c),G.loadingPrices&&(G.loadingPrices=!1),I.getParams().availableToSwap&&!G.switchingTokens&&I.swapTokens()},async switchTokens(){if(!G.initializing&&G.initialized&&!G.switchingTokens){G.switchingTokens=!0;try{let a=G.toToken?{...G.toToken}:void 0,b=G.sourceToken?{...G.sourceToken}:void 0,c=a&&""===G.toTokenAmount?"1":G.toTokenAmount;I.setSourceTokenAmount(c),I.setToTokenAmount(""),await I.setSourceToken(a),await I.setToToken(b),G.switchingTokens=!1,I.swapTokens()}catch(a){throw G.switchingTokens=!1,a}}},resetState(){G.myTokensWithBalance=F.myTokensWithBalance,G.tokensPriceMap=F.tokensPriceMap,G.initialized=F.initialized,G.initializing=F.initializing,G.switchingTokens=F.switchingTokens,G.sourceToken=F.sourceToken,G.sourceTokenAmount=F.sourceTokenAmount,G.sourceTokenPriceInUSD=F.sourceTokenPriceInUSD,G.toToken=F.toToken,G.toTokenAmount=F.toTokenAmount,G.toTokenPriceInUSD=F.toTokenPriceInUSD,G.networkPrice=F.networkPrice,G.networkTokenSymbol=F.networkTokenSymbol,G.networkBalanceInUSD=F.networkBalanceInUSD,G.inputError=F.inputError},resetValues(){let{networkAddress:a}=I.getParams(),b=G.tokens?.find(b=>b.address===a);I.setSourceToken(b),I.setToToken(void 0)},getApprovalLoadingState:()=>G.loadingApprovalTransaction,clearError(){G.transactionError=void 0},async initializeState(){if(!G.initializing){if(G.initializing=!0,!G.initialized)try{await I.fetchTokens(),G.initialized=!0}catch(a){G.initialized=!1,p.f.showError("Failed to initialize swap"),l.f.goBack()}G.initializing=!1}},async fetchTokens(){let{networkAddress:a}=I.getParams();await I.getNetworkTokenPrice(),await I.getMyTokensWithBalance();let b=G.myTokensWithBalance?.find(b=>b.address===a);b&&(G.networkTokenSymbol=b.symbol,I.setSourceToken(b),I.setSourceTokenAmount("0"))},async getTokenList(){let a=h.f.state.activeCaipNetwork?.caipNetworkId;if(G.caipNetworkId!==a||!G.tokens)try{G.tokensLoading=!0;let b=await z.f.getTokenList(a);G.tokens=b,G.caipNetworkId=a,G.popularTokens=b.sort((a,b)=>a.symbol<b.symbol?-1:+(a.symbol>b.symbol));let c=(a&&x.W.SUGGESTED_TOKENS_BY_CHAIN?.[a]||[]).map(a=>b.find(b=>b.symbol===a)).filter(a=>!!a),d=(x.W.SWAP_SUGGESTED_TOKENS||[]).map(a=>b.find(b=>b.symbol===a)).filter(a=>!!a).filter(a=>!c.some(b=>b.address===a.address));G.suggestedTokens=[...c,...d]}catch(a){G.tokens=[],G.popularTokens=[],G.suggestedTokens=[]}finally{G.tokensLoading=!1}},async getAddressPrice(a){let b=G.tokensPriceMap[a];if(b)return b;let c=await D.f.fetchTokenPrice({addresses:[a]}),d=c?.fungibles||[],e=[...G.tokens||[],...G.myTokensWithBalance||[]],f=e?.find(b=>b.address===a)?.symbol,g=parseFloat((d.find(a=>a.symbol.toLowerCase()===f?.toLowerCase())?.price||0).toString());return G.tokensPriceMap[a]=g,g},async getNetworkTokenPrice(){let{networkAddress:a}=I.getParams(),b=await D.f.fetchTokenPrice({addresses:[a]}).catch(()=>(p.f.showError("Failed to fetch network token price"),{fungibles:[]})),c=b.fungibles?.[0],d=c?.price.toString()||"0";G.tokensPriceMap[a]=parseFloat(d),G.networkTokenSymbol=c?.symbol||"",G.networkPrice=d},async getMyTokensWithBalance(a){let b=await v.f.getMyTokensWithBalance({forceUpdate:a,caipNetwork:h.f.state.activeCaipNetwork,address:h.f.getAccountData()?.address}),c=z.f.mapBalancesToSwapTokens(b);c&&(await I.getInitialGasPrice(),I.setBalances(c))},setBalances(a){let{networkAddress:b}=I.getParams(),c=h.f.state.activeCaipNetwork;if(!c)return;let d=a.find(a=>a.address===b);a.forEach(a=>{G.tokensPriceMap[a.address]=a.price||0}),G.myTokensWithBalance=a.filter(a=>a.address.startsWith(c.caipNetworkId)),G.networkBalanceInUSD=d?s.f.multiply(d.quantity.numeric,d.price).toString():"0"},async getInitialGasPrice(){let a=await z.f.fetchGasPrice();if(!a)return{gasPrice:null,gasPriceInUSD:null};switch(h.f.state?.activeCaipNetwork?.chainNamespace){case t.f.CHAIN.SOLANA:return G.gasFee=a.standard??"0",G.gasPriceInUSD=s.f.multiply(a.standard,G.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(G.gasFee),gasPriceInUSD:Number(G.gasPriceInUSD)};case t.f.CHAIN.EVM:default:let b=a.standard??"0",c=BigInt(b),d=BigInt(15e4),e=A.getGasPriceInUSD(G.networkPrice,d,c);return G.gasFee=b,G.gasPriceInUSD=e,{gasPrice:c,gasPriceInUSD:e}}},async swapTokens(){let a=h.f.getAccountData()?.address,b=G.sourceToken,c=G.toToken,d=s.f.bigNumber(G.sourceTokenAmount).gt(0);if(d||I.setToTokenAmount(""),!c||!b||G.loadingPrices||!d||!a)return;G.loadingQuote=!0;let e=s.f.bigNumber(G.sourceTokenAmount).times(10**b.decimals).round(0).toFixed(0);try{let d=await D.f.fetchSwapQuote({userAddress:a,from:b.address,to:c.address,gasPrice:G.gasFee,amount:e.toString()});G.loadingQuote=!1;let f=d?.quotes?.[0]?.toAmount;if(!f)return void C.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let g=s.f.bigNumber(f).div(10**c.decimals).toString();I.setToTokenAmount(g),I.hasInsufficientToken(G.sourceTokenAmount,b.address)?G.inputError="Insufficient balance":(G.inputError=void 0,I.setTransactionDetails())}catch(b){let a=await z.f.handleSwapError(b);G.loadingQuote=!1,G.inputError=a||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:a,availableToSwap:b}=I.getParams(),c=G.sourceToken,d=G.toToken;if(a&&b&&c&&d&&!G.loadingQuote)try{let b;return G.loadingBuildTransaction=!0,b=await z.f.fetchSwapAllowance({userAddress:a,tokenAddress:c.address,sourceTokenAmount:G.sourceTokenAmount,sourceTokenDecimals:c.decimals})?await I.createSwapTransaction():await I.createAllowanceTransaction(),G.loadingBuildTransaction=!1,G.fetchError=!1,b}catch(a){l.f.goBack(),p.f.showError("Failed to check allowance"),G.loadingBuildTransaction=!1,G.approvalTransaction=void 0,G.swapTransaction=void 0,G.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:a,sourceTokenAddress:b,toTokenAddress:c}=I.getParams();if(a&&c){if(!b)throw Error("createAllowanceTransaction - No source token address found.");try{let d=await D.f.generateApproveCalldata({from:b,to:c,userAddress:a}),e=y.f.getPlainAddress(d.tx.from);if(!e)throw Error("SwapController:createAllowanceTransaction - address is required");let f={data:d.tx.data,to:e,gasPrice:BigInt(d.tx.eip155.gasPrice),value:BigInt(d.tx.value),toAmount:G.toTokenAmount};return G.swapTransaction=void 0,G.approvalTransaction={data:f.data,to:f.to,gasPrice:f.gasPrice,value:f.value,toAmount:f.toAmount},{data:f.data,to:f.to,gasPrice:f.gasPrice,value:f.value,toAmount:f.toAmount}}catch(a){l.f.goBack(),p.f.showError("Failed to create approval transaction"),G.approvalTransaction=void 0,G.swapTransaction=void 0,G.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:a,fromCaipAddress:b,sourceTokenAmount:c}=I.getParams(),d=G.sourceToken,e=G.toToken;if(!b||!c||!d||!e)return;let f=k.f.parseUnits(c,d.decimals)?.toString();try{let c=await D.f.generateSwapCalldata({userAddress:b,from:d.address,to:e.address,amount:f,disableEstimate:!0}),g=d.address===a,h=BigInt(c.tx.eip155.gas),i=BigInt(c.tx.eip155.gasPrice),j=y.f.getPlainAddress(c.tx.to);if(!j)throw Error("SwapController:createSwapTransaction - address is required");let k={data:c.tx.data,to:j,gas:h,gasPrice:i,value:g?BigInt(f??"0"):BigInt("0"),toAmount:G.toTokenAmount};return G.gasPriceInUSD=A.getGasPriceInUSD(G.networkPrice,h,i),G.approvalTransaction=void 0,G.swapTransaction=k,k}catch(a){l.f.goBack(),p.f.showError("Failed to create transaction"),G.approvalTransaction=void 0,G.swapTransaction=void 0,G.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){p.f.showLoading("Approve limit increase in your wallet"),l.f.replace("SwapPreview")},async sendTransactionForApproval(a){let{fromAddress:b,isAuthConnector:c}=I.getParams();G.loadingApprovalTransaction=!0,c?l.f.pushTransactionStack({onSuccess:I.onEmbeddedWalletApprovalSuccess}):p.f.showLoading("Approve limit increase in your wallet");try{await k.f.sendTransaction({address:b,to:a.to,data:a.data,value:a.value,chainNamespace:t.f.CHAIN.EVM}),await I.swapTokens(),await I.getTransaction(),G.approvalTransaction=void 0,G.loadingApprovalTransaction=!1}catch(a){G.transactionError=a?.displayMessage,G.loadingApprovalTransaction=!1,p.f.showError(a?.displayMessage||"Transaction error"),E.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:a?.displayMessage||a?.message||"Unknown",network:h.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:I.state.sourceToken?.symbol||"",swapToToken:I.state.toToken?.symbol||"",swapFromAmount:I.state.sourceTokenAmount||"",swapToAmount:I.state.toTokenAmount||"",isSmartAccount:(0,w.P)(t.f.CHAIN.EVM)===u.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(a){if(!a)return;let{fromAddress:b,toTokenAmount:c,isAuthConnector:d}=I.getParams();G.loadingTransaction=!0;let e=`Swapping ${G.sourceToken?.symbol} to ${s.f.formatNumberToLocalString(c,3)} ${G.toToken?.symbol}`,f=`Swapped ${G.sourceToken?.symbol} to ${s.f.formatNumberToLocalString(c,3)} ${G.toToken?.symbol}`;d?l.f.pushTransactionStack({onSuccess(){l.f.replace("Account"),p.f.showLoading(e),H.resetState()}}):p.f.showLoading("Confirm transaction in your wallet");try{let c=[G.sourceToken?.address,G.toToken?.address].join(","),e=await k.f.sendTransaction({address:b,to:a.to,data:a.data,value:a.value,chainNamespace:t.f.CHAIN.EVM});return G.loadingTransaction=!1,p.f.showSuccess(f),E.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:h.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:I.state.sourceToken?.symbol||"",swapToToken:I.state.toToken?.symbol||"",swapFromAmount:I.state.sourceTokenAmount||"",swapToAmount:I.state.toTokenAmount||"",isSmartAccount:(0,w.P)(t.f.CHAIN.EVM)===u.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),H.resetState(),d||l.f.replace("Account"),H.getMyTokensWithBalance(c),e}catch(a){G.transactionError=a?.displayMessage,G.loadingTransaction=!1,p.f.showError(a?.displayMessage||"Transaction error"),E.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:a?.displayMessage||a?.message||"Unknown",network:h.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:I.state.sourceToken?.symbol||"",swapToToken:I.state.toToken?.symbol||"",swapFromAmount:I.state.sourceTokenAmount||"",swapToAmount:I.state.toTokenAmount||"",isSmartAccount:(0,w.P)(t.f.CHAIN.EVM)===u.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(a,b)=>A.isInsufficientSourceTokenForSwap(a,b,G.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:a,toTokenDecimals:b}=I.getParams();a&&b&&(G.gasPriceInUSD=A.getGasPriceInUSD(G.networkPrice,BigInt(G.gasFee),BigInt(15e4)),G.priceImpact=A.getPriceImpact({sourceTokenAmount:G.sourceTokenAmount,sourceTokenPriceInUSD:G.sourceTokenPriceInUSD,toTokenPriceInUSD:G.toTokenPriceInUSD,toTokenAmount:G.toTokenAmount}),G.maxSlippage=A.getMaxSlippage(G.slippage,G.toTokenAmount),G.providerFee=A.getProviderFee(G.sourceTokenAmount))}},I=(0,B.O)(H);var J=a.i(460004);a.i(546278);var K=a.i(347703),L=a.i(321398),M=a.i(856867),N=a.i(386357),O=b;let P=N.m`
  :host {
    display: block;
    border-radius: clamp(0px, ${({borderRadius:a})=>a["8"]}, 44px);
    box-shadow: 0 0 0 1px ${({tokens:a})=>a.theme.foregroundPrimary};
    overflow: hidden;
  }
`,Q=class extends O.f{render(){return c.c`<slot></slot>`}};Q.styles=[M.e,P],Q=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,L.f)("wui-card")],Q),a.i(286799);var R=b,S=b;a.i(273380),a.i(745044),a.i(346859);let T=N.m`
  :host {
    width: 100%;
  }

  :host > wui-flex {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({spacing:a})=>a[2]};
    padding: ${({spacing:a})=>a[3]};
    border-radius: ${({borderRadius:a})=>a[6]};
    border: 1px solid ${({tokens:a})=>a.theme.borderPrimary};
    box-sizing: border-box;
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.25);
    color: ${({tokens:a})=>a.theme.textPrimary};
  }

  :host > wui-flex[data-type='info'] {
    .icon-box {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};

      wui-icon {
        color: ${({tokens:a})=>a.theme.iconDefault};
      }
    }
  }
  :host > wui-flex[data-type='success'] {
    .icon-box {
      background-color: ${({tokens:a})=>a.core.backgroundSuccess};

      wui-icon {
        color: ${({tokens:a})=>a.core.borderSuccess};
      }
    }
  }
  :host > wui-flex[data-type='warning'] {
    .icon-box {
      background-color: ${({tokens:a})=>a.core.backgroundWarning};

      wui-icon {
        color: ${({tokens:a})=>a.core.borderWarning};
      }
    }
  }
  :host > wui-flex[data-type='error'] {
    .icon-box {
      background-color: ${({tokens:a})=>a.core.backgroundError};

      wui-icon {
        color: ${({tokens:a})=>a.core.borderError};
      }
    }
  }

  wui-flex {
    width: 100%;
  }

  wui-text {
    word-break: break-word;
    flex: 1;
  }

  .close {
    cursor: pointer;
    color: ${({tokens:a})=>a.theme.iconDefault};
  }

  .icon-box {
    height: 40px;
    width: 40px;
    border-radius: ${({borderRadius:a})=>a["2"]};
    background-color: var(--local-icon-bg-value);
  }
`;var U=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let V={info:"info",success:"checkmark",warning:"warningCircle",error:"warning"},W=class extends S.f{constructor(){super(...arguments),this.message="",this.type="info"}render(){return c.c`
      <wui-flex
        data-type=${(0,f.f)(this.type)}
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
        gap="2"
      >
        <wui-flex columnGap="2" flexDirection="row" alignItems="center">
          <wui-flex
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            class="icon-box"
          >
            <wui-icon color="inherit" size="md" name=${V[this.type]}></wui-icon>
          </wui-flex>
          <wui-text variant="md-medium" color="inherit" data-testid="wui-alertbar-text"
            >${this.message}</wui-text
          >
        </wui-flex>
        <wui-icon
          class="close"
          color="inherit"
          size="sm"
          name="close"
          @click=${this.onClose}
        ></wui-icon>
      </wui-flex>
    `}onClose(){C.f.close()}};W.styles=[M.e,T],U([(0,d.f)()],W.prototype,"message",void 0),U([(0,d.f)()],W.prototype,"type",void 0),W=U([(0,L.f)("wui-alertbar")],W);let X=N.m`
  :host {
    display: block;
    position: absolute;
    top: ${({spacing:a})=>a["3"]};
    left: ${({spacing:a})=>a["4"]};
    right: ${({spacing:a})=>a["4"]};
    opacity: 0;
    pointer-events: none;
  }
`;var Y=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let Z={info:{backgroundColor:"fg-350",iconColor:"fg-325",icon:"info"},success:{backgroundColor:"success-glass-reown-020",iconColor:"success-125",icon:"checkmark"},warning:{backgroundColor:"warning-glass-reown-020",iconColor:"warning-100",icon:"warningCircle"},error:{backgroundColor:"error-glass-reown-020",iconColor:"error-125",icon:"warning"}},$=class extends R.f{constructor(){super(),this.unsubscribe=[],this.open=C.f.state.open,this.onOpen(!0),this.unsubscribe.push(C.f.subscribeKey("open",a=>{this.open=a,this.onOpen(!1)}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let{message:a,variant:b}=C.f.state,d=Z[b];return c.c`
      <wui-alertbar
        message=${a}
        backgroundColor=${d?.backgroundColor}
        iconColor=${d?.iconColor}
        icon=${d?.icon}
        type=${b}
      ></wui-alertbar>
    `}onOpen(a){this.open?(this.animate([{opacity:0,transform:"scale(0.85)"},{opacity:1,transform:"scale(1)"}],{duration:150,fill:"forwards",easing:"ease"}),this.style.cssText="pointer-events: auto"):a||(this.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(0.85)"}],{duration:150,fill:"forwards",easing:"ease"}),this.style.cssText="pointer-events: none")}};$.styles=X,Y([(0,e.f)()],$.prototype,"open",void 0),$=Y([(0,L.f)("w3m-alertbar")],$);var _=b,aa=a.i(180691),ab=a.i(74018),ac=b;let ad=N.m`
  :host {
    position: relative;
  }

  button {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: transparent;
    padding: ${({spacing:a})=>a[1]};
  }

  /* -- Colors --------------------------------------------------- */
  button[data-type='accent'] wui-icon {
    color: ${({tokens:a})=>a.core.iconAccentPrimary};
  }

  button[data-type='neutral'][data-variant='primary'] wui-icon {
    color: ${({tokens:a})=>a.theme.iconInverse};
  }

  button[data-type='neutral'][data-variant='secondary'] wui-icon {
    color: ${({tokens:a})=>a.theme.iconDefault};
  }

  button[data-type='success'] wui-icon {
    color: ${({tokens:a})=>a.core.iconSuccess};
  }

  button[data-type='error'] wui-icon {
    color: ${({tokens:a})=>a.core.iconError};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='xs'] {
    width: 16px;
    height: 16px;

    border-radius: ${({borderRadius:a})=>a[1]};
  }

  button[data-size='sm'] {
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:a})=>a[1]};
  }

  button[data-size='md'] {
    width: 24px;
    height: 24px;
    border-radius: ${({borderRadius:a})=>a[2]};
  }

  button[data-size='lg'] {
    width: 28px;
    height: 28px;
    border-radius: ${({borderRadius:a})=>a[2]};
  }

  button[data-size='xs'] wui-icon {
    width: 8px;
    height: 8px;
  }

  button[data-size='sm'] wui-icon {
    width: 12px;
    height: 12px;
  }

  button[data-size='md'] wui-icon {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] wui-icon {
    width: 20px;
    height: 20px;
  }

  /* -- Hover --------------------------------------------------- */
  @media (hover: hover) {
    button[data-type='accent']:hover:enabled {
      background-color: ${({tokens:a})=>a.core.foregroundAccent010};
    }

    button[data-variant='primary'][data-type='neutral']:hover:enabled {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }

    button[data-variant='secondary'][data-type='neutral']:hover:enabled {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }

    button[data-type='success']:hover:enabled {
      background-color: ${({tokens:a})=>a.core.backgroundSuccess};
    }

    button[data-type='error']:hover:enabled {
      background-color: ${({tokens:a})=>a.core.backgroundError};
    }
  }

  /* -- Focus --------------------------------------------------- */
  button:focus-visible {
    box-shadow: 0 0 0 4px ${({tokens:a})=>a.core.foregroundAccent020};
  }

  /* -- Properties --------------------------------------------------- */
  button[data-full-width='true'] {
    width: 100%;
  }

  :host([fullWidth]) {
    width: 100%;
  }

  button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;var ae=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let af=class extends ac.f{constructor(){super(...arguments),this.icon="card",this.variant="primary",this.type="accent",this.size="md",this.iconSize=void 0,this.fullWidth=!1,this.disabled=!1}render(){return c.c`<button
      data-variant=${this.variant}
      data-type=${this.type}
      data-size=${this.size}
      data-full-width=${this.fullWidth}
      ?disabled=${this.disabled}
    >
      <wui-icon color="inherit" name=${this.icon} size=${(0,f.f)(this.iconSize)}></wui-icon>
    </button>`}};af.styles=[M.e,M.j,ad],ae([(0,d.f)()],af.prototype,"icon",void 0),ae([(0,d.f)()],af.prototype,"variant",void 0),ae([(0,d.f)()],af.prototype,"type",void 0),ae([(0,d.f)()],af.prototype,"size",void 0),ae([(0,d.f)()],af.prototype,"iconSize",void 0),ae([(0,d.f)({type:Boolean})],af.prototype,"fullWidth",void 0),ae([(0,d.f)({type:Boolean})],af.prototype,"disabled",void 0),af=ae([(0,L.f)("wui-icon-button")],af);var ag=b;a.i(53623);let ah=N.m`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: ${({spacing:a})=>a[1]};
    transition: background-color ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-2"]};
    will-change: background-color;
    border-radius: ${({borderRadius:a})=>a[32]};
  }

  wui-image {
    border-radius: 100%;
  }

  wui-text {
    padding-left: ${({spacing:a})=>a[1]};
  }

  .left-icon-container,
  .right-icon-container {
    width: 24px;
    height: 24px;
    justify-content: center;
    align-items: center;
  }

  wui-icon {
    color: ${({tokens:a})=>a.theme.iconDefault};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='lg'] {
    height: 32px;
  }

  button[data-size='md'] {
    height: 28px;
  }

  button[data-size='sm'] {
    height: 24px;
  }

  button[data-size='lg'] wui-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] wui-image {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] wui-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .left-icon-container {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .left-icon-container {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .left-icon-container {
    width: 16px;
    height: 16px;
  }

  /* -- Variants --------------------------------------------------------- */
  button[data-type='filled-dropdown'] {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  button[data-type='text-dropdown'] {
    background-color: transparent;
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:a})=>a.core.foregroundAccent040};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) and (pointer: fine) {
    button:hover:enabled,
    button:active:enabled {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }
  }

  /* -- Disabled states --------------------------------------------------- */
  button:disabled {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    opacity: 0.5;
  }
`;var ai=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aj={lg:"lg-regular",md:"md-regular",sm:"sm-regular"},ak={lg:"lg",md:"md",sm:"sm"},al=class extends ag.f{constructor(){super(...arguments),this.imageSrc="",this.text="",this.size="lg",this.type="text-dropdown",this.disabled=!1}render(){return c.c`<button ?disabled=${this.disabled} data-size=${this.size} data-type=${this.type}>
      ${this.imageTemplate()} ${this.textTemplate()}
      <wui-flex class="right-icon-container">
        <wui-icon name="chevronBottom"></wui-icon>
      </wui-flex>
    </button>`}textTemplate(){let a=aj[this.size];return this.text?c.c`<wui-text color="primary" variant=${a}>${this.text}</wui-text>`:null}imageTemplate(){if(this.imageSrc)return c.c`<wui-image src=${this.imageSrc} alt="select visual"></wui-image>`;let a=ak[this.size];return c.c` <wui-flex class="left-icon-container">
      <wui-icon size=${a} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}};al.styles=[M.e,M.j,ah],ai([(0,d.f)()],al.prototype,"imageSrc",void 0),ai([(0,d.f)()],al.prototype,"text",void 0),ai([(0,d.f)()],al.prototype,"size",void 0),ai([(0,d.f)()],al.prototype,"type",void 0),ai([(0,d.f)({type:Boolean})],al.prototype,"disabled",void 0),al=ai([(0,L.f)("wui-select")],al),a.i(379731),a.i(286397);var am=a.i(247167);let an={ACCOUNT_TABS:[{label:"Tokens"},{label:"Activity"}],SECURE_SITE_ORIGIN:(void 0!==am.default&&void 0!==am.default.env?am.default.env.NEXT_PUBLIC_SECURE_SITE_ORIGIN:void 0)||"https://secure.walletconnect.org",VIEW_DIRECTION:{Next:"next",Prev:"prev"},ANIMATION_DURATIONS:{HeaderText:120,ModalHeight:150,ViewTransition:150},VIEWS_WITH_LEGAL_FOOTER:["Connect","ConnectWallets","OnRampTokenSelect","OnRampFiatSelect","OnRampProviders"],VIEWS_WITH_DEFAULT_FOOTER:["Networks"]};var ao=b,ap=b;a.i(475445),a.i(764237);var aq=b;let ar=N.m`
  button {
    background-color: transparent;
    padding: ${({spacing:a})=>a[1]};
  }

  button:focus-visible {
    box-shadow: 0 0 0 4px ${({tokens:a})=>a.core.foregroundAccent020};
  }

  button[data-variant='accent']:hover:enabled,
  button[data-variant='accent']:focus-visible {
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
  }

  button[data-variant='primary']:hover:enabled,
  button[data-variant='primary']:focus-visible,
  button[data-variant='secondary']:hover:enabled,
  button[data-variant='secondary']:focus-visible {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  button[data-size='xs'] > wui-icon {
    width: 8px;
    height: 8px;
  }

  button[data-size='sm'] > wui-icon {
    width: 12px;
    height: 12px;
  }

  button[data-size='xs'],
  button[data-size='sm'] {
    border-radius: ${({borderRadius:a})=>a[1]};
  }

  button[data-size='md'],
  button[data-size='lg'] {
    border-radius: ${({borderRadius:a})=>a[2]};
  }

  button[data-size='md'] > wui-icon {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] > wui-icon {
    width: 20px;
    height: 20px;
  }

  button:disabled {
    background-color: transparent;
    cursor: not-allowed;
    opacity: 0.5;
  }

  button:hover:not(:disabled) {
    background-color: var(--wui-color-accent-glass-015);
  }

  button:focus-visible:not(:disabled) {
    background-color: var(--wui-color-accent-glass-015);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
`;var as=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let at=class extends aq.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.icon="copy",this.iconColor="default",this.variant="accent"}render(){return c.c`
      <button data-variant=${this.variant} ?disabled=${this.disabled} data-size=${this.size}>
        <wui-icon
          color=${({accent:"accent-primary",primary:"inverse",secondary:"default"})[this.variant]||this.iconColor}
          size=${this.size}
          name=${this.icon}
        ></wui-icon>
      </button>
    `}};at.styles=[M.e,M.j,ar],as([(0,d.f)()],at.prototype,"size",void 0),as([(0,d.f)({type:Boolean})],at.prototype,"disabled",void 0),as([(0,d.f)()],at.prototype,"icon",void 0),as([(0,d.f)()],at.prototype,"iconColor",void 0),as([(0,d.f)()],at.prototype,"variant",void 0),at=as([(0,L.f)("wui-icon-link")],at),a.i(177106),a.i(414826);var au=b;let av=c.V`<svg width="86" height="96" fill="none">
  <path
    d="M78.3244 18.926L50.1808 2.45078C45.7376 -0.150261 40.2624 -0.150262 35.8192 2.45078L7.6756 18.926C3.23322 21.5266 0.5 26.3301 0.5 31.5248V64.4752C0.5 69.6699 3.23322 74.4734 7.6756 77.074L35.8192 93.5492C40.2624 96.1503 45.7376 96.1503 50.1808 93.5492L78.3244 77.074C82.7668 74.4734 85.5 69.6699 85.5 64.4752V31.5248C85.5 26.3301 82.7668 21.5266 78.3244 18.926Z"
  />
</svg>`;var aw=a.i(30991);let ax=c.V`
  <svg fill="none" viewBox="0 0 36 40">
    <path
      d="M15.4 2.1a5.21 5.21 0 0 1 5.2 0l11.61 6.7a5.21 5.21 0 0 1 2.61 4.52v13.4c0 1.87-1 3.59-2.6 4.52l-11.61 6.7c-1.62.93-3.6.93-5.22 0l-11.6-6.7a5.21 5.21 0 0 1-2.61-4.51v-13.4c0-1.87 1-3.6 2.6-4.52L15.4 2.1Z"
    />
  </svg>
`,ay=N.m`
  :host {
    position: relative;
    border-radius: inherit;
    display: flex;
    justify-content: center;
    align-items: center;
    width: var(--local-width);
    height: var(--local-height);
  }

  :host([data-round='true']) {
    background: ${({tokens:a})=>a.theme.foregroundPrimary};
    border-radius: 100%;
    outline: 1px solid ${({tokens:a})=>a.core.glass010};
  }

  svg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  svg > path {
    stroke: var(--local-stroke);
  }

  wui-image {
    width: 100%;
    height: 100%;
    -webkit-clip-path: var(--local-path);
    clip-path: var(--local-path);
    background: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  wui-icon {
    transform: translateY(-5%);
    width: var(--local-icon-size);
    height: var(--local-icon-size);
  }
`;var az=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aA=class extends au.f{constructor(){super(...arguments),this.size="md",this.name="uknown",this.networkImagesBySize={sm:ax,md:aw.f,lg:av},this.selected=!1,this.round=!1}render(){return this.round?(this.dataset.round="true",this.style.cssText=`
      --local-width: var(--apkt-spacing-10);
      --local-height: var(--apkt-spacing-10);
      --local-icon-size: var(--apkt-spacing-4);
    `):this.style.cssText=`

      --local-path: var(--apkt-path-network-${this.size});
      --local-width:  var(--apkt-width-network-${this.size});
      --local-height:  var(--apkt-height-network-${this.size});
      --local-icon-size:  var(--apkt-spacing-${({sm:"4",md:"6",lg:"10"})[this.size]});
    `,c.c`${this.templateVisual()} ${this.svgTemplate()} `}svgTemplate(){return this.round?null:this.networkImagesBySize[this.size]}templateVisual(){return this.imageSrc?c.c`<wui-image src=${this.imageSrc} alt=${this.name}></wui-image>`:c.c`<wui-icon size="inherit" color="default" name="networkPlaceholder"></wui-icon>`}};aA.styles=[M.e,ay],az([(0,d.f)()],aA.prototype,"size",void 0),az([(0,d.f)()],aA.prototype,"name",void 0),az([(0,d.f)({type:Object})],aA.prototype,"networkImagesBySize",void 0),az([(0,d.f)()],aA.prototype,"imageSrc",void 0),az([(0,d.f)({type:Boolean})],aA.prototype,"selected",void 0),az([(0,d.f)({type:Boolean})],aA.prototype,"round",void 0),aA=az([(0,L.f)("wui-network-image")],aA);var aB=b;let aC=N.m`
  :host {
    position: relative;
    display: flex;
    width: 100%;
    height: 1px;
    background-color: ${({tokens:a})=>a.theme.borderPrimary};
    justify-content: center;
    align-items: center;
  }

  :host > wui-text {
    position: absolute;
    padding: 0px 8px;
    transition: background-color ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-2"]};
    will-change: background-color;
  }

  :host([data-bg-color='primary']) > wui-text {
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
  }

  :host([data-bg-color='secondary']) > wui-text {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }
`;var aD=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aE=class extends aB.f{constructor(){super(...arguments),this.text="",this.bgColor="primary"}render(){return this.dataset.bgColor=this.bgColor,c.c`${this.template()}`}template(){return this.text?c.c`<wui-text variant="md-regular" color="secondary">${this.text}</wui-text>`:null}};aE.styles=[M.e,aC],aD([(0,d.f)()],aE.prototype,"text",void 0),aD([(0,d.f)()],aE.prototype,"bgColor",void 0),aE=aD([(0,L.f)("wui-separator")],aE),a.i(718735);var aF=a.i(17117),aG=a.i(107703);let aH="INVALID_PAYMENT_CONFIG",aI="INVALID_RECIPIENT",aJ="INVALID_ASSET",aK="INVALID_AMOUNT",aL="UNABLE_TO_INITIATE_PAYMENT",aM="INVALID_CHAIN_NAMESPACE",aN="GENERIC_PAYMENT_ERROR",aO="UNABLE_TO_GET_EXCHANGES",aP="ASSET_NOT_SUPPORTED",aQ="UNABLE_TO_GET_PAY_URL",aR="UNABLE_TO_GET_BUY_STATUS",aS="UNABLE_TO_GET_QUOTE",aT="UNABLE_TO_GET_QUOTE_STATUS",aU="INVALID_RECIPIENT_ADDRESS_FOR_ASSET",aV={[aH]:"Invalid payment configuration",[aI]:"Invalid recipient address",[aJ]:"Invalid asset specified",[aK]:"Invalid payment amount",[aU]:"Invalid recipient address for the asset selected",UNKNOWN_ERROR:"Unknown payment error occurred",[aL]:"Unable to initiate payment",[aM]:"Invalid chain namespace",[aN]:"Unable to process payment",[aO]:"Unable to get exchanges",[aP]:"Asset not supported by the selected exchange",[aQ]:"Unable to get payment URL",[aR]:"Unable to get buy status",UNABLE_TO_GET_TOKEN_BALANCES:"Unable to get token balances",[aS]:"Unable to get quote. Please choose a different token",[aT]:"Unable to get quote status"};class aW extends Error{get message(){return aV[this.code]}constructor(a,b){super(aV[a]),this.name="AppKitPayError",this.code=a,this.details=b,Error.captureStackTrace&&Error.captureStackTrace(this,aW)}}var aX=a.i(373325);let aY="reown_test";var aZ=a.i(630306),a$=a.i(159027);function a_(a){if(!a)return null;let b=a.steps[0];return b&&b.type===be?b:null}function a0(a,b=0){if(!a)return[];let c=a.steps.filter(a=>a.type===bf),d=c.filter((a,c)=>c+1>b);return c.length>0&&c.length<3?d:[]}let a1=new aX.f({baseUrl:y.f.getApiUrl(),clientId:null});class a2 extends Error{}function a3(){let{projectId:a,sdkType:b,sdkVersion:c}=o.f.state;return{projectId:a,st:b||"appkit",sv:c||"html-wagmi-4.2.2"}}async function a4(a,b){let c,d=(c=o.f.getSnapshot().projectId,`https://rpc.walletconnect.org/v1/json-rpc?projectId=${c}`),{sdkType:e,sdkVersion:f,projectId:g}=o.f.getSnapshot(),h={jsonrpc:"2.0",id:1,method:a,params:{...b||{},st:e,sv:f,projectId:g}},i=await fetch(d,{method:"POST",body:JSON.stringify(h),headers:{"Content-Type":"application/json"}}),j=await i.json();if(j.error)throw new a2(j.error.message);return j}async function a5(a){return(await a4("reown_getExchanges",a)).result}async function a6(a){return(await a4("reown_getExchangePayUrl",a)).result}let a7=["eip155","solana"],a8={eip155:{native:{assetNamespace:"slip44",assetReference:"60"},defaultTokenNamespace:"erc20"},solana:{native:{assetNamespace:"slip44",assetReference:"501"},defaultTokenNamespace:"token"}},a9={56:"714",204:"714"};function ba(a,b){let{chainNamespace:c,chainId:d}=aF.f.parseCaipNetworkId(a),e=a8[c];if(!e)throw Error(`Unsupported chain namespace for CAIP-19 formatting: ${c}`);let f=e.native.assetNamespace,g=e.native.assetReference;"native"!==b?(f=e.defaultTokenNamespace,g=b):"eip155"===c&&a9[d]&&(g=a9[d]);let h=`${c}:${d}`;return`${h}/${f}:${g}`}function bb(a){let b=s.f.bigNumber(a,{safe:!0});return b.lt(.001)?"<0.001":b.round(4).toString()}let bc="unknown",bd="direct-transfer",be="deposit",bf="transaction",bg=(0,q.s)({paymentAsset:{network:"eip155:1",asset:"0x0",metadata:{name:"0x0",symbol:"0x0",decimals:0}},recipient:"0x0",amount:0,isConfigured:!1,error:null,isPaymentInProgress:!1,exchanges:[],isLoading:!1,openInNewTab:!0,redirectUrl:void 0,payWithExchange:void 0,currentPayment:void 0,analyticsSet:!1,paymentId:void 0,choice:"pay",tokenBalances:{[t.f.CHAIN.EVM]:[],[t.f.CHAIN.SOLANA]:[]},isFetchingTokenBalances:!1,selectedPaymentAsset:null,quote:void 0,quoteStatus:"waiting",quoteError:null,isFetchingQuote:!1,selectedExchange:void 0,exchangeUrlForQuote:void 0,requestId:void 0}),bh={state:bg,subscribe:a=>(0,q.i)(bg,()=>a(bg)),subscribeKey:(a,b)=>(0,r.T)(bg,a,b),async handleOpenPay(a){this.resetState(),this.setPaymentConfig(a),this.initializeAnalytics(),function(){let{chainNamespace:a}=aF.f.parseCaipNetworkId(bh.state.paymentAsset.network);if(!y.f.isAddress(bh.state.recipient,a))throw new aW(aU,`Provide valid recipient address for namespace "${a}"`)}(),await this.prepareTokenLogo(),bg.isConfigured=!0,E.f.sendEvent({type:"track",event:"PAY_MODAL_OPEN",properties:{exchanges:bg.exchanges,configuration:{network:bg.paymentAsset.network,asset:bg.paymentAsset.asset,recipient:bg.recipient,amount:bg.amount}}}),await j.f.open({view:"Pay"})},resetState(){bg.paymentAsset={network:"eip155:1",asset:"0x0",metadata:{name:"0x0",symbol:"0x0",decimals:0}},bg.recipient="0x0",bg.amount=0,bg.isConfigured=!1,bg.error=null,bg.isPaymentInProgress=!1,bg.isLoading=!1,bg.currentPayment=void 0,bg.selectedExchange=void 0,bg.exchangeUrlForQuote=void 0,bg.requestId=void 0},resetQuoteState(){bg.quote=void 0,bg.quoteStatus="waiting",bg.quoteError=null,bg.isFetchingQuote=!1,bg.requestId=void 0},setPaymentConfig(a){if(!a.paymentAsset)throw new aW(aH);try{bg.choice=a.choice??"pay",bg.paymentAsset=a.paymentAsset,bg.recipient=a.recipient,bg.amount=a.amount,bg.openInNewTab=a.openInNewTab??!0,bg.redirectUrl=a.redirectUrl,bg.payWithExchange=a.payWithExchange,bg.error=null}catch(a){throw new aW(aH,a.message)}},setSelectedPaymentAsset(a){bg.selectedPaymentAsset=a},setSelectedExchange(a){bg.selectedExchange=a},setRequestId(a){bg.requestId=a},setPaymentInProgress(a){bg.isPaymentInProgress=a},getPaymentAsset:()=>bg.paymentAsset,getExchanges:()=>bg.exchanges,async fetchExchanges(){try{bg.isLoading=!0,bg.exchanges=(await a5({page:0})).exchanges.slice(0,2)}catch(a){throw p.f.showError(aV.UNABLE_TO_GET_EXCHANGES),new aW(aO)}finally{bg.isLoading=!1}},async getAvailableExchanges(a){try{let b=a?.asset&&a?.network?ba(a.network,a.asset):void 0;return await a5({page:a?.page??0,asset:b,amount:a?.amount?.toString()})}catch(a){throw new aW(aO)}},async getPayUrl(a,b,c=!1){try{let d=Number(b.amount),e=await a6({exchangeId:a,asset:ba(b.network,b.asset),amount:d.toString(),recipient:`${b.network}:${b.recipient}`});return E.f.sendEvent({type:"track",event:"PAY_EXCHANGE_SELECTED",properties:{source:"pay",exchange:{id:a},configuration:{network:b.network,asset:b.asset,recipient:b.recipient,amount:d},currentPayment:{type:"exchange",exchangeId:a},headless:c}}),c&&(this.initiatePayment(),E.f.sendEvent({type:"track",event:"PAY_INITIATED",properties:{source:"pay",paymentId:bg.paymentId||bc,configuration:{network:b.network,asset:b.asset,recipient:b.recipient,amount:d},currentPayment:{type:"exchange",exchangeId:a}}})),e}catch(a){if(a instanceof Error&&a.message.includes("is not supported"))throw new aW(aP);throw Error(a.message)}},async generateExchangeUrlForQuote({exchangeId:a,paymentAsset:b,amount:c,recipient:d}){let e=await a6({exchangeId:a,asset:ba(b.network,b.asset),amount:c.toString(),recipient:d});bg.exchangeSessionId=e.sessionId,bg.exchangeUrlForQuote=e.url},async openPayUrl(a,b,c=!1){try{let d=await this.getPayUrl(a.exchangeId,b,c);if(!d)throw new aW(aQ);let e=a.openInNewTab??!0;return y.f.openHref(d.url,e?"_blank":"_self"),d}catch(a){throw a instanceof aW?bg.error=a.message:bg.error=aV.GENERIC_PAYMENT_ERROR,new aW(aQ)}},async onTransfer({chainNamespace:a,fromAddress:b,toAddress:c,amount:d,paymentAsset:e}){if(bg.currentPayment={type:"wallet",status:"IN_PROGRESS"},!bg.isPaymentInProgress)try{this.initiatePayment();let f=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===e.network);if(!f)throw Error("Target network not found");let g=h.f.state.activeCaipNetwork;switch(!aG.f.isLowerCaseMatch(g?.caipNetworkId,f.caipNetworkId)&&await h.f.switchActiveNetwork(f),a){case t.f.CHAIN.EVM:"native"===e.asset&&(bg.currentPayment.result=await async function(a,b,c){if(b!==t.f.CHAIN.EVM)throw new aW(aM);if(!c.fromAddress)throw new aW(aH,"fromAddress is required for native EVM payments.");let d="string"==typeof c.amount?parseFloat(c.amount):c.amount;if(isNaN(d))throw new aW(aH);let e=a.metadata?.decimals??18,f=k.f.parseUnits(d.toString(),e);if("bigint"!=typeof f)throw new aW(aN);return await k.f.sendTransaction({chainNamespace:b,to:c.recipient,address:c.fromAddress,value:f,data:"0x"})??void 0}(e,a,{recipient:c,amount:d,fromAddress:b})),e.asset.startsWith("0x")&&(bg.currentPayment.result=await async function(a,b){if(!b.fromAddress)throw new aW(aH,"fromAddress is required for ERC20 EVM payments.");let c=a.asset,d=b.recipient,e=Number(a.metadata.decimals),f=k.f.parseUnits(b.amount.toString(),e);if(void 0===f)throw new aW(aN);return await k.f.writeContract({fromAddress:b.fromAddress,tokenAddress:c,args:[d,f],method:"transfer",abi:aZ.f.getERC20Abi(c),chainNamespace:t.f.CHAIN.EVM})??void 0}(e,{recipient:c,amount:d,fromAddress:b})),bg.currentPayment.status="SUCCESS";break;case t.f.CHAIN.SOLANA:bg.currentPayment.result=await async function(a,b){if(a!==t.f.CHAIN.SOLANA)throw new aW(aM);if(!b.fromAddress)throw new aW(aH,"fromAddress is required for Solana payments.");let c="string"==typeof b.amount?parseFloat(b.amount):b.amount;if(isNaN(c)||c<=0)throw new aW(aH,"Invalid payment amount.");try{if(!a$.f.getProvider(a))throw new aW(aN,"No Solana provider available.");let d=await k.f.sendTransaction({chainNamespace:t.f.CHAIN.SOLANA,to:b.recipient,value:c,tokenMint:b.tokenMint});if(!d)throw new aW(aN,"Transaction failed.");return d}catch(a){if(a instanceof aW)throw a;throw new aW(aN,`Solana payment failed: ${a}`)}}(a,{recipient:c,amount:d,fromAddress:b,tokenMint:"native"===e.asset?void 0:e.asset}),bg.currentPayment.status="SUCCESS";break;default:throw new aW(aM)}}catch(a){throw a instanceof aW?bg.error=a.message:bg.error=aV.GENERIC_PAYMENT_ERROR,bg.currentPayment.status="FAILED",p.f.showError(bg.error),a}finally{bg.isPaymentInProgress=!1}},async onSendTransaction(a){try{let{namespace:b,transactionStep:c}=a;bh.initiatePayment();let d=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===bg.paymentAsset?.network);if(!d)throw Error("Target network not found");let e=h.f.state.activeCaipNetwork;if(aG.f.isLowerCaseMatch(e?.caipNetworkId,d.caipNetworkId)||await h.f.switchActiveNetwork(d),b===t.f.CHAIN.EVM){let{from:a,to:d,data:e,value:f}=c.transaction;await k.f.sendTransaction({address:a,to:d,data:e,value:BigInt(f),chainNamespace:b})}else if(b===t.f.CHAIN.SOLANA){let{instructions:a}=c.transaction;await k.f.writeSolanaTransaction({instructions:a})}}catch(a){throw a instanceof aW?bg.error=a.message:bg.error=aV.GENERIC_PAYMENT_ERROR,p.f.showError(bg.error),a}finally{bg.isPaymentInProgress=!1}},getExchangeById:a=>bg.exchanges.find(b=>b.id===a),validatePayConfig(a){let{paymentAsset:b,recipient:c,amount:d}=a;if(!b)throw new aW(aH);if(!c)throw new aW(aI);if(!b.asset)throw new aW(aJ);if(null==d||d<=0)throw new aW(aK)},async handlePayWithExchange(a){try{bg.currentPayment={type:"exchange",exchangeId:a};let{network:b,asset:c}=bg.paymentAsset,d={network:b,asset:c,amount:bg.amount,recipient:bg.recipient},e=await this.getPayUrl(a,d);if(!e)throw new aW(aL);return bg.currentPayment.sessionId=e.sessionId,bg.currentPayment.status="IN_PROGRESS",bg.currentPayment.exchangeId=a,this.initiatePayment(),{url:e.url,openInNewTab:bg.openInNewTab}}catch(a){return a instanceof aW?bg.error=a.message:bg.error=aV.GENERIC_PAYMENT_ERROR,bg.isPaymentInProgress=!1,p.f.showError(bg.error),null}},async getBuyStatus(a,b){try{let c=await async function(a){return(await a4("reown_getExchangeBuyStatus",a)).result}({sessionId:b,exchangeId:a});return("SUCCESS"===c.status||"FAILED"===c.status)&&E.f.sendEvent({type:"track",event:"SUCCESS"===c.status?"PAY_SUCCESS":"PAY_ERROR",properties:{message:"FAILED"===c.status?y.f.parseError(bg.error):void 0,source:"pay",paymentId:bg.paymentId||bc,configuration:{network:bg.paymentAsset.network,asset:bg.paymentAsset.asset,recipient:bg.recipient,amount:bg.amount},currentPayment:{type:"exchange",exchangeId:bg.currentPayment?.exchangeId,sessionId:bg.currentPayment?.sessionId,result:c.txHash}}}),c}catch(a){throw new aW(aR)}},async fetchTokensFromEOA({caipAddress:a,caipNetwork:b,namespace:c}){if(!a)return[];let{address:d}=aF.f.parseCaipAddress(a),e=b;return c===t.f.CHAIN.EVM&&(e=void 0),await v.f.getMyTokensWithBalance({address:d,caipNetwork:e})},async fetchTokensFromExchange(){if(!bg.selectedExchange)return[];let a=Object.values((await async function(a){return await a1.get({path:`/appkit/v1/transfers/assets/exchanges/${a}`,params:a3()})}(bg.selectedExchange.id)).assets).flat();return await Promise.all(a.map(async a=>{let b={chainId:a.network,address:`${a.network}:${a.asset}`,symbol:a.metadata.symbol,name:a.metadata.name,iconUrl:a.metadata.logoURI||"",price:0,quantity:{numeric:"0",decimals:a.metadata.decimals.toString()}},{chainNamespace:c}=aF.f.parseCaipNetworkId(b.chainId),d=b.address;if(y.f.isCaipAddress(d)){let{address:a}=aF.f.parseCaipAddress(d);d=a}return b.iconUrl=await ab.f.getImageByToken(d??"",c).catch(()=>void 0)??"",b}))},async fetchTokens({caipAddress:a,caipNetwork:b,namespace:c}){try{bg.isFetchingTokenBalances=!0;let d=bg.selectedExchange?this.fetchTokensFromExchange():this.fetchTokensFromEOA({caipAddress:a,caipNetwork:b,namespace:c}),e=await d;bg.tokenBalances={...bg.tokenBalances,[c]:e}}catch(b){let a=b instanceof Error?b.message:"Unable to get token balances";p.f.showError(a)}finally{bg.isFetchingTokenBalances=!1}},async fetchQuote({amount:a,address:b,sourceToken:c,toToken:d,recipient:e}){try{bh.resetQuoteState(),bg.isFetchingQuote=!0;let f=await async function(a){let b=aG.f.isLowerCaseMatch(a.sourceToken.network,a.toToken.network),c=aG.f.isLowerCaseMatch(a.sourceToken.asset,a.toToken.asset);return b&&c?async function({sourceToken:a,toToken:b,amount:c,recipient:d}){let e=k.f.parseUnits(c,a.metadata.decimals),f=k.f.parseUnits(c,b.metadata.decimals);return Promise.resolve({type:bd,origin:{amount:e?.toString()??"0",currency:a},destination:{amount:f?.toString()??"0",currency:b},fees:[{id:"service",label:"Service Fee",amount:"0",currency:b}],steps:[{requestId:bd,type:"deposit",deposit:{amount:e?.toString()??"0",currency:a.asset,receiver:d}}],timeInSeconds:6})}(a):async function(a){let b=s.f.bigNumber(a.amount).times(10**a.toToken.metadata.decimals).toString(),{chainId:c,chainNamespace:d}=aF.f.parseCaipNetworkId(a.sourceToken.network),{chainId:e,chainNamespace:f}=aF.f.parseCaipNetworkId(a.toToken.network),g="native"===a.sourceToken.asset?(0,w.Z)(d):a.sourceToken.asset,h="native"===a.toToken.asset?(0,w.Z)(f):a.toToken.asset;return await a1.post({path:"/appkit/v1/transfers/quote",body:{user:a.address,originChainId:c.toString(),originCurrency:g,destinationChainId:e.toString(),destinationCurrency:h,recipient:a.recipient,amount:b},params:a3()})}(a)}({amount:a,address:bg.selectedExchange?void 0:b,sourceToken:c,toToken:d,recipient:e});if(bg.selectedExchange){let a=a_(f);if(a){let b=`${c.network}:${a.deposit.receiver}`,d=s.f.formatNumber(a.deposit.amount,{decimals:c.metadata.decimals??0,round:8});await bh.generateExchangeUrlForQuote({exchangeId:bg.selectedExchange.id,paymentAsset:c,amount:d.toString(),recipient:b})}}bg.quote=f}catch(b){let a=aV.UNABLE_TO_GET_QUOTE;if(b instanceof Error&&b.cause&&b.cause instanceof Response)try{let c=await b.cause.json();c.error&&"string"==typeof c.error&&(a=c.error)}catch{}throw bg.quoteError=a,p.f.showError(a),new aW(aS)}finally{bg.isFetchingQuote=!1}},async fetchQuoteStatus({requestId:a}){try{if(a===bd){let a=bg.selectedExchange,b=bg.exchangeSessionId;if(a&&b){switch((await this.getBuyStatus(a.id,b)).status){case"IN_PROGRESS":case"UNKNOWN":default:bg.quoteStatus="waiting";break;case"SUCCESS":bg.quoteStatus="success",bg.isPaymentInProgress=!1;break;case"FAILED":bg.quoteStatus="failure",bg.isPaymentInProgress=!1}return}bg.quoteStatus="success";return}let{status:b}=await async function(a){return await a1.get({path:"/appkit/v1/transfers/status",params:{requestId:a.requestId,...a3()}})}({requestId:a});bg.quoteStatus=b}catch{throw bg.quoteStatus="failure",new aW(aT)}},initiatePayment(){bg.isPaymentInProgress=!0,bg.paymentId=crypto.randomUUID()},initializeAnalytics(){bg.analyticsSet||(bg.analyticsSet=!0,this.subscribeKey("isPaymentInProgress",a=>{if(bg.currentPayment?.status&&"UNKNOWN"!==bg.currentPayment.status){let a={IN_PROGRESS:"PAY_INITIATED",SUCCESS:"PAY_SUCCESS",FAILED:"PAY_ERROR"}[bg.currentPayment.status];E.f.sendEvent({type:"track",event:a,properties:{message:"FAILED"===bg.currentPayment.status?y.f.parseError(bg.error):void 0,source:"pay",paymentId:bg.paymentId||bc,configuration:{network:bg.paymentAsset.network,asset:bg.paymentAsset.asset,recipient:bg.recipient,amount:bg.amount},currentPayment:{type:bg.currentPayment.type,exchangeId:bg.currentPayment.exchangeId,sessionId:bg.currentPayment.sessionId,result:bg.currentPayment.result}}})}}))},async prepareTokenLogo(){if(!bg.paymentAsset.metadata.logoURI)try{let{chainNamespace:a}=aF.f.parseCaipNetworkId(bg.paymentAsset.network),b=await ab.f.getImageByToken(bg.paymentAsset.asset,a);bg.paymentAsset.metadata.logoURI=b}catch{}}},bi=N.m`
  wui-separator {
    margin: var(--apkt-spacing-3) calc(var(--apkt-spacing-3) * -1) var(--apkt-spacing-2)
      calc(var(--apkt-spacing-3) * -1);
    width: calc(100% + var(--apkt-spacing-3) * 2);
  }

  .token-display {
    padding: var(--apkt-spacing-3) var(--apkt-spacing-3);
    border-radius: var(--apkt-borderRadius-5);
    background-color: var(--apkt-tokens-theme-backgroundPrimary);
    margin-top: var(--apkt-spacing-3);
    margin-bottom: var(--apkt-spacing-3);
  }

  .token-display wui-text {
    text-transform: none;
  }

  wui-loading-spinner {
    padding: var(--apkt-spacing-2);
  }

  .left-image-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .token-image {
    border-radius: ${({borderRadius:a})=>a.round};
    width: 40px;
    height: 40px;
  }

  .chain-image {
    position: absolute;
    width: 20px;
    height: 20px;
    bottom: -3px;
    right: -5px;
    border-radius: ${({borderRadius:a})=>a.round};
    border: 2px solid ${({tokens:a})=>a.theme.backgroundPrimary};
  }

  .payment-methods-container {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:a})=>a[8]};
    border-top-left-radius: ${({borderRadius:a})=>a[8]};
  }
`;var bj=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bk=class extends ap.f{constructor(){super(),this.unsubscribe=[],this.amount=bh.state.amount,this.namespace=void 0,this.paymentAsset=bh.state.paymentAsset,this.activeConnectorIds=i.f.state.activeConnectorIds,this.caipAddress=void 0,this.exchanges=bh.state.exchanges,this.isLoading=bh.state.isLoading,this.initializeNamespace(),this.unsubscribe.push(bh.subscribeKey("amount",a=>this.amount=a)),this.unsubscribe.push(i.f.subscribeKey("activeConnectorIds",a=>this.activeConnectorIds=a)),this.unsubscribe.push(bh.subscribeKey("exchanges",a=>this.exchanges=a)),this.unsubscribe.push(bh.subscribeKey("isLoading",a=>this.isLoading=a)),bh.fetchExchanges(),bh.setSelectedExchange(void 0)}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){return c.c`
      <wui-flex flexDirection="column">
        ${this.paymentDetailsTemplate()} ${this.paymentMethodsTemplate()}
      </wui-flex>
    `}paymentMethodsTemplate(){return c.c`
      <wui-flex flexDirection="column" padding="3" gap="2" class="payment-methods-container">
        ${this.payWithWalletTemplate()} ${this.templateSeparator()}
        ${this.templateExchangeOptions()}
      </wui-flex>
    `}initializeNamespace(){let a=h.f.state.activeChain;this.namespace=a,this.caipAddress=h.f.getAccountData(a)?.caipAddress,this.unsubscribe.push(h.f.subscribeChainProp("accountState",a=>{this.caipAddress=a?.caipAddress},a))}paymentDetailsTemplate(){let a=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===this.paymentAsset.network);return c.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        .padding=${["6","8","6","8"]}
        gap="2"
      >
        <wui-flex alignItems="center" gap="1">
          <wui-text variant="h1-regular" color="primary">
            ${bb(this.amount||"0")}
          </wui-text>

          <wui-flex flexDirection="column">
            <wui-text variant="h6-regular" color="secondary">
              ${this.paymentAsset.metadata.symbol||"Unknown"}
            </wui-text>
            <wui-text variant="md-medium" color="secondary"
              >on ${a?.name||"Unknown"}</wui-text
            >
          </wui-flex>
        </wui-flex>

        <wui-flex class="left-image-container">
          <wui-image
            src=${(0,f.f)(this.paymentAsset.metadata.logoURI)}
            class="token-image"
          ></wui-image>
          <wui-image
            src=${(0,f.f)(ab.f.getNetworkImage(a))}
            class="chain-image"
          ></wui-image>
        </wui-flex>
      </wui-flex>
    `}payWithWalletTemplate(){return!function(a){let{chainNamespace:b}=aF.f.parseCaipNetworkId(a);return a7.includes(b)}(this.paymentAsset.network)?c.c``:this.caipAddress?this.connectedWalletTemplate():this.disconnectedWalletTemplate()}connectedWalletTemplate(){let{name:a,image:b}=this.getWalletProperties({namespace:this.namespace});return c.c`
      <wui-flex flexDirection="column" gap="3">
        <wui-list-item
          type="secondary"
          boxColor="foregroundSecondary"
          @click=${this.onWalletPayment}
          .boxed=${!1}
          ?chevron=${!0}
          ?fullSize=${!1}
          ?rounded=${!0}
          data-testid="wallet-payment-option"
          imageSrc=${(0,f.f)(b)}
          imageSize="3xl"
        >
          <wui-text variant="lg-regular" color="primary">Pay with ${a}</wui-text>
        </wui-list-item>

        <wui-list-item
          type="secondary"
          icon="power"
          iconColor="error"
          @click=${this.onDisconnect}
          data-testid="disconnect-button"
          ?chevron=${!1}
          boxColor="foregroundSecondary"
        >
          <wui-text variant="lg-regular" color="secondary">Disconnect</wui-text>
        </wui-list-item>
      </wui-flex>
    `}disconnectedWalletTemplate(){return c.c`<wui-list-item
      type="secondary"
      boxColor="foregroundSecondary"
      variant="icon"
      iconColor="default"
      iconVariant="overlay"
      icon="wallet"
      @click=${this.onWalletPayment}
      ?chevron=${!0}
      data-testid="wallet-payment-option"
    >
      <wui-text variant="lg-regular" color="primary">Pay with wallet</wui-text>
    </wui-list-item>`}templateExchangeOptions(){if(this.isLoading)return c.c`<wui-flex justifyContent="center" alignItems="center">
        <wui-loading-spinner size="md"></wui-loading-spinner>
      </wui-flex>`;let a=this.exchanges.filter(a=>{var b;let c;return(b=this.paymentAsset,(c=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===b.network))&&c.testnet)?a.id===aY:a.id!==aY});return 0===a.length?c.c`<wui-flex justifyContent="center" alignItems="center">
        <wui-text variant="md-medium" color="primary">No exchanges available</wui-text>
      </wui-flex>`:a.map(a=>c.c`
        <wui-list-item
          type="secondary"
          boxColor="foregroundSecondary"
          @click=${()=>this.onExchangePayment(a)}
          data-testid="exchange-option-${a.id}"
          ?chevron=${!0}
          imageSrc=${(0,f.f)(a.imageUrl)}
        >
          <wui-text flexGrow="1" variant="lg-regular" color="primary">
            Pay with ${a.name}
          </wui-text>
        </wui-list-item>
      `)}templateSeparator(){return c.c`<wui-separator text="or" bgColor="secondary"></wui-separator>`}async onWalletPayment(){if(!this.namespace)throw Error("Namespace not found");this.caipAddress?l.f.push("PayQuote"):(await i.f.connect(),await j.f.open({view:"PayQuote"}))}onExchangePayment(a){bh.setSelectedExchange(a),l.f.push("PayQuote")}async onDisconnect(){try{await k.f.disconnect(),await j.f.open({view:"Pay"})}catch{console.error("Failed to disconnect"),p.f.showError("Failed to disconnect")}}getWalletProperties({namespace:a}){if(!a)return{name:void 0,image:void 0};let b=this.activeConnectorIds[a];if(!b)return{name:void 0,image:void 0};let c=i.f.getConnector({id:b,namespace:a});if(!c)return{name:void 0,image:void 0};let d=ab.f.getConnectorImage(c);return{name:c.name,image:d}}};bk.styles=bi,bj([(0,e.f)()],bk.prototype,"amount",void 0),bj([(0,e.f)()],bk.prototype,"namespace",void 0),bj([(0,e.f)()],bk.prototype,"paymentAsset",void 0),bj([(0,e.f)()],bk.prototype,"activeConnectorIds",void 0),bj([(0,e.f)()],bk.prototype,"caipAddress",void 0),bj([(0,e.f)()],bk.prototype,"exchanges",void 0),bj([(0,e.f)()],bk.prototype,"isLoading",void 0),bk=bj([(0,L.f)("w3m-pay-view")],bk);var bl=b;a.i(653976);var bm=a.i(293090),bn=b;let bo=N.m`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .pulse-container {
    position: relative;
    width: var(--pulse-size);
    height: var(--pulse-size);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .pulse-rings {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .pulse-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid var(--pulse-color);
    opacity: 0;
    animation: pulse var(--pulse-duration, 2s) ease-out infinite;
  }

  .pulse-content {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @keyframes pulse {
    0% {
      transform: scale(0.5);
      opacity: var(--pulse-opacity, 0.3);
    }
    50% {
      opacity: calc(var(--pulse-opacity, 0.3) * 0.5);
    }
    100% {
      transform: scale(1.2);
      opacity: 0;
    }
  }
`;var bp=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bq={"accent-primary":N.i.tokens.core.backgroundAccentPrimary},br=class extends bn.f{constructor(){super(...arguments),this.rings=3,this.duration=2,this.opacity=.3,this.size="200px",this.variant="accent-primary"}render(){let a=bq[this.variant];this.style.cssText=`
      --pulse-size: ${this.size};
      --pulse-duration: ${this.duration}s;
      --pulse-color: ${a};
      --pulse-opacity: ${this.opacity};
    `;let b=Array.from({length:this.rings},(a,b)=>this.renderRing(b,this.rings));return c.c`
      <div class="pulse-container">
        <div class="pulse-rings">${b}</div>
        <div class="pulse-content">
          <slot></slot>
        </div>
      </div>
    `}renderRing(a,b){let d=a/b*this.duration,e=`animation-delay: ${d}s;`;return c.c`<div class="pulse-ring" style=${e}></div>`}};br.styles=[M.e,bo],bp([(0,d.f)({type:Number})],br.prototype,"rings",void 0),bp([(0,d.f)({type:Number})],br.prototype,"duration",void 0),bp([(0,d.f)({type:Number})],br.prototype,"opacity",void 0),bp([(0,d.f)()],br.prototype,"size",void 0),bp([(0,d.f)()],br.prototype,"variant",void 0),br=bp([(0,L.f)("wui-pulse")],br);let bs=[{id:"received",title:"Receiving funds",icon:"dollar"},{id:"processing",title:"Swapping asset",icon:"recycleHorizontal"},{id:"sending",title:"Sending asset to the recipient address",icon:"send"}],bt=["success","submitted","failure","timeout","refund"],bu=N.m`
  :host {
    display: block;
    height: 100%;
    width: 100%;
  }

  wui-image {
    border-radius: ${({borderRadius:a})=>a.round};
  }

  .token-badge-container {
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: ${({borderRadius:a})=>a[4]};
    z-index: 3;
    min-width: 105px;
  }

  .token-badge-container.loading {
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    border: 3px solid ${({tokens:a})=>a.theme.backgroundPrimary};
  }

  .token-badge-container.success {
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    border: 3px solid ${({tokens:a})=>a.theme.backgroundPrimary};
  }

  .token-image-container {
    position: relative;
  }

  .token-image {
    border-radius: ${({borderRadius:a})=>a.round};
    width: 64px;
    height: 64px;
  }

  .token-image.success {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  .token-image.error {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  .token-image.loading {
    background: ${({colors:a})=>a.accent010};
  }

  .token-image wui-icon {
    width: 32px;
    height: 32px;
  }

  .token-badge {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    border: 1px solid ${({tokens:a})=>a.theme.foregroundSecondary};
    border-radius: ${({borderRadius:a})=>a[4]};
  }

  .token-badge wui-text {
    white-space: nowrap;
  }

  .payment-lifecycle-container {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:a})=>a[6]};
    border-top-left-radius: ${({borderRadius:a})=>a[6]};
  }

  .payment-step-badge {
    padding: ${({spacing:a})=>a[1]} ${({spacing:a})=>a[2]};
    border-radius: ${({borderRadius:a})=>a[1]};
  }

  .payment-step-badge.loading {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  .payment-step-badge.error {
    background-color: ${({tokens:a})=>a.core.backgroundError};
  }

  .payment-step-badge.success {
    background-color: ${({tokens:a})=>a.core.backgroundSuccess};
  }

  .step-icon-container {
    position: relative;
    height: 40px;
    width: 40px;
    border-radius: ${({borderRadius:a})=>a.round};
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  .step-icon-box {
    position: absolute;
    right: -4px;
    bottom: -1px;
    padding: 2px;
    border-radius: ${({borderRadius:a})=>a.round};
    border: 2px solid ${({tokens:a})=>a.theme.backgroundPrimary};
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  .step-icon-box.success {
    background-color: ${({tokens:a})=>a.core.backgroundSuccess};
  }
`;var bv=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bw={received:["pending","success","submitted"],processing:["success","submitted"],sending:["success","submitted"]},bx=class extends bl.f{constructor(){super(),this.unsubscribe=[],this.pollingInterval=null,this.paymentAsset=bh.state.paymentAsset,this.quoteStatus=bh.state.quoteStatus,this.quote=bh.state.quote,this.amount=bh.state.amount,this.namespace=void 0,this.caipAddress=void 0,this.profileName=null,this.activeConnectorIds=i.f.state.activeConnectorIds,this.selectedExchange=bh.state.selectedExchange,this.initializeNamespace(),this.unsubscribe.push(bh.subscribeKey("quoteStatus",a=>this.quoteStatus=a),bh.subscribeKey("quote",a=>this.quote=a),i.f.subscribeKey("activeConnectorIds",a=>this.activeConnectorIds=a),bh.subscribeKey("selectedExchange",a=>this.selectedExchange=a))}connectedCallback(){super.connectedCallback(),this.startPolling()}disconnectedCallback(){super.disconnectedCallback(),this.stopPolling(),this.unsubscribe.forEach(a=>a())}render(){return c.c`
      <wui-flex flexDirection="column" .padding=${["3","0","0","0"]} gap="2">
        ${this.tokenTemplate()} ${this.paymentTemplate()} ${this.paymentLifecycleTemplate()}
      </wui-flex>
    `}tokenTemplate(){let a=bb(this.amount||"0"),b=this.paymentAsset.metadata.symbol??"Unknown",d=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===this.paymentAsset.network),e="failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus;return"success"===this.quoteStatus||"submitted"===this.quoteStatus?c.c`<wui-flex alignItems="center" justifyContent="center">
        <wui-flex justifyContent="center" alignItems="center" class="token-image success">
          <wui-icon name="checkmark" color="success" size="inherit"></wui-icon>
        </wui-flex>
      </wui-flex>`:e?c.c`<wui-flex alignItems="center" justifyContent="center">
        <wui-flex justifyContent="center" alignItems="center" class="token-image error">
          <wui-icon name="close" color="error" size="inherit"></wui-icon>
        </wui-flex>
      </wui-flex>`:c.c`
      <wui-flex alignItems="center" justifyContent="center">
        <wui-flex class="token-image-container">
          <wui-pulse size="125px" rings="3" duration="4" opacity="0.5" variant="accent-primary">
            <wui-flex justifyContent="center" alignItems="center" class="token-image loading">
              <wui-icon name="paperPlaneTitle" color="accent-primary" size="inherit"></wui-icon>
            </wui-flex>
          </wui-pulse>

          <wui-flex
            justifyContent="center"
            alignItems="center"
            class="token-badge-container loading"
          >
            <wui-flex
              alignItems="center"
              justifyContent="center"
              gap="01"
              padding="1"
              class="token-badge"
            >
              <wui-image
                src=${(0,f.f)(ab.f.getNetworkImage(d))}
                class="chain-image"
                size="mdl"
              ></wui-image>

              <wui-text variant="lg-regular" color="primary">${a} ${b}</wui-text>
            </wui-flex>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}paymentTemplate(){return c.c`
      <wui-flex flexDirection="column" gap="2" .padding=${["0","6","0","6"]}>
        ${this.renderPayment()}
        <wui-separator></wui-separator>
        ${this.renderWallet()}
      </wui-flex>
    `}paymentLifecycleTemplate(){let a=this.getStepsWithStatus();return c.c`
      <wui-flex flexDirection="column" padding="4" gap="2" class="payment-lifecycle-container">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">PAYMENT CYCLE</wui-text>

          ${this.renderPaymentCycleBadge()}
        </wui-flex>

        <wui-flex flexDirection="column" gap="5" .padding=${["2","0","2","0"]}>
          ${a.map(a=>this.renderStep(a))}
        </wui-flex>
      </wui-flex>
    `}renderPaymentCycleBadge(){let a="failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus,b="success"===this.quoteStatus||"submitted"===this.quoteStatus;if(a)return c.c`
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge error"
          gap="1"
        >
          <wui-icon name="close" color="error" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="error">Failed</wui-text>
        </wui-flex>
      `;if(b)return c.c`
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge success"
          gap="1"
        >
          <wui-icon name="checkmark" color="success" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="success">Completed</wui-text>
        </wui-flex>
      `;let d=this.quote?.timeInSeconds??0;return c.c`
      <wui-flex alignItems="center" justifyContent="space-between" gap="3">
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge loading"
          gap="1"
        >
          <wui-icon name="clock" color="default" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="primary">Est. ${d} sec</wui-text>
        </wui-flex>

        <wui-icon name="chevronBottom" color="default" size="xxs"></wui-icon>
      </wui-flex>
    `}renderPayment(){let a=h.f.getAllRequestedCaipNetworks().find(a=>{let b=this.quote?.origin.currency.network;if(!b)return!1;let{chainId:c}=aF.f.parseCaipNetworkId(b);return aG.f.isLowerCaseMatch(a.id.toString(),c.toString())}),b=bb(s.f.formatNumber(this.quote?.origin.amount||"0",{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString()),d=this.quote?.origin.currency.metadata.symbol??"Unknown";return c.c`
      <wui-flex
        alignItems="flex-start"
        justifyContent="space-between"
        .padding=${["3","0","3","0"]}
      >
        <wui-text variant="lg-regular" color="secondary">Payment Method</wui-text>

        <wui-flex flexDirection="column" alignItems="flex-end" gap="1">
          <wui-flex alignItems="center" gap="01">
            <wui-text variant="lg-regular" color="primary">${b}</wui-text>
            <wui-text variant="lg-regular" color="secondary">${d}</wui-text>
          </wui-flex>

          <wui-flex alignItems="center" gap="1">
            <wui-text variant="md-regular" color="secondary">on</wui-text>
            <wui-image
              src=${(0,f.f)(ab.f.getNetworkImage(a))}
              size="xs"
            ></wui-image>
            <wui-text variant="md-regular" color="secondary">${a?.name}</wui-text>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}renderWallet(){return c.c`
      <wui-flex
        alignItems="flex-start"
        justifyContent="space-between"
        .padding=${["3","0","3","0"]}
      >
        <wui-text variant="lg-regular" color="secondary"
          >${this.selectedExchange?"Exchange":"Wallet"}</wui-text
        >

        ${this.renderWalletText()}
      </wui-flex>
    `}renderWalletText(){let{image:a}=this.getWalletProperties({namespace:this.namespace}),{address:b}=this.caipAddress?aF.f.parseCaipAddress(this.caipAddress):{},d=this.selectedExchange?.name;return this.selectedExchange?c.c`
        <wui-flex alignItems="center" justifyContent="flex-end" gap="1">
          <wui-text variant="lg-regular" color="primary">${d}</wui-text>
          <wui-image src=${(0,f.f)(this.selectedExchange.imageUrl)} size="mdl"></wui-image>
        </wui-flex>
      `:c.c`
      <wui-flex alignItems="center" justifyContent="flex-end" gap="1">
        <wui-text variant="lg-regular" color="primary">
          ${K.f.getTruncateString({string:this.profileName||b||d||"",charsStart:this.profileName?16:4,charsEnd:6*!this.profileName,truncate:this.profileName?"end":"middle"})}
        </wui-text>

        <wui-image src=${(0,f.f)(a)} size="mdl"></wui-image>
      </wui-flex>
    `}getStepsWithStatus(){return"failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus?bs.map(a=>({...a,status:"failed"})):bs.map(a=>{let b=(bw[a.id]??[]).includes(this.quoteStatus)?"completed":"pending";return{...a,status:b}})}renderStep({title:a,icon:b,status:d}){return c.c`
      <wui-flex alignItems="center" gap="3">
        <wui-flex justifyContent="center" alignItems="center" class="step-icon-container">
          <wui-icon name=${b} color="default" size="mdl"></wui-icon>

          <wui-flex alignItems="center" justifyContent="center" class=${(0,bm.f)({"step-icon-box":!0,success:"completed"===d})}>
            ${this.renderStatusIndicator(d)}
          </wui-flex>
        </wui-flex>

        <wui-text variant="md-regular" color="primary">${a}</wui-text>
      </wui-flex>
    `}renderStatusIndicator(a){return"completed"===a?c.c`<wui-icon size="sm" color="success" name="checkmark"></wui-icon>`:"failed"===a?c.c`<wui-icon size="sm" color="error" name="close"></wui-icon>`:"pending"===a?c.c`<wui-loading-spinner color="accent-primary" size="sm"></wui-loading-spinner>`:null}startPolling(){this.pollingInterval||(this.fetchQuoteStatus(),this.pollingInterval=setInterval(()=>{this.fetchQuoteStatus()},3e3))}stopPolling(){this.pollingInterval&&(clearInterval(this.pollingInterval),this.pollingInterval=null)}async fetchQuoteStatus(){let a=bh.state.requestId;if(!a||bt.includes(this.quoteStatus))this.stopPolling();else try{await bh.fetchQuoteStatus({requestId:a}),bt.includes(this.quoteStatus)&&this.stopPolling()}catch{this.stopPolling()}}initializeNamespace(){let a=h.f.state.activeChain;this.namespace=a,this.caipAddress=h.f.getAccountData(a)?.caipAddress,this.profileName=h.f.getAccountData(a)?.profileName??null,this.unsubscribe.push(h.f.subscribeChainProp("accountState",a=>{this.caipAddress=a?.caipAddress,this.profileName=a?.profileName??null},a))}getWalletProperties({namespace:a}){if(!a)return{name:void 0,image:void 0};let b=this.activeConnectorIds[a];if(!b)return{name:void 0,image:void 0};let c=i.f.getConnector({id:b,namespace:a});if(!c)return{name:void 0,image:void 0};let d=ab.f.getConnectorImage(c);return{name:c.name,image:d}}};bx.styles=bu,bv([(0,e.f)()],bx.prototype,"paymentAsset",void 0),bv([(0,e.f)()],bx.prototype,"quoteStatus",void 0),bv([(0,e.f)()],bx.prototype,"quote",void 0),bv([(0,e.f)()],bx.prototype,"amount",void 0),bv([(0,e.f)()],bx.prototype,"namespace",void 0),bv([(0,e.f)()],bx.prototype,"caipAddress",void 0),bv([(0,e.f)()],bx.prototype,"profileName",void 0),bv([(0,e.f)()],bx.prototype,"activeConnectorIds",void 0),bv([(0,e.f)()],bx.prototype,"selectedExchange",void 0),bx=bv([(0,L.f)("w3m-pay-loading-view")],bx);var by=b,bz=b;let bA=N.m`
  button {
    display: flex;
    align-items: center;
    height: 40px;
    padding: ${({spacing:a})=>a[2]};
    border-radius: ${({borderRadius:a})=>a[4]};
    column-gap: ${({spacing:a})=>a[1]};
    background-color: transparent;
    transition: background-color ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-2"]};
    will-change: background-color;
  }

  wui-image,
  .icon-box {
    width: ${({spacing:a})=>a[6]};
    height: ${({spacing:a})=>a[6]};
    border-radius: ${({borderRadius:a})=>a[4]};
  }

  wui-text {
    flex: 1;
  }

  .icon-box {
    position: relative;
  }

  .icon-box[data-active='true'] {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  .circle {
    position: absolute;
    left: 16px;
    top: 15px;
    width: 8px;
    height: 8px;
    background-color: ${({tokens:a})=>a.core.textSuccess};
    box-shadow: 0 0 0 2px ${({tokens:a})=>a.theme.foregroundPrimary};
    border-radius: 50%;
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) {
    button:hover:enabled,
    button:active:enabled {
      background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    }
  }
`;var bB=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bC=class extends bz.f{constructor(){super(...arguments),this.address="",this.profileName="",this.alt="",this.imageSrc="",this.icon=void 0,this.iconSize="md",this.enableGreenCircle=!0,this.loading=!1,this.charsStart=4,this.charsEnd=6}render(){return c.c`
      <button>
        ${this.leftImageTemplate()} ${this.textTemplate()} ${this.rightImageTemplate()}
      </button>
    `}leftImageTemplate(){let a=this.icon?c.c`<wui-icon
          size=${(0,f.f)(this.iconSize)}
          color="default"
          name=${this.icon}
          class="icon"
        ></wui-icon>`:c.c`<wui-image src=${this.imageSrc} alt=${this.alt}></wui-image>`;return c.c`
      <wui-flex
        alignItems="center"
        justifyContent="center"
        class="icon-box"
        data-active=${!!this.icon}
      >
        ${a}
        ${this.enableGreenCircle?c.c`<wui-flex class="circle"></wui-flex>`:null}
      </wui-flex>
    `}textTemplate(){return c.c`
      <wui-text variant="lg-regular" color="primary">
        ${K.f.getTruncateString({string:this.profileName||this.address,charsStart:this.profileName?16:this.charsStart,charsEnd:this.profileName?0:this.charsEnd,truncate:this.profileName?"end":"middle"})}
      </wui-text>
    `}rightImageTemplate(){return c.c`<wui-icon name="chevronBottom" size="sm" color="default"></wui-icon>`}};bC.styles=[M.e,M.j,bA],bB([(0,d.f)()],bC.prototype,"address",void 0),bB([(0,d.f)()],bC.prototype,"profileName",void 0),bB([(0,d.f)()],bC.prototype,"alt",void 0),bB([(0,d.f)()],bC.prototype,"imageSrc",void 0),bB([(0,d.f)()],bC.prototype,"icon",void 0),bB([(0,d.f)()],bC.prototype,"iconSize",void 0),bB([(0,d.f)({type:Boolean})],bC.prototype,"enableGreenCircle",void 0),bB([(0,d.f)({type:Boolean})],bC.prototype,"loading",void 0),bB([(0,d.f)({type:Number})],bC.prototype,"charsStart",void 0),bB([(0,d.f)({type:Number})],bC.prototype,"charsEnd",void 0),bC=bB([(0,L.f)("wui-wallet-switch")],bC);var bD=b;a.i(450150);var bE=a.i(315193);let bF=bE.m`
  :host {
    display: block;
  }
`,bG=class extends bD.f{render(){return c.c`
      <wui-flex flexDirection="column" gap="4">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Pay</wui-text>
          <wui-shimmer width="60px" height="16px" borderRadius="4xs" variant="light"></wui-shimmer>
        </wui-flex>

        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Network Fee</wui-text>

          <wui-flex flexDirection="column" alignItems="flex-end" gap="2">
            <wui-shimmer
              width="75px"
              height="16px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>

            <wui-flex alignItems="center" gap="01">
              <wui-shimmer width="14px" height="14px" rounded variant="light"></wui-shimmer>
              <wui-shimmer
                width="49px"
                height="14px"
                borderRadius="4xs"
                variant="light"
              ></wui-shimmer>
            </wui-flex>
          </wui-flex>
        </wui-flex>

        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Service Fee</wui-text>
          <wui-shimmer width="75px" height="16px" borderRadius="4xs" variant="light"></wui-shimmer>
        </wui-flex>
      </wui-flex>
    `}};bG.styles=[bF],bG=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,L.f)("w3m-pay-fees-skeleton")],bG);var bH=b;let bI=N.m`
  :host {
    display: block;
  }

  wui-image {
    border-radius: ${({borderRadius:a})=>a.round};
  }
`;var bJ=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bK=class extends bH.f{constructor(){super(),this.unsubscribe=[],this.quote=bh.state.quote,this.unsubscribe.push(bh.subscribeKey("quote",a=>this.quote=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=s.f.formatNumber(this.quote?.origin.amount||"0",{decimals:this.quote?.origin.currency.metadata.decimals??0,round:6}).toString();return c.c`
      <wui-flex flexDirection="column" gap="4">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Pay</wui-text>
          <wui-text variant="md-regular" color="primary">
            ${a} ${this.quote?.origin.currency.metadata.symbol||"Unknown"}
          </wui-text>
        </wui-flex>

        ${this.quote&&this.quote.fees.length>0?this.quote.fees.map(a=>this.renderFee(a)):null}
      </wui-flex>
    `}renderFee(a){let b="network"===a.id,d=s.f.formatNumber(a.amount||"0",{decimals:a.currency.metadata.decimals??0,round:6}).toString();if(b){let b=h.f.getAllRequestedCaipNetworks().find(b=>aG.f.isLowerCaseMatch(b.caipNetworkId,a.currency.network));return c.c`
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">${a.label}</wui-text>

          <wui-flex flexDirection="column" alignItems="flex-end" gap="2">
            <wui-text variant="md-regular" color="primary">
              ${d} ${a.currency.metadata.symbol||"Unknown"}
            </wui-text>

            <wui-flex alignItems="center" gap="01">
              <wui-image
                src=${(0,f.f)(ab.f.getNetworkImage(b))}
                size="xs"
              ></wui-image>
              <wui-text variant="sm-regular" color="secondary">
                ${b?.name||"Unknown"}
              </wui-text>
            </wui-flex>
          </wui-flex>
        </wui-flex>
      `}return c.c`
      <wui-flex alignItems="center" justifyContent="space-between">
        <wui-text variant="md-regular" color="secondary">${a.label}</wui-text>
        <wui-text variant="md-regular" color="primary">
          ${d} ${a.currency.metadata.symbol||"Unknown"}
        </wui-text>
      </wui-flex>
    `}};bK.styles=[bI],bJ([(0,e.f)()],bK.prototype,"quote",void 0),bK=bJ([(0,L.f)("w3m-pay-fees")],bK);var bL=b;let bM=N.m`
  :host {
    display: block;
    width: 100%;
  }

  .disabled-container {
    padding: ${({spacing:a})=>a[2]};
    min-height: 168px;
  }

  wui-icon {
    width: ${({spacing:a})=>a[8]};
    height: ${({spacing:a})=>a[8]};
  }

  wui-flex > wui-text {
    max-width: 273px;
  }
`;var bN=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bO=class extends bL.f{constructor(){super(),this.unsubscribe=[],this.selectedExchange=bh.state.selectedExchange,this.unsubscribe.push(bh.subscribeKey("selectedExchange",a=>this.selectedExchange=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=!!this.selectedExchange;return c.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap="3"
        class="disabled-container"
      >
        <wui-icon name="coins" color="default" size="inherit"></wui-icon>

        <wui-text variant="md-regular" color="primary" align="center">
          You don't have enough funds to complete this transaction
        </wui-text>

        ${a?null:c.c`<wui-button
              size="md"
              variant="neutral-secondary"
              @click=${this.dispatchConnectOtherWalletEvent.bind(this)}
              >Connect other wallet</wui-button
            >`}
      </wui-flex>
    `}dispatchConnectOtherWalletEvent(){this.dispatchEvent(new CustomEvent("connectOtherWallet",{detail:!0,bubbles:!0,composed:!0}))}};bO.styles=[bM],bN([(0,d.f)({type:Array})],bO.prototype,"selectedExchange",void 0),bO=bN([(0,L.f)("w3m-pay-options-empty")],bO);var bP=b;let bQ=N.m`
  :host {
    display: block;
    width: 100%;
  }

  .pay-options-container {
    max-height: 196px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  .pay-options-container::-webkit-scrollbar {
    display: none;
  }

  .pay-option-container {
    border-radius: ${({borderRadius:a})=>a[4]};
    padding: ${({spacing:a})=>a[3]};
    min-height: 60px;
  }

  .token-images-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .chain-image {
    position: absolute;
    bottom: -3px;
    right: -5px;
    border: 2px solid ${({tokens:a})=>a.theme.foregroundSecondary};
  }
`,bR=class extends bP.f{render(){return c.c`
      <wui-flex flexDirection="column" gap="2" class="pay-options-container">
        ${this.renderOptionEntry()} ${this.renderOptionEntry()} ${this.renderOptionEntry()}
      </wui-flex>
    `}renderOptionEntry(){return c.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        gap="2"
        class="pay-option-container"
      >
        <wui-flex alignItems="center" gap="2">
          <wui-flex class="token-images-container">
            <wui-shimmer
              width="32px"
              height="32px"
              rounded
              variant="light"
              class="token-image"
            ></wui-shimmer>
            <wui-shimmer
              width="16px"
              height="16px"
              rounded
              variant="light"
              class="chain-image"
            ></wui-shimmer>
          </wui-flex>

          <wui-flex flexDirection="column" gap="1">
            <wui-shimmer
              width="74px"
              height="16px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>
            <wui-shimmer
              width="46px"
              height="14px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}};bR.styles=[bQ],bR=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,L.f)("w3m-pay-options-skeleton")],bR);var bS=b;let bT={interpolate(a,b,c){if(2!==a.length||2!==b.length)throw Error("inputRange and outputRange must be an array of length 2");let d=a[0]||0,e=a[1]||0,f=b[0]||0,g=b[1]||0;return c<d?f:c>e?g:(g-f)/(e-d)*(c-d)+f}},bU=N.m`
  :host {
    display: block;
    width: 100%;
  }

  .pay-options-container {
    max-height: 196px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    mask-image: var(--options-mask-image);
    -webkit-mask-image: var(--options-mask-image);
  }

  .pay-options-container::-webkit-scrollbar {
    display: none;
  }

  .pay-option-container {
    cursor: pointer;
    border-radius: ${({borderRadius:a})=>a[4]};
    padding: ${({spacing:a})=>a[3]};
    transition: background-color ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-1"]};
    will-change: background-color;
  }

  .token-images-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .token-image {
    border-radius: ${({borderRadius:a})=>a.round};
    width: 32px;
    height: 32px;
  }

  .chain-image {
    position: absolute;
    width: 16px;
    height: 16px;
    bottom: -3px;
    right: -5px;
    border-radius: ${({borderRadius:a})=>a.round};
    border: 2px solid ${({tokens:a})=>a.theme.backgroundPrimary};
  }

  @media (hover: hover) and (pointer: fine) {
    .pay-option-container:hover {
      background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    }
  }
`;var bV=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bW=class extends bS.f{constructor(){super(),this.unsubscribe=[],this.options=[],this.selectedPaymentAsset=null}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),this.resizeObserver?.disconnect();let a=this.shadowRoot?.querySelector(".pay-options-container");a?.removeEventListener("scroll",this.handleOptionsListScroll.bind(this))}firstUpdated(){let a=this.shadowRoot?.querySelector(".pay-options-container");a&&(requestAnimationFrame(this.handleOptionsListScroll.bind(this)),a?.addEventListener("scroll",this.handleOptionsListScroll.bind(this)),this.resizeObserver=new ResizeObserver(()=>{this.handleOptionsListScroll()}),this.resizeObserver?.observe(a),this.handleOptionsListScroll())}render(){return c.c`
      <wui-flex flexDirection="column" gap="2" class="pay-options-container">
        ${this.options.map(a=>this.payOptionTemplate(a))}
      </wui-flex>
    `}payOptionTemplate(a){let{network:b,metadata:d,asset:e,amount:g="0"}=a,i=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===b),j=`${b}:${e}`,k=`${this.selectedPaymentAsset?.network}:${this.selectedPaymentAsset?.asset}`,l=s.f.bigNumber(g,{safe:!0}),m=l.gt(0);return c.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        gap="2"
        @click=${()=>this.onSelect?.(a)}
        class="pay-option-container"
      >
        <wui-flex alignItems="center" gap="2">
          <wui-flex class="token-images-container">
            <wui-image
              src=${(0,f.f)(d.logoURI)}
              class="token-image"
              size="3xl"
            ></wui-image>
            <wui-image
              src=${(0,f.f)(ab.f.getNetworkImage(i))}
              class="chain-image"
              size="md"
            ></wui-image>
          </wui-flex>

          <wui-flex flexDirection="column" gap="1">
            <wui-text variant="lg-regular" color="primary">${d.symbol}</wui-text>
            ${m?c.c`<wui-text variant="sm-regular" color="secondary">
                  ${l.round(6).toString()} ${d.symbol}
                </wui-text>`:null}
          </wui-flex>
        </wui-flex>

        ${j===k?c.c`<wui-icon name="checkmark" size="md" color="success"></wui-icon>`:null}
      </wui-flex>
    `}handleOptionsListScroll(){let a=this.shadowRoot?.querySelector(".pay-options-container");a&&(a.scrollHeight>300?(a.style.setProperty("--options-mask-image",`linear-gradient(
          to bottom,
          rgba(0, 0, 0, calc(1 - var(--options-scroll--top-opacity))) 0px,
          rgba(200, 200, 200, calc(1 - var(--options-scroll--top-opacity))) 1px,
          black 50px,
          black calc(100% - 50px),
          rgba(155, 155, 155, calc(1 - var(--options-scroll--bottom-opacity))) calc(100% - 1px),
          rgba(0, 0, 0, calc(1 - var(--options-scroll--bottom-opacity))) 100%
        )`),a.style.setProperty("--options-scroll--top-opacity",bT.interpolate([0,50],[0,1],a.scrollTop).toString()),a.style.setProperty("--options-scroll--bottom-opacity",bT.interpolate([0,50],[0,1],a.scrollHeight-a.scrollTop-a.offsetHeight).toString())):(a.style.setProperty("--options-mask-image","none"),a.style.setProperty("--options-scroll--top-opacity","0"),a.style.setProperty("--options-scroll--bottom-opacity","0")))}};bW.styles=[bU],bV([(0,d.f)({type:Array})],bW.prototype,"options",void 0),bV([(0,d.f)()],bW.prototype,"selectedPaymentAsset",void 0),bV([(0,d.f)()],bW.prototype,"onSelect",void 0),bW=bV([(0,L.f)("w3m-pay-options")],bW);let bX=N.m`
  .payment-methods-container {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:a})=>a[5]};
    border-top-left-radius: ${({borderRadius:a})=>a[5]};
  }

  .pay-options-container {
    background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    border-radius: ${({borderRadius:a})=>a[5]};
    padding: ${({spacing:a})=>a[1]};
  }

  w3m-tooltip-trigger {
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: fit-content;
  }

  wui-image {
    border-radius: ${({borderRadius:a})=>a.round};
  }

  w3m-pay-options.disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`;var bY=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bZ={eip155:{icon:"ethereum",label:"EVM"},solana:{icon:"solana",label:"Solana"},bip122:{icon:"bitcoin",label:"Bitcoin"},ton:{icon:"ton",label:"Ton"}},b$=class extends by.f{constructor(){super(),this.unsubscribe=[],this.profileName=null,this.paymentAsset=bh.state.paymentAsset,this.namespace=void 0,this.caipAddress=void 0,this.amount=bh.state.amount,this.recipient=bh.state.recipient,this.activeConnectorIds=i.f.state.activeConnectorIds,this.selectedPaymentAsset=bh.state.selectedPaymentAsset,this.selectedExchange=bh.state.selectedExchange,this.isFetchingQuote=bh.state.isFetchingQuote,this.quoteError=bh.state.quoteError,this.quote=bh.state.quote,this.isFetchingTokenBalances=bh.state.isFetchingTokenBalances,this.tokenBalances=bh.state.tokenBalances,this.isPaymentInProgress=bh.state.isPaymentInProgress,this.exchangeUrlForQuote=bh.state.exchangeUrlForQuote,this.completedTransactionsCount=0,this.unsubscribe.push(bh.subscribeKey("paymentAsset",a=>this.paymentAsset=a)),this.unsubscribe.push(bh.subscribeKey("tokenBalances",a=>this.onTokenBalancesChanged(a))),this.unsubscribe.push(bh.subscribeKey("isFetchingTokenBalances",a=>this.isFetchingTokenBalances=a)),this.unsubscribe.push(i.f.subscribeKey("activeConnectorIds",a=>this.activeConnectorIds=a)),this.unsubscribe.push(bh.subscribeKey("selectedPaymentAsset",a=>this.selectedPaymentAsset=a)),this.unsubscribe.push(bh.subscribeKey("isFetchingQuote",a=>this.isFetchingQuote=a)),this.unsubscribe.push(bh.subscribeKey("quoteError",a=>this.quoteError=a)),this.unsubscribe.push(bh.subscribeKey("quote",a=>this.quote=a)),this.unsubscribe.push(bh.subscribeKey("amount",a=>this.amount=a)),this.unsubscribe.push(bh.subscribeKey("recipient",a=>this.recipient=a)),this.unsubscribe.push(bh.subscribeKey("isPaymentInProgress",a=>this.isPaymentInProgress=a)),this.unsubscribe.push(bh.subscribeKey("selectedExchange",a=>this.selectedExchange=a)),this.unsubscribe.push(bh.subscribeKey("exchangeUrlForQuote",a=>this.exchangeUrlForQuote=a)),this.resetQuoteState(),this.initializeNamespace(),this.fetchTokens()}disconnectedCallback(){super.disconnectedCallback(),this.resetAssetsState(),this.unsubscribe.forEach(a=>a())}updated(a){super.updated(a),a.has("selectedPaymentAsset")&&this.fetchQuote()}render(){return c.c`
      <wui-flex flexDirection="column">
        ${this.profileTemplate()}

        <wui-flex
          flexDirection="column"
          gap="4"
          class="payment-methods-container"
          .padding=${["4","4","5","4"]}
        >
          ${this.paymentOptionsViewTemplate()} ${this.amountWithFeeTemplate()}

          <wui-flex
            alignItems="center"
            justifyContent="space-between"
            .padding=${["1","0","1","0"]}
          >
            <wui-separator></wui-separator>
          </wui-flex>

          ${this.paymentActionsTemplate()}
        </wui-flex>
      </wui-flex>
    `}profileTemplate(){if(this.selectedExchange){let a=s.f.formatNumber(this.quote?.origin.amount,{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString();return c.c`
        <wui-flex
          .padding=${["4","3","4","3"]}
          alignItems="center"
          justifyContent="space-between"
          gap="2"
        >
          <wui-text variant="lg-regular" color="secondary">Paying with</wui-text>

          ${this.quote?c.c`<wui-text variant="lg-regular" color="primary">
                ${s.f.bigNumber(a,{safe:!0}).round(6).toString()}
                ${this.quote.origin.currency.metadata.symbol}
              </wui-text>`:c.c`<wui-shimmer width="80px" height="18px" variant="light"></wui-shimmer>`}
        </wui-flex>
      `}let a=y.f.getPlainAddress(this.caipAddress)??"",{name:b,image:d}=this.getWalletProperties({namespace:this.namespace}),{icon:e,label:g}=bZ[this.namespace]??{};return c.c`
      <wui-flex
        .padding=${["4","3","4","3"]}
        alignItems="center"
        justifyContent="space-between"
        gap="2"
      >
        <wui-wallet-switch
          profileName=${(0,f.f)(this.profileName)}
          address=${(0,f.f)(a)}
          imageSrc=${(0,f.f)(d)}
          alt=${(0,f.f)(b)}
          @click=${this.onConnectOtherWallet.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>

        <wui-wallet-switch
          profileName=${(0,f.f)(g)}
          address=${(0,f.f)(a)}
          icon=${(0,f.f)(e)}
          iconSize="xs"
          .enableGreenCircle=${!1}
          alt=${(0,f.f)(g)}
          @click=${this.onConnectOtherWallet.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>
      </wui-flex>
    `}initializeNamespace(){let a=h.f.state.activeChain;this.namespace=a,this.caipAddress=h.f.getAccountData(a)?.caipAddress,this.profileName=h.f.getAccountData(a)?.profileName??null,this.unsubscribe.push(h.f.subscribeChainProp("accountState",a=>this.onAccountStateChanged(a),a))}async fetchTokens(){if(this.namespace){let a;if(this.caipAddress){let{chainId:b,chainNamespace:c}=aF.f.parseCaipAddress(this.caipAddress),d=`${c}:${b}`;a=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===d)}await bh.fetchTokens({caipAddress:this.caipAddress,caipNetwork:a,namespace:this.namespace})}}fetchQuote(){if(this.amount&&this.recipient&&this.selectedPaymentAsset&&this.paymentAsset){let{address:a}=this.caipAddress?aF.f.parseCaipAddress(this.caipAddress):{};bh.fetchQuote({amount:this.amount.toString(),address:a,sourceToken:this.selectedPaymentAsset,toToken:this.paymentAsset,recipient:this.recipient})}}getWalletProperties({namespace:a}){if(!a)return{name:void 0,image:void 0};let b=this.activeConnectorIds[a];if(!b)return{name:void 0,image:void 0};let c=i.f.getConnector({id:b,namespace:a});if(!c)return{name:void 0,image:void 0};let d=ab.f.getConnectorImage(c);return{name:c.name,image:d}}paymentOptionsViewTemplate(){return c.c`
      <wui-flex flexDirection="column" gap="2">
        <wui-text variant="sm-regular" color="secondary">CHOOSE PAYMENT OPTION</wui-text>
        <wui-flex class="pay-options-container">${this.paymentOptionsTemplate()}</wui-flex>
      </wui-flex>
    `}paymentOptionsTemplate(){let a=this.getPaymentAssetFromTokenBalances();if(this.isFetchingTokenBalances)return c.c`<w3m-pay-options-skeleton></w3m-pay-options-skeleton>`;if(0===a.length)return c.c`<w3m-pay-options-empty
        @connectOtherWallet=${this.onConnectOtherWallet.bind(this)}
      ></w3m-pay-options-empty>`;let b={disabled:this.isFetchingQuote};return c.c`<w3m-pay-options
      class=${(0,bm.f)(b)}
      .options=${a}
      .selectedPaymentAsset=${(0,f.f)(this.selectedPaymentAsset)}
      .onSelect=${this.onSelectedPaymentAssetChanged.bind(this)}
    ></w3m-pay-options>`}amountWithFeeTemplate(){return this.isFetchingQuote||!this.selectedPaymentAsset||this.quoteError?c.c`<w3m-pay-fees-skeleton></w3m-pay-fees-skeleton>`:c.c`<w3m-pay-fees></w3m-pay-fees>`}paymentActionsTemplate(){let a=this.isFetchingQuote||this.isFetchingTokenBalances,b=this.isFetchingQuote||this.isFetchingTokenBalances||!this.selectedPaymentAsset||!!this.quoteError,d=s.f.formatNumber(this.quote?.origin.amount??0,{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString();return this.selectedExchange?a||b?c.c`
          <wui-shimmer width="100%" height="48px" variant="light" ?rounded=${!0}></wui-shimmer>
        `:c.c`<wui-button
        size="lg"
        fullWidth
        variant="accent-secondary"
        @click=${this.onPayWithExchange.bind(this)}
      >
        ${`Continue in ${this.selectedExchange.name}`}

        <wui-icon name="arrowRight" color="inherit" size="sm" slot="iconRight"></wui-icon>
      </wui-button>`:c.c`
      <wui-flex alignItems="center" justifyContent="space-between">
        <wui-flex flexDirection="column" gap="1">
          <wui-text variant="md-regular" color="secondary">Order Total</wui-text>

          ${a||b?c.c`<wui-shimmer width="58px" height="32px" variant="light"></wui-shimmer>`:c.c`<wui-flex alignItems="center" gap="01">
                <wui-text variant="h4-regular" color="primary">${bb(d)}</wui-text>

                <wui-text variant="lg-regular" color="secondary">
                  ${this.quote?.origin.currency.metadata.symbol||"Unknown"}
                </wui-text>
              </wui-flex>`}
        </wui-flex>

        ${this.actionButtonTemplate({isLoading:a,isDisabled:b})}
      </wui-flex>
    `}actionButtonTemplate(a){let b=a0(this.quote),{isLoading:d,isDisabled:e}=a,f="Pay";return b.length>1&&0===this.completedTransactionsCount&&(f="Approve"),c.c`
      <wui-button
        size="lg"
        variant="accent-primary"
        ?loading=${d||this.isPaymentInProgress}
        ?disabled=${e||this.isPaymentInProgress}
        @click=${()=>{b.length>0?this.onSendTransactions():this.onTransfer()}}
      >
        ${f}
        ${d?null:c.c`<wui-icon
              name="arrowRight"
              color="inherit"
              size="sm"
              slot="iconRight"
            ></wui-icon>`}
      </wui-button>
    `}getPaymentAssetFromTokenBalances(){return this.namespace?(this.tokenBalances[this.namespace]??[]).map(a=>{try{return function(a){let b=h.f.getAllRequestedCaipNetworks().find(b=>b.caipNetworkId===a.chainId),c=a.address;if(!b)throw Error(`Target network not found for balance chainId "${a.chainId}"`);if(aG.f.isLowerCaseMatch(a.symbol,b.nativeCurrency.symbol))c="native";else if(y.f.isCaipAddress(c)){let{address:a}=aF.f.parseCaipAddress(c);c=a}else if(!c)throw Error(`Balance address not found for balance symbol "${a.symbol}"`);return{network:b.caipNetworkId,asset:c,metadata:{name:a.name,symbol:a.symbol,decimals:Number(a.quantity.decimals),logoURI:a.iconUrl},amount:a.quantity.numeric}}(a)}catch(a){return null}}).filter(a=>!!a).filter(a=>{let{chainId:b}=aF.f.parseCaipNetworkId(a.network),{chainId:c}=aF.f.parseCaipNetworkId(this.paymentAsset.network);return!!aG.f.isLowerCaseMatch(a.asset,this.paymentAsset.asset)||!this.selectedExchange||!aG.f.isLowerCaseMatch(b.toString(),c.toString())}):[]}onTokenBalancesChanged(a){this.tokenBalances=a;let[b]=this.getPaymentAssetFromTokenBalances();b&&bh.setSelectedPaymentAsset(b)}async onConnectOtherWallet(){await i.f.connect(),await j.f.open({view:"PayQuote"})}onAccountStateChanged(a){let{address:b}=this.caipAddress?aF.f.parseCaipAddress(this.caipAddress):{};if(this.caipAddress=a?.caipAddress,this.profileName=a?.profileName??null,b){let{address:a}=this.caipAddress?aF.f.parseCaipAddress(this.caipAddress):{};a?aG.f.isLowerCaseMatch(a,b)||(this.resetAssetsState(),this.resetQuoteState(),this.fetchTokens()):j.f.close()}}onSelectedPaymentAssetChanged(a){this.isFetchingQuote||bh.setSelectedPaymentAsset(a)}async onTransfer(){let a=a_(this.quote);if(a){if(!aG.f.isLowerCaseMatch(this.selectedPaymentAsset?.asset,a.deposit.currency))throw Error("Quote asset is not the same as the selected payment asset");let b=this.selectedPaymentAsset?.amount??"0",c=s.f.formatNumber(a.deposit.amount,{decimals:this.selectedPaymentAsset?.metadata.decimals??0}).toString();if(!s.f.bigNumber(b).gte(c))return void p.f.showError("Insufficient funds");if(this.quote&&this.selectedPaymentAsset&&this.caipAddress&&this.namespace){let{address:b}=aF.f.parseCaipAddress(this.caipAddress);await bh.onTransfer({chainNamespace:this.namespace,fromAddress:b,toAddress:a.deposit.receiver,amount:c,paymentAsset:this.selectedPaymentAsset}),bh.setRequestId(a.requestId),l.f.push("PayLoading")}}}async onSendTransactions(){let a=this.selectedPaymentAsset?.amount??"0",b=s.f.formatNumber(this.quote?.origin.amount??0,{decimals:this.selectedPaymentAsset?.metadata.decimals??0}).toString();if(!s.f.bigNumber(a).gte(b))return void p.f.showError("Insufficient funds");let c=a0(this.quote),[d]=a0(this.quote,this.completedTransactionsCount);d&&this.namespace&&(await bh.onSendTransaction({namespace:this.namespace,transactionStep:d}),this.completedTransactionsCount+=1,this.completedTransactionsCount===c.length&&(bh.setRequestId(d.requestId),l.f.push("PayLoading")))}onPayWithExchange(){if(this.exchangeUrlForQuote){let a=y.f.returnOpenHref("","popupWindow","scrollbar=yes,width=480,height=720");if(!a)throw Error("Could not create popup window");a.location.href=this.exchangeUrlForQuote;let b=a_(this.quote);b&&bh.setRequestId(b.requestId),bh.initiatePayment(),l.f.push("PayLoading")}}resetAssetsState(){bh.setSelectedPaymentAsset(null)}resetQuoteState(){bh.resetQuoteState()}};b$.styles=bX,bY([(0,e.f)()],b$.prototype,"profileName",void 0),bY([(0,e.f)()],b$.prototype,"paymentAsset",void 0),bY([(0,e.f)()],b$.prototype,"namespace",void 0),bY([(0,e.f)()],b$.prototype,"caipAddress",void 0),bY([(0,e.f)()],b$.prototype,"amount",void 0),bY([(0,e.f)()],b$.prototype,"recipient",void 0),bY([(0,e.f)()],b$.prototype,"activeConnectorIds",void 0),bY([(0,e.f)()],b$.prototype,"selectedPaymentAsset",void 0),bY([(0,e.f)()],b$.prototype,"selectedExchange",void 0),bY([(0,e.f)()],b$.prototype,"isFetchingQuote",void 0),bY([(0,e.f)()],b$.prototype,"quoteError",void 0),bY([(0,e.f)()],b$.prototype,"quote",void 0),bY([(0,e.f)()],b$.prototype,"isFetchingTokenBalances",void 0),bY([(0,e.f)()],b$.prototype,"tokenBalances",void 0),bY([(0,e.f)()],b$.prototype,"isPaymentInProgress",void 0),bY([(0,e.f)()],b$.prototype,"exchangeUrlForQuote",void 0),bY([(0,e.f)()],b$.prototype,"completedTransactionsCount",void 0),b$=bY([(0,L.f)("w3m-pay-quote-view")],b$);let b_=N.m`
  wui-image {
    border-radius: ${({borderRadius:a})=>a.round};
  }

  .transfers-badge {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    border: 1px solid ${({tokens:a})=>a.theme.foregroundSecondary};
    border-radius: ${({borderRadius:a})=>a[4]};
  }
`;var b0=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let b1=class extends ao.f{constructor(){super(),this.unsubscribe=[],this.paymentAsset=bh.state.paymentAsset,this.amount=bh.state.amount,this.unsubscribe.push(bh.subscribeKey("paymentAsset",a=>{this.paymentAsset=a}),bh.subscribeKey("amount",a=>{this.amount=a}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=h.f.getAllRequestedCaipNetworks().find(a=>a.caipNetworkId===this.paymentAsset.network);return c.c`<wui-flex
      alignItems="center"
      gap="1"
      .padding=${["1","2","1","1"]}
      class="transfers-badge"
    >
      <wui-image src=${(0,f.f)(this.paymentAsset.metadata.logoURI)} size="xl"></wui-image>
      <wui-text variant="lg-regular" color="primary">
        ${this.amount} ${this.paymentAsset.metadata.symbol}
      </wui-text>
      <wui-text variant="sm-regular" color="secondary">
        on ${a?.name??"Unknown"}
      </wui-text>
    </wui-flex>`}};b1.styles=[b_],b0([(0,d.f)()],b1.prototype,"paymentAsset",void 0),b0([(0,d.f)()],b1.prototype,"amount",void 0),b1=b0([(0,L.f)("w3m-pay-header")],b1);let b2=N.m`
  :host {
    height: 60px;
  }

  :host > wui-flex {
    box-sizing: border-box;
    background-color: var(--local-header-background-color);
  }

  wui-text {
    background-color: var(--local-header-background-color);
  }

  wui-flex.w3m-header-title {
    transform: translateY(0);
    opacity: 1;
  }

  wui-flex.w3m-header-title[view-direction='prev'] {
    animation:
      slide-down-out 120ms forwards ${({easings:a})=>a["ease-out-power-2"]},
      slide-down-in 120ms forwards ${({easings:a})=>a["ease-out-power-2"]};
    animation-delay: 0ms, 200ms;
  }

  wui-flex.w3m-header-title[view-direction='next'] {
    animation:
      slide-up-out 120ms forwards ${({easings:a})=>a["ease-out-power-2"]},
      slide-up-in 120ms forwards ${({easings:a})=>a["ease-out-power-2"]};
    animation-delay: 0ms, 200ms;
  }

  wui-icon-button[data-hidden='true'] {
    opacity: 0 !important;
    pointer-events: none;
  }

  @keyframes slide-up-out {
    from {
      transform: translateY(0px);
      opacity: 1;
    }
    to {
      transform: translateY(3px);
      opacity: 0;
    }
  }

  @keyframes slide-up-in {
    from {
      transform: translateY(-3px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slide-down-out {
    from {
      transform: translateY(0px);
      opacity: 1;
    }
    to {
      transform: translateY(-3px);
      opacity: 0;
    }
  }

  @keyframes slide-down-in {
    from {
      transform: translateY(3px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;var b3=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let b4=["SmartSessionList"],b5={PayWithExchange:N.i.tokens.theme.foregroundPrimary};function b6(){let a=l.f.state.data?.connector?.name,b=l.f.state.data?.wallet?.name,c=l.f.state.data?.network?.name,d=b??a,e=i.f.getConnectors(),f=1===e.length&&e[0]?.id==="w3m-email",g=h.f.getAccountData()?.socialProvider;return{Connect:`Connect ${f?"Email":""} Wallet`,Create:"Create Wallet",ChooseAccountName:void 0,Account:void 0,AccountSettings:void 0,AllWallets:"All Wallets",ApproveTransaction:"Approve Transaction",BuyInProgress:"Buy",UsageExceeded:"Usage Exceeded",ConnectingExternal:d??"Connect Wallet",ConnectingWalletConnect:d??"WalletConnect",ConnectingWalletConnectBasic:"WalletConnect",ConnectingSiwe:"Sign In",Convert:"Convert",ConvertSelectToken:"Select token",ConvertPreview:"Preview Convert",Downloads:d?`Get ${d}`:"Downloads",EmailLogin:"Email Login",EmailVerifyOtp:"Confirm Email",EmailVerifyDevice:"Register Device",GetWallet:"Get a Wallet",Networks:"Choose Network",OnRampProviders:"Choose Provider",OnRampActivity:"Activity",OnRampTokenSelect:"Select Token",OnRampFiatSelect:"Select Currency",Pay:"How you pay",ProfileWallets:"Wallets",SwitchNetwork:c??"Switch Network",Transactions:"Activity",UnsupportedChain:"Switch Network",UpgradeEmailWallet:"Upgrade Your Wallet",UpdateEmailWallet:"Edit Email",UpdateEmailPrimaryOtp:"Confirm Current Email",UpdateEmailSecondaryOtp:"Confirm New Email",WhatIsABuy:"What is Buy?",RegisterAccountName:"Choose Name",RegisterAccountNameSuccess:"",WalletReceive:"Receive",WalletCompatibleNetworks:"Compatible Networks",Swap:"Swap",SwapSelectToken:"Select Token",SwapPreview:"Preview Swap",WalletSend:"Send",WalletSendPreview:"Review Send",WalletSendSelectToken:"Select Token",WalletSendConfirmed:"Confirmed",WhatIsANetwork:"What is a network?",WhatIsAWallet:"What is a Wallet?",ConnectWallets:"Connect Wallet",ConnectSocials:"All Socials",ConnectingSocial:g?g.charAt(0).toUpperCase()+g.slice(1):"Connect Social",ConnectingMultiChain:"Select Chain",ConnectingFarcaster:"Farcaster",SwitchActiveChain:"Switch Chain",SmartSessionCreated:void 0,SmartSessionList:"Smart Sessions",SIWXSignMessage:"Sign In",PayLoading:"Processing payment...",PayQuote:"Payment Quote",DataCapture:"Profile",DataCaptureOtpConfirm:"Confirm Email",FundWallet:"Fund Wallet",PayWithExchange:"Deposit from Exchange",PayWithExchangeSelectAsset:"Select Asset",SmartAccountSettings:"Smart Account Settings"}}let b7=class extends _.f{constructor(){super(),this.unsubscribe=[],this.heading=b6()[l.f.state.view],this.network=h.f.state.activeCaipNetwork,this.networkImage=ab.f.getNetworkImage(this.network),this.showBack=!1,this.prevHistoryLength=1,this.view=l.f.state.view,this.viewDirection="",this.unsubscribe.push(aa.f.subscribeNetworkImages(()=>{this.networkImage=ab.f.getNetworkImage(this.network)}),l.f.subscribeKey("view",a=>{setTimeout(()=>{this.view=a,this.heading=b6()[a]},an.ANIMATION_DURATIONS.HeaderText),this.onViewChange(),this.onHistoryChange()}),h.f.subscribeKey("activeCaipNetwork",a=>{this.network=a,this.networkImage=ab.f.getNetworkImage(this.network)}))}disconnectCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=b5[l.f.state.view]??N.i.tokens.theme.backgroundPrimary;return this.style.setProperty("--local-header-background-color",a),c.c`
      <wui-flex
        .padding=${["0","4","0","4"]}
        justifyContent="space-between"
        alignItems="center"
      >
        ${this.leftHeaderTemplate()} ${this.titleTemplate()} ${this.rightHeaderTemplate()}
      </wui-flex>
    `}onWalletHelp(){E.f.sendEvent({type:"track",event:"CLICK_WALLET_HELP"}),l.f.push("WhatIsAWallet")}async onClose(){await n.safeClose()}rightHeaderTemplate(){let a=o.f?.state?.features?.smartSessions;return"Account"===l.f.state.view&&a?c.c`<wui-flex>
      <wui-icon-button
        icon="clock"
        size="lg"
        iconSize="lg"
        type="neutral"
        variant="primary"
        @click=${()=>l.f.push("SmartSessionList")}
        data-testid="w3m-header-smart-sessions"
      ></wui-icon-button>
      ${this.closeButtonTemplate()}
    </wui-flex> `:this.closeButtonTemplate()}closeButtonTemplate(){return c.c`
      <wui-icon-button
        icon="close"
        size="lg"
        type="neutral"
        variant="primary"
        iconSize="lg"
        @click=${this.onClose.bind(this)}
        data-testid="w3m-header-close"
      ></wui-icon-button>
    `}titleTemplate(){if("PayQuote"===this.view)return c.c`<w3m-pay-header></w3m-pay-header>`;let a=b4.includes(this.view);return c.c`
      <wui-flex
        view-direction="${this.viewDirection}"
        class="w3m-header-title"
        alignItems="center"
        gap="2"
      >
        <wui-text
          display="inline"
          variant="lg-regular"
          color="primary"
          data-testid="w3m-header-text"
        >
          ${this.heading}
        </wui-text>
        ${a?c.c`<wui-tag variant="accent" size="md">Beta</wui-tag>`:null}
      </wui-flex>
    `}leftHeaderTemplate(){let{view:a}=l.f.state,b="Connect"===a,d=o.f.state.enableEmbedded,e=o.f.state.enableNetworkSwitch;return"Account"===a&&e?c.c`<wui-select
        id="dynamic"
        data-testid="w3m-account-select-network"
        active-network=${(0,f.f)(this.network?.name)}
        @click=${this.onNetworks.bind(this)}
        imageSrc=${(0,f.f)(this.networkImage)}
      ></wui-select>`:this.showBack&&!("ApproveTransaction"===a||"ConnectingSiwe"===a||b&&d)?c.c`<wui-icon-button
        data-testid="header-back"
        id="dynamic"
        icon="chevronLeft"
        size="lg"
        iconSize="lg"
        type="neutral"
        variant="primary"
        @click=${this.onGoBack.bind(this)}
      ></wui-icon-button>`:c.c`<wui-icon-button
      data-hidden=${!b}
      id="dynamic"
      icon="helpCircle"
      size="lg"
      iconSize="lg"
      type="neutral"
      variant="primary"
      @click=${this.onWalletHelp.bind(this)}
    ></wui-icon-button>`}onNetworks(){this.isAllowedNetworkSwitch()&&(E.f.sendEvent({type:"track",event:"CLICK_NETWORKS"}),l.f.push("Networks"))}isAllowedNetworkSwitch(){let a=h.f.getAllRequestedCaipNetworks(),b=!!a&&a.length>1,c=a?.find(({id:a})=>a===this.network?.id);return b||!c}onViewChange(){let{history:a}=l.f.state,b=an.VIEW_DIRECTION.Next;a.length<this.prevHistoryLength&&(b=an.VIEW_DIRECTION.Prev),this.prevHistoryLength=a.length,this.viewDirection=b}async onHistoryChange(){let{history:a}=l.f.state,b=this.shadowRoot?.querySelector("#dynamic");a.length>1&&!this.showBack&&b?(await b.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.showBack=!0,b.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"})):a.length<=1&&this.showBack&&b&&(await b.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.showBack=!1,b.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}onGoBack(){l.f.goBack()}};b7.styles=b2,b3([(0,e.f)()],b7.prototype,"heading",void 0),b3([(0,e.f)()],b7.prototype,"network",void 0),b3([(0,e.f)()],b7.prototype,"networkImage",void 0),b3([(0,e.f)()],b7.prototype,"showBack",void 0),b3([(0,e.f)()],b7.prototype,"prevHistoryLength",void 0),b3([(0,e.f)()],b7.prototype,"view",void 0),b3([(0,e.f)()],b7.prototype,"viewDirection",void 0),b7=b3([(0,L.f)("w3m-header")],b7);var b8=b,b9=b;a.i(242325),a.i(509699);let ca=N.m`
  :host {
    display: flex;
    align-items: center;
    gap: ${({spacing:a})=>a[1]};
    padding: ${({spacing:a})=>a[2]} ${({spacing:a})=>a[3]}
      ${({spacing:a})=>a[2]} ${({spacing:a})=>a[2]};
    border-radius: ${({borderRadius:a})=>a[20]};
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
    box-shadow:
      0px 0px 8px 0px rgba(0, 0, 0, 0.1),
      inset 0 0 0 1px ${({tokens:a})=>a.theme.borderPrimary};
    max-width: 320px;
  }

  wui-icon-box {
    border-radius: ${({borderRadius:a})=>a.round} !important;
    overflow: hidden;
  }

  wui-loading-spinner {
    padding: ${({spacing:a})=>a[1]};
    background-color: ${({tokens:a})=>a.core.foregroundAccent010};
    border-radius: ${({borderRadius:a})=>a.round} !important;
  }
`;var cb=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cc=class extends b9.f{constructor(){super(...arguments),this.message="",this.variant="success"}render(){return c.c`
      ${this.templateIcon()}
      <wui-text variant="lg-regular" color="primary" data-testid="wui-snackbar-message"
        >${this.message}</wui-text
      >
    `}templateIcon(){return"loading"===this.variant?c.c`<wui-loading-spinner size="md" color="accent-primary"></wui-loading-spinner>`:c.c`<wui-icon-box
      size="md"
      color=${({success:"success",error:"error",warning:"warning",info:"default"})[this.variant]}
      icon=${({success:"checkmark",error:"warning",warning:"warningCircle",info:"info"})[this.variant]}
    ></wui-icon-box>`}};cc.styles=[M.e,ca],cb([(0,d.f)()],cc.prototype,"message",void 0),cb([(0,d.f)()],cc.prototype,"variant",void 0),cc=cb([(0,L.f)("wui-snackbar")],cc);let cd=bE.m`
  :host {
    display: block;
    position: absolute;
    opacity: 0;
    pointer-events: none;
    top: 11px;
    left: 50%;
    width: max-content;
  }
`;var ce=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cf=class extends b8.f{constructor(){super(),this.unsubscribe=[],this.timeout=void 0,this.open=p.f.state.open,this.unsubscribe.push(p.f.subscribeKey("open",a=>{this.open=a,this.onOpen()}))}disconnectedCallback(){clearTimeout(this.timeout),this.unsubscribe.forEach(a=>a())}render(){let{message:a,variant:b}=p.f.state;return c.c` <wui-snackbar message=${a} variant=${b}></wui-snackbar> `}onOpen(){clearTimeout(this.timeout),this.open?(this.animate([{opacity:0,transform:"translateX(-50%) scale(0.85)"},{opacity:1,transform:"translateX(-50%) scale(1)"}],{duration:150,fill:"forwards",easing:"ease"}),this.timeout&&clearTimeout(this.timeout),p.f.state.autoClose&&(this.timeout=setTimeout(()=>p.f.hide(),2500))):this.animate([{opacity:1,transform:"translateX(-50%) scale(1)"},{opacity:0,transform:"translateX(-50%) scale(0.85)"}],{duration:150,fill:"forwards",easing:"ease"})}};cf.styles=cd,ce([(0,e.f)()],cf.prototype,"open",void 0),cf=ce([(0,L.f)("w3m-snackbar")],cf);var cg=b;let ch=(0,q.s)({message:"",open:!1,triggerRect:{width:0,height:0,top:0,left:0},variant:"shade"}),ci=(0,B.O)({state:ch,subscribe:a=>(0,q.i)(ch,()=>a(ch)),subscribeKey:(a,b)=>(0,r.T)(ch,a,b),showTooltip({message:a,triggerRect:b,variant:c}){ch.open=!0,ch.message=a,ch.triggerRect=b,ch.variant=c},hide(){ch.open=!1,ch.message="",ch.triggerRect={width:0,height:0,top:0,left:0}}}),cj=bE.m`
  :host {
    width: 100%;
    display: block;
  }
`;var ck=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cl=class extends cg.f{constructor(){super(),this.unsubscribe=[],this.text="",this.open=ci.state.open,this.unsubscribe.push(l.f.subscribeKey("view",()=>{ci.hide()}),j.f.subscribeKey("open",a=>{a||ci.hide()}),ci.subscribeKey("open",a=>{this.open=a}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),ci.hide()}render(){return c.c`
      <div
        @pointermove=${this.onMouseEnter.bind(this)}
        @pointerleave=${this.onMouseLeave.bind(this)}
      >
        ${this.renderChildren()}
      </div>
    `}renderChildren(){return c.c`<slot></slot> `}onMouseEnter(){let a=this.getBoundingClientRect();if(!this.open){let b=document.querySelector("w3m-modal"),c={width:a.width,height:a.height,left:a.left,top:a.top};if(b){let d=b.getBoundingClientRect();c.left=a.left-(window.innerWidth-d.width)/2,c.top=a.top-(window.innerHeight-d.height)/2}ci.showTooltip({message:this.text,triggerRect:c,variant:"shade"})}}onMouseLeave(a){this.contains(a.relatedTarget)||ci.hide()}};cl.styles=[cj],ck([(0,d.f)()],cl.prototype,"text",void 0),ck([(0,e.f)()],cl.prototype,"open",void 0),cl=ck([(0,L.f)("w3m-tooltip-trigger")],cl);var cm=b;let cn=N.m`
  :host {
    pointer-events: none;
  }

  :host > wui-flex {
    display: var(--w3m-tooltip-display);
    opacity: var(--w3m-tooltip-opacity);
    padding: 9px ${({spacing:a})=>a["3"]} 10px ${({spacing:a})=>a["3"]};
    border-radius: ${({borderRadius:a})=>a["3"]};
    color: ${({tokens:a})=>a.theme.backgroundPrimary};
    position: absolute;
    top: var(--w3m-tooltip-top);
    left: var(--w3m-tooltip-left);
    transform: translate(calc(-50% + var(--w3m-tooltip-parent-width)), calc(-100% - 8px));
    max-width: calc(var(--apkt-modal-width) - ${({spacing:a})=>a["5"]});
    transition: opacity ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-2"]};
    will-change: opacity;
    opacity: 0;
    animation-duration: ${({durations:a})=>a.xl};
    animation-timing-function: ${({easings:a})=>a["ease-out-power-2"]};
    animation-name: fade-in;
    animation-fill-mode: forwards;
  }

  :host([data-variant='shade']) > wui-flex {
    background-color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  :host([data-variant='shade']) > wui-flex > wui-text {
    color: ${({tokens:a})=>a.theme.textSecondary};
  }

  :host([data-variant='fill']) > wui-flex {
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    border: 1px solid ${({tokens:a})=>a.theme.borderPrimary};
  }

  wui-icon {
    position: absolute;
    width: 12px !important;
    height: 4px !important;
    color: ${({tokens:a})=>a.theme.foregroundPrimary};
  }

  wui-icon[data-placement='top'] {
    bottom: 0px;
    left: 50%;
    transform: translate(-50%, 95%);
  }

  wui-icon[data-placement='bottom'] {
    top: 0;
    left: 50%;
    transform: translate(-50%, -95%) rotate(180deg);
  }

  wui-icon[data-placement='right'] {
    top: 50%;
    left: 0;
    transform: translate(-65%, -50%) rotate(90deg);
  }

  wui-icon[data-placement='left'] {
    top: 50%;
    right: 0%;
    transform: translate(65%, -50%) rotate(270deg);
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;var co=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cp=class extends cm.f{constructor(){super(),this.unsubscribe=[],this.open=ci.state.open,this.message=ci.state.message,this.triggerRect=ci.state.triggerRect,this.variant=ci.state.variant,this.unsubscribe.push(ci.subscribe(a=>{this.open=a.open,this.message=a.message,this.triggerRect=a.triggerRect,this.variant=a.variant}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){this.dataset.variant=this.variant;let a=this.triggerRect.top,b=this.triggerRect.left;return this.style.cssText=`
    --w3m-tooltip-top: ${a}px;
    --w3m-tooltip-left: ${b}px;
    --w3m-tooltip-parent-width: ${this.triggerRect.width/2}px;
    --w3m-tooltip-display: ${this.open?"flex":"none"};
    --w3m-tooltip-opacity: ${+!!this.open};
    `,c.c`<wui-flex>
      <wui-icon data-placement="top" size="inherit" name="cursor"></wui-icon>
      <wui-text color="primary" variant="sm-regular">${this.message}</wui-text>
    </wui-flex>`}};cp.styles=[cn],co([(0,e.f)()],cp.prototype,"open",void 0),co([(0,e.f)()],cp.prototype,"message",void 0),co([(0,e.f)()],cp.prototype,"triggerRect",void 0),co([(0,e.f)()],cp.prototype,"variant",void 0),cp=co([(0,L.f)("w3m-tooltip")],cp);let cq={getTabsByNamespace:a=>a&&a===t.f.CHAIN.EVM?o.f.state.remoteFeatures?.activity===!1?an.ACCOUNT_TABS.filter(a=>"Activity"!==a.label):an.ACCOUNT_TABS:[],isValidReownName:a=>/^[a-zA-Z0-9]+$/gu.test(a),isValidEmail:a=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/gu.test(a),validateReownName:a=>a.replace(/\^/gu,"").toLowerCase().replace(/[^a-zA-Z0-9]/gu,""),hasFooter(){let a=l.f.state.view;if(an.VIEWS_WITH_LEGAL_FOOTER.includes(a)){let{termsConditionsUrl:a,privacyPolicyUrl:b}=o.f.state,c=o.f.state.features?.legalCheckbox;return(!!a||!!b)&&!c}return an.VIEWS_WITH_DEFAULT_FOOTER.includes(a)}};var cr=b,cs=b;a.i(568282);let ct=N.m`
  :host wui-ux-by-reown {
    padding-top: 0;
  }

  :host wui-ux-by-reown.branding-only {
    padding-top: ${({spacing:a})=>a["3"]};
  }

  a {
    text-decoration: none;
    color: ${({tokens:a})=>a.core.textAccentPrimary};
    font-weight: 500;
  }
`;var cu=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cv=class extends cs.f{constructor(){super(),this.unsubscribe=[],this.remoteFeatures=o.f.state.remoteFeatures,this.unsubscribe.push(o.f.subscribeKey("remoteFeatures",a=>this.remoteFeatures=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let{termsConditionsUrl:a,privacyPolicyUrl:b}=o.f.state,d=o.f.state.features?.legalCheckbox;return(a||b)&&!d?c.c`
      <wui-flex flexDirection="column">
        <wui-flex .padding=${["4","3","3","3"]} justifyContent="center">
          <wui-text color="secondary" variant="md-regular" align="center">
            By connecting your wallet, you agree to our <br />
            ${this.termsTemplate()} ${this.andTemplate()} ${this.privacyTemplate()}
          </wui-text>
        </wui-flex>
        ${this.reownBrandingTemplate()}
      </wui-flex>
    `:c.c`
        <wui-flex flexDirection="column"> ${this.reownBrandingTemplate(!0)} </wui-flex>
      `}andTemplate(){let{termsConditionsUrl:a,privacyPolicyUrl:b}=o.f.state;return a&&b?"and":""}termsTemplate(){let{termsConditionsUrl:a}=o.f.state;return a?c.c`<a href=${a} target="_blank" rel="noopener noreferrer"
      >Terms of Service</a
    >`:null}privacyTemplate(){let{privacyPolicyUrl:a}=o.f.state;return a?c.c`<a href=${a} target="_blank" rel="noopener noreferrer"
      >Privacy Policy</a
    >`:null}reownBrandingTemplate(a=!1){return this.remoteFeatures?.reownBranding?a?c.c`<wui-ux-by-reown class="branding-only"></wui-ux-by-reown>`:c.c`<wui-ux-by-reown></wui-ux-by-reown>`:null}};cv.styles=[ct],cu([(0,e.f)()],cv.prototype,"remoteFeatures",void 0),cv=cu([(0,L.f)("w3m-legal-footer")],cv);var cw=b;a.i(204707);let cx=bE.m``,cy=class extends cw.f{render(){let{termsConditionsUrl:a,privacyPolicyUrl:b}=o.f.state;return a||b?c.c`
      <wui-flex
        .padding=${["4","3","3","3"]}
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap="3"
      >
        <wui-text color="secondary" variant="md-regular" align="center">
          We work with the best providers to give you the lowest fees and best support. More options
          coming soon!
        </wui-text>

        ${this.howDoesItWorkTemplate()}
      </wui-flex>
    `:null}howDoesItWorkTemplate(){return c.c` <wui-link @click=${this.onWhatIsBuy.bind(this)}>
      <wui-icon size="xs" color="accent-primary" slot="iconLeft" name="helpCircle"></wui-icon>
      How does it work?
    </wui-link>`}onWhatIsBuy(){E.f.sendEvent({type:"track",event:"SELECT_WHAT_IS_A_BUY",properties:{isSmartAccount:(0,w.P)(h.f.state.activeChain)===u.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),l.f.push("WhatIsABuy")}};cy.styles=[cx],cy=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,L.f)("w3m-onramp-providers-footer")],cy);let cz=N.m`
  :host {
    display: block;
  }

  div.container {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    overflow: hidden;
    height: auto;
    display: block;
  }

  div.container[status='hide'] {
    animation: fade-out;
    animation-duration: var(--apkt-duration-dynamic);
    animation-timing-function: ${({easings:a})=>a["ease-out-power-2"]};
    animation-fill-mode: both;
    animation-delay: 0s;
  }

  div.container[status='show'] {
    animation: fade-in;
    animation-duration: var(--apkt-duration-dynamic);
    animation-timing-function: ${({easings:a})=>a["ease-out-power-2"]};
    animation-fill-mode: both;
    animation-delay: var(--apkt-duration-dynamic);
  }

  @keyframes fade-in {
    from {
      opacity: 0;
      filter: blur(6px);
    }
    to {
      opacity: 1;
      filter: blur(0px);
    }
  }

  @keyframes fade-out {
    from {
      opacity: 1;
      filter: blur(0px);
    }
    to {
      opacity: 0;
      filter: blur(6px);
    }
  }
`;var cA=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cB=class extends cr.f{constructor(){super(...arguments),this.resizeObserver=void 0,this.unsubscribe=[],this.status="hide",this.view=l.f.state.view}firstUpdated(){this.status=cq.hasFooter()?"show":"hide",this.unsubscribe.push(l.f.subscribeKey("view",a=>{this.view=a,this.status=cq.hasFooter()?"show":"hide","hide"===this.status&&document.documentElement.style.setProperty("--apkt-footer-height","0px")})),this.resizeObserver=new ResizeObserver(a=>{for(let b of a)if(b.target===this.getWrapper()){let a=`${b.contentRect.height}px`;document.documentElement.style.setProperty("--apkt-footer-height",a)}}),this.resizeObserver.observe(this.getWrapper())}render(){return c.c`
      <div class="container" status=${this.status}>${this.templatePageContainer()}</div>
    `}templatePageContainer(){return cq.hasFooter()?c.c` ${this.templateFooter()}`:null}templateFooter(){switch(this.view){case"Networks":return this.templateNetworksFooter();case"Connect":case"ConnectWallets":case"OnRampFiatSelect":case"OnRampTokenSelect":return c.c`<w3m-legal-footer></w3m-legal-footer>`;case"OnRampProviders":return c.c`<w3m-onramp-providers-footer></w3m-onramp-providers-footer>`;default:return null}}templateNetworksFooter(){return c.c` <wui-flex
      class="footer-in"
      padding="3"
      flexDirection="column"
      gap="3"
      alignItems="center"
    >
      <wui-text variant="md-regular" color="secondary" align="center">
        Your connected wallet may not support some of the networks available for this dApp
      </wui-text>
      <wui-link @click=${this.onNetworkHelp.bind(this)}>
        <wui-icon size="sm" color="accent-primary" slot="iconLeft" name="helpCircle"></wui-icon>
        What is a network
      </wui-link>
    </wui-flex>`}onNetworkHelp(){E.f.sendEvent({type:"track",event:"CLICK_NETWORK_HELP"}),l.f.push("WhatIsANetwork")}getWrapper(){return this.shadowRoot?.querySelector("div.container")}};cB.styles=[cz],cA([(0,e.f)()],cB.prototype,"status",void 0),cA([(0,e.f)()],cB.prototype,"view",void 0),cB=cA([(0,L.f)("w3m-footer")],cB);var cC=b;let cD=N.m`
  :host {
    display: block;
    width: inherit;
  }
`;var cE=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cF=class extends cC.f{constructor(){super(),this.unsubscribe=[],this.viewState=l.f.state.view,this.history=l.f.state.history.join(","),this.unsubscribe.push(l.f.subscribeKey("view",()=>{this.history=l.f.state.history.join(","),document.documentElement.style.setProperty("--apkt-duration-dynamic","var(--apkt-durations-lg)")}))}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),document.documentElement.style.setProperty("--apkt-duration-dynamic","0s")}render(){return c.c`${this.templatePageContainer()}`}templatePageContainer(){return c.c`<w3m-router-container
      history=${this.history}
      .setView=${()=>{this.viewState=l.f.state.view}}
    >
      ${this.viewTemplate(this.viewState)}
    </w3m-router-container>`}viewTemplate(a){switch(a){case"AccountSettings":return c.c`<w3m-account-settings-view></w3m-account-settings-view>`;case"Account":return c.c`<w3m-account-view></w3m-account-view>`;case"AllWallets":return c.c`<w3m-all-wallets-view></w3m-all-wallets-view>`;case"ApproveTransaction":return c.c`<w3m-approve-transaction-view></w3m-approve-transaction-view>`;case"BuyInProgress":return c.c`<w3m-buy-in-progress-view></w3m-buy-in-progress-view>`;case"ChooseAccountName":return c.c`<w3m-choose-account-name-view></w3m-choose-account-name-view>`;case"Connect":default:return c.c`<w3m-connect-view></w3m-connect-view>`;case"Create":return c.c`<w3m-connect-view walletGuide="explore"></w3m-connect-view>`;case"ConnectingWalletConnect":return c.c`<w3m-connecting-wc-view></w3m-connecting-wc-view>`;case"ConnectingWalletConnectBasic":return c.c`<w3m-connecting-wc-basic-view></w3m-connecting-wc-basic-view>`;case"ConnectingExternal":return c.c`<w3m-connecting-external-view></w3m-connecting-external-view>`;case"ConnectingSiwe":return c.c`<w3m-connecting-siwe-view></w3m-connecting-siwe-view>`;case"ConnectWallets":return c.c`<w3m-connect-wallets-view></w3m-connect-wallets-view>`;case"ConnectSocials":return c.c`<w3m-connect-socials-view></w3m-connect-socials-view>`;case"ConnectingSocial":return c.c`<w3m-connecting-social-view></w3m-connecting-social-view>`;case"DataCapture":return c.c`<w3m-data-capture-view></w3m-data-capture-view>`;case"DataCaptureOtpConfirm":return c.c`<w3m-data-capture-otp-confirm-view></w3m-data-capture-otp-confirm-view>`;case"Downloads":return c.c`<w3m-downloads-view></w3m-downloads-view>`;case"EmailLogin":return c.c`<w3m-email-login-view></w3m-email-login-view>`;case"EmailVerifyOtp":return c.c`<w3m-email-verify-otp-view></w3m-email-verify-otp-view>`;case"EmailVerifyDevice":return c.c`<w3m-email-verify-device-view></w3m-email-verify-device-view>`;case"GetWallet":return c.c`<w3m-get-wallet-view></w3m-get-wallet-view>`;case"Networks":return c.c`<w3m-networks-view></w3m-networks-view>`;case"SwitchNetwork":return c.c`<w3m-network-switch-view></w3m-network-switch-view>`;case"ProfileWallets":return c.c`<w3m-profile-wallets-view></w3m-profile-wallets-view>`;case"Transactions":return c.c`<w3m-transactions-view></w3m-transactions-view>`;case"OnRampProviders":return c.c`<w3m-onramp-providers-view></w3m-onramp-providers-view>`;case"OnRampTokenSelect":return c.c`<w3m-onramp-token-select-view></w3m-onramp-token-select-view>`;case"OnRampFiatSelect":return c.c`<w3m-onramp-fiat-select-view></w3m-onramp-fiat-select-view>`;case"UpgradeEmailWallet":return c.c`<w3m-upgrade-wallet-view></w3m-upgrade-wallet-view>`;case"UpdateEmailWallet":return c.c`<w3m-update-email-wallet-view></w3m-update-email-wallet-view>`;case"UpdateEmailPrimaryOtp":return c.c`<w3m-update-email-primary-otp-view></w3m-update-email-primary-otp-view>`;case"UpdateEmailSecondaryOtp":return c.c`<w3m-update-email-secondary-otp-view></w3m-update-email-secondary-otp-view>`;case"UnsupportedChain":return c.c`<w3m-unsupported-chain-view></w3m-unsupported-chain-view>`;case"Swap":return c.c`<w3m-swap-view></w3m-swap-view>`;case"SwapSelectToken":return c.c`<w3m-swap-select-token-view></w3m-swap-select-token-view>`;case"SwapPreview":return c.c`<w3m-swap-preview-view></w3m-swap-preview-view>`;case"WalletSend":return c.c`<w3m-wallet-send-view></w3m-wallet-send-view>`;case"WalletSendSelectToken":return c.c`<w3m-wallet-send-select-token-view></w3m-wallet-send-select-token-view>`;case"WalletSendPreview":return c.c`<w3m-wallet-send-preview-view></w3m-wallet-send-preview-view>`;case"WalletSendConfirmed":return c.c`<w3m-send-confirmed-view></w3m-send-confirmed-view>`;case"WhatIsABuy":return c.c`<w3m-what-is-a-buy-view></w3m-what-is-a-buy-view>`;case"WalletReceive":return c.c`<w3m-wallet-receive-view></w3m-wallet-receive-view>`;case"WalletCompatibleNetworks":return c.c`<w3m-wallet-compatible-networks-view></w3m-wallet-compatible-networks-view>`;case"WhatIsAWallet":return c.c`<w3m-what-is-a-wallet-view></w3m-what-is-a-wallet-view>`;case"ConnectingMultiChain":return c.c`<w3m-connecting-multi-chain-view></w3m-connecting-multi-chain-view>`;case"WhatIsANetwork":return c.c`<w3m-what-is-a-network-view></w3m-what-is-a-network-view>`;case"ConnectingFarcaster":return c.c`<w3m-connecting-farcaster-view></w3m-connecting-farcaster-view>`;case"SwitchActiveChain":return c.c`<w3m-switch-active-chain-view></w3m-switch-active-chain-view>`;case"RegisterAccountName":return c.c`<w3m-register-account-name-view></w3m-register-account-name-view>`;case"RegisterAccountNameSuccess":return c.c`<w3m-register-account-name-success-view></w3m-register-account-name-success-view>`;case"SmartSessionCreated":return c.c`<w3m-smart-session-created-view></w3m-smart-session-created-view>`;case"SmartSessionList":return c.c`<w3m-smart-session-list-view></w3m-smart-session-list-view>`;case"SIWXSignMessage":return c.c`<w3m-siwx-sign-message-view></w3m-siwx-sign-message-view>`;case"Pay":return c.c`<w3m-pay-view></w3m-pay-view>`;case"PayLoading":return c.c`<w3m-pay-loading-view></w3m-pay-loading-view>`;case"PayQuote":return c.c`<w3m-pay-quote-view></w3m-pay-quote-view>`;case"FundWallet":return c.c`<w3m-fund-wallet-view></w3m-fund-wallet-view>`;case"PayWithExchange":return c.c`<w3m-deposit-from-exchange-view></w3m-deposit-from-exchange-view>`;case"PayWithExchangeSelectAsset":return c.c`<w3m-deposit-from-exchange-select-asset-view></w3m-deposit-from-exchange-select-asset-view>`;case"UsageExceeded":return c.c`<w3m-usage-exceeded-view></w3m-usage-exceeded-view>`;case"SmartAccountSettings":return c.c`<w3m-smart-account-settings-view></w3m-smart-account-settings-view>`}}};cF.styles=[cD],cE([(0,e.f)()],cF.prototype,"viewState",void 0),cE([(0,e.f)()],cF.prototype,"history",void 0),cF=cE([(0,L.f)("w3m-router")],cF);let cG=N.m`
  :host {
    z-index: ${({tokens:a})=>a.core.zIndex};
    display: block;
    backface-visibility: hidden;
    will-change: opacity;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    opacity: 0;
    background-color: ${({tokens:a})=>a.theme.overlay};
    backdrop-filter: blur(0px);
    transition:
      opacity ${({durations:a})=>a.lg} ${({easings:a})=>a["ease-out-power-2"]},
      backdrop-filter ${({durations:a})=>a.lg}
        ${({easings:a})=>a["ease-out-power-2"]};
    will-change: opacity;
  }

  :host(.open) {
    opacity: 1;
    backdrop-filter: blur(8px);
  }

  :host(.appkit-modal) {
    position: relative;
    pointer-events: unset;
    background: none;
    width: 100%;
    opacity: 1;
  }

  wui-card {
    max-width: var(--apkt-modal-width);
    width: 100%;
    position: relative;
    outline: none;
    transform: translateY(4px);
    box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.05);
    transition:
      transform ${({durations:a})=>a.lg}
        ${({easings:a})=>a["ease-out-power-2"]},
      border-radius ${({durations:a})=>a.lg}
        ${({easings:a})=>a["ease-out-power-1"]},
      background-color ${({durations:a})=>a.lg}
        ${({easings:a})=>a["ease-out-power-1"]},
      box-shadow ${({durations:a})=>a.lg}
        ${({easings:a})=>a["ease-out-power-1"]};
    will-change: border-radius, background-color, transform, box-shadow;
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    padding: var(--local-modal-padding);
    box-sizing: border-box;
  }

  :host(.open) wui-card {
    transform: translateY(0px);
  }

  wui-card::before {
    z-index: 1;
    pointer-events: none;
    content: '';
    position: absolute;
    inset: 0;
    border-radius: clamp(0px, var(--apkt-borderRadius-8), 44px);
    transition: box-shadow ${({durations:a})=>a.lg}
      ${({easings:a})=>a["ease-out-power-2"]};
    transition-delay: ${({durations:a})=>a.md};
    will-change: box-shadow;
  }

  :host([data-mobile-fullscreen='true']) wui-card::before {
    border-radius: 0px;
  }

  :host([data-border='true']) wui-card::before {
    box-shadow: inset 0px 0px 0px 4px ${({tokens:a})=>a.theme.foregroundSecondary};
  }

  :host([data-border='false']) wui-card::before {
    box-shadow: inset 0px 0px 0px 1px ${({tokens:a})=>a.theme.borderPrimaryDark};
  }

  :host([data-border='true']) wui-card {
    animation:
      fade-in ${({durations:a})=>a.lg} ${({easings:a})=>a["ease-out-power-2"]},
      card-background-border var(--apkt-duration-dynamic)
        ${({easings:a})=>a["ease-out-power-2"]};
    animation-fill-mode: backwards, both;
    animation-delay: var(--apkt-duration-dynamic);
  }

  :host([data-border='false']) wui-card {
    animation:
      fade-in ${({durations:a})=>a.lg} ${({easings:a})=>a["ease-out-power-2"]},
      card-background-default var(--apkt-duration-dynamic)
        ${({easings:a})=>a["ease-out-power-2"]};
    animation-fill-mode: backwards, both;
    animation-delay: 0s;
  }

  :host(.appkit-modal) wui-card {
    max-width: var(--apkt-modal-width);
  }

  wui-card[shake='true'] {
    animation:
      fade-in ${({durations:a})=>a.lg} ${({easings:a})=>a["ease-out-power-2"]},
      w3m-shake ${({durations:a})=>a.xl}
        ${({easings:a})=>a["ease-out-power-2"]};
  }

  wui-flex {
    overflow-x: hidden;
    overflow-y: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  @media (max-height: 700px) and (min-width: 431px) {
    wui-flex {
      align-items: flex-start;
    }

    wui-card {
      margin: var(--apkt-spacing-6) 0px;
    }
  }

  @media (max-width: 430px) {
    :host([data-mobile-fullscreen='true']) {
      height: 100dvh;
    }
    :host([data-mobile-fullscreen='true']) wui-flex {
      align-items: stretch;
    }
    :host([data-mobile-fullscreen='true']) wui-card {
      max-width: 100%;
      height: 100%;
      border-radius: 0;
      border: none;
    }
    :host(:not([data-mobile-fullscreen='true'])) wui-flex {
      align-items: flex-end;
    }

    :host(:not([data-mobile-fullscreen='true'])) wui-card {
      max-width: 100%;
      border-bottom: none;
    }

    :host(:not([data-mobile-fullscreen='true'])) wui-card[data-embedded='true'] {
      border-bottom-left-radius: clamp(0px, var(--apkt-borderRadius-8), 44px);
      border-bottom-right-radius: clamp(0px, var(--apkt-borderRadius-8), 44px);
    }

    :host(:not([data-mobile-fullscreen='true'])) wui-card:not([data-embedded='true']) {
      border-bottom-left-radius: 0px;
      border-bottom-right-radius: 0px;
    }

    wui-card[shake='true'] {
      animation: w3m-shake 0.5s ${({easings:a})=>a["ease-out-power-2"]};
    }
  }

  @keyframes fade-in {
    0% {
      transform: scale(0.99) translateY(4px);
    }
    100% {
      transform: scale(1) translateY(0);
    }
  }

  @keyframes w3m-shake {
    0% {
      transform: scale(1) rotate(0deg);
    }
    20% {
      transform: scale(1) rotate(-1deg);
    }
    40% {
      transform: scale(1) rotate(1.5deg);
    }
    60% {
      transform: scale(1) rotate(-1.5deg);
    }
    80% {
      transform: scale(1) rotate(1deg);
    }
    100% {
      transform: scale(1) rotate(0deg);
    }
  }

  @keyframes card-background-border {
    from {
      background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    }
    to {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }
  }

  @keyframes card-background-default {
    from {
      background-color: ${({tokens:a})=>a.theme.foregroundSecondary};
    }
    to {
      background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    }
  }
`;var cH=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cI="scroll-lock",cJ={PayWithExchange:"0",PayWithExchangeSelectAsset:"0",Pay:"0",PayQuote:"0",PayLoading:"0"};class cK extends b.f{constructor(){super(),this.unsubscribe=[],this.abortController=void 0,this.hasPrefetched=!1,this.enableEmbedded=o.f.state.enableEmbedded,this.open=j.f.state.open,this.caipAddress=h.f.state.activeCaipAddress,this.caipNetwork=h.f.state.activeCaipNetwork,this.shake=j.f.state.shake,this.filterByNamespace=i.f.state.filterByNamespace,this.padding=N.i.spacing[1],this.mobileFullScreen=o.f.state.enableMobileFullScreen,this.initializeTheming(),g.f.prefetchAnalyticsConfig(),this.unsubscribe.push(j.f.subscribeKey("open",a=>a?this.onOpen():this.onClose()),j.f.subscribeKey("shake",a=>this.shake=a),h.f.subscribeKey("activeCaipNetwork",a=>this.onNewNetwork(a)),h.f.subscribeKey("activeCaipAddress",a=>this.onNewAddress(a)),o.f.subscribeKey("enableEmbedded",a=>this.enableEmbedded=a),i.f.subscribeKey("filterByNamespace",a=>{this.filterByNamespace===a||h.f.getAccountData(a)?.caipAddress||(g.f.fetchRecommendedWallets(),this.filterByNamespace=a)}),l.f.subscribeKey("view",()=>{this.dataset.border=cq.hasFooter()?"true":"false",this.padding=cJ[l.f.state.view]??N.i.spacing[1]}))}firstUpdated(){if(this.dataset.border=cq.hasFooter()?"true":"false",this.mobileFullScreen&&this.setAttribute("data-mobile-fullscreen","true"),this.caipAddress){if(this.enableEmbedded){j.f.close(),this.prefetch();return}this.onNewAddress(this.caipAddress)}this.open&&this.onOpen(),this.enableEmbedded&&this.prefetch()}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),this.onRemoveKeyboardListener()}render(){return(this.style.setProperty("--local-modal-padding",this.padding),this.enableEmbedded)?c.c`${this.contentTemplate()}
        <w3m-tooltip></w3m-tooltip> `:this.open?c.c`
          <wui-flex @click=${this.onOverlayClick.bind(this)} data-testid="w3m-modal-overlay">
            ${this.contentTemplate()}
          </wui-flex>
          <w3m-tooltip></w3m-tooltip>
        `:null}contentTemplate(){return c.c` <wui-card
      shake="${this.shake}"
      data-embedded="${(0,f.f)(this.enableEmbedded)}"
      role="alertdialog"
      aria-modal="true"
      tabindex="0"
      data-testid="w3m-modal-card"
    >
      <w3m-header></w3m-header>
      <w3m-router></w3m-router>
      <w3m-footer></w3m-footer>
      <w3m-snackbar></w3m-snackbar>
      <w3m-alertbar></w3m-alertbar>
    </wui-card>`}async onOverlayClick(a){a.target===a.currentTarget&&(this.mobileFullScreen||await this.handleClose())}async handleClose(){await n.safeClose()}initializeTheming(){let{themeVariables:a,themeMode:b}=J.f.state,c=K.f.getColorTheme(b);(0,M.k)(a,c)}onClose(){this.open=!1,this.classList.remove("open"),this.onScrollUnlock(),p.f.hide(),this.onRemoveKeyboardListener()}onOpen(){this.open=!0,this.classList.add("open"),this.onScrollLock(),this.onAddKeyboardListener()}onScrollLock(){let a=document.createElement("style");a.dataset.w3m=cI,a.textContent=`
      body {
        touch-action: none;
        overflow: hidden;
        overscroll-behavior: contain;
      }
      w3m-modal {
        pointer-events: auto;
      }
    `,document.head.appendChild(a)}onScrollUnlock(){let a=document.head.querySelector(`style[data-w3m="${cI}"]`);a&&a.remove()}onAddKeyboardListener(){this.abortController=new AbortController;let a=this.shadowRoot?.querySelector("wui-card");a?.focus(),window.addEventListener("keydown",b=>{if("Escape"===b.key)this.handleClose();else if("Tab"===b.key){let{tagName:c}=b.target;!c||c.includes("W3M-")||c.includes("WUI-")||a?.focus()}},this.abortController)}onRemoveKeyboardListener(){this.abortController?.abort(),this.abortController=void 0}async onNewAddress(a){let b=h.f.state.isSwitchingNamespace,c="ProfileWallets"===l.f.state.view;a||b||c||j.f.close(),await m.f.initializeIfEnabled(a),this.caipAddress=a,h.f.setIsSwitchingNamespace(!1)}onNewNetwork(a){let b=this.caipNetwork,c=b?.caipNetworkId?.toString(),d=a?.caipNetworkId?.toString(),e="UnsupportedChain"===l.f.state.view,f=j.f.state.open,g=!1;this.enableEmbedded&&"SwitchNetwork"===l.f.state.view&&(g=!0),c!==d&&I.resetState(),f&&e&&(g=!0),g&&"SIWXSignMessage"!==l.f.state.view&&l.f.goBack(),this.caipNetwork=a}prefetch(){this.hasPrefetched||(g.f.prefetch(),g.f.fetchWalletsByPage({page:1}),this.hasPrefetched=!0)}}cK.styles=cG,cH([(0,d.f)({type:Boolean})],cK.prototype,"enableEmbedded",void 0),cH([(0,e.f)()],cK.prototype,"open",void 0),cH([(0,e.f)()],cK.prototype,"caipAddress",void 0),cH([(0,e.f)()],cK.prototype,"caipNetwork",void 0),cH([(0,e.f)()],cK.prototype,"shake",void 0),cH([(0,e.f)()],cK.prototype,"filterByNamespace",void 0),cH([(0,e.f)()],cK.prototype,"padding",void 0),cH([(0,e.f)()],cK.prototype,"mobileFullScreen",void 0);let cL=class extends cK{};cL=cH([(0,L.f)("w3m-modal")],cL);let cM=class extends cK{};cM=cH([(0,L.f)("appkit-modal")],cM),a.s(["AppKitModal",0,cM,"W3mModal",0,cL,"W3mModalBase",0,cK],855944);var cN=b;let cO=N.m`
  .icon-box {
    width: 64px;
    height: 64px;
    border-radius: ${({borderRadius:a})=>a[5]};
    background-color: ${({colors:a})=>a.semanticError010};
  }
`,cP=class extends cN.f{constructor(){super()}render(){return c.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        gap="4"
        .padding="${["1","3","4","3"]}"
      >
        <wui-flex justifyContent="center" alignItems="center" class="icon-box">
          <wui-icon size="xxl" color="error" name="warningCircle"></wui-icon>
        </wui-flex>

        <wui-text variant="lg-medium" color="primary" align="center">
          The app isn't responding as expected
        </wui-text>
        <wui-text variant="md-regular" color="secondary" align="center">
          Try again or reach out to the app team for help.
        </wui-text>

        <wui-button
          variant="neutral-secondary"
          size="md"
          @click=${this.onTryAgainClick.bind(this)}
          data-testid="w3m-usage-exceeded-button"
        >
          <wui-icon color="inherit" slot="iconLeft" name="refresh"></wui-icon>
          Try Again
        </wui-button>
      </wui-flex>
    `}onTryAgainClick(){l.f.goBack()}};cP.styles=cO,cP=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,L.f)("w3m-usage-exceeded-view")],cP),a.s(["W3mUsageExceededView",0,cP],537906);var cQ=b,cR=a.i(129398);a.i(638369);let cS=N.m`
  :host {
    width: 100%;
  }
`;var cT=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cU=class extends cQ.f{constructor(){super(...arguments),this.hasImpressionSent=!1,this.walletImages=[],this.imageSrc="",this.name="",this.size="md",this.tabIdx=void 0,this.disabled=!1,this.showAllWallets=!1,this.loading=!1,this.loadingSpinnerColor="accent-100",this.rdnsId="",this.displayIndex=void 0,this.walletRank=void 0,this.namespaces=[]}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),this.cleanupIntersectionObserver()}updated(a){super.updated(a),(a.has("name")||a.has("imageSrc")||a.has("walletRank"))&&(this.hasImpressionSent=!1),a.has("walletRank")&&this.walletRank&&!this.intersectionObserver&&this.setupIntersectionObserver()}setupIntersectionObserver(){this.intersectionObserver=new IntersectionObserver(a=>{a.forEach(a=>{!a.isIntersecting||this.loading||this.hasImpressionSent||this.sendImpressionEvent()})},{threshold:.1}),this.intersectionObserver.observe(this)}cleanupIntersectionObserver(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=void 0)}sendImpressionEvent(){this.name&&!this.hasImpressionSent&&this.walletRank&&(this.hasImpressionSent=!0,(this.rdnsId||this.name)&&E.f.sendWalletImpressionEvent({name:this.name,walletRank:this.walletRank,rdnsId:this.rdnsId,view:l.f.state.view,displayIndex:this.displayIndex}))}handleGetWalletNamespaces(){return Object.keys(cR.f.state.adapters).length>1?this.namespaces:[]}render(){return c.c`
      <wui-list-wallet
        .walletImages=${this.walletImages}
        imageSrc=${(0,f.f)(this.imageSrc)}
        name=${this.name}
        size=${(0,f.f)(this.size)}
        tagLabel=${(0,f.f)(this.tagLabel)}
        .tagVariant=${this.tagVariant}
        .walletIcon=${this.walletIcon}
        .tabIdx=${this.tabIdx}
        .disabled=${this.disabled}
        .showAllWallets=${this.showAllWallets}
        .loading=${this.loading}
        loadingSpinnerColor=${this.loadingSpinnerColor}
        .namespaces=${this.handleGetWalletNamespaces()}
      ></wui-list-wallet>
    `}};cU.styles=cS,cT([(0,d.f)({type:Array})],cU.prototype,"walletImages",void 0),cT([(0,d.f)()],cU.prototype,"imageSrc",void 0),cT([(0,d.f)()],cU.prototype,"name",void 0),cT([(0,d.f)()],cU.prototype,"size",void 0),cT([(0,d.f)()],cU.prototype,"tagLabel",void 0),cT([(0,d.f)()],cU.prototype,"tagVariant",void 0),cT([(0,d.f)()],cU.prototype,"walletIcon",void 0),cT([(0,d.f)()],cU.prototype,"tabIdx",void 0),cT([(0,d.f)({type:Boolean})],cU.prototype,"disabled",void 0),cT([(0,d.f)({type:Boolean})],cU.prototype,"showAllWallets",void 0),cT([(0,d.f)({type:Boolean})],cU.prototype,"loading",void 0),cT([(0,d.f)({type:String})],cU.prototype,"loadingSpinnerColor",void 0),cT([(0,d.f)()],cU.prototype,"rdnsId",void 0),cT([(0,d.f)()],cU.prototype,"displayIndex",void 0),cT([(0,d.f)()],cU.prototype,"walletRank",void 0),cT([(0,d.f)({type:Array})],cU.prototype,"namespaces",void 0),cU=cT([(0,L.f)("w3m-list-wallet")],cU),a.s(["W3mListWallet",0,cU],2448);var cV=b;let cW=N.m`
  :host {
    --local-duration-height: 0s;
    --local-duration: ${({durations:a})=>a.lg};
    --local-transition: ${({easings:a})=>a["ease-out-power-2"]};
  }

  .container {
    display: block;
    overflow: hidden;
    overflow: hidden;
    position: relative;
    height: var(--local-container-height);
    transition: height var(--local-duration-height) var(--local-transition);
    will-change: height, padding-bottom;
  }

  .container[data-mobile-fullscreen='true'] {
    overflow: scroll;
  }

  .page {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: auto;
    width: inherit;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    background-color: ${({tokens:a})=>a.theme.backgroundPrimary};
    border-bottom-left-radius: var(--local-border-bottom-radius);
    border-bottom-right-radius: var(--local-border-bottom-radius);
    transition: border-bottom-left-radius var(--local-duration) var(--local-transition);
  }

  .page[data-mobile-fullscreen='true'] {
    height: 100%;
  }

  .page-content {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }

  .footer {
    height: var(--apkt-footer-height);
  }

  div.page[view-direction^='prev-'] .page-content {
    animation:
      slide-left-out var(--local-duration) forwards var(--local-transition),
      slide-left-in var(--local-duration) forwards var(--local-transition);
    animation-delay: 0ms, var(--local-duration, ${({durations:a})=>a.lg});
  }

  div.page[view-direction^='next-'] .page-content {
    animation:
      slide-right-out var(--local-duration) forwards var(--local-transition),
      slide-right-in var(--local-duration) forwards var(--local-transition);
    animation-delay: 0ms, var(--local-duration, ${({durations:a})=>a.lg});
  }

  @keyframes slide-left-out {
    from {
      transform: translateX(0px) scale(1);
      opacity: 1;
      filter: blur(0px);
    }
    to {
      transform: translateX(8px) scale(0.99);
      opacity: 0;
      filter: blur(4px);
    }
  }

  @keyframes slide-left-in {
    from {
      transform: translateX(-8px) scale(0.99);
      opacity: 0;
      filter: blur(4px);
    }
    to {
      transform: translateX(0) translateY(0) scale(1);
      opacity: 1;
      filter: blur(0px);
    }
  }

  @keyframes slide-right-out {
    from {
      transform: translateX(0px) scale(1);
      opacity: 1;
      filter: blur(0px);
    }
    to {
      transform: translateX(-8px) scale(0.99);
      opacity: 0;
      filter: blur(4px);
    }
  }

  @keyframes slide-right-in {
    from {
      transform: translateX(8px) scale(0.99);
      opacity: 0;
      filter: blur(4px);
    }
    to {
      transform: translateX(0) translateY(0) scale(1);
      opacity: 1;
      filter: blur(0px);
    }
  }
`;var cX=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cY=class extends cV.f{constructor(){super(...arguments),this.resizeObserver=void 0,this.transitionDuration="0.15s",this.transitionFunction="",this.history="",this.view="",this.setView=void 0,this.viewDirection="",this.historyState="",this.previousHeight="0px",this.mobileFullScreen=o.f.state.enableMobileFullScreen,this.onViewportResize=()=>{this.updateContainerHeight()}}updated(a){if(a.has("history")){let a=this.history;""!==this.historyState&&this.historyState!==a&&this.onViewChange(a)}a.has("transitionDuration")&&this.style.setProperty("--local-duration",this.transitionDuration),a.has("transitionFunction")&&this.style.setProperty("--local-transition",this.transitionFunction)}firstUpdated(){this.transitionFunction&&this.style.setProperty("--local-transition",this.transitionFunction),this.style.setProperty("--local-duration",this.transitionDuration),this.historyState=this.history,this.resizeObserver=new ResizeObserver(a=>{for(let b of a)if(b.target===this.getWrapper()){let a=b.contentRect.height,c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--apkt-footer-height")||"0");this.mobileFullScreen?(a=(window.visualViewport?.height||window.innerHeight)-this.getHeaderHeight()-c,this.style.setProperty("--local-border-bottom-radius","0px")):(a+=c,this.style.setProperty("--local-border-bottom-radius",c?"var(--apkt-borderRadius-5)":"0px")),this.style.setProperty("--local-container-height",`${a}px`),"0px"!==this.previousHeight&&this.style.setProperty("--local-duration-height",this.transitionDuration),this.previousHeight=`${a}px`}}),this.resizeObserver.observe(this.getWrapper()),this.updateContainerHeight(),window.addEventListener("resize",this.onViewportResize),window.visualViewport?.addEventListener("resize",this.onViewportResize)}disconnectedCallback(){let a=this.getWrapper();a&&this.resizeObserver&&this.resizeObserver.unobserve(a),window.removeEventListener("resize",this.onViewportResize),window.visualViewport?.removeEventListener("resize",this.onViewportResize)}render(){return c.c`
      <div class="container" data-mobile-fullscreen="${(0,f.f)(this.mobileFullScreen)}">
        <div
          class="page"
          data-mobile-fullscreen="${(0,f.f)(this.mobileFullScreen)}"
          view-direction="${this.viewDirection}"
        >
          <div class="page-content">
            <slot></slot>
          </div>
        </div>
      </div>
    `}onViewChange(a){let b=a.split(",").filter(Boolean),c=this.historyState.split(",").filter(Boolean),d=c.length,e=b.length,f=b[b.length-1]||"",g=K.f.cssDurationToNumber(this.transitionDuration),h="";e>d?h="next":e<d?h="prev":e===d&&b[e-1]!==c[d-1]&&(h="next"),this.viewDirection=`${h}-${f}`,setTimeout(()=>{this.historyState=a,this.setView?.(f)},g),setTimeout(()=>{this.viewDirection=""},2*g)}getWrapper(){return this.shadowRoot?.querySelector("div.page")}updateContainerHeight(){let a=this.getWrapper();if(!a)return;let b=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--apkt-footer-height")||"0"),c=0;this.mobileFullScreen?(c=(window.visualViewport?.height||window.innerHeight)-this.getHeaderHeight()-b,this.style.setProperty("--local-border-bottom-radius","0px")):(c=a.getBoundingClientRect().height+b,this.style.setProperty("--local-border-bottom-radius",b?"var(--apkt-borderRadius-5)":"0px")),this.style.setProperty("--local-container-height",`${c}px`),"0px"!==this.previousHeight&&this.style.setProperty("--local-duration-height",this.transitionDuration),this.previousHeight=`${c}px`}getHeaderHeight(){return 60}};cY.styles=[cW],cX([(0,d.f)({type:String})],cY.prototype,"transitionDuration",void 0),cX([(0,d.f)({type:String})],cY.prototype,"transitionFunction",void 0),cX([(0,d.f)({type:String})],cY.prototype,"history",void 0),cX([(0,d.f)({type:String})],cY.prototype,"view",void 0),cX([(0,d.f)({attribute:!1})],cY.prototype,"setView",void 0),cX([(0,e.f)()],cY.prototype,"viewDirection",void 0),cX([(0,e.f)()],cY.prototype,"historyState",void 0),cX([(0,e.f)()],cY.prototype,"previousHeight",void 0),cX([(0,e.f)()],cY.prototype,"mobileFullScreen",void 0),cY=cX([(0,L.f)("w3m-router-container")],cY),a.s(["W3mRouterContainer",0,cY],337176),a.i(855944),a.i(537906),a.i(2448),a.i(337176),a.s(["AppKitModal",0,cM,"W3mListWallet",0,cU,"W3mModal",0,cL,"W3mModalBase",0,cK,"W3mRouterContainer",0,cY,"W3mUsageExceededView",0,cP],814323)}]);