(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,58027,a=>{"use strict";a.i(95126);var b=a.i(41449),c=a.i(18444);a.i(75353);var d=a.i(1908),e=a.i(86936),f=a.i(26838),g=a.i(33127),h=a.i(2149);a.i(14893);var i=a.i(2190);a.i(35371);var j=b,k=a.i(72072);a.i(83601);var l=a.i(18153),m=a.i(81761),n=a.i(19209),o=a.i(43246),p=b;a.i(29790),a.i(37984),a.i(88760);var q=a.i(91641),r=b;a.i(44503);var s=b;a.i(65297);var t=a.i(40697);let u=t.m`
  :host {
    position: relative;
    background-color: var(--wui-color-gray-glass-002);
    display: flex;
    justify-content: center;
    align-items: center;
    width: var(--local-size);
    height: var(--local-size);
    border-radius: inherit;
    border-radius: var(--local-border-radius);
  }

  :host > wui-flex {
    overflow: hidden;
    border-radius: inherit;
    border-radius: var(--local-border-radius);
  }

  :host::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-gray-glass-010);
    pointer-events: none;
  }

  :host([name='Extension'])::after {
    border: 1px solid var(--wui-color-accent-glass-010);
  }

  :host([data-wallet-icon='allWallets']) {
    background-color: var(--wui-all-wallets-bg-100);
  }

  :host([data-wallet-icon='allWallets'])::after {
    border: 1px solid var(--wui-color-accent-glass-010);
  }

  wui-icon[data-parent-size='inherit'] {
    width: 75%;
    height: 75%;
    align-items: center;
  }

  wui-icon[data-parent-size='sm'] {
    width: 18px;
    height: 18px;
  }

  wui-icon[data-parent-size='md'] {
    width: 24px;
    height: 24px;
  }

  wui-icon[data-parent-size='lg'] {
    width: 42px;
    height: 42px;
  }

  wui-icon[data-parent-size='full'] {
    width: 100%;
    height: 100%;
  }

  :host > wui-icon-box {
    position: absolute;
    overflow: hidden;
    right: -1px;
    bottom: -2px;
    z-index: 1;
    border: 2px solid var(--wui-color-bg-150, #1e1f1f);
    padding: 1px;
  }
`;var v=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let w=class extends s.f{constructor(){super(...arguments),this.size="md",this.name="",this.installed=!1,this.badgeSize="xs"}render(){let a="xxs";return a="lg"===this.size?"m":"md"===this.size?"xs":"xxs",this.style.cssText=`
       --local-border-radius: var(--wui-border-radius-${a});
       --local-size: var(--wui-wallet-image-size-${this.size});
   `,this.walletIcon&&(this.dataset.walletIcon=this.walletIcon),c.c`
      <wui-flex justifyContent="center" alignItems="center"> ${this.templateVisual()} </wui-flex>
    `}templateVisual(){return this.imageSrc?c.c`<wui-image src=${this.imageSrc} alt=${this.name}></wui-image>`:this.walletIcon?c.c`<wui-icon
        data-parent-size="md"
        size="md"
        color="inherit"
        name=${this.walletIcon}
      ></wui-icon>`:c.c`<wui-icon
      data-parent-size=${this.size}
      size="inherit"
      color="inherit"
      name="walletPlaceholder"
    ></wui-icon>`}};w.styles=[q.j,q.e,u],v([(0,k.f)()],w.prototype,"size",void 0),v([(0,k.f)()],w.prototype,"name",void 0),v([(0,k.f)()],w.prototype,"imageSrc",void 0),v([(0,k.f)()],w.prototype,"walletIcon",void 0),v([(0,k.f)({type:Boolean})],w.prototype,"installed",void 0),v([(0,k.f)()],w.prototype,"badgeSize",void 0),w=v([(0,i.f)("wui-wallet-image")],w);let x=t.m`
  :host {
    position: relative;
    border-radius: var(--wui-border-radius-xxs);
    width: 40px;
    height: 40px;
    overflow: hidden;
    background: var(--wui-color-gray-glass-002);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--wui-spacing-4xs);
    padding: 3.75px !important;
  }

  :host::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-gray-glass-010);
    pointer-events: none;
  }

  :host > wui-wallet-image {
    width: 14px;
    height: 14px;
    border-radius: var(--wui-border-radius-5xs);
  }

  :host > wui-flex {
    padding: 2px;
    position: fixed;
    overflow: hidden;
    left: 34px;
    bottom: 8px;
    background: var(--dark-background-150, #1e1f1f);
    border-radius: 50%;
    z-index: 2;
    display: flex;
  }
`;var y=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let z=class extends r.f{constructor(){super(...arguments),this.walletImages=[]}render(){let a=this.walletImages.length<4;return c.c`${this.walletImages.slice(0,4).map(({src:a,walletName:b})=>c.c`
            <wui-wallet-image
              size="inherit"
              imageSrc=${a}
              name=${(0,l.f)(b)}
            ></wui-wallet-image>
          `)}
      ${a?[...Array(4-this.walletImages.length)].map(()=>c.c` <wui-wallet-image size="inherit" name=""></wui-wallet-image>`):null}
      <wui-flex>
        <wui-icon-box
          size="xxs"
          iconSize="xxs"
          iconcolor="success-100"
          backgroundcolor="success-100"
          icon="checkmark"
          background="opaque"
        ></wui-icon-box>
      </wui-flex>`}};z.styles=[q.e,x],y([(0,k.f)({type:Array})],z.prototype,"walletImages",void 0),z=y([(0,i.f)("wui-all-wallets-image")],z),a.i(49462);let A=t.m`
  button {
    column-gap: var(--wui-spacing-s);
    padding: 7px var(--wui-spacing-l) 7px var(--wui-spacing-xs);
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    color: var(--wui-color-fg-100);
  }

  button > wui-text:nth-child(2) {
    display: flex;
    flex: 1;
  }

  button:disabled {
    background-color: var(--wui-color-gray-glass-015);
    color: var(--wui-color-gray-glass-015);
  }

  button:disabled > wui-tag {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-300);
  }

  wui-icon {
    color: var(--wui-color-fg-200) !important;
  }
`;var B=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let C=class extends p.f{constructor(){super(...arguments),this.walletImages=[],this.imageSrc="",this.name="",this.tabIdx=void 0,this.installed=!1,this.disabled=!1,this.showAllWallets=!1,this.loading=!1,this.loadingSpinnerColor="accent-100"}render(){return c.c`
      <button ?disabled=${this.disabled} tabindex=${(0,l.f)(this.tabIdx)}>
        ${this.templateAllWallets()} ${this.templateWalletImage()}
        <wui-text variant="paragraph-500" color="inherit">${this.name}</wui-text>
        ${this.templateStatus()}
      </button>
    `}templateAllWallets(){return this.showAllWallets&&this.imageSrc?c.c` <wui-all-wallets-image .imageeSrc=${this.imageSrc}> </wui-all-wallets-image> `:this.showAllWallets&&this.walletIcon?c.c` <wui-wallet-image .walletIcon=${this.walletIcon} size="sm"> </wui-wallet-image> `:null}templateWalletImage(){return!this.showAllWallets&&this.imageSrc?c.c`<wui-wallet-image
        size="sm"
        imageSrc=${this.imageSrc}
        name=${this.name}
        .installed=${this.installed}
      ></wui-wallet-image>`:this.showAllWallets||this.imageSrc?null:c.c`<wui-wallet-image size="sm" name=${this.name}></wui-wallet-image>`}templateStatus(){return this.loading?c.c`<wui-loading-spinner
        size="lg"
        color=${this.loadingSpinnerColor}
      ></wui-loading-spinner>`:this.tagLabel&&this.tagVariant?c.c`<wui-tag variant=${this.tagVariant}>${this.tagLabel}</wui-tag>`:this.icon?c.c`<wui-icon color="inherit" size="sm" name=${this.icon}></wui-icon>`:null}};C.styles=[q.e,q.j,A],B([(0,k.f)({type:Array})],C.prototype,"walletImages",void 0),B([(0,k.f)()],C.prototype,"imageSrc",void 0),B([(0,k.f)()],C.prototype,"name",void 0),B([(0,k.f)()],C.prototype,"tagLabel",void 0),B([(0,k.f)()],C.prototype,"tagVariant",void 0),B([(0,k.f)()],C.prototype,"icon",void 0),B([(0,k.f)()],C.prototype,"walletIcon",void 0),B([(0,k.f)()],C.prototype,"tabIdx",void 0),B([(0,k.f)({type:Boolean})],C.prototype,"installed",void 0),B([(0,k.f)({type:Boolean})],C.prototype,"disabled",void 0),B([(0,k.f)({type:Boolean})],C.prototype,"showAllWallets",void 0),B([(0,k.f)({type:Boolean})],C.prototype,"loading",void 0),B([(0,k.f)({type:String})],C.prototype,"loadingSpinnerColor",void 0),C=B([(0,i.f)("wui-list-wallet")],C);var D=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let E=class extends j.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.count=e.f.state.count,this.filteredCount=e.f.state.filteredWallets.length,this.isFetchingRecommendedWallets=e.f.state.isFetchingRecommendedWallets,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a),e.f.subscribeKey("count",a=>this.count=a),e.f.subscribeKey("filteredWallets",a=>this.filteredCount=a.length),e.f.subscribeKey("isFetchingRecommendedWallets",a=>this.isFetchingRecommendedWallets=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=this.connectors.find(a=>"walletConnect"===a.id),{allWallets:b}=g.f.state;if(!a||"HIDE"===b||"ONLY_MOBILE"===b&&!f.f.isMobile())return null;let d=e.f.state.featured.length,h=this.count+d,i=h<10?h:10*Math.floor(h/10),j=this.filteredCount>0?this.filteredCount:i,k=`${j}`;return this.filteredCount>0?k=`${this.filteredCount}`:j<h&&(k=`${j}+`),c.c`
      <wui-list-wallet
        name="All Wallets"
        walletIcon="allWallets"
        showAllWallets
        @click=${this.onAllWallets.bind(this)}
        tagLabel=${k}
        tagVariant="shade"
        data-testid="all-wallets"
        tabIdx=${(0,l.f)(this.tabIdx)}
        .loading=${this.isFetchingRecommendedWallets}
        loadingSpinnerColor=${this.isFetchingRecommendedWallets?"fg-300":"accent-100"}
      ></wui-list-wallet>
    `}onAllWallets(){n.f.sendEvent({type:"track",event:"CLICK_ALL_WALLETS"}),o.f.push("AllWallets")}};D([(0,k.f)()],E.prototype,"tabIdx",void 0),D([(0,d.f)()],E.prototype,"connectors",void 0),D([(0,d.f)()],E.prototype,"count",void 0),D([(0,d.f)()],E.prototype,"filteredCount",void 0),D([(0,d.f)()],E.prototype,"isFetchingRecommendedWallets",void 0),E=D([(0,i.f)("w3m-all-wallets-widget")],E);var F=b,G=b,H=a.i(35107),I=a.i(28233),J=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let K=class extends G.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=this.connectors.filter(a=>"ANNOUNCED"===a.type);return a?.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${a.filter(I.f.showConnector).map(a=>c.c`
              <wui-list-wallet
                imageSrc=${(0,l.f)(H.f.getConnectorImage(a))}
                name=${a.name??"Unknown"}
                @click=${()=>this.onConnector(a)}
                tagVariant="success"
                tagLabel="installed"
                data-testid=${`wallet-selector-${a.id}`}
                .installed=${!0}
                tabIdx=${(0,l.f)(this.tabIdx)}
              >
              </wui-list-wallet>
            `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(a){"walletConnect"===a.id?f.f.isMobile()?o.f.push("AllWallets"):o.f.push("ConnectingWalletConnect"):o.f.push("ConnectingExternal",{connector:a})}};J([(0,k.f)()],K.prototype,"tabIdx",void 0),J([(0,d.f)()],K.prototype,"connectors",void 0),K=J([(0,i.f)("w3m-connect-announced-widget")],K);var L=b,M=a.i(75297),N=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let O=class extends L.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.loading=!1,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a)),f.f.isTelegram()&&f.f.isIos()&&(this.loading=!M.f.state.wcUri,this.unsubscribe.push(M.f.subscribeKey("wcUri",a=>this.loading=!a)))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let{customWallets:a}=g.f.state;if(!a?.length)return this.style.cssText="display: none",null;let b=this.filterOutDuplicateWallets(a);return c.c`<wui-flex flexDirection="column" gap="xs">
      ${b.map(a=>c.c`
          <wui-list-wallet
            imageSrc=${(0,l.f)(H.f.getWalletImage(a))}
            name=${a.name??"Unknown"}
            @click=${()=>this.onConnectWallet(a)}
            data-testid=${`wallet-selector-${a.id}`}
            tabIdx=${(0,l.f)(this.tabIdx)}
            ?loading=${this.loading}
          >
          </wui-list-wallet>
        `)}
    </wui-flex>`}filterOutDuplicateWallets(a){let b=h.f.getRecentWallets(),c=this.connectors.map(a=>a.info?.rdns).filter(Boolean),d=b.map(a=>a.rdns).filter(Boolean),e=c.concat(d);if(e.includes("io.metamask.mobile")&&f.f.isMobile()){let a=e.indexOf("io.metamask.mobile");e[a]="io.metamask"}return a.filter(a=>!e.includes(String(a?.rdns)))}onConnectWallet(a){this.loading||o.f.push("ConnectingWalletConnect",{wallet:a})}};N([(0,k.f)()],O.prototype,"tabIdx",void 0),N([(0,d.f)()],O.prototype,"connectors",void 0),N([(0,d.f)()],O.prototype,"loading",void 0),O=N([(0,i.f)("w3m-connect-custom-widget")],O);var P=b,Q=a.i(46974),R=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let S=class extends P.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=this.connectors.filter(a=>"EXTERNAL"===a.type).filter(I.f.showConnector).filter(a=>a.id!==Q.f.CONNECTOR_ID.COINBASE_SDK);return a?.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${a.map(a=>c.c`
            <wui-list-wallet
              imageSrc=${(0,l.f)(H.f.getConnectorImage(a))}
              .installed=${!0}
              name=${a.name??"Unknown"}
              data-testid=${`wallet-selector-external-${a.id}`}
              @click=${()=>this.onConnector(a)}
              tabIdx=${(0,l.f)(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(a){o.f.push("ConnectingExternal",{connector:a})}};R([(0,k.f)()],S.prototype,"tabIdx",void 0),R([(0,d.f)()],S.prototype,"connectors",void 0),S=R([(0,i.f)("w3m-connect-external-widget")],S);var T=b,U=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let V=class extends T.f{constructor(){super(...arguments),this.tabIdx=void 0,this.wallets=[]}render(){return this.wallets.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${this.wallets.map(a=>c.c`
            <wui-list-wallet
              data-testid=${`wallet-selector-featured-${a.id}`}
              imageSrc=${(0,l.f)(H.f.getWalletImage(a))}
              name=${a.name??"Unknown"}
              @click=${()=>this.onConnectWallet(a)}
              tabIdx=${(0,l.f)(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(a){m.f.selectWalletConnector(a)}};U([(0,k.f)()],V.prototype,"tabIdx",void 0),U([(0,k.f)()],V.prototype,"wallets",void 0),V=U([(0,i.f)("w3m-connect-featured-widget")],V);var W=b,X=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let Y=class extends W.f{constructor(){super(...arguments),this.tabIdx=void 0,this.connectors=[]}render(){let a=this.connectors.filter(I.f.showConnector);return 0===a.length?(this.style.cssText="display: none",null):c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${a.map(a=>c.c`
            <wui-list-wallet
              imageSrc=${(0,l.f)(H.f.getConnectorImage(a))}
              .installed=${!0}
              name=${a.name??"Unknown"}
              tagVariant="success"
              tagLabel="installed"
              data-testid=${`wallet-selector-${a.id}`}
              @click=${()=>this.onConnector(a)}
              tabIdx=${(0,l.f)(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `}onConnector(a){m.f.setActiveConnector(a),o.f.push("ConnectingExternal",{connector:a})}};X([(0,k.f)()],Y.prototype,"tabIdx",void 0),X([(0,k.f)()],Y.prototype,"connectors",void 0),Y=X([(0,i.f)("w3m-connect-injected-widget")],Y);var Z=b,$=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let _=class extends Z.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=this.connectors.filter(a=>"MULTI_CHAIN"===a.type&&"WalletConnect"!==a.name);return a?.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${a.map(a=>c.c`
            <wui-list-wallet
              imageSrc=${(0,l.f)(H.f.getConnectorImage(a))}
              .installed=${!0}
              name=${a.name??"Unknown"}
              tagVariant="shade"
              tagLabel="multichain"
              data-testid=${`wallet-selector-${a.id}`}
              @click=${()=>this.onConnector(a)}
              tabIdx=${(0,l.f)(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(a){m.f.setActiveConnector(a),o.f.push("ConnectingMultiChain")}};$([(0,k.f)()],_.prototype,"tabIdx",void 0),$([(0,d.f)()],_.prototype,"connectors",void 0),_=$([(0,i.f)("w3m-connect-multi-chain-widget")],_);var aa=b,ab=a.i(90639),ac=a.i(45609),ad=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let ae=class extends aa.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.loading=!1,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a)),f.f.isTelegram()&&f.f.isIos()&&(this.loading=!M.f.state.wcUri,this.unsubscribe.push(M.f.subscribeKey("wcUri",a=>this.loading=!a)))}render(){let a=h.f.getRecentWallets().filter(a=>!ac.f.isExcluded(a)).filter(a=>!this.hasWalletConnector(a)).filter(a=>this.isWalletCompatibleWithCurrentChain(a));return a.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${a.map(a=>c.c`
            <wui-list-wallet
              imageSrc=${(0,l.f)(H.f.getWalletImage(a))}
              name=${a.name??"Unknown"}
              @click=${()=>this.onConnectWallet(a)}
              tagLabel="recent"
              tagVariant="shade"
              tabIdx=${(0,l.f)(this.tabIdx)}
              ?loading=${this.loading}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(a){this.loading||m.f.selectWalletConnector(a)}hasWalletConnector(a){return this.connectors.some(b=>b.id===a.id||b.name===a.name)}isWalletCompatibleWithCurrentChain(a){let b=ab.f.state.activeChain;return!b||!a.chains||a.chains.some(a=>b===a.split(":")[0])}};ad([(0,k.f)()],ae.prototype,"tabIdx",void 0),ad([(0,d.f)()],ae.prototype,"connectors",void 0),ad([(0,d.f)()],ae.prototype,"loading",void 0),ae=ad([(0,i.f)("w3m-connect-recent-widget")],ae);var af=b,ag=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let ah=class extends af.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.wallets=[],this.loading=!1,f.f.isTelegram()&&f.f.isIos()&&(this.loading=!M.f.state.wcUri,this.unsubscribe.push(M.f.subscribeKey("wcUri",a=>this.loading=!a)))}render(){let{connectors:a}=m.f.state,{customWallets:b,featuredWalletIds:d}=g.f.state,e=h.f.getRecentWallets(),f=a.find(a=>"walletConnect"===a.id),i=a.filter(a=>"INJECTED"===a.type||"ANNOUNCED"===a.type||"MULTI_CHAIN"===a.type).filter(a=>"Browser Wallet"!==a.name);if(!f)return null;if(d||b||!this.wallets.length)return this.style.cssText="display: none",null;let j=Math.max(0,2-(i.length+e.length)),k=ac.f.filterOutDuplicateWallets(this.wallets).slice(0,j);return k.length?c.c`
      <wui-flex flexDirection="column" gap="xs">
        ${k.map(a=>c.c`
            <wui-list-wallet
              imageSrc=${(0,l.f)(H.f.getWalletImage(a))}
              name=${a?.name??"Unknown"}
              @click=${()=>this.onConnectWallet(a)}
              tabIdx=${(0,l.f)(this.tabIdx)}
              ?loading=${this.loading}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(a){if(this.loading)return;let b=m.f.getConnector(a.id,a.rdns);b?o.f.push("ConnectingExternal",{connector:b}):o.f.push("ConnectingWalletConnect",{wallet:a})}};ag([(0,k.f)()],ah.prototype,"tabIdx",void 0),ag([(0,k.f)()],ah.prototype,"wallets",void 0),ag([(0,d.f)()],ah.prototype,"loading",void 0),ah=ag([(0,i.f)("w3m-connect-recommended-widget")],ah);var ai=b,aj=a.i(60798),ak=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let al=class extends ai.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.connectorImages=aj.f.state.connectorImages,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a),aj.f.subscribeKey("connectorImages",a=>this.connectorImages=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){if(f.f.isMobile())return this.style.cssText="display: none",null;let a=this.connectors.find(a=>"walletConnect"===a.id);if(!a)return this.style.cssText="display: none",null;let b=a.imageUrl||this.connectorImages[a?.imageId??""];return c.c`
      <wui-list-wallet
        imageSrc=${(0,l.f)(b)}
        name=${a.name??"Unknown"}
        @click=${()=>this.onConnector(a)}
        tagLabel="qr code"
        tagVariant="main"
        tabIdx=${(0,l.f)(this.tabIdx)}
        data-testid="wallet-selector-walletconnect"
      >
      </wui-list-wallet>
    `}onConnector(a){m.f.setActiveConnector(a),o.f.push("ConnectingWalletConnect")}};ak([(0,k.f)()],al.prototype,"tabIdx",void 0),ak([(0,d.f)()],al.prototype,"connectors",void 0),ak([(0,d.f)()],al.prototype,"connectorImages",void 0),al=ak([(0,i.f)("w3m-connect-walletconnect-widget")],al);let am=t.m`
  :host {
    margin-top: var(--wui-spacing-3xs);
  }
  wui-separator {
    margin: var(--wui-spacing-m) calc(var(--wui-spacing-m) * -1) var(--wui-spacing-xs)
      calc(var(--wui-spacing-m) * -1);
    width: calc(100% + var(--wui-spacing-s) * 2);
  }
`;var an=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let ao=class extends F.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=m.f.state.connectors,this.recommended=e.f.state.recommended,this.featured=e.f.state.featured,this.unsubscribe.push(m.f.subscribeKey("connectors",a=>this.connectors=a),e.f.subscribeKey("recommended",a=>this.recommended=a),e.f.subscribeKey("featured",a=>this.featured=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){return c.c`
      <wui-flex flexDirection="column" gap="xs"> ${this.connectorListTemplate()} </wui-flex>
    `}connectorListTemplate(){let{custom:a,recent:b,announced:d,injected:e,multiChain:f,recommended:g,featured:h,external:i}=I.f.getConnectorsByType(this.connectors,this.recommended,this.featured);return I.f.getConnectorTypeOrder({custom:a,recent:b,announced:d,injected:e,multiChain:f,recommended:g,featured:h,external:i}).map(a=>{switch(a){case"injected":return c.c`
            ${f.length?c.c`<w3m-connect-multi-chain-widget
                  tabIdx=${(0,l.f)(this.tabIdx)}
                ></w3m-connect-multi-chain-widget>`:null}
            ${d.length?c.c`<w3m-connect-announced-widget
                  tabIdx=${(0,l.f)(this.tabIdx)}
                ></w3m-connect-announced-widget>`:null}
            ${e.length?c.c`<w3m-connect-injected-widget
                  .connectors=${e}
                  tabIdx=${(0,l.f)(this.tabIdx)}
                ></w3m-connect-injected-widget>`:null}
          `;case"walletConnect":return c.c`<w3m-connect-walletconnect-widget
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-walletconnect-widget>`;case"recent":return c.c`<w3m-connect-recent-widget
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-recent-widget>`;case"featured":return c.c`<w3m-connect-featured-widget
            .wallets=${h}
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-featured-widget>`;case"custom":return c.c`<w3m-connect-custom-widget
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-custom-widget>`;case"external":return c.c`<w3m-connect-external-widget
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-external-widget>`;case"recommended":return c.c`<w3m-connect-recommended-widget
            .wallets=${g}
            tabIdx=${(0,l.f)(this.tabIdx)}
          ></w3m-connect-recommended-widget>`;default:return console.warn(`Unknown connector type: ${a}`),null}})}};ao.styles=am,an([(0,k.f)()],ao.prototype,"tabIdx",void 0),an([(0,d.f)()],ao.prototype,"connectors",void 0),an([(0,d.f)()],ao.prototype,"recommended",void 0),an([(0,d.f)()],ao.prototype,"featured",void 0),ao=an([(0,i.f)("w3m-connector-list")],ao);var ap=b,aq=a.i(31787),ar=a.i(58906),as=b,at=b;let au=t.m`
  :host {
    display: inline-flex;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-3xl);
    padding: var(--wui-spacing-3xs);
    position: relative;
    height: 36px;
    min-height: 36px;
    overflow: hidden;
  }

  :host::before {
    content: '';
    position: absolute;
    pointer-events: none;
    top: 4px;
    left: 4px;
    display: block;
    width: var(--local-tab-width);
    height: 28px;
    border-radius: var(--wui-border-radius-3xl);
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    transform: translateX(calc(var(--local-tab) * var(--local-tab-width)));
    transition: transform var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color, opacity;
  }

  :host([data-type='flex'])::before {
    left: 3px;
    transform: translateX(calc((var(--local-tab) * 34px) + (var(--local-tab) * 4px)));
  }

  :host([data-type='flex']) {
    display: flex;
    padding: 0px 0px 0px 12px;
    gap: 4px;
  }

  :host([data-type='flex']) > button > wui-text {
    position: absolute;
    left: 18px;
    opacity: 0;
  }

  button[data-active='true'] > wui-icon,
  button[data-active='true'] > wui-text {
    color: var(--wui-color-fg-100);
  }

  button[data-active='false'] > wui-icon,
  button[data-active='false'] > wui-text {
    color: var(--wui-color-fg-200);
  }

  button[data-active='true']:disabled,
  button[data-active='false']:disabled {
    background-color: transparent;
    opacity: 0.5;
    cursor: not-allowed;
  }

  button[data-active='true']:disabled > wui-text {
    color: var(--wui-color-fg-200);
  }

  button[data-active='false']:disabled > wui-text {
    color: var(--wui-color-fg-300);
  }

  button > wui-icon,
  button > wui-text {
    pointer-events: none;
    transition: color var(--wui-e ase-out-power-1) var(--wui-duration-md);
    will-change: color;
  }

  button {
    width: var(--local-tab-width);
    transition: background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color;
  }

  :host([data-type='flex']) > button {
    width: 34px;
    position: relative;
    display: flex;
    justify-content: flex-start;
  }

  button:hover:enabled,
  button:active:enabled {
    background-color: transparent !important;
  }

  button:hover:enabled > wui-icon,
  button:active:enabled > wui-icon {
    transition: all var(--wui-ease-out-power-1) var(--wui-duration-lg);
    color: var(--wui-color-fg-125);
  }

  button:hover:enabled > wui-text,
  button:active:enabled > wui-text {
    transition: all var(--wui-ease-out-power-1) var(--wui-duration-lg);
    color: var(--wui-color-fg-125);
  }

  button {
    border-radius: var(--wui-border-radius-3xl);
  }
`;var av=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aw=class extends at.f{constructor(){super(...arguments),this.tabs=[],this.onTabChange=()=>null,this.buttons=[],this.disabled=!1,this.localTabWidth="100px",this.activeTab=0,this.isDense=!1}render(){return this.isDense=this.tabs.length>3,this.style.cssText=`
      --local-tab: ${this.activeTab};
      --local-tab-width: ${this.localTabWidth};
    `,this.dataset.type=this.isDense?"flex":"block",this.tabs.map((a,b)=>{let d=b===this.activeTab;return c.c`
        <button
          ?disabled=${this.disabled}
          @click=${()=>this.onTabClick(b)}
          data-active=${d}
          data-testid="tab-${a.label?.toLowerCase()}"
        >
          ${this.iconTemplate(a)}
          <wui-text variant="small-600" color="inherit"> ${a.label} </wui-text>
        </button>
      `})}firstUpdated(){this.shadowRoot&&this.isDense&&(this.buttons=[...this.shadowRoot.querySelectorAll("button")],setTimeout(()=>{this.animateTabs(0,!0)},0))}iconTemplate(a){return a.icon?c.c`<wui-icon size="xs" color="inherit" name=${a.icon}></wui-icon>`:null}onTabClick(a){this.buttons&&this.animateTabs(a,!1),this.activeTab=a,this.onTabChange(a)}animateTabs(a,b){let c=this.buttons[this.activeTab],d=this.buttons[a],e=c?.querySelector("wui-text"),f=d?.querySelector("wui-text"),g=d?.getBoundingClientRect(),h=f?.getBoundingClientRect();c&&e&&!b&&a!==this.activeTab&&(e.animate([{opacity:0}],{duration:50,easing:"ease",fill:"forwards"}),c.animate([{width:"34px"}],{duration:500,easing:"ease",fill:"forwards"})),d&&g&&h&&f&&(a!==this.activeTab||b)&&(this.localTabWidth=`${Math.round(g.width+h.width)+6}px`,d.animate([{width:`${g.width+h.width}px`}],{duration:500*!b,fill:"forwards",easing:"ease"}),f.animate([{opacity:1}],{duration:125*!b,delay:200*!b,fill:"forwards",easing:"ease"}))}};aw.styles=[q.e,q.j,au],av([(0,k.f)({type:Array})],aw.prototype,"tabs",void 0),av([(0,k.f)()],aw.prototype,"onTabChange",void 0),av([(0,k.f)({type:Array})],aw.prototype,"buttons",void 0),av([(0,k.f)({type:Boolean})],aw.prototype,"disabled",void 0),av([(0,k.f)()],aw.prototype,"localTabWidth",void 0),av([(0,d.f)()],aw.prototype,"activeTab",void 0),av([(0,d.f)()],aw.prototype,"isDense",void 0),aw=av([(0,i.f)("wui-tabs")],aw);var ax=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let ay=class extends as.f{constructor(){super(...arguments),this.platformTabs=[],this.unsubscribe=[],this.platforms=[],this.onSelectPlatfrom=void 0}disconnectCallback(){this.unsubscribe.forEach(a=>a())}render(){let a=this.generateTabs();return c.c`
      <wui-flex justifyContent="center" .padding=${["0","0","l","0"]}>
        <wui-tabs .tabs=${a} .onTabChange=${this.onTabChange.bind(this)}></wui-tabs>
      </wui-flex>
    `}generateTabs(){let a=this.platforms.map(a=>{if("browser"===a)return{label:"Browser",icon:"extension",platform:"browser"};if("mobile"===a)return{label:"Mobile",icon:"mobile",platform:"mobile"};if("qrcode"===a)return{label:"Mobile",icon:"mobile",platform:"qrcode"};if("web"===a)return{label:"Webapp",icon:"browser",platform:"web"};if("desktop"===a)return{label:"Desktop",icon:"desktop",platform:"desktop"};return{label:"Browser",icon:"extension",platform:"unsupported"}});return this.platformTabs=a.map(({platform:a})=>a),a}onTabChange(a){let b=this.platformTabs[a];b&&this.onSelectPlatfrom?.(b)}};ax([(0,k.f)({type:Array})],ay.prototype,"platforms",void 0),ax([(0,k.f)()],ay.prototype,"onSelectPlatfrom",void 0),ay=ax([(0,i.f)("w3m-connecting-header")],ay);var az=b,aA=a.i(54738),aB=b;a.i(56626);let aC=t.m`
  :host {
    width: var(--local-width);
    position: relative;
  }

  button {
    border: none;
    border-radius: var(--local-border-radius);
    width: var(--local-width);
    white-space: nowrap;
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='md'] {
    padding: 8.2px var(--wui-spacing-l) 9px var(--wui-spacing-l);
    height: 36px;
  }

  button[data-size='md'][data-icon-left='true'][data-icon-right='false'] {
    padding: 8.2px var(--wui-spacing-l) 9px var(--wui-spacing-s);
  }

  button[data-size='md'][data-icon-right='true'][data-icon-left='false'] {
    padding: 8.2px var(--wui-spacing-s) 9px var(--wui-spacing-l);
  }

  button[data-size='lg'] {
    padding: var(--wui-spacing-m) var(--wui-spacing-2l);
    height: 48px;
  }

  /* -- Variants --------------------------------------------------------- */
  button[data-variant='main'] {
    background-color: var(--wui-color-accent-100);
    color: var(--wui-color-inverse-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='inverse'] {
    background-color: var(--wui-color-inverse-100);
    color: var(--wui-color-inverse-000);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='accent'] {
    background-color: var(--wui-color-accent-glass-010);
    color: var(--wui-color-accent-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  button[data-variant='accent-error'] {
    background: var(--wui-color-error-glass-015);
    color: var(--wui-color-error-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-error-glass-010);
  }

  button[data-variant='accent-success'] {
    background: var(--wui-color-success-glass-015);
    color: var(--wui-color-success-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-success-glass-010);
  }

  button[data-variant='neutral'] {
    background: transparent;
    color: var(--wui-color-fg-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  /* -- Focus states --------------------------------------------------- */
  button[data-variant='main']:focus-visible:enabled {
    background-color: var(--wui-color-accent-090);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='inverse']:focus-visible:enabled {
    background-color: var(--wui-color-inverse-100);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-gray-glass-010),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='accent']:focus-visible:enabled {
    background-color: var(--wui-color-accent-glass-010);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='accent-error']:focus-visible:enabled {
    background: var(--wui-color-error-glass-015);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-error-100),
      0 0 0 4px var(--wui-color-error-glass-020);
  }
  button[data-variant='accent-success']:focus-visible:enabled {
    background: var(--wui-color-success-glass-015);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-success-100),
      0 0 0 4px var(--wui-color-success-glass-020);
  }
  button[data-variant='neutral']:focus-visible:enabled {
    background: var(--wui-color-gray-glass-005);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-gray-glass-010),
      0 0 0 4px var(--wui-color-gray-glass-002);
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) and (pointer: fine) {
    button[data-variant='main']:hover:enabled {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:active:enabled {
      background-color: var(--wui-color-accent-080);
    }

    button[data-variant='accent']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }

    button[data-variant='accent']:active:enabled {
      background-color: var(--wui-color-accent-glass-020);
    }

    button[data-variant='accent-error']:hover:enabled {
      background: var(--wui-color-error-glass-020);
      color: var(--wui-color-error-100);
    }

    button[data-variant='accent-error']:active:enabled {
      background: var(--wui-color-error-glass-030);
      color: var(--wui-color-error-100);
    }

    button[data-variant='accent-success']:hover:enabled {
      background: var(--wui-color-success-glass-020);
      color: var(--wui-color-success-100);
    }

    button[data-variant='accent-success']:active:enabled {
      background: var(--wui-color-success-glass-030);
      color: var(--wui-color-success-100);
    }

    button[data-variant='neutral']:hover:enabled {
      background: var(--wui-color-gray-glass-002);
    }

    button[data-variant='neutral']:active:enabled {
      background: var(--wui-color-gray-glass-005);
    }

    button[data-size='lg'][data-icon-left='true'][data-icon-right='false'] {
      padding-left: var(--wui-spacing-m);
    }

    button[data-size='lg'][data-icon-right='true'][data-icon-left='false'] {
      padding-right: var(--wui-spacing-m);
    }
  }

  /* -- Disabled state --------------------------------------------------- */
  button:disabled {
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    color: var(--wui-color-gray-glass-020);
    cursor: not-allowed;
  }

  button > wui-text {
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
    opacity: var(--local-opacity-100);
  }

  ::slotted(*) {
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
    opacity: var(--local-opacity-100);
  }

  wui-loading-spinner {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    opacity: var(--local-opacity-000);
  }
`;var aD=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aE={main:"inverse-100",inverse:"inverse-000",accent:"accent-100","accent-error":"error-100","accent-success":"success-100",neutral:"fg-100",disabled:"gray-glass-020"},aF={lg:"paragraph-600",md:"small-600"},aG={lg:"md",md:"md"},aH=class extends aB.f{constructor(){super(...arguments),this.size="lg",this.disabled=!1,this.fullWidth=!1,this.loading=!1,this.variant="main",this.hasIconLeft=!1,this.hasIconRight=!1,this.borderRadius="m"}render(){this.style.cssText=`
    --local-width: ${this.fullWidth?"100%":"auto"};
    --local-opacity-100: ${+!this.loading};
    --local-opacity-000: ${+!!this.loading};
    --local-border-radius: var(--wui-border-radius-${this.borderRadius});
    `;let a=this.textVariant??aF[this.size];return c.c`
      <button
        data-variant=${this.variant}
        data-icon-left=${this.hasIconLeft}
        data-icon-right=${this.hasIconRight}
        data-size=${this.size}
        ?disabled=${this.disabled}
      >
        ${this.loadingTemplate()}
        <slot name="iconLeft" @slotchange=${()=>this.handleSlotLeftChange()}></slot>
        <wui-text variant=${a} color="inherit">
          <slot></slot>
        </wui-text>
        <slot name="iconRight" @slotchange=${()=>this.handleSlotRightChange()}></slot>
      </button>
    `}handleSlotLeftChange(){this.hasIconLeft=!0}handleSlotRightChange(){this.hasIconRight=!0}loadingTemplate(){if(this.loading){let a=aG[this.size],b=this.disabled?aE.disabled:aE[this.variant];return c.c`<wui-loading-spinner color=${b} size=${a}></wui-loading-spinner>`}return c.c``}};aH.styles=[q.e,q.j,aC],aD([(0,k.f)()],aH.prototype,"size",void 0),aD([(0,k.f)({type:Boolean})],aH.prototype,"disabled",void 0),aD([(0,k.f)({type:Boolean})],aH.prototype,"fullWidth",void 0),aD([(0,k.f)({type:Boolean})],aH.prototype,"loading",void 0),aD([(0,k.f)()],aH.prototype,"variant",void 0),aD([(0,k.f)({type:Boolean})],aH.prototype,"hasIconLeft",void 0),aD([(0,k.f)({type:Boolean})],aH.prototype,"hasIconRight",void 0),aD([(0,k.f)()],aH.prototype,"borderRadius",void 0),aD([(0,k.f)()],aH.prototype,"textVariant",void 0),aH=aD([(0,i.f)("wui-button")],aH),a.i(66726);var aI=b;let aJ=t.m`
  button {
    padding: var(--wui-spacing-4xs) var(--wui-spacing-xxs);
    border-radius: var(--wui-border-radius-3xs);
    background-color: transparent;
    color: var(--wui-color-accent-100);
  }

  button:disabled {
    background-color: transparent;
    color: var(--wui-color-gray-glass-015);
  }

  button:hover {
    background-color: var(--wui-color-gray-glass-005);
  }
`;var aK=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aL=class extends aI.f{constructor(){super(...arguments),this.tabIdx=void 0,this.disabled=!1,this.color="inherit"}render(){return c.c`
      <button ?disabled=${this.disabled} tabindex=${(0,l.f)(this.tabIdx)}>
        <slot name="iconLeft"></slot>
        <wui-text variant="small-600" color=${this.color}>
          <slot></slot>
        </wui-text>
        <slot name="iconRight"></slot>
      </button>
    `}};aL.styles=[q.e,q.j,aJ],aK([(0,k.f)()],aL.prototype,"tabIdx",void 0),aK([(0,k.f)({type:Boolean})],aL.prototype,"disabled",void 0),aK([(0,k.f)()],aL.prototype,"color",void 0),aL=aK([(0,i.f)("wui-link")],aL);var aM=b;let aN=t.m`
  :host {
    display: block;
    width: var(--wui-box-size-md);
    height: var(--wui-box-size-md);
  }

  svg {
    width: var(--wui-box-size-md);
    height: var(--wui-box-size-md);
  }

  rect {
    fill: none;
    stroke: var(--wui-color-accent-100);
    stroke-width: 4px;
    stroke-linecap: round;
    animation: dash 1s linear infinite;
  }

  @keyframes dash {
    to {
      stroke-dashoffset: 0px;
    }
  }
`;var aO=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aP=class extends aM.f{constructor(){super(...arguments),this.radius=36}render(){return this.svgLoaderTemplate()}svgLoaderTemplate(){let a=this.radius>50?50:this.radius,b=36-a;return c.c`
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
    `}};aP.styles=[q.e,aN],aO([(0,k.f)({type:Number})],aP.prototype,"radius",void 0),aP=aO([(0,i.f)("wui-loading-thumbnail")],aP),a.i(95757);var aQ=b,aR=a.i(64623),aS=b,aT=b;let aU=t.m`
  button {
    border: none;
    border-radius: var(--wui-border-radius-3xl);
  }

  button[data-variant='main'] {
    background-color: var(--wui-color-accent-100);
    color: var(--wui-color-inverse-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='accent'] {
    background-color: var(--wui-color-accent-glass-010);
    color: var(--wui-color-accent-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  button[data-variant='gray'] {
    background-color: transparent;
    color: var(--wui-color-fg-200);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='shade'] {
    background-color: transparent;
    color: var(--wui-color-accent-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-size='sm'] {
    height: 32px;
    padding: 0 var(--wui-spacing-s);
  }

  button[data-size='md'] {
    height: 40px;
    padding: 0 var(--wui-spacing-l);
  }

  button[data-size='sm'] > wui-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='md'] > wui-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='sm'] > wui-icon {
    width: 12px;
    height: 12px;
  }

  button[data-size='md'] > wui-icon {
    width: 14px;
    height: 14px;
  }

  wui-image {
    border-radius: var(--wui-border-radius-3xl);
    overflow: hidden;
  }

  button.disabled > wui-icon,
  button.disabled > wui-image {
    filter: grayscale(1);
  }

  button[data-variant='main'] > wui-image {
    box-shadow: inset 0 0 0 1px var(--wui-color-accent-090);
  }

  button[data-variant='shade'] > wui-image,
  button[data-variant='gray'] > wui-image {
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  @media (hover: hover) and (pointer: fine) {
    button[data-variant='main']:focus-visible {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:hover:enabled {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:active:enabled {
      background-color: var(--wui-color-accent-080);
    }

    button[data-variant='accent']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }

    button[data-variant='accent']:active:enabled {
      background-color: var(--wui-color-accent-glass-020);
    }

    button[data-variant='shade']:focus-visible,
    button[data-variant='gray']:focus-visible,
    button[data-variant='shade']:hover,
    button[data-variant='gray']:hover {
      background-color: var(--wui-color-gray-glass-002);
    }

    button[data-variant='gray']:active,
    button[data-variant='shade']:active {
      background-color: var(--wui-color-gray-glass-005);
    }
  }

  button.disabled {
    color: var(--wui-color-gray-glass-020);
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    pointer-events: none;
  }
`;var aV=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aW=class extends aT.f{constructor(){super(...arguments),this.variant="accent",this.imageSrc="",this.disabled=!1,this.icon="externalLink",this.size="md",this.text=""}render(){let a="sm"===this.size?"small-600":"paragraph-600";return c.c`
      <button
        class=${this.disabled?"disabled":""}
        data-variant=${this.variant}
        data-size=${this.size}
      >
        ${this.imageSrc?c.c`<wui-image src=${this.imageSrc}></wui-image>`:null}
        <wui-text variant=${a} color="inherit"> ${this.text} </wui-text>
        <wui-icon name=${this.icon} color="inherit" size="inherit"></wui-icon>
      </button>
    `}};aW.styles=[q.e,q.j,aU],aV([(0,k.f)()],aW.prototype,"variant",void 0),aV([(0,k.f)()],aW.prototype,"imageSrc",void 0),aV([(0,k.f)({type:Boolean})],aW.prototype,"disabled",void 0),aV([(0,k.f)()],aW.prototype,"icon",void 0),aV([(0,k.f)()],aW.prototype,"size",void 0),aV([(0,k.f)()],aW.prototype,"text",void 0),aW=aV([(0,i.f)("wui-chip-button")],aW);let aX=t.m`
  wui-flex {
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
  }
`;var aY=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let aZ=class extends aS.f{constructor(){super(...arguments),this.disabled=!1,this.label="",this.buttonLabel=""}render(){return c.c`
      <wui-flex
        justifyContent="space-between"
        alignItems="center"
        .padding=${["1xs","2l","1xs","2l"]}
      >
        <wui-text variant="paragraph-500" color="fg-200">${this.label}</wui-text>
        <wui-chip-button size="sm" variant="shade" text=${this.buttonLabel} icon="chevronRight">
        </wui-chip-button>
      </wui-flex>
    `}};aZ.styles=[q.e,q.j,aX],aY([(0,k.f)({type:Boolean})],aZ.prototype,"disabled",void 0),aY([(0,k.f)()],aZ.prototype,"label",void 0),aY([(0,k.f)()],aZ.prototype,"buttonLabel",void 0),aZ=aY([(0,i.f)("wui-cta-button")],aZ);let a$=t.m`
  :host {
    display: block;
    padding: 0 var(--wui-spacing-xl) var(--wui-spacing-xl);
  }
`;var a_=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let a0=class extends aQ.f{constructor(){super(...arguments),this.wallet=void 0}render(){if(!this.wallet)return this.style.display="none",null;let{name:a,app_store:b,play_store:d,chrome_store:e,homepage:g}=this.wallet,h=f.f.isMobile(),i=f.f.isIos(),j=f.f.isAndroid(),k=[b,d,g,e].filter(Boolean).length>1,l=aR.f.getTruncateString({string:a,charsStart:12,charsEnd:0,truncate:"end"});return k&&!h?c.c`
        <wui-cta-button
          label=${`Don't have ${l}?`}
          buttonLabel="Get"
          @click=${()=>o.f.push("Downloads",{wallet:this.wallet})}
        ></wui-cta-button>
      `:!k&&g?c.c`
        <wui-cta-button
          label=${`Don't have ${l}?`}
          buttonLabel="Get"
          @click=${this.onHomePage.bind(this)}
        ></wui-cta-button>
      `:b&&i?c.c`
        <wui-cta-button
          label=${`Don't have ${l}?`}
          buttonLabel="Get"
          @click=${this.onAppStore.bind(this)}
        ></wui-cta-button>
      `:d&&j?c.c`
        <wui-cta-button
          label=${`Don't have ${l}?`}
          buttonLabel="Get"
          @click=${this.onPlayStore.bind(this)}
        ></wui-cta-button>
      `:(this.style.display="none",null)}onAppStore(){this.wallet?.app_store&&f.f.openHref(this.wallet.app_store,"_blank")}onPlayStore(){this.wallet?.play_store&&f.f.openHref(this.wallet.play_store,"_blank")}onHomePage(){this.wallet?.homepage&&f.f.openHref(this.wallet.homepage,"_blank")}};a0.styles=[a$],a_([(0,k.f)({type:Object})],a0.prototype,"wallet",void 0),a0=a_([(0,i.f)("w3m-mobile-download-links")],a0);let a1=t.m`
  @keyframes shake {
    0% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(3px);
    }
    50% {
      transform: translateX(-3px);
    }
    75% {
      transform: translateX(3px);
    }
    100% {
      transform: translateX(0);
    }
  }

  wui-flex:first-child:not(:only-child) {
    position: relative;
  }

  wui-loading-thumbnail {
    position: absolute;
  }

  wui-icon-box {
    position: absolute;
    right: calc(var(--wui-spacing-3xs) * -1);
    bottom: calc(var(--wui-spacing-3xs) * -1);
    opacity: 0;
    transform: scale(0.5);
    transition-property: opacity, transform;
    transition-duration: var(--wui-duration-lg);
    transition-timing-function: var(--wui-ease-out-power-2);
    will-change: opacity, transform;
  }

  wui-text[align='center'] {
    width: 100%;
    padding: 0px var(--wui-spacing-l);
  }

  [data-error='true'] wui-icon-box {
    opacity: 1;
    transform: scale(1);
  }

  [data-error='true'] > wui-flex:first-child {
    animation: shake 250ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  [data-retry='false'] wui-link {
    display: none;
  }

  [data-retry='true'] wui-link {
    display: block;
    opacity: 1;
  }
`;var a2=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};class a3 extends az.f{constructor(){super(),this.wallet=o.f.state.data?.wallet,this.connector=o.f.state.data?.connector,this.timeout=void 0,this.secondaryBtnIcon="refresh",this.onConnect=void 0,this.onRender=void 0,this.onAutoConnect=void 0,this.isWalletConnect=!0,this.unsubscribe=[],this.imageSrc=H.f.getWalletImage(this.wallet)??H.f.getConnectorImage(this.connector),this.name=this.wallet?.name??this.connector?.name??"Wallet",this.isRetrying=!1,this.uri=M.f.state.wcUri,this.error=M.f.state.wcError,this.ready=!1,this.showRetry=!1,this.secondaryBtnLabel="Try again",this.secondaryLabel="Accept connection request in the wallet",this.isLoading=!1,this.isMobile=!1,this.onRetry=void 0,this.unsubscribe.push(M.f.subscribeKey("wcUri",a=>{this.uri=a,this.isRetrying&&this.onRetry&&(this.isRetrying=!1,this.onConnect?.())}),M.f.subscribeKey("wcError",a=>this.error=a)),(f.f.isTelegram()||f.f.isSafari())&&f.f.isIos()&&M.f.state.wcUri&&this.onConnect?.()}firstUpdated(){this.onAutoConnect?.(),this.showRetry=!this.onAutoConnect}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),M.f.setWcError(!1),clearTimeout(this.timeout)}render(){this.onRender?.(),this.onShowRetry();let a=this.error?"Connection can be declined if a previous request is still active":this.secondaryLabel,b=`Continue in ${this.name}`;return this.error&&(b="Connection declined"),c.c`
      <wui-flex
        data-error=${(0,l.f)(this.error)}
        data-retry=${this.showRetry}
        flexDirection="column"
        alignItems="center"
        .padding=${["3xl","xl","xl","xl"]}
        gap="xl"
      >
        <wui-flex justifyContent="center" alignItems="center">
          <wui-wallet-image size="lg" imageSrc=${(0,l.f)(this.imageSrc)}></wui-wallet-image>

          ${this.error?null:this.loaderTemplate()}

          <wui-icon-box
            backgroundColor="error-100"
            background="opaque"
            iconColor="error-100"
            icon="close"
            size="sm"
            border
            borderColor="wui-color-bg-125"
          ></wui-icon-box>
        </wui-flex>

        <wui-flex flexDirection="column" alignItems="center" gap="xs">
          <wui-text variant="paragraph-500" color=${this.error?"error-100":"fg-100"}>
            ${b}
          </wui-text>
          <wui-text align="center" variant="small-500" color="fg-200">${a}</wui-text>
        </wui-flex>

        ${this.secondaryBtnLabel?c.c`
              <wui-button
                variant="accent"
                size="md"
                ?disabled=${this.isRetrying||this.isLoading}
                @click=${this.onTryAgain.bind(this)}
                data-testid="w3m-connecting-widget-secondary-button"
              >
                <wui-icon color="inherit" slot="iconLeft" name=${this.secondaryBtnIcon}></wui-icon>
                ${this.secondaryBtnLabel}
              </wui-button>
            `:null}
      </wui-flex>

      ${this.isWalletConnect?c.c`
            <wui-flex .padding=${["0","xl","xl","xl"]} justifyContent="center">
              <wui-link @click=${this.onCopyUri} color="fg-200" data-testid="wui-link-copy">
                <wui-icon size="xs" color="fg-200" slot="iconLeft" name="copy"></wui-icon>
                Copy link
              </wui-link>
            </wui-flex>
          `:null}

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}onShowRetry(){if(this.error&&!this.showRetry){this.showRetry=!0;let a=this.shadowRoot?.querySelector("wui-button");a?.animate([{opacity:0},{opacity:1}],{fill:"forwards",easing:"ease"})}}onTryAgain(){M.f.setWcError(!1),this.onRetry?(this.isRetrying=!0,this.onRetry?.()):this.onConnect?.()}loaderTemplate(){let a=aA.f.state.themeVariables["--w3m-border-radius-master"],b=a?parseInt(a.replace("px",""),10):4;return c.c`<wui-loading-thumbnail radius=${9*b}></wui-loading-thumbnail>`}onCopyUri(){try{this.uri&&(f.f.copyToClopboard(this.uri),ar.f.showSuccess("Link copied"))}catch{ar.f.showError("Failed to copy")}}}a3.styles=a1,a2([(0,d.f)()],a3.prototype,"isRetrying",void 0),a2([(0,d.f)()],a3.prototype,"uri",void 0),a2([(0,d.f)()],a3.prototype,"error",void 0),a2([(0,d.f)()],a3.prototype,"ready",void 0),a2([(0,d.f)()],a3.prototype,"showRetry",void 0),a2([(0,d.f)()],a3.prototype,"secondaryBtnLabel",void 0),a2([(0,d.f)()],a3.prototype,"secondaryLabel",void 0),a2([(0,d.f)()],a3.prototype,"isLoading",void 0),a2([(0,k.f)({type:Boolean})],a3.prototype,"isMobile",void 0),a2([(0,k.f)()],a3.prototype,"onRetry",void 0);let a4=class extends a3{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-browser: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onAutoConnect=this.onConnectProxy.bind(this),n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser"}})}async onConnectProxy(){try{this.error=!1;let{connectors:a}=m.f.state,b=a.find(a=>"ANNOUNCED"===a.type&&a.info?.rdns===this.wallet?.rdns||"INJECTED"===a.type||a.name===this.wallet?.name);if(b)await M.f.connectExternal(b,b.chain);else throw Error("w3m-connecting-wc-browser: No connector found");aq.f.close(),n.f.sendEvent({type:"track",event:"CONNECT_SUCCESS",properties:{method:"browser",name:this.wallet?.name||"Unknown"}})}catch(a){n.f.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:a?.message??"Unknown"}}),this.error=!0}}};a4=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("w3m-connecting-wc-browser")],a4);let a5=class extends a3{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-desktop: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onRender=this.onRenderProxy.bind(this),n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"desktop"}})}onRenderProxy(){!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())}onConnectProxy(){if(this.wallet?.desktop_link&&this.uri)try{this.error=!1;let{desktop_link:a,name:b}=this.wallet,{redirect:c,href:d}=f.f.formatNativeUrl(a,this.uri);M.f.setWcLinking({name:b,href:d}),M.f.setRecentWallet(this.wallet),f.f.openHref(c,"_blank")}catch{this.error=!0}}};a5=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("w3m-connecting-wc-desktop")],a5);var a6=a.i(48459),a7=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let a8=class extends a3{constructor(){if(super(),this.btnLabelTimeout=void 0,this.redirectDeeplink=void 0,this.redirectUniversalLink=void 0,this.target=void 0,this.preferUniversalLinks=g.f.state.experimental_preferUniversalLinks,this.isLoading=!0,this.onConnect=()=>{if(this.wallet?.mobile_link&&this.uri)try{this.error=!1;let{mobile_link:a,link_mode:b,name:c}=this.wallet,{redirect:d,redirectUniversalLink:e,href:g}=f.f.formatNativeUrl(a,this.uri,b);this.redirectDeeplink=d,this.redirectUniversalLink=e,this.target=f.f.isIframe()?"_top":"_self",M.f.setWcLinking({name:c,href:g}),M.f.setRecentWallet(this.wallet),this.preferUniversalLinks&&this.redirectUniversalLink?f.f.openHref(this.redirectUniversalLink,this.target):f.f.openHref(this.redirectDeeplink,this.target)}catch(a){n.f.sendEvent({type:"track",event:"CONNECT_PROXY_ERROR",properties:{message:a instanceof Error?a.message:"Error parsing the deeplink",uri:this.uri,mobile_link:this.wallet.mobile_link,name:this.wallet.name}}),this.error=!0}},!this.wallet)throw Error("w3m-connecting-wc-mobile: No wallet provided");this.secondaryBtnLabel="Open",this.secondaryLabel=a6.W.CONNECT_LABELS.MOBILE,this.secondaryBtnIcon="externalLink",this.onHandleURI(),this.unsubscribe.push(M.f.subscribeKey("wcUri",()=>{this.onHandleURI()})),n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"mobile"}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.btnLabelTimeout)}onHandleURI(){this.isLoading=!this.uri,!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())}onTryAgain(){M.f.setWcError(!1),this.onConnect?.()}};a7([(0,d.f)()],a8.prototype,"redirectDeeplink",void 0),a7([(0,d.f)()],a8.prototype,"redirectUniversalLink",void 0),a7([(0,d.f)()],a8.prototype,"target",void 0),a7([(0,d.f)()],a8.prototype,"preferUniversalLinks",void 0),a7([(0,d.f)()],a8.prototype,"isLoading",void 0),a8=a7([(0,i.f)("w3m-connecting-wc-mobile")],a8);var a9=b,ba=a.i(9626);function bb(a,b,c){return a!==b&&(a-b<0?b-a:a-b)<=c+.1}let bc={generate({uri:a,size:b,logoSize:d,dotColor:e="#141414"}){let f,g,h=[],i=(g=Math.sqrt((f=Array.prototype.slice.call(ba.default.create(a,{errorCorrectionLevel:"Q"}).modules.data,0)).length),f.reduce((a,b,c)=>(c%g==0?a.push([b]):a[a.length-1].push(b))&&a,[])),j=b/i.length,k=[{x:0,y:0},{x:1,y:0},{x:0,y:1}];k.forEach(({x:a,y:b})=>{let d=(i.length-7)*j*a,f=(i.length-7)*j*b;for(let a=0;a<k.length;a+=1){let b=j*(7-2*a);h.push(c.V`
            <rect
              fill=${2===a?e:"transparent"}
              width=${0===a?b-5:b}
              rx= ${0===a?(b-5)*.45:.45*b}
              ry= ${0===a?(b-5)*.45:.45*b}
              stroke=${e}
              stroke-width=${5*(0===a)}
              height=${0===a?b-5:b}
              x= ${0===a?f+j*a+2.5:f+j*a}
              y= ${0===a?d+j*a+2.5:d+j*a}
            />
          `)}});let l=Math.floor((d+25)/j),m=i.length/2-l/2,n=i.length/2+l/2-1,o=[];i.forEach((a,b)=>{a.forEach((a,c)=>{!i[b][c]||b<7&&c<7||b>i.length-8&&c<7||b<7&&c>i.length-8||b>m&&b<n&&c>m&&c<n||o.push([b*j+j/2,c*j+j/2])})});let p={};return o.forEach(([a,b])=>{p[a]?p[a]?.push(b):p[a]=[b]}),Object.entries(p).map(([a,b])=>{let c=b.filter(a=>b.every(b=>!bb(a,b,j)));return[Number(a),c]}).forEach(([a,b])=>{b.forEach(b=>{h.push(c.V`<circle cx=${a} cy=${b} fill=${e} r=${j/2.5} />`)})}),Object.entries(p).filter(([a,b])=>b.length>1).map(([a,b])=>{let c=b.filter(a=>b.some(b=>bb(a,b,j)));return[Number(a),c]}).map(([a,b])=>{b.sort((a,b)=>a<b?-1:1);let c=[];for(let a of b){let b=c.find(b=>b.some(b=>bb(a,b,j)));b?b.push(a):c.push([a])}return[a,c.map(a=>[a[0],a[a.length-1]])]}).forEach(([a,b])=>{b.forEach(([b,d])=>{h.push(c.V`
              <line
                x1=${a}
                x2=${a}
                y1=${b}
                y2=${d}
                stroke=${e}
                stroke-width=${j/1.25}
                stroke-linecap="round"
              />
            `)})}),h}},bd=t.m`
  :host {
    position: relative;
    user-select: none;
    display: block;
    overflow: hidden;
    aspect-ratio: 1 / 1;
    width: var(--local-size);
  }

  :host([data-theme='dark']) {
    border-radius: clamp(0px, var(--wui-border-radius-l), 40px);
    background-color: var(--wui-color-inverse-100);
    padding: var(--wui-spacing-l);
  }

  :host([data-theme='light']) {
    box-shadow: 0 0 0 1px var(--wui-color-bg-125);
    background-color: var(--wui-color-bg-125);
  }

  :host([data-clear='true']) > wui-icon {
    display: none;
  }

  svg:first-child,
  wui-image,
  wui-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateY(-50%) translateX(-50%);
  }

  wui-image {
    width: 25%;
    height: 25%;
    border-radius: var(--wui-border-radius-xs);
  }

  wui-icon {
    width: 100%;
    height: 100%;
    color: var(--local-icon-color) !important;
    transform: translateY(-50%) translateX(-50%) scale(0.25);
  }
`;var be=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bf=class extends a9.f{constructor(){super(...arguments),this.uri="",this.size=0,this.theme="dark",this.imageSrc=void 0,this.alt=void 0,this.arenaClear=void 0,this.farcaster=void 0}render(){return this.dataset.theme=this.theme,this.dataset.clear=String(this.arenaClear),this.style.cssText=`
     --local-size: ${this.size}px;
     --local-icon-color: ${this.color??"#3396ff"}
    `,c.c`${this.templateVisual()} ${this.templateSvg()}`}templateSvg(){let a="light"===this.theme?this.size:this.size-32;return c.V`
      <svg height=${a} width=${a}>
        ${bc.generate({uri:this.uri,size:a,logoSize:this.arenaClear?0:a/4,dotColor:this.color})}
      </svg>
    `}templateVisual(){return this.imageSrc?c.c`<wui-image src=${this.imageSrc} alt=${this.alt??"logo"}></wui-image>`:this.farcaster?c.c`<wui-icon
        class="farcaster"
        size="inherit"
        color="inherit"
        name="farcaster"
      ></wui-icon>`:c.c`<wui-icon size="inherit" color="inherit" name="walletConnect"></wui-icon>`}};bf.styles=[q.e,bd],be([(0,k.f)()],bf.prototype,"uri",void 0),be([(0,k.f)({type:Number})],bf.prototype,"size",void 0),be([(0,k.f)()],bf.prototype,"theme",void 0),be([(0,k.f)()],bf.prototype,"imageSrc",void 0),be([(0,k.f)()],bf.prototype,"alt",void 0),be([(0,k.f)()],bf.prototype,"color",void 0),be([(0,k.f)({type:Boolean})],bf.prototype,"arenaClear",void 0),be([(0,k.f)({type:Boolean})],bf.prototype,"farcaster",void 0),bf=be([(0,i.f)("wui-qr-code")],bf);var bg=b;let bh=t.m`
  :host {
    display: block;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
    background: linear-gradient(
      120deg,
      var(--wui-color-bg-200) 5%,
      var(--wui-color-bg-200) 48%,
      var(--wui-color-bg-300) 55%,
      var(--wui-color-bg-300) 60%,
      var(--wui-color-bg-300) calc(60% + 10px),
      var(--wui-color-bg-200) calc(60% + 12px),
      var(--wui-color-bg-200) 100%
    );
    background-size: 250%;
    animation: shimmer 3s linear infinite reverse;
  }

  :host([variant='light']) {
    background: linear-gradient(
      120deg,
      var(--wui-color-bg-150) 5%,
      var(--wui-color-bg-150) 48%,
      var(--wui-color-bg-200) 55%,
      var(--wui-color-bg-200) 60%,
      var(--wui-color-bg-200) calc(60% + 10px),
      var(--wui-color-bg-150) calc(60% + 12px),
      var(--wui-color-bg-150) 100%
    );
    background-size: 250%;
  }

  @keyframes shimmer {
    from {
      background-position: -250% 0;
    }
    to {
      background-position: 250% 0;
    }
  }
`;var bi=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bj=class extends bg.f{constructor(){super(...arguments),this.width="",this.height="",this.borderRadius="m",this.variant="default"}render(){return this.style.cssText=`
      width: ${this.width};
      height: ${this.height};
      border-radius: clamp(0px,var(--wui-border-radius-${this.borderRadius}), 40px);
    `,c.c`<slot></slot>`}};bj.styles=[bh],bi([(0,k.f)()],bj.prototype,"width",void 0),bi([(0,k.f)()],bj.prototype,"height",void 0),bi([(0,k.f)()],bj.prototype,"borderRadius",void 0),bi([(0,k.f)()],bj.prototype,"variant",void 0),bj=bi([(0,i.f)("wui-shimmer")],bj);var bk=b;let bl=t.m`
  .reown-logo {
    height: var(--wui-spacing-xxl);
  }

  a {
    text-decoration: none;
    cursor: pointer;
  }

  a:hover {
    opacity: 0.9;
  }
`,bm=class extends bk.f{render(){return c.c`
      <a
        data-testid="ux-branding-reown"
        href=${"https://reown.com"}
        rel="noreferrer"
        target="_blank"
        style="text-decoration: none;"
      >
        <wui-flex
          justifyContent="center"
          alignItems="center"
          gap="xs"
          .padding=${["0","0","l","0"]}
        >
          <wui-text variant="small-500" color="fg-100"> UX by </wui-text>
          <wui-icon name="reown" size="xxxl" class="reown-logo"></wui-icon>
        </wui-flex>
      </a>
    `}};bm.styles=[q.e,q.j,bl],bm=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("wui-ux-by-reown")],bm);let bn=t.m`
  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  wui-shimmer {
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: clamp(0px, var(--wui-border-radius-l), 40px) !important;
  }

  wui-qr-code {
    opacity: 0;
    animation-duration: 200ms;
    animation-timing-function: ease;
    animation-name: fadein;
    animation-fill-mode: forwards;
  }
`,bo=class extends a3{constructor(){super(),this.forceUpdate=()=>{this.requestUpdate()},window.addEventListener("resize",this.forceUpdate),n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet?.name??"WalletConnect",platform:"qrcode"}})}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.forEach(a=>a()),window.removeEventListener("resize",this.forceUpdate)}render(){return this.onRenderProxy(),c.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["0","xl","xl","xl"]}
        gap="xl"
      >
        <wui-shimmer borderRadius="l" width="100%"> ${this.qrCodeTemplate()} </wui-shimmer>

        <wui-text variant="paragraph-500" color="fg-100">
          Scan this QR Code with your phone
        </wui-text>
        ${this.copyTemplate()}
      </wui-flex>
      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}onRenderProxy(){!this.ready&&this.uri&&(this.timeout=setTimeout(()=>{this.ready=!0},200))}qrCodeTemplate(){if(!this.uri||!this.ready)return null;let a=this.getBoundingClientRect().width-40,b=this.wallet?this.wallet.name:void 0;return M.f.setWcLinking(void 0),M.f.setRecentWallet(this.wallet),c.c` <wui-qr-code
      size=${a}
      theme=${aA.f.state.themeMode}
      uri=${this.uri}
      imageSrc=${(0,l.f)(H.f.getWalletImage(this.wallet))}
      color=${(0,l.f)(aA.f.state.themeVariables["--w3m-qr-color"])}
      alt=${(0,l.f)(b)}
      data-testid="wui-qr-code"
    ></wui-qr-code>`}copyTemplate(){let a=!this.uri||!this.ready;return c.c`<wui-link
      .disabled=${a}
      @click=${this.onCopyUri}
      color="fg-200"
      data-testid="copy-wc2-uri"
    >
      <wui-icon size="xs" color="fg-200" slot="iconLeft" name="copy"></wui-icon>
      Copy link
    </wui-link>`}};bo.styles=bn,bo=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("w3m-connecting-wc-qrcode")],bo);var bp=b;let bq=class extends bp.f{constructor(){if(super(),this.wallet=o.f.state.data?.wallet,!this.wallet)throw Error("w3m-connecting-wc-unsupported: No wallet provided");n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser"}})}render(){return c.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["3xl","xl","xl","xl"]}
        gap="xl"
      >
        <wui-wallet-image
          size="lg"
          imageSrc=${(0,l.f)(H.f.getWalletImage(this.wallet))}
        ></wui-wallet-image>

        <wui-text variant="paragraph-500" color="fg-100">Not Detected</wui-text>
      </wui-flex>

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}};bq=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("w3m-connecting-wc-unsupported")],bq);var br=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bs=class extends a3{constructor(){if(super(),this.isLoading=!0,!this.wallet)throw Error("w3m-connecting-wc-web: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.secondaryBtnLabel="Open",this.secondaryLabel=a6.W.CONNECT_LABELS.MOBILE,this.secondaryBtnIcon="externalLink",this.updateLoadingState(),this.unsubscribe.push(M.f.subscribeKey("wcUri",()=>{this.updateLoadingState()})),n.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"web"}})}updateLoadingState(){this.isLoading=!this.uri}onConnectProxy(){if(this.wallet?.webapp_link&&this.uri)try{this.error=!1;let{webapp_link:a,name:b}=this.wallet,{redirect:c,href:d}=f.f.formatUniversalUrl(a,this.uri);M.f.setWcLinking({name:b,href:d}),M.f.setRecentWallet(this.wallet),f.f.openHref(c,"_blank")}catch{this.error=!0}}};br([(0,d.f)()],bs.prototype,"isLoading",void 0),bs=br([(0,i.f)("w3m-connecting-wc-web")],bs);var bt=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bu=class extends ap.f{constructor(){super(),this.wallet=o.f.state.data?.wallet,this.unsubscribe=[],this.platform=void 0,this.platforms=[],this.isSiwxEnabled=!!g.f.state.siwx,this.remoteFeatures=g.f.state.remoteFeatures,this.determinePlatforms(),this.initializeConnection(),this.unsubscribe.push(g.f.subscribeKey("remoteFeatures",a=>this.remoteFeatures=a))}disconnectedCallback(){this.unsubscribe.forEach(a=>a())}render(){return c.c`
      ${this.headerTemplate()}
      <div>${this.platformTemplate()}</div>
      ${this.reownBrandingTemplate()}
    `}reownBrandingTemplate(){return this.remoteFeatures?.reownBranding?c.c`<wui-ux-by-reown></wui-ux-by-reown>`:null}async initializeConnection(a=!1){if("browser"!==this.platform&&(!g.f.state.manualWCControl||a))try{let{wcPairingExpiry:b,status:c}=M.f.state;(a||g.f.state.enableEmbedded||f.f.isPairingExpired(b)||"connecting"===c)&&(await M.f.connectWalletConnect(),this.isSiwxEnabled||aq.f.close())}catch(a){n.f.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:a?.message??"Unknown"}}),M.f.setWcError(!0),ar.f.showError(a.message??"Connection error"),M.f.resetWcConnection(),o.f.goBack()}}determinePlatforms(){if(!this.wallet){this.platforms.push("qrcode"),this.platform="qrcode";return}if(this.platform)return;let{mobile_link:a,desktop_link:b,webapp_link:c,injected:d,rdns:e}=this.wallet,h=d?.map(({injected_id:a})=>a).filter(Boolean),i=[...e?[e]:h??[]],j=!g.f.state.isUniversalProvider&&i.length,k=M.f.checkInstalled(i),l=j&&k,m=b&&!f.f.isMobile();l&&!ab.f.state.noAdapters&&this.platforms.push("browser"),a&&this.platforms.push(f.f.isMobile()?"mobile":"qrcode"),c&&this.platforms.push("web"),m&&this.platforms.push("desktop"),l||!j||ab.f.state.noAdapters||this.platforms.push("unsupported"),this.platform=this.platforms[0]}platformTemplate(){switch(this.platform){case"browser":return c.c`<w3m-connecting-wc-browser></w3m-connecting-wc-browser>`;case"web":return c.c`<w3m-connecting-wc-web></w3m-connecting-wc-web>`;case"desktop":return c.c`
          <w3m-connecting-wc-desktop .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-desktop>
        `;case"mobile":return c.c`
          <w3m-connecting-wc-mobile isMobile .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-mobile>
        `;case"qrcode":return c.c`<w3m-connecting-wc-qrcode></w3m-connecting-wc-qrcode>`;default:return c.c`<w3m-connecting-wc-unsupported></w3m-connecting-wc-unsupported>`}}headerTemplate(){return this.platforms.length>1?c.c`
      <w3m-connecting-header
        .platforms=${this.platforms}
        .onSelectPlatfrom=${this.onSelectPlatform.bind(this)}
      >
      </w3m-connecting-header>
    `:null}async onSelectPlatform(a){let b=this.shadowRoot?.querySelector("div");b&&(await b.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.platform=a,b.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}};bt([(0,d.f)()],bu.prototype,"platform",void 0),bt([(0,d.f)()],bu.prototype,"platforms",void 0),bt([(0,d.f)()],bu.prototype,"isSiwxEnabled",void 0),bt([(0,d.f)()],bu.prototype,"remoteFeatures",void 0),bu=bt([(0,i.f)("w3m-connecting-wc-view")],bu);var bv=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bw=class extends b.f{constructor(){super(...arguments),this.isMobile=f.f.isMobile()}render(){if(this.isMobile){let{featured:a,recommended:b}=e.f.state,{customWallets:d}=g.f.state,f=h.f.getRecentWallets(),i=a.length||b.length||d?.length||f.length;return c.c`<wui-flex
        flexDirection="column"
        gap="xs"
        .margin=${["3xs","s","s","s"]}
      >
        ${i?c.c`<w3m-connector-list></w3m-connector-list>`:null}
        <w3m-all-wallets-widget></w3m-all-wallets-widget>
      </wui-flex>`}return c.c`<wui-flex flexDirection="column" .padding=${["0","0","l","0"]}>
      <w3m-connecting-wc-view></w3m-connecting-wc-view>
      <wui-flex flexDirection="column" .padding=${["0","m","0","m"]}>
        <w3m-all-wallets-widget></w3m-all-wallets-widget> </wui-flex
    ></wui-flex>`}};bv([(0,d.f)()],bw.prototype,"isMobile",void 0),bw=bv([(0,i.f)("w3m-connecting-wc-basic-view")],bw),a.s(["W3mConnectingWcBasicView",0,bw],13124);var bx=b,by=b,bz=b,bA=a.i(60025),bB=a.i(26964);let bC=()=>new bD;class bD{}let bE=new WeakMap,bF=(0,bB.l)(class extends bA.f{render(a){return c.i}update(a,[b]){let d=b!==this.G;return d&&this.rt(void 0),(d||this.lt!==this.ct)&&(this.G=b,this.ht=a.options?.host,this.rt(this.ct=a.element)),c.i}rt(a){if(void 0!==this.G)if(this.isConnected||(a=void 0),"function"==typeof this.G){let b=this.ht??globalThis,c=bE.get(b);void 0===c&&(c=new WeakMap,bE.set(b,c)),void 0!==c.get(this.G)&&this.G.call(this.ht,void 0),c.set(this.G,a),void 0!==a&&this.G.call(this.ht,a)}else this.G.value=a}get lt(){return"function"==typeof this.G?bE.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),bG=t.m`
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  label {
    position: relative;
    display: inline-block;
    width: 32px;
    height: 22px;
  }

  input {
    width: 0;
    height: 0;
    opacity: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--wui-color-blue-100);
    border-width: 1px;
    border-style: solid;
    border-color: var(--wui-color-gray-glass-002);
    border-radius: 999px;
    transition:
      background-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      border-color var(--wui-ease-inout-power-1) var(--wui-duration-md);
    will-change: background-color, border-color;
  }

  span:before {
    position: absolute;
    content: '';
    height: 16px;
    width: 16px;
    left: 3px;
    top: 2px;
    background-color: var(--wui-color-inverse-100);
    transition: transform var(--wui-ease-inout-power-1) var(--wui-duration-lg);
    will-change: transform;
    border-radius: 50%;
  }

  input:checked + span {
    border-color: var(--wui-color-gray-glass-005);
    background-color: var(--wui-color-blue-100);
  }

  input:not(:checked) + span {
    background-color: var(--wui-color-gray-glass-010);
  }

  input:checked + span:before {
    transform: translateX(calc(100% - 7px));
  }
`;var bH=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bI=class extends bz.f{constructor(){super(...arguments),this.inputElementRef=bC(),this.checked=void 0}render(){return c.c`
      <label>
        <input
          ${bF(this.inputElementRef)}
          type="checkbox"
          ?checked=${(0,l.f)(this.checked)}
          @change=${this.dispatchChangeEvent.bind(this)}
        />
        <span></span>
      </label>
    `}dispatchChangeEvent(){this.dispatchEvent(new CustomEvent("switchChange",{detail:this.inputElementRef.value?.checked,bubbles:!0,composed:!0}))}};bI.styles=[q.e,q.j,q.G,bG],bH([(0,k.f)({type:Boolean})],bI.prototype,"checked",void 0),bI=bH([(0,i.f)("wui-switch")],bI);let bJ=t.m`
  :host {
    height: 100%;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: var(--wui-spacing-1xs);
    padding: var(--wui-spacing-xs) var(--wui-spacing-s);
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    transition: background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color;
    cursor: pointer;
  }

  wui-switch {
    pointer-events: none;
  }
`;var bK=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bL=class extends by.f{constructor(){super(...arguments),this.checked=void 0}render(){return c.c`
      <button>
        <wui-icon size="xl" name="walletConnectBrown"></wui-icon>
        <wui-switch ?checked=${(0,l.f)(this.checked)}></wui-switch>
      </button>
    `}};bL.styles=[q.e,q.j,bJ],bK([(0,k.f)({type:Boolean})],bL.prototype,"checked",void 0),bL=bK([(0,i.f)("wui-certified-switch")],bL);var bM=b,bN=b;let bO=t.m`
  button {
    background-color: var(--wui-color-fg-300);
    border-radius: var(--wui-border-radius-4xs);
    width: 16px;
    height: 16px;
  }

  button:disabled {
    background-color: var(--wui-color-bg-300);
  }

  wui-icon {
    color: var(--wui-color-bg-200) !important;
  }

  button:focus-visible {
    background-color: var(--wui-color-fg-250);
    border: 1px solid var(--wui-color-accent-100);
  }

  @media (hover: hover) and (pointer: fine) {
    button:hover:enabled {
      background-color: var(--wui-color-fg-250);
    }

    button:active:enabled {
      background-color: var(--wui-color-fg-225);
    }
  }
`;var bP=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bQ=class extends bN.f{constructor(){super(...arguments),this.icon="copy"}render(){return c.c`
      <button>
        <wui-icon color="inherit" size="xxs" name=${this.icon}></wui-icon>
      </button>
    `}};bQ.styles=[q.e,q.j,bO],bP([(0,k.f)()],bQ.prototype,"icon",void 0),bQ=bP([(0,i.f)("wui-input-element")],bQ);var bR=b;a.i(52283);var bS=a.i(36441);let bT=t.m`
  :host {
    position: relative;
    width: 100%;
    display: inline-block;
    color: var(--wui-color-fg-275);
  }

  input {
    width: 100%;
    border-radius: var(--wui-border-radius-xs);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    background: var(--wui-color-gray-glass-002);
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
    color: var(--wui-color-fg-100);
    transition:
      background-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      border-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      box-shadow var(--wui-ease-inout-power-1) var(--wui-duration-md);
    will-change: background-color, border-color, box-shadow;
    caret-color: var(--wui-color-accent-100);
  }

  input:disabled {
    cursor: not-allowed;
    border: 1px solid var(--wui-color-gray-glass-010);
  }

  input:disabled::placeholder,
  input:disabled + wui-icon {
    color: var(--wui-color-fg-300);
  }

  input::placeholder {
    color: var(--wui-color-fg-275);
  }

  input:focus:enabled {
    background-color: var(--wui-color-gray-glass-005);
    -webkit-box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
    -moz-box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
  }

  input:hover:enabled {
    background-color: var(--wui-color-gray-glass-005);
  }

  wui-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
  }

  .wui-size-sm {
    padding: 9px var(--wui-spacing-m) 10px var(--wui-spacing-s);
  }

  wui-icon + .wui-size-sm {
    padding: 9px var(--wui-spacing-m) 10px 36px;
  }

  wui-icon[data-input='sm'] {
    left: var(--wui-spacing-s);
  }

  .wui-size-md {
    padding: 15px var(--wui-spacing-m) var(--wui-spacing-l) var(--wui-spacing-m);
  }

  wui-icon + .wui-size-md,
  wui-loading-spinner + .wui-size-md {
    padding: 10.5px var(--wui-spacing-3xl) 10.5px var(--wui-spacing-3xl);
  }

  wui-icon[data-input='md'] {
    left: var(--wui-spacing-l);
  }

  .wui-size-lg {
    padding: var(--wui-spacing-s) var(--wui-spacing-s) var(--wui-spacing-s) var(--wui-spacing-l);
    letter-spacing: var(--wui-letter-spacing-medium-title);
    font-size: var(--wui-font-size-medium-title);
    font-weight: var(--wui-font-weight-light);
    line-height: 130%;
    color: var(--wui-color-fg-100);
    height: 64px;
  }

  .wui-padding-right-xs {
    padding-right: var(--wui-spacing-xs);
  }

  .wui-padding-right-s {
    padding-right: var(--wui-spacing-s);
  }

  .wui-padding-right-m {
    padding-right: var(--wui-spacing-m);
  }

  .wui-padding-right-l {
    padding-right: var(--wui-spacing-l);
  }

  .wui-padding-right-xl {
    padding-right: var(--wui-spacing-xl);
  }

  .wui-padding-right-2xl {
    padding-right: var(--wui-spacing-2xl);
  }

  .wui-padding-right-3xl {
    padding-right: var(--wui-spacing-3xl);
  }

  .wui-padding-right-4xl {
    padding-right: var(--wui-spacing-4xl);
  }

  .wui-padding-right-5xl {
    padding-right: var(--wui-spacing-5xl);
  }

  wui-icon + .wui-size-lg,
  wui-loading-spinner + .wui-size-lg {
    padding-left: 50px;
  }

  wui-icon[data-input='lg'] {
    left: var(--wui-spacing-l);
  }

  .wui-size-mdl {
    padding: 17.25px var(--wui-spacing-m) 17.25px var(--wui-spacing-m);
  }
  wui-icon + .wui-size-mdl,
  wui-loading-spinner + .wui-size-mdl {
    padding: 17.25px var(--wui-spacing-3xl) 17.25px 40px;
  }
  wui-icon[data-input='mdl'] {
    left: var(--wui-spacing-m);
  }

  input:placeholder-shown ~ ::slotted(wui-input-element),
  input:placeholder-shown ~ ::slotted(wui-icon) {
    opacity: 0;
    pointer-events: none;
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type='number'] {
    -moz-appearance: textfield;
  }

  ::slotted(wui-input-element),
  ::slotted(wui-icon) {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  ::slotted(wui-input-element) {
    right: var(--wui-spacing-m);
  }

  ::slotted(wui-icon) {
    right: 0px;
  }
`;var bU=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let bV=class extends bR.f{constructor(){super(...arguments),this.inputElementRef=bC(),this.size="md",this.disabled=!1,this.placeholder="",this.type="text",this.value=""}render(){let a=`wui-padding-right-${this.inputRightPadding}`,b={[`wui-size-${this.size}`]:!0,[a]:!!this.inputRightPadding};return c.c`${this.templateIcon()}
      <input
        data-testid="wui-input-text"
        ${bF(this.inputElementRef)}
        class=${(0,bS.f)(b)}
        type=${this.type}
        enterkeyhint=${(0,l.f)(this.enterKeyHint)}
        ?disabled=${this.disabled}
        placeholder=${this.placeholder}
        @input=${this.dispatchInputChangeEvent.bind(this)}
        .value=${this.value||""}
        tabindex=${(0,l.f)(this.tabIdx)}
      />
      <slot></slot>`}templateIcon(){return this.icon?c.c`<wui-icon
        data-input=${this.size}
        size=${this.size}
        color="inherit"
        name=${this.icon}
      ></wui-icon>`:null}dispatchInputChangeEvent(){this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value?.value,bubbles:!0,composed:!0}))}};bV.styles=[q.e,q.j,bT],bU([(0,k.f)()],bV.prototype,"size",void 0),bU([(0,k.f)()],bV.prototype,"icon",void 0),bU([(0,k.f)({type:Boolean})],bV.prototype,"disabled",void 0),bU([(0,k.f)()],bV.prototype,"placeholder",void 0),bU([(0,k.f)()],bV.prototype,"type",void 0),bU([(0,k.f)()],bV.prototype,"keyHint",void 0),bU([(0,k.f)()],bV.prototype,"value",void 0),bU([(0,k.f)()],bV.prototype,"inputRightPadding",void 0),bU([(0,k.f)()],bV.prototype,"tabIdx",void 0),bV=bU([(0,i.f)("wui-input-text")],bV);let bW=t.m`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`,bX=class extends bM.f{constructor(){super(...arguments),this.inputComponentRef=bC()}render(){return c.c`
      <wui-input-text
        ${bF(this.inputComponentRef)}
        placeholder="Search wallet"
        icon="search"
        type="search"
        enterKeyHint="search"
        size="sm"
      >
        <wui-input-element @click=${this.clearValue} icon="close"></wui-input-element>
      </wui-input-text>
    `}clearValue(){let a=this.inputComponentRef.value,b=a?.inputElementRef.value;b&&(b.value="",b.focus(),b.dispatchEvent(new Event("input")))}};bX.styles=[q.e,bW],bX=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("wui-search-bar")],bX);var bY=b,bZ=b;let b$=c.V`<svg  viewBox="0 0 48 54" fill="none">
  <path
    d="M43.4605 10.7248L28.0485 1.61089C25.5438 0.129705 22.4562 0.129705 19.9515 1.61088L4.53951 10.7248C2.03626 12.2051 0.5 14.9365 0.5 17.886V36.1139C0.5 39.0635 2.03626 41.7949 4.53951 43.2752L19.9515 52.3891C22.4562 53.8703 25.5438 53.8703 28.0485 52.3891L43.4605 43.2752C45.9637 41.7949 47.5 39.0635 47.5 36.114V17.8861C47.5 14.9365 45.9637 12.2051 43.4605 10.7248Z"
  />
</svg>`,b_=t.m`
  :host {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 104px;
    row-gap: var(--wui-spacing-xs);
    padding: var(--wui-spacing-xs) 10px;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: clamp(0px, var(--wui-border-radius-xs), 20px);
    position: relative;
  }

  wui-shimmer[data-type='network'] {
    border: none;
    -webkit-clip-path: var(--wui-path-network);
    clip-path: var(--wui-path-network);
  }

  svg {
    position: absolute;
    width: 48px;
    height: 54px;
    z-index: 1;
  }

  svg > path {
    stroke: var(--wui-color-gray-glass-010);
    stroke-width: 1px;
  }

  @media (max-width: 350px) {
    :host {
      width: 100%;
    }
  }
`;var b0=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let b1=class extends bZ.f{constructor(){super(...arguments),this.type="wallet"}render(){return c.c`
      ${this.shimmerTemplate()}
      <wui-shimmer width="56px" height="20px" borderRadius="xs"></wui-shimmer>
    `}shimmerTemplate(){return"network"===this.type?c.c` <wui-shimmer
          data-type=${this.type}
          width="48px"
          height="54px"
          borderRadius="xs"
        ></wui-shimmer>
        ${b$}`:c.c`<wui-shimmer width="56px" height="56px" borderRadius="xs"></wui-shimmer>`}};b1.styles=[q.e,q.j,b_],b0([(0,k.f)()],b1.prototype,"type",void 0),b1=b0([(0,i.f)("wui-card-select-loader")],b1);var b2=b;let b3=t.m`
  :host {
    display: grid;
    width: inherit;
    height: inherit;
  }
`;var b4=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let b5=class extends b2.f{render(){return this.style.cssText=`
      grid-template-rows: ${this.gridTemplateRows};
      grid-template-columns: ${this.gridTemplateColumns};
      justify-items: ${this.justifyItems};
      align-items: ${this.alignItems};
      justify-content: ${this.justifyContent};
      align-content: ${this.alignContent};
      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};
      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};
      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};
      padding-top: ${this.padding&&aR.f.getSpacingStyles(this.padding,0)};
      padding-right: ${this.padding&&aR.f.getSpacingStyles(this.padding,1)};
      padding-bottom: ${this.padding&&aR.f.getSpacingStyles(this.padding,2)};
      padding-left: ${this.padding&&aR.f.getSpacingStyles(this.padding,3)};
      margin-top: ${this.margin&&aR.f.getSpacingStyles(this.margin,0)};
      margin-right: ${this.margin&&aR.f.getSpacingStyles(this.margin,1)};
      margin-bottom: ${this.margin&&aR.f.getSpacingStyles(this.margin,2)};
      margin-left: ${this.margin&&aR.f.getSpacingStyles(this.margin,3)};
    `,c.c`<slot></slot>`}};b5.styles=[q.e,b3],b4([(0,k.f)()],b5.prototype,"gridTemplateRows",void 0),b4([(0,k.f)()],b5.prototype,"gridTemplateColumns",void 0),b4([(0,k.f)()],b5.prototype,"justifyItems",void 0),b4([(0,k.f)()],b5.prototype,"alignItems",void 0),b4([(0,k.f)()],b5.prototype,"justifyContent",void 0),b4([(0,k.f)()],b5.prototype,"alignContent",void 0),b4([(0,k.f)()],b5.prototype,"columnGap",void 0),b4([(0,k.f)()],b5.prototype,"rowGap",void 0),b4([(0,k.f)()],b5.prototype,"gap",void 0),b4([(0,k.f)()],b5.prototype,"padding",void 0),b4([(0,k.f)()],b5.prototype,"margin",void 0),b5=b4([(0,i.f)("wui-grid")],b5);var b6=b;let b7=t.m`
  button {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    width: 104px;
    row-gap: var(--wui-spacing-xs);
    padding: var(--wui-spacing-s) var(--wui-spacing-0);
    background-color: var(--wui-color-gray-glass-002);
    border-radius: clamp(0px, var(--wui-border-radius-xs), 20px);
    transition:
      color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: background-color, color, border-radius;
    outline: none;
    border: none;
  }

  button > wui-flex > wui-text {
    color: var(--wui-color-fg-100);
    max-width: 86px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    justify-content: center;
  }

  button > wui-flex > wui-text.certified {
    max-width: 66px;
  }

  button:hover:enabled {
    background-color: var(--wui-color-gray-glass-005);
  }

  button:disabled > wui-flex > wui-text {
    color: var(--wui-color-gray-glass-015);
  }

  [data-selected='true'] {
    background-color: var(--wui-color-accent-glass-020);
  }

  @media (hover: hover) and (pointer: fine) {
    [data-selected='true']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }
  }

  [data-selected='true']:active:enabled {
    background-color: var(--wui-color-accent-glass-010);
  }

  @media (max-width: 350px) {
    button {
      width: 100%;
    }
  }
`;var b8=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let b9=class extends b6.f{constructor(){super(),this.observer=new IntersectionObserver(()=>void 0),this.visible=!1,this.imageSrc=void 0,this.imageLoading=!1,this.wallet=void 0,this.observer=new IntersectionObserver(a=>{a.forEach(a=>{a.isIntersecting?(this.visible=!0,this.fetchImageSrc()):this.visible=!1})},{threshold:.01})}firstUpdated(){this.observer.observe(this)}disconnectedCallback(){this.observer.disconnect()}render(){let a=this.wallet?.badge_type==="certified";return c.c`
      <button>
        ${this.imageTemplate()}
        <wui-flex flexDirection="row" alignItems="center" justifyContent="center" gap="3xs">
          <wui-text
            variant="tiny-500"
            color="inherit"
            class=${(0,l.f)(a?"certified":void 0)}
            >${this.wallet?.name}</wui-text
          >
          ${a?c.c`<wui-icon size="sm" name="walletConnectBrown"></wui-icon>`:null}
        </wui-flex>
      </button>
    `}imageTemplate(){return(this.visible||this.imageSrc)&&!this.imageLoading?c.c`
      <wui-wallet-image
        size="md"
        imageSrc=${(0,l.f)(this.imageSrc)}
        name=${this.wallet?.name}
        .installed=${this.wallet?.installed}
        badgeSize="sm"
      >
      </wui-wallet-image>
    `:this.shimmerTemplate()}shimmerTemplate(){return c.c`<wui-shimmer width="56px" height="56px" borderRadius="xs"></wui-shimmer>`}async fetchImageSrc(){!this.wallet||(this.imageSrc=H.f.getWalletImage(this.wallet),this.imageSrc||(this.imageLoading=!0,this.imageSrc=await H.f.fetchWalletImage(this.wallet.image_id),this.imageLoading=!1))}};b9.styles=b7,b8([(0,d.f)()],b9.prototype,"visible",void 0),b8([(0,d.f)()],b9.prototype,"imageSrc",void 0),b8([(0,d.f)()],b9.prototype,"imageLoading",void 0),b8([(0,k.f)()],b9.prototype,"wallet",void 0),b9=b8([(0,i.f)("w3m-all-wallets-list-item")],b9);let ca=t.m`
  wui-grid {
    max-height: clamp(360px, 400px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-loading-spinner {
    padding-top: var(--wui-spacing-l);
    padding-bottom: var(--wui-spacing-l);
    justify-content: center;
    grid-column: 1 / span 4;
  }
`;var cb=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cc="local-paginator",cd=class extends bY.f{constructor(){super(),this.unsubscribe=[],this.paginationObserver=void 0,this.loading=!e.f.state.wallets.length,this.wallets=e.f.state.wallets,this.recommended=e.f.state.recommended,this.featured=e.f.state.featured,this.filteredWallets=e.f.state.filteredWallets,this.unsubscribe.push(e.f.subscribeKey("wallets",a=>this.wallets=a),e.f.subscribeKey("recommended",a=>this.recommended=a),e.f.subscribeKey("featured",a=>this.featured=a),e.f.subscribeKey("filteredWallets",a=>this.filteredWallets=a))}firstUpdated(){this.initialFetch(),this.createPaginationObserver()}disconnectedCallback(){this.unsubscribe.forEach(a=>a()),this.paginationObserver?.disconnect()}render(){return c.c`
      <wui-grid
        data-scroll=${!this.loading}
        .padding=${["0","s","s","s"]}
        columnGap="xxs"
        rowGap="l"
        justifyContent="space-between"
      >
        ${this.loading?this.shimmerTemplate(16):this.walletsTemplate()}
        ${this.paginationLoaderTemplate()}
      </wui-grid>
    `}async initialFetch(){this.loading=!0;let a=this.shadowRoot?.querySelector("wui-grid");a&&(await e.f.fetchWalletsByPage({page:1}),await a.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.loading=!1,a.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}shimmerTemplate(a,b){return[...Array(a)].map(()=>c.c`
        <wui-card-select-loader type="wallet" id=${(0,l.f)(b)}></wui-card-select-loader>
      `)}walletsTemplate(){let a=this.filteredWallets?.length>0?f.f.uniqueBy([...this.featured,...this.recommended,...this.filteredWallets],"id"):f.f.uniqueBy([...this.featured,...this.recommended,...this.wallets],"id");return ac.f.markWalletsAsInstalled(a).map(a=>c.c`
        <w3m-all-wallets-list-item
          @click=${()=>this.onConnectWallet(a)}
          .wallet=${a}
        ></w3m-all-wallets-list-item>
      `)}paginationLoaderTemplate(){let{wallets:a,recommended:b,featured:c,count:d}=e.f.state,f=window.innerWidth<352?3:4,g=a.length+b.length,h=Math.ceil(g/f)*f-g+f;return(h-=a.length?c.length%f:0,0===d&&c.length>0)?null:0===d||[...c,...a,...b].length<d?this.shimmerTemplate(h,cc):null}createPaginationObserver(){let a=this.shadowRoot?.querySelector(`#${cc}`);a&&(this.paginationObserver=new IntersectionObserver(([a])=>{if(a?.isIntersecting&&!this.loading){let{page:a,count:b,wallets:c}=e.f.state;c.length<b&&e.f.fetchWalletsByPage({page:a+1})}}),this.paginationObserver.observe(a))}onConnectWallet(a){m.f.selectWalletConnector(a)}};cd.styles=ca,cb([(0,d.f)()],cd.prototype,"loading",void 0),cb([(0,d.f)()],cd.prototype,"wallets",void 0),cb([(0,d.f)()],cd.prototype,"recommended",void 0),cb([(0,d.f)()],cd.prototype,"featured",void 0),cb([(0,d.f)()],cd.prototype,"filteredWallets",void 0),cd=cb([(0,i.f)("w3m-all-wallets-list")],cd);var ce=b;let cf=t.m`
  wui-grid,
  wui-loading-spinner,
  wui-flex {
    height: 360px;
  }

  wui-grid {
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-loading-spinner {
    justify-content: center;
    align-items: center;
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;var cg=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let ch=class extends ce.f{constructor(){super(...arguments),this.prevQuery="",this.prevBadge=void 0,this.loading=!0,this.query=""}render(){return this.onSearch(),this.loading?c.c`<wui-loading-spinner color="accent-100"></wui-loading-spinner>`:this.walletsTemplate()}async onSearch(){(this.query.trim()!==this.prevQuery.trim()||this.badge!==this.prevBadge)&&(this.prevQuery=this.query,this.prevBadge=this.badge,this.loading=!0,await e.f.searchWallet({search:this.query,badge:this.badge}),this.loading=!1)}walletsTemplate(){let{search:a}=e.f.state,b=ac.f.markWalletsAsInstalled(a);return a.length?c.c`
      <wui-grid
        data-testid="wallet-list"
        .padding=${["0","s","s","s"]}
        rowGap="l"
        columnGap="xs"
        justifyContent="space-between"
      >
        ${b.map(a=>c.c`
            <w3m-all-wallets-list-item
              @click=${()=>this.onConnectWallet(a)}
              .wallet=${a}
              data-testid="wallet-search-item-${a.id}"
            ></w3m-all-wallets-list-item>
          `)}
      </wui-grid>
    `:c.c`
        <wui-flex
          data-testid="no-wallet-found"
          justifyContent="center"
          alignItems="center"
          gap="s"
          flexDirection="column"
        >
          <wui-icon-box
            size="lg"
            iconColor="fg-200"
            backgroundColor="fg-300"
            icon="wallet"
            background="transparent"
          ></wui-icon-box>
          <wui-text data-testid="no-wallet-found-text" color="fg-200" variant="paragraph-500">
            No Wallet found
          </wui-text>
        </wui-flex>
      `}onConnectWallet(a){m.f.selectWalletConnector(a)}};ch.styles=cf,cg([(0,d.f)()],ch.prototype,"loading",void 0),cg([(0,k.f)()],ch.prototype,"query",void 0),cg([(0,k.f)()],ch.prototype,"badge",void 0),ch=cg([(0,i.f)("w3m-all-wallets-search")],ch);var ci=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let cj=class extends bx.f{constructor(){super(...arguments),this.search="",this.onDebouncedSearch=f.f.debounce(a=>{this.search=a})}render(){let a=this.search.length>=2;return c.c`
      <wui-flex .padding=${["0","s","s","s"]} gap="xs">
        <wui-search-bar @inputChange=${this.onInputChange.bind(this)}></wui-search-bar>
        <wui-certified-switch
          ?checked=${this.badge}
          @click=${this.onClick.bind(this)}
          data-testid="wui-certified-switch"
        ></wui-certified-switch>
        ${this.qrButtonTemplate()}
      </wui-flex>
      ${a||this.badge?c.c`<w3m-all-wallets-search
            query=${this.search}
            badge=${(0,l.f)(this.badge)}
          ></w3m-all-wallets-search>`:c.c`<w3m-all-wallets-list badge=${(0,l.f)(this.badge)}></w3m-all-wallets-list>`}
    `}onInputChange(a){this.onDebouncedSearch(a.detail)}onClick(){if("certified"===this.badge){this.badge=void 0;return}this.badge="certified",ar.f.showSvg("Only WalletConnect certified",{icon:"walletConnectBrown",iconColor:"accent-100"})}qrButtonTemplate(){return f.f.isMobile()?c.c`
        <wui-icon-box
          size="lg"
          iconSize="xl"
          iconColor="accent-100"
          backgroundColor="accent-100"
          icon="qrCode"
          background="transparent"
          border
          borderColor="wui-accent-glass-010"
          @click=${this.onWalletConnectQr.bind(this)}
        ></wui-icon-box>
      `:null}onWalletConnectQr(){o.f.push("ConnectingWalletConnect")}};ci([(0,d.f)()],cj.prototype,"search",void 0),ci([(0,d.f)()],cj.prototype,"badge",void 0),cj=ci([(0,i.f)("w3m-all-wallets-view")],cj),a.s(["W3mAllWalletsView",0,cj],63047);var ck=b,cl=b;let cm=t.m`
  button {
    column-gap: var(--wui-spacing-s);
    padding: 11px 18px 11px var(--wui-spacing-s);
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    color: var(--wui-color-fg-250);
    transition:
      color var(--wui-ease-out-power-1) var(--wui-duration-md),
      background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: color, background-color;
  }

  button[data-iconvariant='square'],
  button[data-iconvariant='square-blue'] {
    padding: 6px 18px 6px 9px;
  }

  button > wui-flex {
    flex: 1;
  }

  button > wui-image {
    width: 32px;
    height: 32px;
    box-shadow: 0 0 0 2px var(--wui-color-gray-glass-005);
    border-radius: var(--wui-border-radius-3xl);
  }

  button > wui-icon {
    width: 36px;
    height: 36px;
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
  }

  button > wui-icon-box[data-variant='blue'] {
    box-shadow: 0 0 0 2px var(--wui-color-accent-glass-005);
  }

  button > wui-icon-box[data-variant='overlay'] {
    box-shadow: 0 0 0 2px var(--wui-color-gray-glass-005);
  }

  button > wui-icon-box[data-variant='square-blue'] {
    border-radius: var(--wui-border-radius-3xs);
    position: relative;
    border: none;
    width: 36px;
    height: 36px;
  }

  button > wui-icon-box[data-variant='square-blue']::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-accent-glass-010);
    pointer-events: none;
  }

  button > wui-icon:last-child {
    width: 14px;
    height: 14px;
  }

  button:disabled {
    color: var(--wui-color-gray-glass-020);
  }

  button[data-loading='true'] > wui-icon {
    opacity: 0;
  }

  wui-loading-spinner {
    position: absolute;
    right: 18px;
    top: 50%;
    transform: translateY(-50%);
  }
`;var cn=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g};let co=class extends cl.f{constructor(){super(...arguments),this.tabIdx=void 0,this.variant="icon",this.disabled=!1,this.imageSrc=void 0,this.alt=void 0,this.chevron=!1,this.loading=!1}render(){return c.c`
      <button
        ?disabled=${!!this.loading||!!this.disabled}
        data-loading=${this.loading}
        data-iconvariant=${(0,l.f)(this.iconVariant)}
        tabindex=${(0,l.f)(this.tabIdx)}
      >
        ${this.loadingTemplate()} ${this.visualTemplate()}
        <wui-flex gap="3xs">
          <slot></slot>
        </wui-flex>
        ${this.chevronTemplate()}
      </button>
    `}visualTemplate(){if("image"===this.variant&&this.imageSrc)return c.c`<wui-image src=${this.imageSrc} alt=${this.alt??"list item"}></wui-image>`;if("square"===this.iconVariant&&this.icon&&"icon"===this.variant)return c.c`<wui-icon name=${this.icon}></wui-icon>`;if("icon"===this.variant&&this.icon&&this.iconVariant){let a=["blue","square-blue"].includes(this.iconVariant)?"accent-100":"fg-200",b="square-blue"===this.iconVariant?"mdl":"md",d=this.iconSize?this.iconSize:b;return c.c`
        <wui-icon-box
          data-variant=${this.iconVariant}
          icon=${this.icon}
          iconSize=${d}
          background="transparent"
          iconColor=${a}
          backgroundColor=${a}
          size=${b}
        ></wui-icon-box>
      `}return null}loadingTemplate(){return this.loading?c.c`<wui-loading-spinner
        data-testid="wui-list-item-loading-spinner"
        color="fg-300"
      ></wui-loading-spinner>`:c.c``}chevronTemplate(){return this.chevron?c.c`<wui-icon size="inherit" color="fg-200" name="chevronRight"></wui-icon>`:null}};co.styles=[q.e,q.j,cm],cn([(0,k.f)()],co.prototype,"icon",void 0),cn([(0,k.f)()],co.prototype,"iconSize",void 0),cn([(0,k.f)()],co.prototype,"tabIdx",void 0),cn([(0,k.f)()],co.prototype,"variant",void 0),cn([(0,k.f)()],co.prototype,"iconVariant",void 0),cn([(0,k.f)({type:Boolean})],co.prototype,"disabled",void 0),cn([(0,k.f)()],co.prototype,"imageSrc",void 0),cn([(0,k.f)()],co.prototype,"alt",void 0),cn([(0,k.f)({type:Boolean})],co.prototype,"chevron",void 0),cn([(0,k.f)({type:Boolean})],co.prototype,"loading",void 0),co=cn([(0,i.f)("wui-list-item")],co);let cp=class extends ck.f{constructor(){super(...arguments),this.wallet=o.f.state.data?.wallet}render(){if(!this.wallet)throw Error("w3m-downloads-view");return c.c`
      <wui-flex gap="xs" flexDirection="column" .padding=${["s","s","l","s"]}>
        ${this.chromeTemplate()} ${this.iosTemplate()} ${this.androidTemplate()}
        ${this.homepageTemplate()}
      </wui-flex>
    `}chromeTemplate(){return this.wallet?.chrome_store?c.c`<wui-list-item
      variant="icon"
      icon="chromeStore"
      iconVariant="square"
      @click=${this.onChromeStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">Chrome Extension</wui-text>
    </wui-list-item>`:null}iosTemplate(){return this.wallet?.app_store?c.c`<wui-list-item
      variant="icon"
      icon="appStore"
      iconVariant="square"
      @click=${this.onAppStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">iOS App</wui-text>
    </wui-list-item>`:null}androidTemplate(){return this.wallet?.play_store?c.c`<wui-list-item
      variant="icon"
      icon="playStore"
      iconVariant="square"
      @click=${this.onPlayStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">Android App</wui-text>
    </wui-list-item>`:null}homepageTemplate(){return this.wallet?.homepage?c.c`
      <wui-list-item
        variant="icon"
        icon="browser"
        iconVariant="square-blue"
        @click=${this.onHomePage.bind(this)}
        chevron
      >
        <wui-text variant="paragraph-500" color="fg-100">Website</wui-text>
      </wui-list-item>
    `:null}onChromeStore(){this.wallet?.chrome_store&&f.f.openHref(this.wallet.chrome_store,"_blank")}onAppStore(){this.wallet?.app_store&&f.f.openHref(this.wallet.app_store,"_blank")}onPlayStore(){this.wallet?.play_store&&f.f.openHref(this.wallet.play_store,"_blank")}onHomePage(){this.wallet?.homepage&&f.f.openHref(this.wallet.homepage,"_blank")}};cp=function(a,b,c,d){var e,f=arguments.length,g=f<3?b:null===d?d=Object.getOwnPropertyDescriptor(b,c):d;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)g=Reflect.decorate(a,b,c,d);else for(var h=a.length-1;h>=0;h--)(e=a[h])&&(g=(f<3?e(g):f>3?e(b,c,g):e(b,c))||g);return f>3&&g&&Object.defineProperty(b,c,g),g}([(0,i.f)("w3m-downloads-view")],cp),a.s(["W3mDownloadsView",0,cp],83971),a.i(13124),a.i(63047),a.i(83971),a.s(["W3mAllWalletsView",0,cj,"W3mConnectingWcBasicView",0,bw,"W3mDownloadsView",0,cp],58027)},2729,(a,b,c)=>{"use strict";b.exports=function(a){for(var b=[],c=a.length,d=0;d<c;d++){var e=a.charCodeAt(d);if(e>=55296&&e<=56319&&c>d+1){var f=a.charCodeAt(d+1);f>=56320&&f<=57343&&(e=(e-55296)*1024+f-56320+65536,d+=1)}if(e<128){b.push(e);continue}if(e<2048){b.push(e>>6|192),b.push(63&e|128);continue}if(e<55296||e>=57344&&e<65536){b.push(e>>12|224),b.push(e>>6&63|128),b.push(63&e|128);continue}if(e>=65536&&e<=1114111){b.push(e>>18|240),b.push(e>>12&63|128),b.push(e>>6&63|128),b.push(63&e|128);continue}b.push(239,191,189)}return new Uint8Array(b).buffer}},9626,(a,b,c)=>{let d=a.r(41410),e=a.r(54118),f=a.r(98325),g=a.r(98639);function h(a,b,c,f,g){let h=[].slice.call(arguments,1),i=h.length,j="function"==typeof h[i-1];if(!j&&!d())throw Error("Callback required as last argument");if(j){if(i<2)throw Error("Too few arguments provided");2===i?(g=c,c=b,b=f=void 0):3===i&&(b.getContext&&void 0===g?(g=f,f=void 0):(g=f,f=c,c=b,b=void 0))}else{if(i<1)throw Error("Too few arguments provided");return 1===i?(c=b,b=f=void 0):2!==i||b.getContext||(f=c,c=b,b=void 0),new Promise(function(d,g){try{let g=e.create(c,f);d(a(g,b,f))}catch(a){g(a)}})}try{let d=e.create(c,f);g(null,a(d,b,f))}catch(a){g(a)}}c.create=e.create,c.toCanvas=h.bind(null,f.render),c.toDataURL=h.bind(null,f.renderToDataURL),c.toString=h.bind(null,function(a,b,c){return g.render(a,c)})},41410,(a,b,c)=>{b.exports=function(){return"function"==typeof Promise&&Promise.prototype&&Promise.prototype.then}},16830,(a,b,c)=>{let d=a.r(84086).getSymbolSize;c.getRowColCoords=function(a){if(1===a)return[];let b=Math.floor(a/7)+2,c=d(a),e=145===c?26:2*Math.ceil((c-13)/(2*b-2)),f=[c-7];for(let a=1;a<b-1;a++)f[a]=f[a-1]-e;return f.push(6),f.reverse()},c.getPositions=function(a){let b=[],d=c.getRowColCoords(a),e=d.length;for(let a=0;a<e;a++)for(let c=0;c<e;c++)(0!==a||0!==c)&&(0!==a||c!==e-1)&&(a!==e-1||0!==c)&&b.push([d[a],d[c]]);return b}},49768,(a,b,c)=>{let d=a.r(98670),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function f(a){this.mode=d.ALPHANUMERIC,this.data=a}f.getBitsLength=function(a){return 11*Math.floor(a/2)+a%2*6},f.prototype.getLength=function(){return this.data.length},f.prototype.getBitsLength=function(){return f.getBitsLength(this.data.length)},f.prototype.write=function(a){let b;for(b=0;b+2<=this.data.length;b+=2){let c=45*e.indexOf(this.data[b]);c+=e.indexOf(this.data[b+1]),a.put(c,11)}this.data.length%2&&a.put(e.indexOf(this.data[b]),6)},b.exports=f},54818,(a,b,c)=>{function d(){this.buffer=[],this.length=0}d.prototype={get:function(a){let b=Math.floor(a/8);return(this.buffer[b]>>>7-a%8&1)==1},put:function(a,b){for(let c=0;c<b;c++)this.putBit((a>>>b-c-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(a){let b=Math.floor(this.length/8);this.buffer.length<=b&&this.buffer.push(0),a&&(this.buffer[b]|=128>>>this.length%8),this.length++}},b.exports=d},5920,(a,b,c)=>{function d(a){if(!a||a<1)throw Error("BitMatrix size must be defined and greater than 0");this.size=a,this.data=new Uint8Array(a*a),this.reservedBit=new Uint8Array(a*a)}d.prototype.set=function(a,b,c,d){let e=a*this.size+b;this.data[e]=c,d&&(this.reservedBit[e]=!0)},d.prototype.get=function(a,b){return this.data[a*this.size+b]},d.prototype.xor=function(a,b,c){this.data[a*this.size+b]^=c},d.prototype.isReserved=function(a,b){return this.reservedBit[a*this.size+b]},b.exports=d},83144,(a,b,c)=>{let d=a.r(2729),e=a.r(98670);function f(a){this.mode=e.BYTE,"string"==typeof a&&(a=d(a)),this.data=new Uint8Array(a)}f.getBitsLength=function(a){return 8*a},f.prototype.getLength=function(){return this.data.length},f.prototype.getBitsLength=function(){return f.getBitsLength(this.data.length)},f.prototype.write=function(a){for(let b=0,c=this.data.length;b<c;b++)a.put(this.data[b],8)},b.exports=f},81774,(a,b,c)=>{let d=a.r(69993),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],f=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];c.getBlocksCount=function(a,b){switch(b){case d.L:return e[(a-1)*4+0];case d.M:return e[(a-1)*4+1];case d.Q:return e[(a-1)*4+2];case d.H:return e[(a-1)*4+3];default:return}},c.getTotalCodewordsCount=function(a,b){switch(b){case d.L:return f[(a-1)*4+0];case d.M:return f[(a-1)*4+1];case d.Q:return f[(a-1)*4+2];case d.H:return f[(a-1)*4+3];default:return}}},69993,(a,b,c)=>{c.L={bit:1},c.M={bit:0},c.Q={bit:3},c.H={bit:2},c.isValid=function(a){return a&&void 0!==a.bit&&a.bit>=0&&a.bit<4},c.from=function(a,b){if(c.isValid(a))return a;try{if("string"!=typeof a)throw Error("Param is not a string");switch(a.toLowerCase()){case"l":case"low":return c.L;case"m":case"medium":return c.M;case"q":case"quartile":return c.Q;case"h":case"high":return c.H;default:throw Error("Unknown EC Level: "+a)}}catch(a){return b}}},69436,(a,b,c)=>{let d=a.r(84086).getSymbolSize;c.getPositions=function(a){let b=d(a);return[[0,0],[b-7,0],[0,b-7]]}},93368,(a,b,c)=>{let d=a.r(84086),e=d.getBCHDigit(1335);c.getEncodedBits=function(a,b){let c=a.bit<<3|b,f=c<<10;for(;d.getBCHDigit(f)-e>=0;)f^=1335<<d.getBCHDigit(f)-e;return(c<<10|f)^21522}},92790,(a,b,c)=>{let d=new Uint8Array(512),e=new Uint8Array(256),f=1;for(let a=0;a<255;a++)d[a]=f,e[f]=a,256&(f<<=1)&&(f^=285);for(let a=255;a<512;a++)d[a]=d[a-255];c.log=function(a){if(a<1)throw Error("log("+a+")");return e[a]},c.exp=function(a){return d[a]},c.mul=function(a,b){return 0===a||0===b?0:d[e[a]+e[b]]}},70241,(a,b,c)=>{let d=a.r(98670),e=a.r(84086);function f(a){this.mode=d.KANJI,this.data=a}f.getBitsLength=function(a){return 13*a},f.prototype.getLength=function(){return this.data.length},f.prototype.getBitsLength=function(){return f.getBitsLength(this.data.length)},f.prototype.write=function(a){let b;for(b=0;b<this.data.length;b++){let c=e.toSJIS(this.data[b]);if(c>=33088&&c<=40956)c-=33088;else if(c>=57408&&c<=60351)c-=49472;else throw Error("Invalid SJIS character: "+this.data[b]+"\nMake sure your charset is UTF-8");c=(c>>>8&255)*192+(255&c),a.put(c,13)}},b.exports=f},48130,(a,b,c)=>{c.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};c.isValid=function(a){return null!=a&&""!==a&&!isNaN(a)&&a>=0&&a<=7},c.from=function(a){return c.isValid(a)?parseInt(a,10):void 0},c.getPenaltyN1=function(a){let b=a.size,c=0,d=0,e=0,f=null,g=null;for(let h=0;h<b;h++){d=e=0,f=g=null;for(let i=0;i<b;i++){let b=a.get(h,i);b===f?d++:(d>=5&&(c+=3+(d-5)),f=b,d=1),(b=a.get(i,h))===g?e++:(e>=5&&(c+=3+(e-5)),g=b,e=1)}d>=5&&(c+=3+(d-5)),e>=5&&(c+=3+(e-5))}return c},c.getPenaltyN2=function(a){let b=a.size,c=0;for(let d=0;d<b-1;d++)for(let e=0;e<b-1;e++){let b=a.get(d,e)+a.get(d,e+1)+a.get(d+1,e)+a.get(d+1,e+1);(4===b||0===b)&&c++}return 3*c},c.getPenaltyN3=function(a){let b=a.size,c=0,d=0,e=0;for(let f=0;f<b;f++){d=e=0;for(let g=0;g<b;g++)d=d<<1&2047|a.get(f,g),g>=10&&(1488===d||93===d)&&c++,e=e<<1&2047|a.get(g,f),g>=10&&(1488===e||93===e)&&c++}return 40*c},c.getPenaltyN4=function(a){let b=0,c=a.data.length;for(let d=0;d<c;d++)b+=a.data[d];return 10*Math.abs(Math.ceil(100*b/c/5)-10)},c.applyMask=function(a,b){let d=b.size;for(let e=0;e<d;e++)for(let f=0;f<d;f++)b.isReserved(f,e)||b.xor(f,e,function(a,b,d){switch(a){case c.Patterns.PATTERN000:return(b+d)%2==0;case c.Patterns.PATTERN001:return b%2==0;case c.Patterns.PATTERN010:return d%3==0;case c.Patterns.PATTERN011:return(b+d)%3==0;case c.Patterns.PATTERN100:return(Math.floor(b/2)+Math.floor(d/3))%2==0;case c.Patterns.PATTERN101:return b*d%2+b*d%3==0;case c.Patterns.PATTERN110:return(b*d%2+b*d%3)%2==0;case c.Patterns.PATTERN111:return(b*d%3+(b+d)%2)%2==0;default:throw Error("bad maskPattern:"+a)}}(a,f,e))},c.getBestMask=function(a,b){let d=Object.keys(c.Patterns).length,e=0,f=1/0;for(let g=0;g<d;g++){b(g),c.applyMask(g,a);let d=c.getPenaltyN1(a)+c.getPenaltyN2(a)+c.getPenaltyN3(a)+c.getPenaltyN4(a);c.applyMask(g,a),d<f&&(f=d,e=g)}return e}},98670,(a,b,c)=>{let d=a.r(76198),e=a.r(20596);c.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},c.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},c.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},c.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},c.MIXED={bit:-1},c.getCharCountIndicator=function(a,b){if(!a.ccBits)throw Error("Invalid mode: "+a);if(!d.isValid(b))throw Error("Invalid version: "+b);return b>=1&&b<10?a.ccBits[0]:b<27?a.ccBits[1]:a.ccBits[2]},c.getBestModeForData=function(a){return e.testNumeric(a)?c.NUMERIC:e.testAlphanumeric(a)?c.ALPHANUMERIC:e.testKanji(a)?c.KANJI:c.BYTE},c.toString=function(a){if(a&&a.id)return a.id;throw Error("Invalid mode")},c.isValid=function(a){return a&&a.bit&&a.ccBits},c.from=function(a,b){if(c.isValid(a))return a;try{if("string"!=typeof a)throw Error("Param is not a string");switch(a.toLowerCase()){case"numeric":return c.NUMERIC;case"alphanumeric":return c.ALPHANUMERIC;case"kanji":return c.KANJI;case"byte":return c.BYTE;default:throw Error("Unknown mode: "+a)}}catch(a){return b}}},98080,(a,b,c)=>{let d=a.r(98670);function e(a){this.mode=d.NUMERIC,this.data=a.toString()}e.getBitsLength=function(a){return 10*Math.floor(a/3)+(a%3?a%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(a){let b,c;for(b=0;b+3<=this.data.length;b+=3)c=parseInt(this.data.substr(b,3),10),a.put(c,10);let d=this.data.length-b;d>0&&(c=parseInt(this.data.substr(b),10),a.put(c,3*d+1))},b.exports=e},27476,(a,b,c)=>{let d=a.r(92790);c.mul=function(a,b){let c=new Uint8Array(a.length+b.length-1);for(let e=0;e<a.length;e++)for(let f=0;f<b.length;f++)c[e+f]^=d.mul(a[e],b[f]);return c},c.mod=function(a,b){let c=new Uint8Array(a);for(;c.length-b.length>=0;){let a=c[0];for(let e=0;e<b.length;e++)c[e]^=d.mul(b[e],a);let e=0;for(;e<c.length&&0===c[e];)e++;c=c.slice(e)}return c},c.generateECPolynomial=function(a){let b=new Uint8Array([1]);for(let e=0;e<a;e++)b=c.mul(b,new Uint8Array([1,d.exp(e)]));return b}},54118,(a,b,c)=>{let d=a.r(84086),e=a.r(69993),f=a.r(54818),g=a.r(5920),h=a.r(16830),i=a.r(69436),j=a.r(48130),k=a.r(81774),l=a.r(62351),m=a.r(608),n=a.r(93368),o=a.r(98670),p=a.r(93490);function q(a,b,c){let d,e,f=a.size,g=n.getEncodedBits(b,c);for(d=0;d<15;d++)e=(g>>d&1)==1,d<6?a.set(d,8,e,!0):d<8?a.set(d+1,8,e,!0):a.set(f-15+d,8,e,!0),d<8?a.set(8,f-d-1,e,!0):d<9?a.set(8,15-d-1+1,e,!0):a.set(8,15-d-1,e,!0);a.set(f-8,8,1,!0)}c.create=function(a,b){let c,n;if(void 0===a||""===a)throw Error("No input text");let r=e.M;return void 0!==b&&(r=e.from(b.errorCorrectionLevel,e.M),c=m.from(b.version),n=j.from(b.maskPattern),b.toSJISFunc&&d.setToSJISFunction(b.toSJISFunc)),function(a,b,c,e){let n;if(Array.isArray(a))n=p.fromArray(a);else if("string"==typeof a){let d=b;if(!d){let b=p.rawSplit(a);d=m.getBestVersionForData(b,c)}n=p.fromString(a,d||40)}else throw Error("Invalid data");let r=m.getBestVersionForData(n,c);if(!r)throw Error("The amount of data is too big to be stored in a QR Code");if(b){if(b<r)throw Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: "+r+".\n")}else b=r;let s=function(a,b,c){let e=new f;c.forEach(function(b){e.put(b.mode.bit,4),e.put(b.getLength(),o.getCharCountIndicator(b.mode,a)),b.write(e)});let g=(d.getSymbolTotalCodewords(a)-k.getTotalCodewordsCount(a,b))*8;for(e.getLengthInBits()+4<=g&&e.put(0,4);e.getLengthInBits()%8!=0;)e.putBit(0);let h=(g-e.getLengthInBits())/8;for(let a=0;a<h;a++)e.put(a%2?17:236,8);return function(a,b,c){let e,f,g=d.getSymbolTotalCodewords(b),h=g-k.getTotalCodewordsCount(b,c),i=k.getBlocksCount(b,c),j=g%i,m=i-j,n=Math.floor(g/i),o=Math.floor(h/i),p=o+1,q=n-o,r=new l(q),s=0,t=Array(i),u=Array(i),v=0,w=new Uint8Array(a.buffer);for(let a=0;a<i;a++){let b=a<m?o:p;t[a]=w.slice(s,s+b),u[a]=r.encode(t[a]),s+=b,v=Math.max(v,b)}let x=new Uint8Array(g),y=0;for(e=0;e<v;e++)for(f=0;f<i;f++)e<t[f].length&&(x[y++]=t[f][e]);for(e=0;e<q;e++)for(f=0;f<i;f++)x[y++]=u[f][e];return x}(e,a,b)}(b,c,n),t=new g(d.getSymbolSize(b));!function(a,b){let c=a.size,d=i.getPositions(b);for(let b=0;b<d.length;b++){let e=d[b][0],f=d[b][1];for(let b=-1;b<=7;b++)if(!(e+b<=-1)&&!(c<=e+b))for(let d=-1;d<=7;d++)f+d<=-1||c<=f+d||(b>=0&&b<=6&&(0===d||6===d)||d>=0&&d<=6&&(0===b||6===b)||b>=2&&b<=4&&d>=2&&d<=4?a.set(e+b,f+d,!0,!0):a.set(e+b,f+d,!1,!0))}}(t,b);let u=t.size;for(let a=8;a<u-8;a++){let b=a%2==0;t.set(a,6,b,!0),t.set(6,a,b,!0)}return!function(a,b){let c=h.getPositions(b);for(let b=0;b<c.length;b++){let d=c[b][0],e=c[b][1];for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)-2===b||2===b||-2===c||2===c||0===b&&0===c?a.set(d+b,e+c,!0,!0):a.set(d+b,e+c,!1,!0)}}(t,b),q(t,c,0),b>=7&&function(a,b){let c,d,e,f=a.size,g=m.getEncodedBits(b);for(let b=0;b<18;b++)c=Math.floor(b/3),d=b%3+f-8-3,e=(g>>b&1)==1,a.set(c,d,e,!0),a.set(d,c,e,!0)}(t,b),!function(a,b){let c=a.size,d=-1,e=c-1,f=7,g=0;for(let h=c-1;h>0;h-=2)for(6===h&&h--;;){for(let c=0;c<2;c++)if(!a.isReserved(e,h-c)){let d=!1;g<b.length&&(d=(b[g]>>>f&1)==1),a.set(e,h-c,d),-1==--f&&(g++,f=7)}if((e+=d)<0||c<=e){e-=d,d=-d;break}}}(t,s),isNaN(e)&&(e=j.getBestMask(t,q.bind(null,t,c))),j.applyMask(e,t),q(t,c,e),{modules:t,version:b,errorCorrectionLevel:c,maskPattern:e,segments:n}}(a,c,r,n)}},62351,(a,b,c)=>{let d=a.r(27476);function e(a){this.genPoly=void 0,this.degree=a,this.degree&&this.initialize(this.degree)}e.prototype.initialize=function(a){this.degree=a,this.genPoly=d.generateECPolynomial(this.degree)},e.prototype.encode=function(a){if(!this.genPoly)throw Error("Encoder not initialized");let b=new Uint8Array(a.length+this.degree);b.set(a);let c=d.mod(b,this.genPoly),e=this.degree-c.length;if(e>0){let a=new Uint8Array(this.degree);return a.set(c,e),a}return c},b.exports=e},20596,(a,b,c)=>{let d="[0-9]+",e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",f="(?:(?![A-Z0-9 $%*+\\-./:]|"+(e=e.replace(/u/g,"\\u"))+")(?:.|[\r\n]))+";c.KANJI=RegExp(e,"g"),c.BYTE_KANJI=RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),c.BYTE=RegExp(f,"g"),c.NUMERIC=RegExp(d,"g"),c.ALPHANUMERIC=RegExp("[A-Z $%*+\\-./:]+","g");let g=RegExp("^"+e+"$"),h=RegExp("^"+d+"$"),i=RegExp("^[A-Z0-9 $%*+\\-./:]+$");c.testKanji=function(a){return g.test(a)},c.testNumeric=function(a){return h.test(a)},c.testAlphanumeric=function(a){return i.test(a)}},93490,(a,b,c)=>{let d=a.r(98670),e=a.r(98080),f=a.r(49768),g=a.r(83144),h=a.r(70241),i=a.r(20596),j=a.r(84086),k=a.r(45759);function l(a){return unescape(encodeURIComponent(a)).length}function m(a,b,c){let d,e=[];for(;null!==(d=a.exec(c));)e.push({data:d[0],index:d.index,mode:b,length:d[0].length});return e}function n(a){let b,c,e=m(i.NUMERIC,d.NUMERIC,a),f=m(i.ALPHANUMERIC,d.ALPHANUMERIC,a);return j.isKanjiModeEnabled()?(b=m(i.BYTE,d.BYTE,a),c=m(i.KANJI,d.KANJI,a)):(b=m(i.BYTE_KANJI,d.BYTE,a),c=[]),e.concat(f,b,c).sort(function(a,b){return a.index-b.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function o(a,b){switch(b){case d.NUMERIC:return e.getBitsLength(a);case d.ALPHANUMERIC:return f.getBitsLength(a);case d.KANJI:return h.getBitsLength(a);case d.BYTE:return g.getBitsLength(a)}}function p(a,b){let c,i=d.getBestModeForData(a);if((c=d.from(b,i))!==d.BYTE&&c.bit<i.bit)throw Error('"'+a+'" cannot be encoded with mode '+d.toString(c)+".\n Suggested mode is: "+d.toString(i));switch(c===d.KANJI&&!j.isKanjiModeEnabled()&&(c=d.BYTE),c){case d.NUMERIC:return new e(a);case d.ALPHANUMERIC:return new f(a);case d.KANJI:return new h(a);case d.BYTE:return new g(a)}}c.fromArray=function(a){return a.reduce(function(a,b){return"string"==typeof b?a.push(p(b,null)):b.data&&a.push(p(b.data,b.mode)),a},[])},c.fromString=function(a,b){let e=function(a,b){let c={},e={start:{}},f=["start"];for(let g=0;g<a.length;g++){let h=a[g],i=[];for(let a=0;a<h.length;a++){let j=h[a],k=""+g+a;i.push(k),c[k]={node:j,lastCount:0},e[k]={};for(let a=0;a<f.length;a++){let g=f[a];c[g]&&c[g].node.mode===j.mode?(e[g][k]=o(c[g].lastCount+j.length,j.mode)-o(c[g].lastCount,j.mode),c[g].lastCount+=j.length):(c[g]&&(c[g].lastCount=j.length),e[g][k]=o(j.length,j.mode)+4+d.getCharCountIndicator(j.mode,b))}}f=i}for(let a=0;a<f.length;a++)e[f[a]].end=0;return{map:e,table:c}}(function(a){let b=[];for(let c=0;c<a.length;c++){let e=a[c];switch(e.mode){case d.NUMERIC:b.push([e,{data:e.data,mode:d.ALPHANUMERIC,length:e.length},{data:e.data,mode:d.BYTE,length:e.length}]);break;case d.ALPHANUMERIC:b.push([e,{data:e.data,mode:d.BYTE,length:e.length}]);break;case d.KANJI:b.push([e,{data:e.data,mode:d.BYTE,length:l(e.data)}]);break;case d.BYTE:b.push([{data:e.data,mode:d.BYTE,length:l(e.data)}])}}return b}(n(a,j.isKanjiModeEnabled())),b),f=k.find_path(e.map,"start","end"),g=[];for(let a=1;a<f.length-1;a++)g.push(e.table[f[a]].node);return c.fromArray(g.reduce(function(a,b){let c=a.length-1>=0?a[a.length-1]:null;return c&&c.mode===b.mode?a[a.length-1].data+=b.data:a.push(b),a},[]))},c.rawSplit=function(a){return c.fromArray(n(a,j.isKanjiModeEnabled()))}},84086,(a,b,c)=>{let d,e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];c.getSymbolSize=function(a){if(!a)throw Error('"version" cannot be null or undefined');if(a<1||a>40)throw Error('"version" should be in range from 1 to 40');return 4*a+17},c.getSymbolTotalCodewords=function(a){return e[a]},c.getBCHDigit=function(a){let b=0;for(;0!==a;)b++,a>>>=1;return b},c.setToSJISFunction=function(a){if("function"!=typeof a)throw Error('"toSJISFunc" is not a valid function.');d=a},c.isKanjiModeEnabled=function(){return void 0!==d},c.toSJIS=function(a){return d(a)}},76198,(a,b,c)=>{c.isValid=function(a){return!isNaN(a)&&a>=1&&a<=40}},608,(a,b,c)=>{let d=a.r(84086),e=a.r(81774),f=a.r(69993),g=a.r(98670),h=a.r(76198),i=d.getBCHDigit(7973);function j(a,b){return g.getCharCountIndicator(a,b)+4}c.from=function(a,b){return h.isValid(a)?parseInt(a,10):b},c.getCapacity=function(a,b,c){if(!h.isValid(a))throw Error("Invalid QR Code version");void 0===c&&(c=g.BYTE);let f=(d.getSymbolTotalCodewords(a)-e.getTotalCodewordsCount(a,b))*8;if(c===g.MIXED)return f;let i=f-j(c,a);switch(c){case g.NUMERIC:return Math.floor(i/10*3);case g.ALPHANUMERIC:return Math.floor(i/11*2);case g.KANJI:return Math.floor(i/13);case g.BYTE:default:return Math.floor(i/8)}},c.getBestVersionForData=function(a,b){let d,e=f.from(b,f.M);if(Array.isArray(a)){if(a.length>1){for(let b=1;b<=40;b++)if(function(a,b){let c=0;return a.forEach(function(a){let d=j(a.mode,b);c+=d+a.getBitsLength()}),c}(a,b)<=c.getCapacity(b,e,g.MIXED))return b;return}if(0===a.length)return 1;d=a[0]}else d=a;return function(a,b,d){for(let e=1;e<=40;e++)if(b<=c.getCapacity(e,d,a))return e}(d.mode,d.getLength(),e)},c.getEncodedBits=function(a){if(!h.isValid(a)||a<7)throw Error("Invalid QR Code version");let b=a<<12;for(;d.getBCHDigit(b)-i>=0;)b^=7973<<d.getBCHDigit(b)-i;return a<<12|b}},98325,(a,b,c)=>{let d=a.r(98352);c.render=function(a,b,c){var e;let f=c,g=b;void 0!==f||b&&b.getContext||(f=b,b=void 0),b||(g=function(){try{return document.createElement("canvas")}catch(a){throw Error("You need to specify a canvas element")}}()),f=d.getOptions(f);let h=d.getImageWidth(a.modules.size,f),i=g.getContext("2d"),j=i.createImageData(h,h);return d.qrToImageData(j.data,a,f),e=g,i.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=h,e.width=h,e.style.height=h+"px",e.style.width=h+"px",i.putImageData(j,0,0),g},c.renderToDataURL=function(a,b,d){let e=d;void 0!==e||b&&b.getContext||(e=b,b=void 0),e||(e={});let f=c.render(a,b,e),g=e.type||"image/png",h=e.rendererOpts||{};return f.toDataURL(g,h.quality)}},98639,(a,b,c)=>{let d=a.r(98352);function e(a,b){let c=a.a/255,d=b+'="'+a.hex+'"';return c<1?d+" "+b+'-opacity="'+c.toFixed(2).slice(1)+'"':d}function f(a,b,c){let d=a+b;return void 0!==c&&(d+=" "+c),d}c.render=function(a,b,c){let g=d.getOptions(b),h=a.modules.size,i=a.modules.data,j=h+2*g.margin,k=g.color.light.a?"<path "+e(g.color.light,"fill")+' d="M0 0h'+j+"v"+j+'H0z"/>':"",l="<path "+e(g.color.dark,"stroke")+' d="'+function(a,b,c){let d="",e=0,g=!1,h=0;for(let i=0;i<a.length;i++){let j=Math.floor(i%b),k=Math.floor(i/b);j||g||(g=!0),a[i]?(h++,i>0&&j>0&&a[i-1]||(d+=g?f("M",j+c,.5+k+c):f("m",e,0),e=0,g=!1),j+1<b&&a[i+1]||(d+=f("h",h),h=0)):e++}return d}(i,h,g.margin)+'"/>',m='<svg xmlns="http://www.w3.org/2000/svg" '+(g.width?'width="'+g.width+'" height="'+g.width+'" ':"")+('viewBox="0 0 '+j+" ")+j+'" shape-rendering="crispEdges">'+k+l+"</svg>\n";return"function"==typeof c&&c(null,m),m}},98352,(a,b,c)=>{function d(a){if("number"==typeof a&&(a=a.toString()),"string"!=typeof a)throw Error("Color should be defined as hex string");let b=a.slice().replace("#","").split("");if(b.length<3||5===b.length||b.length>8)throw Error("Invalid hex color: "+a);(3===b.length||4===b.length)&&(b=Array.prototype.concat.apply([],b.map(function(a){return[a,a]}))),6===b.length&&b.push("F","F");let c=parseInt(b.join(""),16);return{r:c>>24&255,g:c>>16&255,b:c>>8&255,a:255&c,hex:"#"+b.slice(0,6).join("")}}c.getOptions=function(a){a||(a={}),a.color||(a.color={});let b=void 0===a.margin||null===a.margin||a.margin<0?4:a.margin,c=a.width&&a.width>=21?a.width:void 0,e=a.scale||4;return{width:c,scale:c?4:e,margin:b,color:{dark:d(a.color.dark||"#000000ff"),light:d(a.color.light||"#ffffffff")},type:a.type,rendererOpts:a.rendererOpts||{}}},c.getScale=function(a,b){return b.width&&b.width>=a+2*b.margin?b.width/(a+2*b.margin):b.scale},c.getImageWidth=function(a,b){let d=c.getScale(a,b);return Math.floor((a+2*b.margin)*d)},c.qrToImageData=function(a,b,d){let e=b.modules.size,f=b.modules.data,g=c.getScale(e,d),h=Math.floor((e+2*d.margin)*g),i=d.margin*g,j=[d.color.light,d.color.dark];for(let b=0;b<h;b++)for(let c=0;c<h;c++){let k=(b*h+c)*4,l=d.color.light;b>=i&&c>=i&&b<h-i&&c<h-i&&(l=j[+!!f[Math.floor((b-i)/g)*e+Math.floor((c-i)/g)]]),a[k++]=l.r,a[k++]=l.g,a[k++]=l.b,a[k]=l.a}}}]);