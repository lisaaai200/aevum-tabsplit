(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,35371,44503,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072),e=a.i(91641),f=a.i(64623),g=a.i(2190),h=a.i(40697);let i=h.m`
  :host {
    display: flex;
    width: inherit;
    height: inherit;
  }
`;var j=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let k=class extends b.f{render(){return this.style.cssText=`
      flex-direction: ${this.flexDirection};
      flex-wrap: ${this.flexWrap};
      flex-basis: ${this.flexBasis};
      flex-grow: ${this.flexGrow};
      flex-shrink: ${this.flexShrink};
      align-items: ${this.alignItems};
      justify-content: ${this.justifyContent};
      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};
      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};
      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};
      padding-top: ${this.padding&&f.f.getSpacingStyles(this.padding,0)};
      padding-right: ${this.padding&&f.f.getSpacingStyles(this.padding,1)};
      padding-bottom: ${this.padding&&f.f.getSpacingStyles(this.padding,2)};
      padding-left: ${this.padding&&f.f.getSpacingStyles(this.padding,3)};
      margin-top: ${this.margin&&f.f.getSpacingStyles(this.margin,0)};
      margin-right: ${this.margin&&f.f.getSpacingStyles(this.margin,1)};
      margin-bottom: ${this.margin&&f.f.getSpacingStyles(this.margin,2)};
      margin-left: ${this.margin&&f.f.getSpacingStyles(this.margin,3)};
    `,c.c`<slot></slot>`}};k.styles=[e.e,i],j([(0,d.f)()],k.prototype,"flexDirection",void 0),j([(0,d.f)()],k.prototype,"flexWrap",void 0),j([(0,d.f)()],k.prototype,"flexBasis",void 0),j([(0,d.f)()],k.prototype,"flexGrow",void 0),j([(0,d.f)()],k.prototype,"flexShrink",void 0),j([(0,d.f)()],k.prototype,"alignItems",void 0),j([(0,d.f)()],k.prototype,"justifyContent",void 0),j([(0,d.f)()],k.prototype,"columnGap",void 0),j([(0,d.f)()],k.prototype,"rowGap",void 0),j([(0,d.f)()],k.prototype,"gap",void 0),j([(0,d.f)()],k.prototype,"padding",void 0),j([(0,d.f)()],k.prototype,"margin",void 0),k=j([(0,g.f)("wui-flex")],k),a.s([],44503),a.s([],35371)},95757,a=>{a.i(37984),a.s([])},29790,26964,60025,36441,52283,37984,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072);let{I:e}=c.e,f={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},g=a=>(...b)=>({_$litDirective$:a,values:b});class h{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,b,c){this._$Ct=a,this._$AM=b,this._$Ci=c}_$AS(a,b){return this.update(a,b)}update(a,b){return this.render(...b)}}a.s(["C",0,h,"l",0,g,"x",0,f],26964);let i=(a,b)=>{let c=a._$AN;if(void 0===c)return!1;for(let a of c)a._$AO?.(b,!1),i(a,b);return!0},j=a=>{let b,c;do{if(void 0===(b=a._$AM))break;(c=b._$AN).delete(a),a=b}while(0===c?.size)},k=a=>{for(let b;b=a._$AM;a=b){let c=b._$AN;if(void 0===c)b._$AN=c=new Set;else if(c.has(a))break;c.add(a),n(b)}};function l(a){void 0!==this._$AN?(j(this),this._$AM=a,k(this)):this._$AM=a}function m(a,b=!1,c=0){let d=this._$AH,e=this._$AN;if(void 0!==e&&0!==e.size)if(b)if(Array.isArray(d))for(let a=c;a<d.length;a++)i(d[a],!1),j(d[a]);else null!=d&&(i(d,!1),j(d));else i(this,a)}let n=a=>{a.type==f.CHILD&&(a._$AP??=m,a._$AQ??=l)};class o extends h{constructor(){super(...arguments),this._$AN=void 0}_$AT(a,b,c){super._$AT(a,b,c),k(this),this.isConnected=a._$AU}_$AO(a,b=!0){a!==this.isConnected&&(this.isConnected=a,a?this.reconnected?.():this.disconnected?.()),b&&(i(this,a),j(this))}setValue(a){if(void 0===this._$Ct.strings)this._$Ct._$AI(a,this);else{let b=[...this._$Ct._$AH];b[this._$Ci]=a,this._$Ct._$AI(b,this,0)}}disconnected(){}reconnected(){}}a.s(["f",0,o],60025);class p{constructor(a){this.G=a}disconnect(){this.G=void 0}reconnect(a){this.G=a}deref(){return this.G}}class q{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(a=>this.Z=a)}resume(){this.Z?.(),this.Y=this.Z=void 0}}let r=a=>null!==a&&("object"==typeof a||"function"==typeof a)&&"function"==typeof a.then,s=g(class extends o{constructor(){super(...arguments),this._$Cwt=0x3fffffff,this._$Cbt=[],this._$CK=new p(this),this._$CX=new q}render(...a){return a.find(a=>!r(a))??c.r}update(a,b){let d=this._$Cbt,e=d.length;this._$Cbt=b;let f=this._$CK,g=this._$CX;this.isConnected||this.disconnected();for(let a=0;a<b.length&&!(a>this._$Cwt);a++){let c=b[a];if(!r(c))return this._$Cwt=a,c;a<e&&c===d[a]||(this._$Cwt=0x3fffffff,e=0,Promise.resolve(c).then(async a=>{for(;g.get();)await g.get();let b=f.deref();if(void 0!==b){let d=b._$Cbt.indexOf(c);d>-1&&d<b._$Cwt&&(b._$Cwt=d,b.setValue(a))}}))}return c.r}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}}),t=new class{constructor(){this.cache=new Map}set(a,b){this.cache.set(a,b)}get(a){return this.cache.get(a)}has(a){return this.cache.has(a)}delete(a){this.cache.delete(a)}clear(){this.cache.clear()}};var u=a.i(91641),v=a.i(2190),w=a.i(40697);let x=w.m`
  :host {
    display: flex;
    aspect-ratio: var(--local-aspect-ratio);
    color: var(--local-color);
    width: var(--local-width);
  }

  svg {
    width: inherit;
    height: inherit;
    object-fit: contain;
    object-position: center;
  }

  .fallback {
    width: var(--local-width);
    height: var(--local-height);
  }
`;var y=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let z={add:async()=>(await a.A(63271)).addSvg,allWallets:async()=>(await a.A(24653)).allWalletsSvg,arrowBottomCircle:async()=>(await a.A(1105)).arrowBottomCircleSvg,appStore:async()=>(await a.A(43906)).appStoreSvg,apple:async()=>(await a.A(92018)).appleSvg,arrowBottom:async()=>(await a.A(81512)).arrowBottomSvg,arrowLeft:async()=>(await a.A(22760)).arrowLeftSvg,arrowRight:async()=>(await a.A(73656)).arrowRightSvg,arrowTop:async()=>(await a.A(20021)).arrowTopSvg,bank:async()=>(await a.A(35564)).bankSvg,browser:async()=>(await a.A(5919)).browserSvg,card:async()=>(await a.A(55607)).cardSvg,checkmark:async()=>(await a.A(78015)).checkmarkSvg,checkmarkBold:async()=>(await a.A(35380)).checkmarkBoldSvg,chevronBottom:async()=>(await a.A(45359)).chevronBottomSvg,chevronLeft:async()=>(await a.A(9456)).chevronLeftSvg,chevronRight:async()=>(await a.A(17307)).chevronRightSvg,chevronTop:async()=>(await a.A(35195)).chevronTopSvg,chromeStore:async()=>(await a.A(56002)).chromeStoreSvg,clock:async()=>(await a.A(79015)).clockSvg,close:async()=>(await a.A(41373)).closeSvg,compass:async()=>(await a.A(48761)).compassSvg,coinPlaceholder:async()=>(await a.A(39669)).coinPlaceholderSvg,copy:async()=>(await a.A(46362)).copySvg,cursor:async()=>(await a.A(9241)).cursorSvg,cursorTransparent:async()=>(await a.A(56749)).cursorTransparentSvg,desktop:async()=>(await a.A(79745)).desktopSvg,disconnect:async()=>(await a.A(22669)).disconnectSvg,discord:async()=>(await a.A(19419)).discordSvg,etherscan:async()=>(await a.A(88063)).etherscanSvg,extension:async()=>(await a.A(87019)).extensionSvg,externalLink:async()=>(await a.A(58756)).externalLinkSvg,facebook:async()=>(await a.A(42488)).facebookSvg,farcaster:async()=>(await a.A(62524)).farcasterSvg,filters:async()=>(await a.A(653)).filtersSvg,github:async()=>(await a.A(64534)).githubSvg,google:async()=>(await a.A(90944)).googleSvg,helpCircle:async()=>(await a.A(78502)).helpCircleSvg,image:async()=>(await a.A(8998)).imageSvg,id:async()=>(await a.A(18706)).idSvg,infoCircle:async()=>(await a.A(7191)).infoCircleSvg,lightbulb:async()=>(await a.A(58093)).lightbulbSvg,mail:async()=>(await a.A(43063)).mailSvg,mobile:async()=>(await a.A(23500)).mobileSvg,more:async()=>(await a.A(14358)).moreSvg,networkPlaceholder:async()=>(await a.A(6778)).networkPlaceholderSvg,nftPlaceholder:async()=>(await a.A(60579)).nftPlaceholderSvg,off:async()=>(await a.A(91205)).offSvg,playStore:async()=>(await a.A(10931)).playStoreSvg,plus:async()=>(await a.A(1121)).plusSvg,qrCode:async()=>(await a.A(39256)).qrCodeIcon,recycleHorizontal:async()=>(await a.A(45974)).recycleHorizontalSvg,refresh:async()=>(await a.A(13227)).refreshSvg,search:async()=>(await a.A(28297)).searchSvg,send:async()=>(await a.A(77579)).sendSvg,swapHorizontal:async()=>(await a.A(56527)).swapHorizontalSvg,swapHorizontalMedium:async()=>(await a.A(79333)).swapHorizontalMediumSvg,swapHorizontalBold:async()=>(await a.A(59035)).swapHorizontalBoldSvg,swapHorizontalRoundedBold:async()=>(await a.A(47333)).swapHorizontalRoundedBoldSvg,swapVertical:async()=>(await a.A(87583)).swapVerticalSvg,telegram:async()=>(await a.A(95609)).telegramSvg,threeDots:async()=>(await a.A(73947)).threeDotsSvg,twitch:async()=>(await a.A(28575)).twitchSvg,twitter:async()=>(await a.A(75605)).xSvg,twitterIcon:async()=>(await a.A(23544)).twitterIconSvg,verify:async()=>(await a.A(2428)).verifySvg,verifyFilled:async()=>(await a.A(83339)).verifyFilledSvg,wallet:async()=>(await a.A(88401)).walletSvg,walletConnect:async()=>(await a.A(17326)).walletConnectSvg,walletConnectLightBrown:async()=>(await a.A(17326)).walletConnectLightBrownSvg,walletConnectBrown:async()=>(await a.A(17326)).walletConnectBrownSvg,walletPlaceholder:async()=>(await a.A(65031)).walletPlaceholderSvg,warningCircle:async()=>(await a.A(35031)).warningCircleSvg,x:async()=>(await a.A(75605)).xSvg,info:async()=>(await a.A(177)).infoSvg,exclamationTriangle:async()=>(await a.A(34776)).exclamationTriangleSvg,reown:async()=>(await a.A(20597)).reownSvg},A=class extends b.f{constructor(){super(...arguments),this.size="md",this.name="copy",this.color="fg-300",this.aspectRatio="1 / 1"}render(){return this.style.cssText=`
      --local-color: var(--wui-color-${this.color});
      --local-width: var(--wui-icon-size-${this.size});
      --local-aspect-ratio: ${this.aspectRatio}
    `,c.c`${s(async function(a){if(t.has(a))return t.get(a);let b=(z[a]??z.copy)();return t.set(a,b),b}(this.name),c.c`<div class="fallback"></div>`)}`}};A.styles=[u.e,u.G,x],y([(0,d.f)()],A.prototype,"size",void 0),y([(0,d.f)()],A.prototype,"name",void 0),y([(0,d.f)()],A.prototype,"color",void 0),y([(0,d.f)()],A.prototype,"aspectRatio",void 0),A=y([(0,v.f)("wui-icon")],A),a.s([],29790);var B=b;let C=g(class extends h{constructor(a){if(super(a),a.type!==f.ATTRIBUTE||"class"!==a.name||a.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(a){return" "+Object.keys(a).filter(b=>a[b]).join(" ")+" "}update(a,[b]){if(void 0===this.st){for(let c in this.st=new Set,void 0!==a.strings&&(this.nt=new Set(a.strings.join(" ").split(/\s/).filter(a=>""!==a))),b)b[c]&&!this.nt?.has(c)&&this.st.add(c);return this.render(b)}let d=a.element.classList;for(let a of this.st)a in b||(d.remove(a),this.st.delete(a));for(let a in b){let c=!!b[a];c===this.st.has(a)||this.nt?.has(a)||(c?(d.add(a),this.st.add(a)):(d.remove(a),this.st.delete(a)))}return c.r}});a.s(["f",0,C],36441),a.s([],52283);let D=w.m`
  :host {
    display: inline-flex !important;
  }

  slot {
    width: 100%;
    display: inline-block;
    font-style: normal;
    font-family: var(--wui-font-family);
    font-feature-settings:
      'tnum' on,
      'lnum' on,
      'case' on;
    line-height: 130%;
    font-weight: var(--wui-font-weight-regular);
    overflow: inherit;
    text-overflow: inherit;
    text-align: var(--local-align);
    color: var(--local-color);
  }

  .wui-line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .wui-line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .wui-font-medium-400 {
    font-size: var(--wui-font-size-medium);
    font-weight: var(--wui-font-weight-light);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-medium-600 {
    font-size: var(--wui-font-size-medium);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-title-600 {
    font-size: var(--wui-font-size-title);
    letter-spacing: var(--wui-letter-spacing-title);
  }

  .wui-font-title-6-600 {
    font-size: var(--wui-font-size-title-6);
    letter-spacing: var(--wui-letter-spacing-title-6);
  }

  .wui-font-mini-700 {
    font-size: var(--wui-font-size-mini);
    letter-spacing: var(--wui-letter-spacing-mini);
    text-transform: uppercase;
  }

  .wui-font-large-500,
  .wui-font-large-600,
  .wui-font-large-700 {
    font-size: var(--wui-font-size-large);
    letter-spacing: var(--wui-letter-spacing-large);
  }

  .wui-font-2xl-500,
  .wui-font-2xl-600,
  .wui-font-2xl-700 {
    font-size: var(--wui-font-size-2xl);
    letter-spacing: var(--wui-letter-spacing-2xl);
  }

  .wui-font-paragraph-400,
  .wui-font-paragraph-500,
  .wui-font-paragraph-600,
  .wui-font-paragraph-700 {
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
  }

  .wui-font-small-400,
  .wui-font-small-500,
  .wui-font-small-600 {
    font-size: var(--wui-font-size-small);
    letter-spacing: var(--wui-letter-spacing-small);
  }

  .wui-font-tiny-400,
  .wui-font-tiny-500,
  .wui-font-tiny-600 {
    font-size: var(--wui-font-size-tiny);
    letter-spacing: var(--wui-letter-spacing-tiny);
  }

  .wui-font-micro-700,
  .wui-font-micro-600 {
    font-size: var(--wui-font-size-micro);
    letter-spacing: var(--wui-letter-spacing-micro);
    text-transform: uppercase;
  }

  .wui-font-tiny-400,
  .wui-font-small-400,
  .wui-font-medium-400,
  .wui-font-paragraph-400 {
    font-weight: var(--wui-font-weight-light);
  }

  .wui-font-large-700,
  .wui-font-paragraph-700,
  .wui-font-micro-700,
  .wui-font-mini-700 {
    font-weight: var(--wui-font-weight-bold);
  }

  .wui-font-medium-600,
  .wui-font-medium-title-600,
  .wui-font-title-6-600,
  .wui-font-large-600,
  .wui-font-paragraph-600,
  .wui-font-small-600,
  .wui-font-tiny-600,
  .wui-font-micro-600 {
    font-weight: var(--wui-font-weight-medium);
  }

  :host([disabled]) {
    opacity: 0.4;
  }
`;var E=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let F=class extends B.f{constructor(){super(...arguments),this.variant="paragraph-500",this.color="fg-300",this.align="left",this.lineClamp=void 0}render(){let a={[`wui-font-${this.variant}`]:!0,[`wui-color-${this.color}`]:!0,[`wui-line-clamp-${this.lineClamp}`]:!!this.lineClamp};return this.style.cssText=`
      --local-align: ${this.align};
      --local-color: var(--wui-color-${this.color});
    `,c.c`<slot class=${C(a)}></slot>`}};F.styles=[u.e,D],E([(0,d.f)()],F.prototype,"variant",void 0),E([(0,d.f)()],F.prototype,"color",void 0),E([(0,d.f)()],F.prototype,"align",void 0),E([(0,d.f)()],F.prototype,"lineClamp",void 0),F=E([(0,v.f)("wui-text")],F),a.s([],37984)},65297,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072),e=a.i(91641),f=a.i(2190),g=a.i(40697);let h=g.m`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j=class extends b.f{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0}render(){return this.style.cssText=`
      --local-width: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      --local-height: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      `,c.c`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};j.styles=[e.e,e.G,h],i([(0,d.f)()],j.prototype,"src",void 0),i([(0,d.f)()],j.prototype,"alt",void 0),i([(0,d.f)()],j.prototype,"size",void 0),j=i([(0,f.f)("wui-image")],j),a.s([],65297)},56626,66726,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072),e=a.i(91641),f=a.i(2190),g=a.i(40697);let h=g.m`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 2s linear infinite;
  }

  circle {
    fill: none;
    stroke: var(--local-color);
    stroke-width: 4px;
    stroke-dasharray: 1, 124;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash 1.5s ease-in-out infinite;
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 124;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 124;
      stroke-dashoffset: -35;
    }

    100% {
      stroke-dashoffset: -125;
    }
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j=class extends b.f{constructor(){super(...arguments),this.color="accent-100",this.size="lg"}render(){return this.style.cssText=`--local-color: ${"inherit"===this.color?"inherit":`var(--wui-color-${this.color})`}`,this.dataset.size=this.size,c.c`<svg viewBox="25 25 50 50">
      <circle r="20" cy="50" cx="50"></circle>
    </svg>`}};j.styles=[e.e,h],i([(0,d.f)()],j.prototype,"color",void 0),i([(0,d.f)()],j.prototype,"size",void 0),j=i([(0,f.f)("wui-loading-spinner")],j),a.s([],56626),a.i(29790),a.s([],66726)},88760,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072);a.i(29790);var e=a.i(91641),f=a.i(2190),g=a.i(40697);let h=g.m`
  :host {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--wui-color-gray-glass-020);
    border-radius: var(--local-border-radius);
    border: var(--local-border);
    box-sizing: content-box;
    width: var(--local-size);
    height: var(--local-size);
    min-height: var(--local-size);
    min-width: var(--local-size);
  }

  @supports (background: color-mix(in srgb, white 50%, black)) {
    :host {
      background-color: color-mix(in srgb, var(--local-bg-value) var(--local-bg-mix), transparent);
    }
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j=class extends b.f{constructor(){super(...arguments),this.size="md",this.backgroundColor="accent-100",this.iconColor="accent-100",this.background="transparent",this.border=!1,this.borderColor="wui-color-bg-125",this.icon="copy"}render(){let a=this.iconSize||this.size,b="lg"===this.size,d="xl"===this.size,e="gray"===this.background,f="opaque"===this.background,g="accent-100"===this.backgroundColor&&f||"success-100"===this.backgroundColor&&f||"error-100"===this.backgroundColor&&f||"inverse-100"===this.backgroundColor&&f,h=`var(--wui-color-${this.backgroundColor})`;return g?h=`var(--wui-icon-box-bg-${this.backgroundColor})`:e&&(h=`var(--wui-color-gray-${this.backgroundColor})`),this.style.cssText=`
       --local-bg-value: ${h};
       --local-bg-mix: ${g||e?"100%":b?"12%":"16%"};
       --local-border-radius: var(--wui-border-radius-${b?"xxs":d?"s":"3xl"});
       --local-size: var(--wui-icon-box-size-${this.size});
       --local-border: ${"wui-color-bg-125"===this.borderColor?"2px":"1px"} solid ${this.border?`var(--${this.borderColor})`:"transparent"}
   `,c.c` <wui-icon color=${this.iconColor} size=${a} name=${this.icon}></wui-icon> `}};j.styles=[e.e,e.j,h],i([(0,d.f)()],j.prototype,"size",void 0),i([(0,d.f)()],j.prototype,"backgroundColor",void 0),i([(0,d.f)()],j.prototype,"iconColor",void 0),i([(0,d.f)()],j.prototype,"iconSize",void 0),i([(0,d.f)()],j.prototype,"background",void 0),i([(0,d.f)({type:Boolean})],j.prototype,"border",void 0),i([(0,d.f)()],j.prototype,"borderColor",void 0),i([(0,d.f)()],j.prototype,"icon",void 0),j=i([(0,f.f)("wui-icon-box")],j),a.s([],88760)},49462,a=>{a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(72072);a.i(37984);var e=a.i(91641),f=a.i(2190),g=a.i(40697);let h=g.m`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--wui-spacing-m);
    padding: 0 var(--wui-spacing-3xs) !important;
    border-radius: var(--wui-border-radius-5xs);
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host > wui-text {
    transform: translateY(5%);
  }

  :host([data-variant='main']) {
    background-color: var(--wui-color-accent-glass-015);
    color: var(--wui-color-accent-100);
  }

  :host([data-variant='shade']) {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-200);
  }

  :host([data-variant='success']) {
    background-color: var(--wui-icon-box-bg-success-100);
    color: var(--wui-color-success-100);
  }

  :host([data-variant='error']) {
    background-color: var(--wui-icon-box-bg-error-100);
    color: var(--wui-color-error-100);
  }

  :host([data-size='lg']) {
    padding: 11px 5px !important;
  }

  :host([data-size='lg']) > wui-text {
    transform: translateY(2%);
  }
`;var i=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let j=class extends b.f{constructor(){super(...arguments),this.variant="main",this.size="lg"}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;let a="md"===this.size?"mini-700":"micro-700";return c.c`
      <wui-text data-variant=${this.variant} variant=${a} color="inherit">
        <slot></slot>
      </wui-text>
    `}};j.styles=[e.e,h],i([(0,d.f)()],j.prototype,"variant",void 0),i([(0,d.f)()],j.prototype,"size",void 0),j=i([(0,f.f)("wui-tag")],j),a.s([],49462)},64623,a=>{a.s(["f",0,{getSpacingStyles:(a,b)=>Array.isArray(a)?a[b]?`var(--wui-spacing-${a[b]})`:void 0:"string"==typeof a?`var(--wui-spacing-${a})`:void 0,getFormattedDate:a=>new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(a),getHostName(a){try{return new URL(a).hostname}catch(a){return""}},getTruncateString:({string:a,charsStart:b,charsEnd:c,truncate:d})=>a.length<=b+c?a:"end"===d?`${a.substring(0,b)}...`:"start"===d?`...${a.substring(a.length-c)}`:`${a.substring(0,Math.floor(b))}...${a.substring(a.length-Math.floor(c))}`,generateAvatarColors(a){let b=a.toLowerCase().replace(/^0x/iu,"").replace(/[^a-f0-9]/gu,"").substring(0,6).padEnd(6,"0"),c=this.hexToRgb(b),d=getComputedStyle(document.documentElement).getPropertyValue("--w3m-border-radius-master"),e=100-3*Number(d?.replace("px","")),f=`${e}% ${e}% at 65% 40%`,g=[];for(let a=0;a<5;a+=1){let b=this.tintColor(c,.15*a);g.push(`rgb(${b[0]}, ${b[1]}, ${b[2]})`)}return`
    --local-color-1: ${g[0]};
    --local-color-2: ${g[1]};
    --local-color-3: ${g[2]};
    --local-color-4: ${g[3]};
    --local-color-5: ${g[4]};
    --local-radial-circle: ${f}
   `},hexToRgb(a){let b=parseInt(a,16);return[b>>16&255,b>>8&255,255&b]},tintColor(a,b){let[c,d,e]=a;return[Math.round(c+(255-c)*b),Math.round(d+(255-d)*b),Math.round(e+(255-e)*b)]},isNumber:a=>/^[0-9]+$/u.test(a),getColorTheme:a=>a?a:"u">typeof window&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)")?.matches?"dark":"light":"dark",splitBalance(a){let b=a.split(".");return 2===b.length?[b[0],b[1]]:["0","00"]},roundNumber:(a,b,c)=>a.toString().length>=b?Number(a).toFixed(c):a,formatNumberToLocalString:(a,b=2)=>void 0===a?"0.00":"number"==typeof a?a.toLocaleString("en-US",{maximumFractionDigits:b,minimumFractionDigits:b}):parseFloat(a).toLocaleString("en-US",{maximumFractionDigits:b,minimumFractionDigits:b})}])},2190,a=>{a.s(["f",0,function(a){return function(b){return"function"==typeof b?(customElements.get(a)||customElements.define(a,b),b):function(a,b){let{kind:c,elements:d}=b;return{kind:c,elements:d,finisher(b){customElements.get(a)||customElements.define(a,b)}}}(a,b)}}])},75353,72072,1908,a=>{var b=a.i(89795);let c={attribute:!0,type:String,converter:b.s,reflect:!1,hasChanged:b.e};function d(a){return(b,d)=>{let e;return"object"==typeof d?((a=c,b,d)=>{let{kind:e,metadata:f}=d,g=globalThis.litPropertyMetadata.get(f);if(void 0===g&&globalThis.litPropertyMetadata.set(f,g=new Map),"setter"===e&&((a=Object.create(a)).wrapped=!0),g.set(d.name,a),"accessor"===e){let{name:c}=d;return{set(d){let e=b.get.call(this);b.set.call(this,d),this.requestUpdate(c,e,a,!0,d)},init(b){return void 0!==b&&this.C(c,void 0,a,b),b}}}if("setter"===e){let{name:c}=d;return function(d){let e=this[c];b.call(this,d),this.requestUpdate(c,e,a,!0,d)}}throw Error("Unsupported decorator location: "+e)})(a,b,d):(e=b.hasOwnProperty(d),b.constructor.createProperty(d,a),e?Object.getOwnPropertyDescriptor(b,d):void 0)}}a.s(["f",0,d],72072),a.s(["f",0,function(a){return d({...a,state:!0,attribute:!1})}],1908),a.s([],75353)},83601,18153,a=>{var b=a.i(18444);a.s(["f",0,a=>a??b.i],18153),a.s([],83601)}]);})()