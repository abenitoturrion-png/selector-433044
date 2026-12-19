(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,546278,386357,856867,589348,107703,a=>{"use strict";let b,c,d,e,f;a.i(812207);var g=a.i(315193);let h={overlay:"rgba(0, 0, 0, 0.50)",backgroundPrimary:"#202020",backgroundInvert:"#FFFFFF",textPrimary:"#FFFFFF",textSecondary:"#9A9A9A",textTertiary:"#BBBBBB",textInvert:"#202020",borderPrimary:"#2A2A2A",borderPrimaryDark:"#363636",borderSecondary:"#4F4F4F",foregroundPrimary:"#252525",foregroundSecondary:"#2A2A2A",foregroundTertiary:"#363636",iconDefault:"#9A9A9A",iconInverse:"#FFFFFF"},i={overlay:"rgba(230 , 230, 230, 0.5)",backgroundPrimary:"#FFFFFF",borderPrimaryDark:"#E9E9E9",backgroundInvert:"#202020",textPrimary:"#202020",textSecondary:"#9A9A9A",textTertiary:"#6C6C6C",textInvert:"#FFFFFF",borderPrimary:"#E9E9E9",borderSecondary:"#D0D0D0",foregroundPrimary:"#F3F3F3",foregroundSecondary:"#E9E9E9",foregroundTertiary:"#D0D0D0",iconDefault:"#9A9A9A",iconInverse:"#202020"},j={colors:{black:"#202020",white:"#FFFFFF",white010:"rgba(255, 255, 255, 0.1)",accent010:"rgba(9, 136, 240, 0.1)",accent020:"rgba(9, 136, 240, 0.2)",accent030:"rgba(9, 136, 240, 0.3)",accent040:"rgba(9, 136, 240, 0.4)",accent050:"rgba(9, 136, 240, 0.5)",accent060:"rgba(9, 136, 240, 0.6)",accent070:"rgba(9, 136, 240, 0.7)",accent080:"rgba(9, 136, 240, 0.8)",accent090:"rgba(9, 136, 240, 0.9)",accent100:"rgba(9, 136, 240, 1.0)",accentSecondary010:"rgba(199, 185, 148, 0.1)",accentSecondary020:"rgba(199, 185, 148, 0.2)",accentSecondary030:"rgba(199, 185, 148, 0.3)",accentSecondary040:"rgba(199, 185, 148, 0.4)",accentSecondary050:"rgba(199, 185, 148, 0.5)",accentSecondary060:"rgba(199, 185, 148, 0.6)",accentSecondary070:"rgba(199, 185, 148, 0.7)",accentSecondary080:"rgba(199, 185, 148, 0.8)",accentSecondary090:"rgba(199, 185, 148, 0.9)",accentSecondary100:"rgba(199, 185, 148, 1.0)",productWalletKit:"#FFB800",productAppKit:"#FF573B",productCloud:"#0988F0",productDocumentation:"#008847",neutrals050:"#F6F6F6",neutrals100:"#F3F3F3",neutrals200:"#E9E9E9",neutrals300:"#D0D0D0",neutrals400:"#BBB",neutrals500:"#9A9A9A",neutrals600:"#6C6C6C",neutrals700:"#4F4F4F",neutrals800:"#363636",neutrals900:"#2A2A2A",neutrals1000:"#252525",semanticSuccess010:"rgba(48, 164, 107, 0.1)",semanticSuccess020:"rgba(48, 164, 107, 0.2)",semanticSuccess030:"rgba(48, 164, 107, 0.3)",semanticSuccess040:"rgba(48, 164, 107, 0.4)",semanticSuccess050:"rgba(48, 164, 107, 0.5)",semanticSuccess060:"rgba(48, 164, 107, 0.6)",semanticSuccess070:"rgba(48, 164, 107, 0.7)",semanticSuccess080:"rgba(48, 164, 107, 0.8)",semanticSuccess090:"rgba(48, 164, 107, 0.9)",semanticSuccess100:"rgba(48, 164, 107, 1.0)",semanticError010:"rgba(223, 74, 52, 0.1)",semanticError020:"rgba(223, 74, 52, 0.2)",semanticError030:"rgba(223, 74, 52, 0.3)",semanticError040:"rgba(223, 74, 52, 0.4)",semanticError050:"rgba(223, 74, 52, 0.5)",semanticError060:"rgba(223, 74, 52, 0.6)",semanticError070:"rgba(223, 74, 52, 0.7)",semanticError080:"rgba(223, 74, 52, 0.8)",semanticError090:"rgba(223, 74, 52, 0.9)",semanticError100:"rgba(223, 74, 52, 1.0)",semanticWarning010:"rgba(243, 161, 63, 0.1)",semanticWarning020:"rgba(243, 161, 63, 0.2)",semanticWarning030:"rgba(243, 161, 63, 0.3)",semanticWarning040:"rgba(243, 161, 63, 0.4)",semanticWarning050:"rgba(243, 161, 63, 0.5)",semanticWarning060:"rgba(243, 161, 63, 0.6)",semanticWarning070:"rgba(243, 161, 63, 0.7)",semanticWarning080:"rgba(243, 161, 63, 0.8)",semanticWarning090:"rgba(243, 161, 63, 0.9)",semanticWarning100:"rgba(243, 161, 63, 1.0)"},fontFamily:{regular:"KHTeka",mono:"KHTekaMono"},fontWeight:{regular:"400",medium:"500"},textSize:{h1:"50px",h2:"44px",h3:"38px",h4:"32px",h5:"26px",h6:"20px",large:"16px",medium:"14px",small:"12px"},typography:{"h1-regular-mono":{lineHeight:"50px",letterSpacing:"-3px"},"h1-regular":{lineHeight:"50px",letterSpacing:"-1px"},"h1-medium":{lineHeight:"50px",letterSpacing:"-0.84px"},"h2-regular-mono":{lineHeight:"44px",letterSpacing:"-2.64px"},"h2-regular":{lineHeight:"44px",letterSpacing:"-0.88px"},"h2-medium":{lineHeight:"44px",letterSpacing:"-0.88px"},"h3-regular-mono":{lineHeight:"38px",letterSpacing:"-2.28px"},"h3-regular":{lineHeight:"38px",letterSpacing:"-0.76px"},"h3-medium":{lineHeight:"38px",letterSpacing:"-0.76px"},"h4-regular-mono":{lineHeight:"32px",letterSpacing:"-1.92px"},"h4-regular":{lineHeight:"32px",letterSpacing:"-0.32px"},"h4-medium":{lineHeight:"32px",letterSpacing:"-0.32px"},"h5-regular-mono":{lineHeight:"26px",letterSpacing:"-1.56px"},"h5-regular":{lineHeight:"26px",letterSpacing:"-0.26px"},"h5-medium":{lineHeight:"26px",letterSpacing:"-0.26px"},"h6-regular-mono":{lineHeight:"20px",letterSpacing:"-1.2px"},"h6-regular":{lineHeight:"20px",letterSpacing:"-0.6px"},"h6-medium":{lineHeight:"20px",letterSpacing:"-0.6px"},"lg-regular-mono":{lineHeight:"16px",letterSpacing:"-0.96px"},"lg-regular":{lineHeight:"18px",letterSpacing:"-0.16px"},"lg-medium":{lineHeight:"18px",letterSpacing:"-0.16px"},"md-regular-mono":{lineHeight:"14px",letterSpacing:"-0.84px"},"md-regular":{lineHeight:"16px",letterSpacing:"-0.14px"},"md-medium":{lineHeight:"16px",letterSpacing:"-0.14px"},"sm-regular-mono":{lineHeight:"12px",letterSpacing:"-0.72px"},"sm-regular":{lineHeight:"14px",letterSpacing:"-0.12px"},"sm-medium":{lineHeight:"14px",letterSpacing:"-0.12px"}},tokens:{core:{backgroundAccentPrimary:"#0988F0",backgroundAccentCertified:"#C7B994",backgroundWalletKit:"#FFB800",backgroundAppKit:"#FF573B",backgroundCloud:"#0988F0",backgroundDocumentation:"#008847",backgroundSuccess:"rgba(48, 164, 107, 0.20)",backgroundError:"rgba(223, 74, 52, 0.20)",backgroundWarning:"rgba(243, 161, 63, 0.20)",textAccentPrimary:"#0988F0",textAccentCertified:"#C7B994",textWalletKit:"#FFB800",textAppKit:"#FF573B",textCloud:"#0988F0",textDocumentation:"#008847",textSuccess:"#30A46B",textError:"#DF4A34",textWarning:"#F3A13F",borderAccentPrimary:"#0988F0",borderSecondary:"#C7B994",borderSuccess:"#30A46B",borderError:"#DF4A34",borderWarning:"#F3A13F",foregroundAccent010:"rgba(9, 136, 240, 0.1)",foregroundAccent020:"rgba(9, 136, 240, 0.2)",foregroundAccent040:"rgba(9, 136, 240, 0.4)",foregroundAccent060:"rgba(9, 136, 240, 0.6)",foregroundSecondary020:"rgba(199, 185, 148, 0.2)",foregroundSecondary040:"rgba(199, 185, 148, 0.4)",foregroundSecondary060:"rgba(199, 185, 148, 0.6)",iconAccentPrimary:"#0988F0",iconAccentCertified:"#C7B994",iconSuccess:"#30A46B",iconError:"#DF4A34",iconWarning:"#F3A13F",glass010:"rgba(255, 255, 255, 0.1)",zIndex:"9999"},theme:h},borderRadius:{1:"4px",2:"8px",10:"10px",3:"12px",4:"16px",6:"24px",5:"20px",8:"32px",16:"64px",20:"80px",32:"128px",64:"256px",128:"512px",round:"9999px"},spacing:{0:"0px","01":"2px",1:"4px",2:"8px",3:"12px",4:"16px",5:"20px",6:"24px",7:"28px",8:"32px",9:"36px",10:"40px",12:"48px",14:"56px",16:"64px",20:"80px",32:"128px",64:"256px"},durations:{xl:"400ms",lg:"200ms",md:"125ms",sm:"75ms"},easings:{"ease-out-power-2":"cubic-bezier(0.23, 0.09, 0.08, 1.13)","ease-out-power-1":"cubic-bezier(0.12, 0.04, 0.2, 1.06)","ease-in-power-2":"cubic-bezier(0.92, -0.13, 0.77, 0.91)","ease-in-power-1":"cubic-bezier(0.88, -0.06, 0.8, 0.96)","ease-inout-power-2":"cubic-bezier(0.77, 0.09, 0.23, 1.13)","ease-inout-power-1":"cubic-bezier(0.88, 0.04, 0.12, 1.06)"}},k="--apkt";function l(a){if(!a)return{};let b={};return b["font-family"]=a["--apkt-font-family"]??a["--w3m-font-family"]??"KHTeka",b.accent=a["--apkt-accent"]??a["--w3m-accent"]??"#0988F0",b["color-mix"]=a["--apkt-color-mix"]??a["--w3m-color-mix"]??"#000",b["color-mix-strength"]=a["--apkt-color-mix-strength"]??a["--w3m-color-mix-strength"]??0,b["font-size-master"]=a["--apkt-font-size-master"]??a["--w3m-font-size-master"]??"10px",b["border-radius-master"]=a["--apkt-border-radius-master"]??a["--w3m-border-radius-master"]??"4px",void 0!==a["--apkt-z-index"]?b["z-index"]=a["--apkt-z-index"]:void 0!==a["--w3m-z-index"]&&(b["z-index"]=a["--w3m-z-index"]),b}let m={createCSSVariables(a){let b={},c={};return!function a(b,c,d=""){for(let[e,f]of Object.entries(b)){let b=d?`${d}-${e}`:e;f&&"object"==typeof f&&Object.keys(f).length?(c[e]={},a(f,c[e],b)):"string"==typeof f&&(c[e]=`${k}-${b}`)}}(a,b),!function a(b,c){for(let[d,e]of Object.entries(b))e&&"object"==typeof e?(c[d]={},a(e,c[d])):"string"==typeof e&&(c[d]=`var(${e})`)}(b,c),{cssVariables:b,cssVariablesVarPrefix:c}},assignCSSVariables(a,b){let c={};return!function a(b,d,e){for(let[f,g]of Object.entries(b)){let b=e?`${e}-${f}`:f,h=d[f];g&&"object"==typeof g?a(g,h,b):"string"==typeof h&&(c[`${k}-${b}`]=h)}}(a,b),c},createRootStyles(a,b){let c={...j,tokens:{...j.tokens,theme:"light"===a?i:h}},{cssVariables:d}=m.createCSSVariables(c),e=m.assignCSSVariables(d,c),f=m.generateW3MVariables(b),g=m.generateW3MOverrides(b),k=m.generateScaledVariables(b),l=m.generateBaseVariables(e),n={...e,...l,...f,...g,...k},o=m.applyColorMixToVariables(b,n),p=Object.entries({...n,...o}).map(([a,b])=>`${a}:${b.replace("/[:;{}</>]/g","")};`).join("");return`:root {${p}}`},generateW3MVariables(a){if(!a)return{};let b=l(a),c={};return c["--w3m-font-family"]=b["font-family"],c["--w3m-accent"]=b.accent,c["--w3m-color-mix"]=b["color-mix"],c["--w3m-color-mix-strength"]=`${b["color-mix-strength"]}%`,c["--w3m-font-size-master"]=b["font-size-master"],c["--w3m-border-radius-master"]=b["border-radius-master"],c},generateW3MOverrides(a){if(!a)return{};let b=l(a),c={};if(a["--apkt-accent"]||a["--w3m-accent"]){let a=b.accent;c["--apkt-tokens-core-iconAccentPrimary"]=a,c["--apkt-tokens-core-borderAccentPrimary"]=a,c["--apkt-tokens-core-textAccentPrimary"]=a,c["--apkt-tokens-core-backgroundAccentPrimary"]=a}return(a["--apkt-font-family"]||a["--w3m-font-family"])&&(c["--apkt-fontFamily-regular"]=b["font-family"]),void 0!==b["z-index"]&&(c["--apkt-tokens-core-zIndex"]=`${b["z-index"]}`),c},generateScaledVariables(a){if(!a)return{};let b=l(a),c={};if(a["--apkt-font-size-master"]||a["--w3m-font-size-master"]){let a=parseFloat(b["font-size-master"].replace("px",""));c["--apkt-textSize-h1"]=`${5*Number(a)}px`,c["--apkt-textSize-h2"]=`${4.4*Number(a)}px`,c["--apkt-textSize-h3"]=`${3.8*Number(a)}px`,c["--apkt-textSize-h4"]=`${3.2*Number(a)}px`,c["--apkt-textSize-h5"]=`${2.6*Number(a)}px`,c["--apkt-textSize-h6"]=`${2*Number(a)}px`,c["--apkt-textSize-large"]=`${1.6*Number(a)}px`,c["--apkt-textSize-medium"]=`${1.4*Number(a)}px`,c["--apkt-textSize-small"]=`${1.2*Number(a)}px`}if(a["--apkt-border-radius-master"]||a["--w3m-border-radius-master"]){let a=parseFloat(b["border-radius-master"].replace("px",""));c["--apkt-borderRadius-1"]=`${Number(a)}px`,c["--apkt-borderRadius-2"]=`${2*Number(a)}px`,c["--apkt-borderRadius-3"]=`${3*Number(a)}px`,c["--apkt-borderRadius-4"]=`${4*Number(a)}px`,c["--apkt-borderRadius-5"]=`${5*Number(a)}px`,c["--apkt-borderRadius-6"]=`${6*Number(a)}px`,c["--apkt-borderRadius-8"]=`${8*Number(a)}px`,c["--apkt-borderRadius-16"]=`${16*Number(a)}px`,c["--apkt-borderRadius-20"]=`${20*Number(a)}px`,c["--apkt-borderRadius-32"]=`${32*Number(a)}px`,c["--apkt-borderRadius-64"]=`${64*Number(a)}px`,c["--apkt-borderRadius-128"]=`${128*Number(a)}px`}return c},generateColorMixCSS(a,b){if(!a?.["--w3m-color-mix"]||!a["--w3m-color-mix-strength"])return"";let c=a["--w3m-color-mix"],d=a["--w3m-color-mix-strength"];if(!d||0===d)return"";let e=Object.keys(b||{}).filter(a=>{let b=a.includes("-tokens-core-background")||a.includes("-tokens-core-text")||a.includes("-tokens-core-border")||a.includes("-tokens-core-foreground")||a.includes("-tokens-core-icon")||a.includes("-tokens-theme-background")||a.includes("-tokens-theme-text")||a.includes("-tokens-theme-border")||a.includes("-tokens-theme-foreground")||a.includes("-tokens-theme-icon"),c=a.includes("-borderRadius-")||a.includes("-spacing-")||a.includes("-textSize-")||a.includes("-fontFamily-")||a.includes("-fontWeight-")||a.includes("-typography-")||a.includes("-duration-")||a.includes("-ease-")||a.includes("-path-")||a.includes("-width-")||a.includes("-height-")||a.includes("-visual-size-")||a.includes("-modal-width")||a.includes("-cover");return b&&!c});if(0===e.length)return"";let f=e.map(a=>{let e=b?.[a]||"";return e.includes("color-mix")||e.startsWith("#")||e.startsWith("rgb")?`${a}: color-mix(in srgb, ${c} ${d}%, ${e});`:`${a}: color-mix(in srgb, ${c} ${d}%, var(${a}-base, ${e}));`}).join("");return` @supports (background: color-mix(in srgb, white 50%, black)) {
      :root {
        ${f}
      }
    }`},generateBaseVariables(a){let b={},c=a["--apkt-tokens-theme-backgroundPrimary"];c&&(b["--apkt-tokens-theme-backgroundPrimary-base"]=c);let d=a["--apkt-tokens-core-backgroundAccentPrimary"];return d&&(b["--apkt-tokens-core-backgroundAccentPrimary-base"]=d),b},applyColorMixToVariables(a,b){let c={};b?.["--apkt-tokens-theme-backgroundPrimary"]&&(c["--apkt-tokens-theme-backgroundPrimary"]="var(--apkt-tokens-theme-backgroundPrimary-base)"),b?.["--apkt-tokens-core-backgroundAccentPrimary"]&&(c["--apkt-tokens-core-backgroundAccentPrimary"]="var(--apkt-tokens-core-backgroundAccentPrimary-base)");let d=l(a),e=d["color-mix"],f=d["color-mix-strength"];if(!f||0===f)return c;let g=Object.keys(b||{}).filter(a=>{let b=a.includes("-tokens-core-background")||a.includes("-tokens-core-text")||a.includes("-tokens-core-border")||a.includes("-tokens-core-foreground")||a.includes("-tokens-core-icon")||a.includes("-tokens-theme-background")||a.includes("-tokens-theme-text")||a.includes("-tokens-theme-border")||a.includes("-tokens-theme-foreground")||a.includes("-tokens-theme-icon")||a.includes("-tokens-theme-overlay"),c=a.includes("-borderRadius-")||a.includes("-spacing-")||a.includes("-textSize-")||a.includes("-fontFamily-")||a.includes("-fontWeight-")||a.includes("-typography-")||a.includes("-duration-")||a.includes("-ease-")||a.includes("-path-")||a.includes("-width-")||a.includes("-height-")||a.includes("-visual-size-")||a.includes("-modal-width")||a.includes("-cover");return b&&!c});return 0===g.length||g.forEach(a=>{let d=b?.[a]||"";a.endsWith("-base")||("--apkt-tokens-theme-backgroundPrimary"===a||"--apkt-tokens-core-backgroundAccentPrimary"===a?c[a]=`color-mix(in srgb, ${e} ${f}%, var(${a}-base))`:d.includes("color-mix")||d.startsWith("#")||d.startsWith("rgb")?c[a]=`color-mix(in srgb, ${e} ${f}%, ${d})`:c[a]=`color-mix(in srgb, ${e} ${f}%, var(${a}-base, ${d}))`)}),c}},{cssVariablesVarPrefix:n}=m.createCSSVariables(j);a.s(["e",0,m,"i",0,n,"m",0,function(a,...b){return(0,g.m)(a,...b.map(a=>"function"==typeof a?(0,g.N)(a(n)):(0,g.N)(a)))}],386357);let o={"KHTeka-500-woff2":"https://fonts.reown.com/KHTeka-Medium.woff2","KHTeka-400-woff2":"https://fonts.reown.com/KHTeka-Regular.woff2","KHTeka-300-woff2":"https://fonts.reown.com/KHTeka-Light.woff2","KHTekaMono-400-woff2":"https://fonts.reown.com/KHTekaMono-Regular.woff2","KHTeka-500-woff":"https://fonts.reown.com/KHTeka-Light.woff","KHTeka-400-woff":"https://fonts.reown.com/KHTeka-Regular.woff","KHTeka-300-woff":"https://fonts.reown.com/KHTeka-Light.woff","KHTekaMono-400-woff":"https://fonts.reown.com/KHTekaMono-Regular.woff"};function p(a,c="dark"){b&&document.head.removeChild(b),(b=document.createElement("style")).textContent=m.createRootStyles(c,a),document.head.appendChild(b)}function q(a="dark"){d&&e&&b&&("light"===a?(p(f,a),d.removeAttribute("media"),e.media="enabled"):(p(f,a),e.removeAttribute("media"),d.media="enabled"))}function r(a){let b=!!(a?.["--apkt-font-family"]||a?.["--w3m-font-family"]);return{core:g.m`
      ${b?g.m``:g.m`
            @font-face {
              font-family: 'KHTeka';
              src:
                url(${(0,g.N)(o["KHTeka-400-woff2"])}) format('woff2'),
                url(${(0,g.N)(o["KHTeka-400-woff"])}) format('woff');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            @font-face {
              font-family: 'KHTeka';
              src:
                url(${(0,g.N)(o["KHTeka-300-woff2"])}) format('woff2'),
                url(${(0,g.N)(o["KHTeka-300-woff"])}) format('woff');
              font-weight: 300;
              font-style: normal;
            }

            @font-face {
              font-family: 'KHTekaMono';
              src:
                url(${(0,g.N)(o["KHTekaMono-400-woff2"])}) format('woff2'),
                url(${(0,g.N)(o["KHTekaMono-400-woff"])}) format('woff');
              font-weight: 400;
              font-style: normal;
            }

            @font-face {
              font-family: 'KHTeka';
              src:
                url(${(0,g.N)(o["KHTeka-400-woff2"])}) format('woff2'),
                url(${(0,g.N)(o["KHTeka-400-woff"])}) format('woff');
              font-weight: 400;
              font-style: normal;
            }
          `}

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
      @keyframes w3m-iframe-fade-out {
        0% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
      @keyframes w3m-iframe-zoom-in {
        0% {
          transform: translateY(50px);
          opacity: 0;
        }
        100% {
          transform: translateY(0px);
          opacity: 1;
        }
      }
      @keyframes w3m-iframe-zoom-in-mobile {
        0% {
          transform: scale(0.95);
          opacity: 0;
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }
      :root {
        --apkt-modal-width: 370px;

        --apkt-visual-size-inherit: inherit;
        --apkt-visual-size-sm: 40px;
        --apkt-visual-size-md: 55px;
        --apkt-visual-size-lg: 80px;

        --apkt-path-network-sm: path(
          'M15.4 2.1a5.21 5.21 0 0 1 5.2 0l11.61 6.7a5.21 5.21 0 0 1 2.61 4.52v13.4c0 1.87-1 3.59-2.6 4.52l-11.61 6.7c-1.62.93-3.6.93-5.22 0l-11.6-6.7a5.21 5.21 0 0 1-2.61-4.51v-13.4c0-1.87 1-3.6 2.6-4.52L15.4 2.1Z'
        );

        --apkt-path-network-md: path(
          'M43.4605 10.7248L28.0485 1.61089C25.5438 0.129705 22.4562 0.129705 19.9515 1.61088L4.53951 10.7248C2.03626 12.2051 0.5 14.9365 0.5 17.886V36.1139C0.5 39.0635 2.03626 41.7949 4.53951 43.2752L19.9515 52.3891C22.4562 53.8703 25.5438 53.8703 28.0485 52.3891L43.4605 43.2752C45.9637 41.7949 47.5 39.0635 47.5 36.114V17.8861C47.5 14.9365 45.9637 12.2051 43.4605 10.7248Z'
        );

        --apkt-path-network-lg: path(
          'M78.3244 18.926L50.1808 2.45078C45.7376 -0.150261 40.2624 -0.150262 35.8192 2.45078L7.6756 18.926C3.23322 21.5266 0.5 26.3301 0.5 31.5248V64.4752C0.5 69.6699 3.23322 74.4734 7.6756 77.074L35.8192 93.5492C40.2624 96.1503 45.7376 96.1503 50.1808 93.5492L78.3244 77.074C82.7668 74.4734 85.5 69.6699 85.5 64.4752V31.5248C85.5 26.3301 82.7668 21.5266 78.3244 18.926Z'
        );

        --apkt-width-network-sm: 36px;
        --apkt-width-network-md: 48px;
        --apkt-width-network-lg: 86px;

        --apkt-duration-dynamic: 0ms;
        --apkt-height-network-sm: 40px;
        --apkt-height-network-md: 54px;
        --apkt-height-network-lg: 96px;
      }
    `,dark:g.m`
      :root {
      }
    `,light:g.m`
      :root {
      }
    `}}let s=g.m`
  div,
  span,
  iframe,
  a,
  img,
  form,
  button,
  label,
  *::after,
  *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-style: normal;
    text-rendering: optimizeSpeed;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
    backface-visibility: hidden;
  }

  :host {
    font-family: var(--apkt-fontFamily-regular);
  }
`,t=g.m`
  button,
  a {
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    will-change: background-color, color, border, box-shadow, width, height, transform, opacity;
    outline: none;
    border: none;
    text-decoration: none;
    transition:
      background-color var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      color var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      border var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      box-shadow var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      width var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      height var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      transform var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      opacity var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      scale var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2),
      border-radius var(--apkt-durations-lg) var(--apkt-easings-ease-out-power-2);
    will-change:
      background-color, color, border, box-shadow, width, height, transform, opacity, scale,
      border-radius;
  }

  a:active:not([disabled]),
  button:active:not([disabled]) {
    scale: 0.975;
    transform-origin: center;
  }

  button:disabled {
    cursor: default;
  }

  input {
    border: none;
    outline: none;
    appearance: none;
  }
`;a.s(["H",0,q,"e",0,s,"j",0,t,"k",0,function(a,b="dark"){if(f=a,c=document.createElement("style"),d=document.createElement("style"),e=document.createElement("style"),c.textContent=r(a).core.cssText,d.textContent=r(a).dark.cssText,e.textContent=r(a).light.cssText,document.head.appendChild(c),document.head.appendChild(d),document.head.appendChild(e),p(a,b),q(b),!(a?.["--apkt-font-family"]||a?.["--w3m-font-family"]))for(let[a,b]of Object.entries(o)){let c=document.createElement("link");c.rel="preload",c.href=b,c.as="font",c.type=a.includes("woff2")?"font/woff2":"font/woff",c.crossOrigin="anonymous",document.head.appendChild(c)}q(b)},"m",0,function(a){if(f=a,c&&d&&e){c.textContent=r(a).core.cssText,d.textContent=r(a).dark.cssText,e.textContent=r(a).light.cssText;let b=a?.["--apkt-font-family"]||a?.["--w3m-font-family"];b&&(c.textContent=c.textContent?.replace("font-family: KHTeka",`font-family: ${b}`),d.textContent=d.textContent?.replace("font-family: KHTeka",`font-family: ${b}`),e.textContent=e.textContent?.replace("font-family: KHTeka",`font-family: ${b}`))}b&&p(a,e?.media==="enabled"?"light":"dark")}],856867),a.s([],546278);var u=a.i(431315),v=a.i(825520),w=a.i(555456),x=a.i(190125);let y={METMASK_CONNECTOR_NAME:"MetaMask",TRUST_CONNECTOR_NAME:"Trust Wallet",SOLFLARE_CONNECTOR_NAME:"Solflare",PHANTOM_CONNECTOR_NAME:"Phantom",COIN98_CONNECTOR_NAME:"Coin98",MAGIC_EDEN_CONNECTOR_NAME:"Magic Eden",BACKPACK_CONNECTOR_NAME:"Backpack",BITGET_CONNECTOR_NAME:"Bitget Wallet",FRONTIER_CONNECTOR_NAME:"Frontier",XVERSE_CONNECTOR_NAME:"Xverse Wallet",LEATHER_CONNECTOR_NAME:"Leather",OKX_CONNECTOR_NAME:"OKX Wallet",BINANCE_CONNECTOR_NAME:"Binance Wallet",EIP155:u.f.CHAIN.EVM,ADD_CHAIN_METHOD:"wallet_addEthereumChain",EIP6963_ANNOUNCE_EVENT:"eip6963:announceProvider",EIP6963_REQUEST_EVENT:"eip6963:requestProvider",CONNECTOR_RDNS_MAP:{coinbaseWallet:"com.coinbase.wallet",coinbaseWalletSDK:"com.coinbase.wallet"},CONNECTOR_TYPE_EXTERNAL:"EXTERNAL",CONNECTOR_TYPE_WALLET_CONNECT:"WALLET_CONNECT",CONNECTOR_TYPE_INJECTED:"INJECTED",CONNECTOR_TYPE_ANNOUNCED:"ANNOUNCED",CONNECTOR_TYPE_AUTH:"AUTH",CONNECTOR_TYPE_MULTI_CHAIN:"MULTI_CHAIN",CONNECTOR_TYPE_W3M_AUTH:"AUTH",getSDKVersionWarningMessage:(a,b)=>`
     @@@@@@@           @@@@@@@@@@@@@@@@@@      
   @@@@@@@@@@@      @@@@@@@@@@@@@@@@@@@@@@@@   
  @@@@@@@@@@@@@    @@@@@@@@@@@@@@@@@@@@@@@@@@  
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@@@@@@@@@@@@@@@@  
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@@@   @@@@@@@@@@@ 
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@@   @@@@@@@@@@@@ 
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@@  @@@@@@@@@@@@@
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@   @@@@@@@@@@@@@    
 @@@@@@   @@@@@@  @@@@@@@@@@@   @@@@@@@@@@@@@@    
 @@@@@@   @@@@@@  @@@@@@@@@@@  @@@@@@@@@@@@@@@ 
 @@@@@@@@@@@@@@@  @@@@@@@@@@   @@@@@@@@@@@@@@@ 
 @@@@@@@@@@@@@@@  @@@@@@@@@@@@@@@@@@@@@@@@@@@  
  @@@@@@@@@@@@@    @@@@@@@@@@@@@@@@@@@@@@@@@@  
   @@@@@@@@@@@      @@@@@@@@@@@@@@@@@@@@@@@@   
      @@@@@            @@@@@@@@@@@@@@@@@@  
      
AppKit SDK version ${a} is outdated. Latest version is ${b}. Please update to the latest version for bug fixes and new features.
            
Changelog: https://github.com/reown-com/appkit/releases
NPM Registry: https://www.npmjs.com/package/@reown/appkit`};a.s(["f",0,y],589348);let z={getCaipTokens(a){if(!a)return;let b={};return Object.entries(a).forEach(([a,c])=>{b[`${y.EIP155}:${a}`]=c}),b},isLowerCaseMatch:(a,b)=>a?.toLowerCase()===b?.toLowerCase(),getActiveNamespaceConnectedToAuth(){let a=v.f.state.activeChain;return u.f.AUTH_CONNECTOR_SUPPORTED_CHAINS.find(b=>w.f.getConnectorId(b)===u.f.CONNECTOR_ID.AUTH&&b===a)},withRetry({conditionFn:a,intervalMs:b,maxRetries:c}){let d=0;return new Promise(e=>{!async function f(){return(d+=1,await a())?e(!0):d>=c?e(!1):(setTimeout(f,b),null)}()})},userChainIdToChainNamespace(a){if("number"==typeof a)return u.f.CHAIN.EVM;let[b]=a.split(":");return b},getOtherAuthNamespaces:a=>a?u.f.AUTH_CONNECTOR_SUPPORTED_CHAINS.filter(b=>b!==a):[],getConnectorStorageInfo(a,b){let c=x.f.getConnections()[b]??[];return{hasDisconnected:x.f.isConnectorDisconnected(a,b),hasConnected:c.some(b=>z.isLowerCaseMatch(b.connectorId,a))}}};a.s(["f",0,z],107703)}]);