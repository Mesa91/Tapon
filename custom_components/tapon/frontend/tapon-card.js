function t(t,e,i,s){var a,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var n=t.length-1;n>=0;n--)(a=t[n])&&(r=(o<3?a(r):o>3?a(e,i,r):a(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=t=>t,s=e.trustedTypes,a=s?s.createPolicy("lit-html",{createHTML:t=>t}):void 0,o="$lit$",r=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+r,l=`<${n}>`,d=document,c=()=>d.createComment(""),p=t=>null===t||"object"!=typeof t&&"function"!=typeof t,h=Array.isArray,u="[ \t\n\f\r]",b=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,g=/-->/g,v=/>/g,m=RegExp(`>|${u}(?:([^\\s"'>=/]+)(${u}*=${u}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),f=/'/g,_=/"/g,$=/^(?:script|style|textarea|title)$/i,y=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),x=y(1),w=y(2),k=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),S=new WeakMap,C=d.createTreeWalker(d,129);function E(t,e){if(!h(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==a?a.createHTML(e):e}const z=(t,e)=>{const i=t.length-1,s=[];let a,n=2===e?"<svg>":3===e?"<math>":"",d=b;for(let e=0;e<i;e++){const i=t[e];let c,p,h=-1,u=0;for(;u<i.length&&(d.lastIndex=u,p=d.exec(i),null!==p);)u=d.lastIndex,d===b?"!--"===p[1]?d=g:void 0!==p[1]?d=v:void 0!==p[2]?($.test(p[2])&&(a=RegExp("</"+p[2],"g")),d=m):void 0!==p[3]&&(d=m):d===m?">"===p[0]?(d=a??b,h=-1):void 0===p[1]?h=-2:(h=d.lastIndex-p[2].length,c=p[1],d=void 0===p[3]?m:'"'===p[3]?_:f):d===_||d===f?d=m:d===g||d===v?d=b:(d=m,a=void 0);const y=d===m&&t[e+1].startsWith("/>")?" ":"";n+=d===b?i+l:h>=0?(s.push(c),i.slice(0,h)+o+i.slice(h)+r+y):i+r+(-2===h?e:y)}return[E(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};let M=class t{constructor({strings:e,_$litType$:i},a){let l;this.parts=[];let d=0,p=0;const h=e.length-1,u=this.parts,[b,g]=z(e,i);if(this.el=t.createElement(b,a),C.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(l=C.nextNode())&&u.length<h;){if(1===l.nodeType){if(l.hasAttributes())for(const t of l.getAttributeNames())if(t.endsWith(o)){const e=g[p++],i=l.getAttribute(t).split(r),s=/([.?@])?(.*)/.exec(e);u.push({type:1,index:d,name:s[2],strings:i,ctor:"."===s[1]?N:"?"===s[1]?D:"@"===s[1]?U:I}),l.removeAttribute(t)}else t.startsWith(r)&&(u.push({type:6,index:d}),l.removeAttribute(t));if($.test(l.tagName)){const t=l.textContent.split(r),e=t.length-1;if(e>0){l.textContent=s?s.emptyScript:"";for(let i=0;i<e;i++)l.append(t[i],c()),C.nextNode(),u.push({type:2,index:++d});l.append(t[e],c())}}}else if(8===l.nodeType)if(l.data===n)u.push({type:2,index:d});else{let t=-1;for(;-1!==(t=l.data.indexOf(r,t+1));)u.push({type:7,index:d}),t+=r.length-1}d++}}static createElement(t,e){const i=d.createElement("template");return i.innerHTML=t,i}};function P(t,e,i=t,s){if(e===k)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const o=p(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=P(t,a._$AS(t,e.values),a,s)),e}class R{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??d).importNode(e,!0);C.currentNode=s;let a=C.nextNode(),o=0,r=0,n=i[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new T(a,a.nextSibling,this,t):1===n.type?e=new n.ctor(a,n.name,n.strings,this,t):6===n.type&&(e=new j(a,this,t)),this._$AV.push(e),n=i[++r]}o!==n?.index&&(a=C.nextNode(),o++)}return C.currentNode=d,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class T{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=P(this,t,e),p(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==k&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>h(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==A&&p(this._$AH)?this._$AA.nextSibling.data=t:this.T(d.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=M.createElement(E(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new R(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=S.get(t.strings);return void 0===e&&S.set(t.strings,e=new M(t)),e}k(t){h(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new T(this.O(c()),this.O(c()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=i(t).nextSibling;i(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class I{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=A}_$AI(t,e=this,i,s){const a=this.strings;let o=!1;if(void 0===a)t=P(this,t,e,0),o=!p(t)||t!==this._$AH&&t!==k,o&&(this._$AH=t);else{const s=t;let r,n;for(t=a[0],r=0;r<a.length-1;r++)n=P(this,s[i+r],e,r),n===k&&(n=this._$AH[r]),o||=!p(n)||n!==this._$AH[r],n===A?t=A:t!==A&&(t+=(n??"")+a[r+1]),this._$AH[r]=n}o&&!s&&this.j(t)}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class N extends I{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===A?void 0:t}}class D extends I{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A)}}class U extends I{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=P(this,t,e,0)??A)===k)return;const i=this._$AH,s=t===A&&i!==A||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==A&&(i===A||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class j{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){P(this,t)}}const O=e.litHtmlPolyfillSupport;O?.(M,T),(e.litHtmlVersions??=[]).push("3.3.3");const L={},q=2,H=t=>(...e)=>({_$litDirective$:t,values:e});let F=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const B=(t,e)=>{const i=t._$AN;if(void 0===i)return!1;for(const t of i)t._$AO?.(e,!1),B(t,e);return!0},G=t=>{let e,i;do{if(void 0===(e=t._$AM))break;i=e._$AN,i.delete(t),t=e}while(0===i?.size)},V=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(void 0===i)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Q(e)}};function W(t){void 0!==this._$AN?(G(this),this._$AM=t,V(this)):this._$AM=t}function Y(t,e=!1,i=0){const s=this._$AH,a=this._$AN;if(void 0!==a&&0!==a.size)if(e)if(Array.isArray(s))for(let t=i;t<s.length;t++)B(s[t],!1),G(s[t]);else null!=s&&(B(s,!1),G(s));else B(this,t)}const Q=t=>{t.type==q&&(t._$AP??=Y,t._$AQ??=W)};let X=class extends F{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),V(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(B(this,t),G(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};const K=new WeakMap,J=H(class extends X{render(t){return A}update(t,[e]){const i=e!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),A}rt(t){if(void 0!==this.G)if(this.isConnected||(t=void 0),"function"==typeof this.G){const e=this.ht??globalThis;let i=K.get(e);void 0===i&&(i=new WeakMap,K.set(e,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,t),void 0!==t&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return"function"==typeof this.G?K.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});function Z(t,e=0){if(t.isConnected)try{t.matches(":popover-open")||t.showPopover()}catch{}else e<5&&requestAnimationFrame(()=>Z(t,e+1))}const tt=J(t=>{const e=t;e?.showPopover&&queueMicrotask(()=>Z(e))}),et=globalThis,it=et.ShadowRoot&&(void 0===et.ShadyCSS||et.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,st=Symbol(),at=new WeakMap;let ot=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==st)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(it&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=at.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&at.set(e,t))}return t}toString(){return this.cssText}};const rt=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new ot(i,t,st)},nt=it?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new ot("string"==typeof t?t:t+"",void 0,st))(e)})(t):t,{is:lt,defineProperty:dt,getOwnPropertyDescriptor:ct,getOwnPropertyNames:pt,getOwnPropertySymbols:ht,getPrototypeOf:ut}=Object,bt=globalThis,gt=bt.trustedTypes,vt=gt?gt.emptyScript:"",mt=bt.reactiveElementPolyfillSupport,ft=(t,e)=>t,_t={toAttribute(t,e){switch(e){case Boolean:t=t?vt:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},$t=(t,e)=>!lt(t,e),yt={attribute:!0,type:String,converter:_t,reflect:!1,useDefault:!1,hasChanged:$t};Symbol.metadata??=Symbol("metadata"),bt.litPropertyMetadata??=new WeakMap;class xt extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&dt(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=ct(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);a?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??yt}static _$Ei(){if(this.hasOwnProperty(ft("elementProperties")))return;const t=ut(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ft("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ft("properties"))){const t=this.properties,e=[...pt(t),...ht(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(nt(t))}else void 0!==t&&e.push(nt(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(it)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=et.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:_t).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_t;this._$Em=s;const o=a.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const o=this.constructor;if(!1===s&&(a=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??$t)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}}xt.elementStyles=[],xt.shadowRootOptions={mode:"open"},xt[ft("elementProperties")]=new Map,xt[ft("finalized")]=new Map,mt?.({ReactiveElement:xt}),(bt.reactiveElementVersions??=[]).push("2.1.2");const wt=globalThis;let kt=class extends xt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new T(e.insertBefore(c(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};kt._$litElement$=!0,kt.finalized=!0,wt.litElementHydrateSupport?.({LitElement:kt});const At=wt.litElementPolyfillSupport;At?.({LitElement:kt}),(wt.litElementVersions??=[]).push("4.2.2");const St=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},Ct={attribute:!0,type:String,converter:_t,reflect:!1,hasChanged:$t},Et=(t=Ct,e,i)=>{const{kind:s,metadata:a}=i;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function zt(t){return(e,i)=>"object"==typeof i?Et(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function Mt(t){return zt({...t,state:!0,attribute:!1})}const Pt=H(class extends F{constructor(){super(...arguments),this.key=A}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(((t,e=L)=>{t._$AH=e})(t),this.key=e),i}});function Rt(t){return t.shelves?.length?t.shelves:Array(t.rows).fill(t.cols)}function Tt(t){return Rt(t).reduce((t,e)=>t+e,0)}const It=[{key:"name",label:"Nome del vino",kind:"text"},{key:"producer",label:"Produttore",kind:"text"},{key:"vintage",label:"Annata",kind:"year"},{key:"region",label:"Regione / denominazione",kind:"text"},{key:"country",label:"Paese",kind:"text"},{key:"grape",label:"Vitigno",kind:"text"},{key:"drink_from",label:"Da bere dal",kind:"year"},{key:"drink_until",label:"Da bere entro il",kind:"year"},{key:"drink_peak",label:"Al suo meglio nel",kind:"year"},{key:"alcohol",label:"Gradazione",kind:"text"},{key:"serve_temp",label:"Temperatura di servizio",kind:"text"},{key:"decant",label:"Decantazione",kind:"text"},{key:"glass",label:"Bicchiere",kind:"text"},{key:"price",label:"Prezzo (€)",kind:"number"},{key:"food_pairings",label:"Abbinamenti",kind:"area"},{key:"description",label:"Descrizione",kind:"area"},{key:"notes",label:"Note personali",kind:"area"}];function Nt(t){return`${t.name||"Vino"}${t.vintage?` ${t.vintage}`:""}`}function Dt(t,e){const i=e.find(e=>e.id===t.rack_id);return i&&null!=t.row&&null!=t.col?`${i.name} · mensola ${t.row+1}, posto ${t.col+1}`:"Da sistemare"}function Ut(t){return t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}const jt="#ffe2b0",Ot=["#4fc3f7","#81c784","#e0525f","#ffb74d","#ba68c8","#f48fb1","#4db6ac","#fff176"];function Lt(t){const e=[];return t.serve_temp&&e.push(`🌡 ${t.serve_temp}`),t.decant&&e.push(/^(no|non serve|nessuna)\b/i.test(t.decant.trim())?"⏳ senza decanter":`⏳ decantare ${t.decant}`),t.glass&&e.push(`🍷 ${t.glass}`),e}function qt(t){const e=t.opened_days??0;return 0===e?"Aperta oggi":1===e?"Aperta da ieri":`Aperta da ${e} giorni`}const Ht=rt`
  :host {
    --tb-accent: #9b2c3f;
    --tb-accent-2: #6b1424;
    --tb-gold: #d8b46a;
    --tb-ink: #f2ebe3;
    --tb-ink-2: #a89d93;
    --tb-line: rgba(255, 255, 255, 0.08);
    --tb-panel: linear-gradient(180deg, #211c1d 0%, #151213 100%);
    --tb-field: rgba(255, 255, 255, 0.045);
    --tb-serif: "Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  .btn {
    border: 1px solid var(--tb-line);
    background: rgba(255, 255, 255, 0.04);
    color: var(--tb-ink, var(--primary-text-color));
    border-radius: 999px;
    padding: 8px 16px;
    font: inherit;
    font-size: 0.9em;
    letter-spacing: 0.01em;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, border-color 0.15s, transform 0.1s;
  }
  .btn:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.16);
  }
  .btn:active {
    transform: scale(0.98);
  }
  .btn:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .btn.primary {
    background: linear-gradient(180deg, var(--tb-accent), var(--tb-accent-2));
    border-color: rgba(255, 255, 255, 0.12);
    color: #fff;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 6px 16px rgba(155, 44, 63, 0.35);
  }
  .btn.primary:hover {
    filter: brightness(1.1);
  }
  .btn.danger {
    color: #ff8a80;
  }
  .btn.small {
    padding: 5px 12px;
    font-size: 0.82em;
  }
  .btn.icon {
    width: 36px;
    height: 36px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    border: 1px solid var(--tb-line);
    background: rgba(255, 255, 255, 0.03);
    color: var(--tb-ink, var(--primary-text-color));
    border-radius: 999px;
    padding: 6px 13px;
    font: inherit;
    font-size: 0.85em;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }
  .chip:hover {
    border-color: rgba(255, 255, 255, 0.2);
  }
  .chip.active {
    background: rgba(155, 44, 63, 0.28);
    border-color: rgba(216, 120, 136, 0.55);
    color: #fff;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    display: inline-block;
    flex: none;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
  }

  /* dialogs */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(6, 4, 5, 0.62);
    backdrop-filter: blur(10px) saturate(120%);
    -webkit-backdrop-filter: blur(10px) saturate(120%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    padding: 14px;
    animation: tb-fade 0.18s ease-out;
  }
  /* shown in the top layer (see top-layer.ts): drop the popover defaults */
  .overlay[popover] {
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    color: inherit;
    overflow: hidden;
  }
  .overlay[popover]::backdrop {
    background: transparent;
  }
  .dialog {
    background: var(--tb-panel);
    color: var(--tb-ink);
    border: 1px solid var(--tb-line);
    border-radius: 24px;
    width: min(580px, 100%);
    max-height: 92vh;
    overflow: auto;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05);
    animation: tb-rise 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
    scrollbar-width: thin;
  }
  @keyframes tb-fade {
    from { opacity: 0; }
  }
  @keyframes tb-rise {
    from { opacity: 0; transform: translateY(14px) scale(0.98); }
  }
  .dialog-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 22px 24px 8px;
    gap: 12px;
  }
  .eyebrow {
    font-size: 0.7em;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--tb-gold);
    margin-bottom: 4px;
  }
  .dialog-title {
    font-family: var(--tb-serif);
    font-size: 1.55em;
    font-weight: 600;
    line-height: 1.15;
  }
  .dialog-body {
    padding: 10px 24px 16px;
  }
  .dialog-foot {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    flex-wrap: wrap;
    padding: 14px 24px 22px;
    border-top: 1px solid var(--tb-line);
  }
  .close {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--tb-line);
    color: var(--tb-ink-2);
    width: 34px;
    height: 34px;
    border-radius: 50%;
    font-size: 1em;
    cursor: pointer;
    flex: none;
  }
  .close:hover {
    color: var(--tb-ink);
    background: rgba(255, 255, 255, 0.1);
  }
  .form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px 14px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.74em;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--tb-ink-2);
  }
  .field.wide {
    grid-column: 1 / -1;
  }
  .form > *,
  .field {
    min-width: 0;
  }
  .field input,
  .field textarea {
    width: 100%;
    min-width: 0;
  }
  .field input,
  .field textarea,
  .field select {
    font: inherit;
    font-size: 1.32em;
    letter-spacing: normal;
    text-transform: none;
    color: var(--tb-ink);
    background: var(--tb-field);
    border: 1px solid var(--tb-line);
    border-radius: 12px;
    padding: 10px 12px;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .field input:focus,
  .field textarea:focus {
    border-color: rgba(216, 120, 136, 0.6);
    box-shadow: 0 0 0 3px rgba(155, 44, 63, 0.25);
  }
  .types {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    text-transform: none;
    letter-spacing: normal;
  }
  .field .types {
    font-size: 1.3em;
  }
  .note {
    font-size: 0.85em;
    color: var(--tb-ink-2);
  }
  .section {
    font-size: 0.72em;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--tb-gold);
    margin: 22px 0 10px;
  }
  .stepper {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--tb-line);
    border-radius: 999px;
    background: var(--tb-field);
    overflow: hidden;
  }
  .stepper button {
    width: 34px;
    height: 32px;
    border: none;
    background: none;
    color: var(--tb-ink);
    font-size: 1.1em;
    cursor: pointer;
  }
  .stepper button:hover {
    background: rgba(255, 255, 255, 0.08);
  }
  .stepper span {
    min-width: 30px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  @media (max-width: 480px) {
    .form {
      grid-template-columns: 1fr;
    }
    .dialog-head,
    .dialog-body,
    .dialog-foot {
      padding-left: 16px;
      padding-right: 16px;
    }
  }
  .stars {
    display: inline-flex;
    gap: 1px;
    line-height: 1;
    vertical-align: -1px;
  }
  .star {
    color: rgba(255, 255, 255, 0.18);
    font-size: 0.95em;
    background: none;
    border: none;
    padding: 0;
    font-family: inherit;
  }
  .star.on {
    color: #e3b341;
  }
  .star.half {
    background: linear-gradient(90deg, #e3b341 50%, rgba(255, 255, 255, 0.18) 50%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .stars.big .star {
    font-size: 2.1em;
    padding: 0 3px;
  }
  .stars.edit .star {
    cursor: pointer;
    transition: transform 0.12s ease;
  }
  .stars.edit .star:hover {
    transform: scale(1.15);
  }
`,Ft={red:{shape:"bordeaux",glass:"tb-glass-red",clear:!1,foil:"tb-foil-wine"},white:{shape:"burgundy",glass:"tb-wine-white",clear:!0,foil:"tb-foil-silver"},rose:{shape:"bordeaux",glass:"tb-wine-rose",clear:!0,foil:"tb-foil-rose"},sparkling:{shape:"champagne",glass:"tb-glass-green",clear:!1,foil:"tb-foil-gold"},dessert:{shape:"bordeaux",glass:"tb-glass-amber",clear:!1,foil:"tb-foil-gold"}},Bt={bordeaux:{body:"M9.7 1h4.6v16.5c0 3.4 6.7 4.8 6.7 11.5v31.2c0 1.5-1.2 2.8-2.8 2.8H5.8C4.2 63 3 61.7 3 60.2V29c0-6.7 6.7-8.1 6.7-11.5z",foil:"M9.5 1.4c0-.8.5-1.4 1.3-1.4h2.4c.8 0 1.3.6 1.3 1.4V13H9.5z",label:[4.4,35,15.2,16.5],neckY:15,fillY:22},burgundy:{body:"M9.8 1h4.4v13c0 5 7 9 7 18v28.2c0 1.5-1.2 2.8-2.8 2.8H5.6c-1.6 0-2.8-1.3-2.8-2.8V32c0-9 7-13 7-18z",foil:"M9.6 1.4c0-.8.5-1.4 1.3-1.4h2.2c.8 0 1.3.6 1.3 1.4V12H9.6z",label:[4.2,36,15.6,16],neckY:13.5,fillY:19},champagne:{body:"M9.4 1h5.2v11c0 6 7.6 9.5 7.6 19v29.4c0 1.4-1.2 2.6-2.6 2.6H4.4C3 63 1.8 61.8 1.8 60.4V31c0-9.5 7.6-13 7.6-19z",foil:"M9 1.6C9 .7 9.7 0 10.6 0h2.8c.9 0 1.6.7 1.6 1.6V12c0 2.4 2.6 4.4 4.3 6.6l-14.6.1C6.4 16.4 9 14.4 9 12z",label:[3.6,37,16.8,13],neckY:20,fillY:20},half:{body:"M10 20h4v9c0 2.6 5.2 3.6 5.2 8.8v22.6c0 1.4-1.1 2.6-2.5 2.6H7.3c-1.4 0-2.5-1.2-2.5-2.6V37.8c0-5.2 5.2-6.2 5.2-8.8z",foil:"M9.8 20.9c0-.5.4-.9.9-.9h2.6c.5 0 .9.4.9.9V28H9.8z",label:[6,44,12,11],neckY:30,fillY:33}};function Gt(t,e){const i=Ft[t]||Ft.red,s=Bt[i.shape],[a,o,r,n]=s.label,l=a+r/2;return w`<svg viewBox="0 0 24 64" aria-hidden="true">
    <ellipse cx="12" cy="63.2" rx="9.5" ry="1" fill="rgba(0,0,0,.55)" filter="url(#tb-soft)"/>
    ${i.clear?w`<path d=${s.body} fill="url(#tb-glass-clear)"/>
            <path d=${s.body} fill=${`url(#${i.glass})`} clip-path=${`url(#tb-fill-${i.shape})`}/>
            <rect x="0" y=${s.fillY} width="24" height=".5" fill="rgba(255,255,255,.35)" clip-path=${`url(#tb-in-${i.shape})`}/>`:w`<path d=${s.body} fill=${`url(#${i.glass})`}/>`}
    <path d=${s.body} fill="url(#tb-cylinder)"/>
    <path d=${s.body} fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".35"/>
    <ellipse cx="12" cy="61.4" rx="6.5" ry="1.3" fill="rgba(0,0,0,.35)" clip-path=${`url(#tb-in-${i.shape})`}/>
    <g class="label-group">
      <rect x=${a} y=${o} width=${r} height=${n} rx=".5" fill="url(#tb-paper)"/>
      <rect x=${a} y=${o} width=${r} height=${n} rx=".5" fill="url(#tb-label-curve)"/>
      <rect x=${a+.9} y=${o+.9} width=${r-1.8} height=${n-1.8} rx=".3" fill="none" stroke="rgba(120,90,50,.55)" stroke-width=".25"/>
      <circle cx=${l} cy=${o+.3*n} r=${.12*Math.min(r,n)} fill="none" stroke="rgba(120,80,30,.8)" stroke-width=".3"/>
      <rect x=${l-.3*r} y=${o+.55*n} width=${.6*r} height=".9" rx=".45" fill="rgba(40,20,15,.75)"/>
      <rect x=${l-.22*r} y=${o+.7*n} width=${.44*r} height=".5" rx=".25" fill="rgba(40,20,15,.45)"/>
      <rect x=${l-.15*r} y=${o+.8*n} width=${.3*r} height=".5" rx=".25" fill="rgba(40,20,15,.35)"/>
    </g>
    <path d=${s.foil} fill=${`url(#${i.foil})`}/>
    <path d=${s.foil} fill="url(#tb-cylinder)" opacity=".6"/>
    <path d="M5.4 30c.6-3.8 2.6-5.6 3.6-6.8V59.5H5.4z" fill="url(#tb-spec)" clip-path=${`url(#tb-in-${i.shape})`} opacity=".9"/>
    <rect x="17.6" y="31" width=".9" height="27" rx=".45" fill="rgba(255,255,255,.18)" clip-path=${`url(#tb-in-${i.shape})`}/>
    ${e?function(t,e){const i="past"===e?"url(#tb-tag-past)":"url(#tb-tag-soon)";return w`<g class="tag">
    <path d=${`M12 ${t}c3 .2 4.6 1 5.4 2.6`} fill="none" stroke="rgba(240,230,210,.85)" stroke-width=".35"/>
    <g transform=${`translate(16.4 ${t+2}) rotate(14)`}>
      <rect x="0" y="0" width="6.4" height="8.6" rx="1.1" fill=${i} stroke="rgba(0,0,0,.35)" stroke-width=".25"/>
      <circle cx="3.2" cy="1.4" r=".55" fill="rgba(0,0,0,.45)"/>
      ${"past"===e?w`<path d="M3.2 3.3v2.6M3.2 7v.1" stroke="#fff" stroke-width=".8" stroke-linecap="round"/>`:w`<circle cx="3.2" cy="5.4" r="1.9" fill="none" stroke="#3b2200" stroke-width=".45"/>
              <path d="M3.2 4.3v1.2l.8.6" fill="none" stroke="#3b2200" stroke-width=".45" stroke-linecap="round"/>`}
    </g>
  </g>`}(s.neckY,e):A}
  </svg>`}const Vt=w`<svg viewBox="0 0 24 64" aria-hidden="true">
  <path d=${Bt.bordeaux.body} fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.16)" stroke-width=".45" stroke-dasharray="1.4 1.2"/>
</svg>`,Wt=(t,e)=>w`<linearGradient id=${t} x1="0" x2="1" y1="0" y2="0">
  ${e.map(([t,e])=>w`<stop offset=${t} stop-color=${e}/>`)}
</linearGradient>`,Yt=w`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="tb-soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation=".6"/></filter>
  ${["bordeaux","burgundy","champagne","half"].map(t=>{const e=Bt[t];return w`
    <clipPath id=${`tb-in-${t}`}><path d=${e.body}/></clipPath>
    <clipPath id=${`tb-fill-${t}`}><rect x="0" y=${e.fillY} width="24" height="64"/></clipPath>`})}

  <!-- glass and wine -->
  ${Wt("tb-glass-red",[[0,"#060404"],[.18,"#1c0a0d"],[.42,"#3b0f18"],[.6,"#2a0a11"],[1,"#050303"]])}
  ${Wt("tb-glass-green",[[0,"#030603"],[.2,"#0e2412"],[.42,"#1d4223"],[.62,"#12301a"],[1,"#020402"]])}
  ${Wt("tb-glass-amber",[[0,"#160902"],[.2,"#5a2c08"],[.42,"#9c5714"],[.62,"#6e3a0c"],[1,"#120701"]])}
  ${Wt("tb-wine-white",[[0,"#5a4a12"],[.2,"#b9a043"],[.42,"#ecd98e"],[.62,"#cdb158"],[1,"#4d3e0e"]])}
  ${Wt("tb-wine-rose",[[0,"#b87a6d"],[.2,"#d9917c"],[.42,"#f0b3a0"],[.62,"#e39a83"],[1,"#c48a7c"]])}
  ${Wt("tb-glass-clear",[[0,"rgba(190,215,200,.30)"],[.3,"rgba(230,245,235,.10)"],[.7,"rgba(230,245,235,.08)"],[1,"rgba(160,190,175,.35)"]])}

  <!-- light on a cylinder -->
  <linearGradient id="tb-cylinder" x1="0" x2="1">
    <stop offset="0" stop-color="#000" stop-opacity=".55"/>
    <stop offset=".12" stop-color="#000" stop-opacity=".1"/>
    <stop offset=".3" stop-color="#fff" stop-opacity=".1"/>
    <stop offset=".5" stop-color="#000" stop-opacity="0"/>
    <stop offset=".85" stop-color="#000" stop-opacity=".3"/>
    <stop offset="1" stop-color="#000" stop-opacity=".65"/>
  </linearGradient>
  <linearGradient id="tb-spec" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/>
    <stop offset=".15" stop-color="#fff" stop-opacity=".55"/>
    <stop offset=".6" stop-color="#fff" stop-opacity=".25"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>

  <!-- capsules -->
  ${Wt("tb-foil-wine",[[0,"#1d0508"],[.3,"#7a1d2b"],[.45,"#c4515f"],[.6,"#6a1523"],[1,"#150305"]])}
  ${Wt("tb-foil-gold",[[0,"#5a3a08"],[.3,"#c9962e"],[.45,"#ffe7a1"],[.6,"#b88421"],[1,"#4a2f05"]])}
  ${Wt("tb-foil-silver",[[0,"#3c3c3c"],[.3,"#a9a9a9"],[.45,"#f2f2f2"],[.6,"#9a9a9a"],[1,"#2e2e2e"]])}
  ${Wt("tb-foil-rose",[[0,"#5e2d24"],[.3,"#c47e6c"],[.45,"#f6cdbd"],[.6,"#b46e5d"],[1,"#4d241c"]])}

  <!-- label paper -->
  <linearGradient id="tb-paper" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#f8f2e4"/><stop offset="1" stop-color="#e8dcc2"/>
  </linearGradient>
  <linearGradient id="tb-label-curve" x1="0" x2="1">
    <stop offset="0" stop-color="#000" stop-opacity=".4"/>
    <stop offset=".18" stop-color="#000" stop-opacity="0"/>
    <stop offset=".35" stop-color="#fff" stop-opacity=".25"/>
    <stop offset=".55" stop-color="#000" stop-opacity="0"/>
    <stop offset=".88" stop-color="#000" stop-opacity=".18"/>
    <stop offset="1" stop-color="#000" stop-opacity=".45"/>
  </linearGradient>

  <!-- hanging tags -->
  <linearGradient id="tb-tag-soon" x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e09a1a"/>
  </linearGradient>
  <linearGradient id="tb-tag-past" x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stop-color="#ff7a6e"/><stop offset="1" stop-color="#b3201f"/>
  </linearGradient>
</defs></svg>`;function Qt(t,e,i){return x`
    <div class="form">
      <label class="field wide">
        Tipo
        <div class="types">
          ${Object.entries(t.types).map(([t,s])=>x`<button type="button" class="chip ${e.type===t?"active":""}"
              @click=${()=>i("type",t)}><span class="dot" style="background:${s.color}"></span>${s.label}</button>`)}
        </div>
      </label>
      ${It.map(t=>{const s="name"===t.key||"area"===t.kind,a=e[t.key]??"",o=e=>i(t.key,e.target.value);return x`<label class="field ${s?"wide":""}">
          ${t.label}
          ${"area"===t.kind?x`<textarea rows="2" .value=${a} @input=${o}></textarea>`:x`<input
                type=${"text"===t.kind?"text":"number"}
                inputmode=${"text"===t.kind?"text":"numeric"}
                step=${"number"===t.kind?"0.01":"1"}
                .value=${String(a)}
                @input=${o}
              />`}
        </label>`})}
    </div>
  `}let Xt=class extends kt{constructor(){super(...arguments),this.rackId=null,this.row=null,this.col=null,this.mode="cellar",this.prefill=null,this.wishId=null,this._where="",this._wishNotes="",this._prefilled=!1,this._values={type:"red"},this._quantity=1,this._busy=!1,this._reading="",this._front="",this._back="",this._readPhotos="",this._web=void 0}_merge(t,e){const i={...this._values};for(const[s,a]of Object.entries(t))null!=a&&""!==a&&(e||void 0===i[s]||null===i[s]||""===String(i[s]).trim())&&(i[s]=a);this._values=i}async _photo(t,e){const i=t.target,s=i.files?.[0];if(i.value="",!s)return;const a=await Kt(s);"front"===e?this._front=a:this._back=a}_photosKey(){return`${this._front.length}:${this._front.slice(-32)}|${this._back.length}:${this._back.slice(-32)}`}async _read(){if(this._front||this._back){this._reading=(this._front&&this._back?"Leggo fronte e retro":this._front?"Leggo l'etichetta":"Leggo il retro")+" e cerco il vino sul web…";try{const t=await this.card.ws({type:"tapon/ai_recognize",image:this._front||this._back,...this._front&&this._back?{back_image:this._back}:{},...this._front?{}:{back_only:!0}});this._merge(t.wine,!0),this._web=t.searched?t.sources||[]:null,this._readPhotos=this._photosKey(),this.card.toast(this._front&&this._back?"Fronte e retro letti: controlla i dati":"Etichetta letta: controlla i dati")}catch{}finally{this._reading=""}}}_slot(t){const e="front"===t?this._front:this._back,i="front"===t?"Fronte":"Retro",s=!!this._reading,a=e=>this._photo(e,t);return x`<div class="slot-wrap">
      <label class="slot ${e?"has":""} ${s?"off":""}"
          title=${`Scatta la foto del ${i.toLowerCase()}`}>
        ${e?x`<img src=${e} alt=${i} />`:x`<span class="plus">📷</span>`}
        <span class="slot-label">${i}</span>
        <input type="file" accept="image/*" capture="environment" ?disabled=${s} @change=${a} />
      </label>
      <label class="gallery ${s?"off":""}" title="Scegli una foto già fatta">
        🖼 Galleria
        <input type="file" accept="image/*" ?disabled=${s} @change=${a} />
      </label>
    </div>`}async _fill(){if(String(this._values.name||"").trim()){this._reading="Cerco il vino sul web e completo i dati…";try{const t=await this.card.ws({type:"tapon/ai_fill",wine:this._values});this._merge(t.wine,!1),this._web=t.searched?t.sources||[]:null,this.card.toast("Dati completati")}catch{}finally{this._reading=""}}else this.card.toast("Scrivi almeno il nome del vino")}_renderAI(){if(!this.data.ai)return x`<div class="ai"><div>
        <div class="ai-title">✨ Compilazione automatica</div>
        <div class="note">Aggiungi una chiave Gemini (gratuita) in Impostazioni → Dispositivi e servizi → Tapon → Configura per leggere le etichette con una foto.</div>
      </div></div>`;const t=!(!this._front&&!this._back),e=t&&this._readPhotos===this._photosKey();return x`<div class="ai">
      <div class="slots">${this._slot("front")}${this._slot("back")}</div>
      <div class="ai-side">
        <button class="btn primary small" ?disabled=${!t||!!this._reading||e} @click=${this._read}>
          ✨ Compilazione automatica
        </button>
        <div class="note">${this._reading||(t?e?"Fatto: controlla i dati qui sotto.":"Una sola richiesta a Gemini, anche con fronte e retro.":"Aggiungi il fronte, il retro o entrambi, poi premi il pulsante.")}</div>
        ${void 0===this._web||this._reading?A:x`<div class="note web">${null===this._web?"Ricerca web non disponibile ora: finestra di beva stimata da Gemini.":this._web.length?`🔎 Finestra di beva verificata sul web: ${this._web.join(", ")}`:"🔎 Cercato sul web: nessuna fonte specifica, finestra stimata da Gemini."}</div>`}
        <button class="btn small" style="margin-top:8px" ?disabled=${!!this._reading} @click=${this._fill}>Oppure completa dal nome</button>
      </div>
      ${this._reading?x`<div class="reading"></div>`:A}
    </div>`}willUpdate(){if(!this._prefilled&&this.prefill){this._prefilled=!0;const t=new Set(["id","added_at","source","where","wish_notes","rating"]);this._values={type:"red",...Object.fromEntries(Object.entries(this.prefill).filter(([e,i])=>!t.has(e)&&null!=i))}}}_close(){this.dispatchEvent(new CustomEvent("close"))}async _save(){if(String(this._values.name||"").trim())if("wish"!==this.mode){this._busy=!0;try{const t=(await this.card.ws({type:"tapon/add_bottles",wine:this._values,quantity:this._quantity,rack_id:this.rackId,row:this.row,col:this.col,wish_id:this.wishId})).bottles,e=t.filter(t=>!t.rack_id).length;this.card.toast(e?`Aggiunte ${t.length} bottiglie, ${e} da sistemare: scaffale pieno`:t.length>1?`Aggiunte ${t.length} bottiglie`:"Bottiglia aggiunta"),this.wishId,this._close()}finally{this._busy=!1}}else{this._busy=!0;try{await this.card.ws({type:"tapon/wishlist_add",wine:this._values,where:this._where,wish_notes:this._wishNotes}),this.card.toast("Aggiunto alla lista dei desideri"),this._close()}finally{this._busy=!1}}else this.card.toast("Scrivi almeno il nome del vino")}_renderWishFields(){return x`<div class="form" style="margin-top:10px">
      <label class="field wide">
        Dove l'hai assaggiato
        <input type="text" maxlength="200" placeholder="Es. cena da Marco, Osteria del Ponte…" .value=${this._where}
          @input=${t=>this._where=t.target.value} />
      </label>
      <label class="field wide">
        Nota
        <textarea rows="2" maxlength="1000" placeholder="Es. chiedere all'enoteca sotto casa, prezzo visto 25 €…"
          .value=${this._wishNotes} @input=${t=>this._wishNotes=t.target.value}></textarea>
      </label>
    </div>`}render(){const t=this.data.racks.find(t=>t.id===this.rackId),e=t&&null!=this.row&&null!=this.col?`${t.name}, mensola ${this.row+1}, posto ${this.col+1}`:"nel primo posto libero";return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div style="display:flex;gap:16px;align-items:flex-end">
              <div style="width:34px;flex:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.55))">${Gt(this._values.type||"red")}</div>
              <div>
                <div class="eyebrow">${"wish"===this.mode?"Lista dei desideri":this.wishId?"Comprato!":"Nuovo in cantina"}</div>
                <div class="dialog-title">${String(this._values.name||"").trim()||"Aggiungi vino"}</div>
              </div>
            </div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            ${this._renderAI()}
            ${Qt(this.data,this._values,(t,e)=>this._values={...this._values,[t]:e})}
            ${"wish"===this.mode?this._renderWishFields():x`            <div class="form" style="margin-top:10px">
              <label class="field">
                Quante bottiglie
                <input type="number" min="1" max="100" .value=${String(this._quantity)}
                  @input=${t=>this._quantity=Math.max(1,Math.min(100,Number(t.target.value)||1))} />
              </label>
              <div class="field">Dove<span style="color:var(--tb-ink);text-transform:none;letter-spacing:normal;font-size:1.3em">${e}${this._quantity>1?" e i successivi":""}</span></div>
            </div>
            ${this.data.settings.auto_labels?x`<p class="note">Per ogni bottiglia verrà richiesta la stampa dell'etichetta QR.</p>`:A}`}
          </div>
          <div class="dialog-foot">
            <button class="btn" @click=${this._close}>Annulla</button>
            <button class="btn primary" ?disabled=${this._busy} @click=${this._save}>
              ${this._busy?"Salvo…":"wish"===this.mode?"♡ Aggiungi ai desideri":"Aggiungi "+(this._quantity>1?`${this._quantity} bottiglie`:"bottiglia")}
            </button>
          </div>
        </div>
      </div>
    `}};async function Kt(t,e=1280){const i=URL.createObjectURL(t);try{const t=new Image;t.src=i,await t.decode();const s=Math.min(1,e/Math.max(t.naturalWidth,t.naturalHeight)),a=document.createElement("canvas");return a.width=Math.round(t.naturalWidth*s),a.height=Math.round(t.naturalHeight*s),a.getContext("2d").drawImage(t,0,0,a.width,a.height),a.toDataURL("image/jpeg",.85)}finally{URL.revokeObjectURL(i)}}function Jt(t,e,i=!1){const s=Number(t)||0;return x`<span class="stars ${i?"big":""} ${e?"edit":""}" role=${e?"radiogroup":A}
    aria-label=${s?`${s} su 5`:"Nessun voto"}>
    ${[1,2,3,4,5].map(t=>{const i=s>=t?"on":s>=t-.5?"half":"";return e?x`<button type="button" class="star ${i}" title="${t} su 5" @click=${()=>e(s===t?null:t)}>★</button>`:x`<span class="star ${i}">★</span>`})}
  </span>`}function Zt(t){return t?t.toLocaleString("it-IT",{maximumFractionDigits:1}):""}Xt.styles=[Ht,rt`
      .ai {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 10px;
        align-items: center;
        padding: 14px;
        margin-bottom: 16px;
        border-radius: 16px;
        border: 1px solid rgba(216, 180, 106, 0.25);
        background:
          radial-gradient(120% 140% at 0% 0%, rgba(216, 180, 106, 0.12), transparent 55%),
          rgba(255, 255, 255, 0.025);
      }
      .ai-title {
        font-weight: 600;
      }
      .ai .note {
        margin-top: 2px;
      }
      .ai .note.web {
        margin-top: 6px;
        color: var(--tb-gold);
      }
      .slots {
        display: flex;
        gap: 8px;
      }
      .slot-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .gallery {
        font-size: 0.72em;
        padding: 3px 8px;
        border-radius: 999px;
        border: 1px solid rgba(216, 180, 106, 0.35);
        cursor: pointer;
        white-space: nowrap;
      }
      .gallery:hover {
        border-color: var(--tb-gold);
      }
      .gallery.off {
        opacity: 0.4;
        cursor: default;
      }
      .slot {
        position: relative;
        width: 74px;
        height: 96px;
        border-radius: 12px;
        border: 1px dashed rgba(216, 180, 106, 0.45);
        background: rgba(0, 0, 0, 0.25);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: pointer;
        overflow: hidden;
        transition: border-color 0.15s, background 0.15s;
      }
      .slot:hover {
        border-color: var(--tb-gold);
        background: rgba(216, 180, 106, 0.08);
      }
      .slot.has {
        border-style: solid;
      }
      .slot.off {
        opacity: 0.4;
        cursor: default;
      }
      .slot img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .slot .plus {
        font-size: 1.4em;
      }
      .slot-label {
        position: relative;
        font-size: 0.72em;
        text-align: center;
        line-height: 1.15;
        padding: 2px 6px;
        border-radius: 8px;
      }
      .slot.has .slot-label {
        margin-top: auto;
        margin-bottom: 6px;
        background: rgba(0, 0, 0, 0.65);
      }
      .slot-label small {
        display: block;
        color: var(--tb-ink-2);
        font-size: 0.9em;
      }
      .reading {
        grid-column: 1 / -1;
        height: 3px;
        border-radius: 2px;
        background: linear-gradient(90deg, transparent, var(--tb-gold), transparent);
        background-size: 40% 100%;
        background-repeat: no-repeat;
        animation: tb-scan 1.1s linear infinite;
      }
      @keyframes tb-scan {
        from { background-position: -40% 0; }
        to { background-position: 140% 0; }
      }
      input[type="file"] {
        display: none;
      }
    `],t([zt({attribute:!1})],Xt.prototype,"card",void 0),t([zt({attribute:!1})],Xt.prototype,"data",void 0),t([zt({attribute:!1})],Xt.prototype,"rackId",void 0),t([zt({attribute:!1})],Xt.prototype,"row",void 0),t([zt({attribute:!1})],Xt.prototype,"col",void 0),t([zt({attribute:!1})],Xt.prototype,"mode",void 0),t([zt({attribute:!1})],Xt.prototype,"prefill",void 0),t([zt({attribute:!1})],Xt.prototype,"wishId",void 0),t([Mt()],Xt.prototype,"_where",void 0),t([Mt()],Xt.prototype,"_wishNotes",void 0),t([Mt()],Xt.prototype,"_values",void 0),t([Mt()],Xt.prototype,"_quantity",void 0),t([Mt()],Xt.prototype,"_busy",void 0),t([Mt()],Xt.prototype,"_reading",void 0),t([Mt()],Xt.prototype,"_front",void 0),t([Mt()],Xt.prototype,"_back",void 0),t([Mt()],Xt.prototype,"_readPhotos",void 0),t([Mt()],Xt.prototype,"_web",void 0),Xt=t([St("tb-add-dialog")],Xt);let te=class extends kt{constructor(){super(...arguments),this._label=null,this._editing=!1,this._values={},this._sameWine=!0,this._otherReason=!1,this._busy=!1,this._rating=!1,this._stars=null,this._tasting="",this._reserving=!1,this._resFor="",this._resUntil="",this._estimatePeak=()=>this._aiComplete(["drink_peak","drink_from","drink_until"],"drink_peak",t=>`Al suo meglio nel ${t.drink_peak}`,"Gemini non ha saputo stimare il picco di questo vino"),this._estimateService=()=>this._aiComplete(["serve_temp","decant","glass"],"serve_temp",()=>"Aggiunti i consigli di servizio","Gemini non ha saputo dire come servirlo")}willUpdate(t){if(t.has("data")&&this._label&&this.data.settings.label_format!==this._label.label_format&&(this._label=null,this._loadLabel()),t.has("bottle")){const e=t.get("bottle");e?.id!==this.bottle.id&&(this._label=null,this._editing=!1,this._rating=!1,this._reserving=!1,this._loadLabel())}}async _loadLabel(){const t=this.bottle.id;try{const e=await this.card.hass.callWS({type:"tapon/get_label",bottle_id:t});this.bottle.id===t&&(this._label=e)}catch{}}_close(){this.dispatchEvent(new CustomEvent("close"))}_sameWineCount(){const t=t=>`${(t.name||"").trim().toLowerCase()}|${(t.producer||"").trim().toLowerCase()}|${t.vintage||""}`;return this.data.bottles.filter(e=>t(e)===t(this.bottle)).length}async _remove(t,e=!1){this._busy=!0;try{const i={type:"tapon/remove_bottle",bottle_id:this.bottle.id,reason:t};e&&(this._stars&&(i.rating=this._stars),this._tasting.trim()&&(i.tasting_notes=this._tasting.trim()));const s=await this.card.ws(i);if(s?.wishlisted)return this.card.toast(`${Nt(this.bottle)} era l'ultima: l'ho messa nella lista dei desideri da ricomprare ♡`),void this._close();if("deleted"===t)return this.card.toast(`${Nt(this.bottle)}: eliminata.`),void this._close();this.card.toast(e&&this._stars?`${Nt(this.bottle)}: bevuta, voto ${this._stars}/5. Salute!`:`${Nt(this.bottle)}: ${this.data.reasons[t]?.toLowerCase()||"tolta"}. La trovi nello storico.`),this._close()}finally{this._busy=!1}}async _saveReserve(t=!1){this._busy=!0;try{await this.card.ws({type:"tapon/reserve_bottle",bottle_id:this.bottle.id,reserved_for:t?"":this._resFor.trim()||"Riservata",reserved_until:t?null:this._resUntil||null}),this.card.toast(t?"Riserva tolta":"Bottiglia riservata: non verrà proposta negli abbinamenti"),this._reserving=!1}finally{this._busy=!1}}async _saveEdit(){this._busy=!0;try{const t=await this.card.ws({type:"tapon/update_bottle",bottle_id:this.bottle.id,changes:this._values,same_wine:this._sameWine});this.card.toast(t.updated>1?`Aggiornate ${t.updated} bottiglie`:"Bottiglia aggiornata"),this._editing=!1,this._label=null,this._loadLabel()}finally{this._busy=!1}}async _printOnPrinter(){const t=await this.card.ws({type:"tapon/request_label",bottle_id:this.bottle.id});this.card.toast(t.printed?"Etichetta stampata":this.data.printer?"Stampa non riuscita: guarda le notifiche di Home Assistant":"Richiesta inviata. Per stampare da solo, scegli la stampante nelle opzioni di Tapon.")}_printInBrowser(){if(!this._label)return;const t=window.open("","_blank","width=480,height=360");if(!t)return void this.card.toast("Il browser ha bloccato la finestra di stampa");const{width_mm:e,height_mm:i}=this._label;t.document.write(`<!doctype html><html><head><title>Etichetta ${this._label.code}</title>\n      <style>@page{size:${e}mm ${i}mm;margin:0}html,body{margin:0}img{width:${e}mm;height:${i}mm;display:block}</style></head>\n      <body><img src="data:image/png;base64,${this._label.png_base64}"\n      onload="setTimeout(function(){window.print();window.close();},150)"></body></html>`),t.document.close()}render(){const t=this.bottle,e=this.data.types[t.type];return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="hero">
            <div class="hero-bottle">${Gt(t.type,t.alert)}</div>
            <div class="hero-text">
              <div class="eyebrow">${e?.label||""}${t.region?` · ${t.region}`:""}</div>
              <div class="dialog-title">${t.name||"Vino"}</div>
              ${t.producer?x`<div class="producer">${t.producer}</div>`:A}
              <div class="vintage">${t.vintage||"s.a."}</div>
            </div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            ${this._rating?this._renderRate():this._editing?this._renderEdit():this._renderView(t,e)}
          </div>
          ${this._rating?this._renderRateFoot():this._editing?this._renderEditFoot():this._renderViewFoot()}
        </div>
      </div>
    `}_renderView(t,e){const i=function(t){return t.drink_from&&t.drink_until?`${t.drink_from}–${t.drink_until}`:t.drink_until?`entro il ${t.drink_until}`:t.drink_from?`dal ${t.drink_from}`:""}(t);return x`
      <div class="badges">
        ${t.opened_at?x`<span class="badge opened ${t.opened_state||""}">🍾 ${qt(t)}</span>`:A}
        ${"closing"===t.alert?x`<span class="badge warn">Da bere presto</span>`:A}
        ${"past"===t.alert?x`<span class="badge bad">Oltre la finestra</span>`:A}
        ${t.opened_at?A:x`<span class="where">📍 ${Dt(t,this.data.racks)}</span>`}
        ${this._reserving?A:x`<button class="btn small res-btn" @click=${()=>{this._resFor=t.reserved_for||"",this._resUntil=t.reserved_until||"",this._reserving=!0}}>${t.reserved_for?"🔒 Modifica riserva":"🔒 Riserva"}</button>`}
      </div>
      ${t.reserved_for&&!this._reserving?x`<div class="reserved">🔒 <b>Riservata</b>: ${t.reserved_for}${t.reserved_until?x` · ${new Date(t.reserved_until+"T12:00").toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"})}`:A}
            <div class="note">Non viene proposta negli abbinamenti${t.reserved_until?"; quel giorno ti arriva un promemoria":""}.</div></div>`:A}
      ${this._reserving?x`<div class="reserve-form">
            <div class="form">
              <label class="field">Per cosa
                <input type="text" maxlength="200" placeholder="Es. anniversario, annata di nascita…" .value=${this._resFor}
                  @input=${t=>this._resFor=t.target.value} /></label>
              <label class="field">Quando (facoltativo)
                <input type="date" .value=${this._resUntil}
                  @input=${t=>this._resUntil=t.target.value} /></label>
            </div>
            <div class="row" style="justify-content:flex-end;margin-top:10px">
              ${t.reserved_for?x`<button class="btn small" ?disabled=${this._busy} @click=${()=>this._saveReserve(!0)}>Togli riserva</button>`:A}
              <button class="btn small" @click=${()=>this._reserving=!1}>Annulla</button>
              <button class="btn small primary" ?disabled=${this._busy} @click=${()=>this._saveReserve()}>Salva</button>
            </div>
          </div>`:A}
      ${t.past_count||t.past_notes?x`<div class="past">
            <span class="past-head">Già bevuto${t.past_count?x` ${1===t.past_count?"una volta":`${t.past_count} volte`}`:A}</span>
            ${t.past_rating?x`${Jt(t.past_rating)} <b>${Zt(t.past_rating)}</b>`:A}
            ${t.past_notes?x`<div class="past-notes">«${t.past_notes}»</div>`:A}
          </div>`:A}
      <dl class="facts">
        ${It.filter(t=>!["name","producer","vintage","drink_from","drink_until","drink_peak","serve_temp","decant","glass"].includes(t.key)).map(e=>{const i=t[e.key];return null==i||""===i?A:x`<dt>${e.label}</dt><dd>${"price"===e.key?`${Number(i).toFixed(2)} €`:i}</dd>`})}
        ${i?x`<dt>Finestra di beva</dt><dd>${i}</dd>`:A}
      </dl>
      ${this._renderService(t)}
      ${this._renderMaturity(t)}
      <div class="label-box">
        ${this._label?x`<img class="label ${this._label.label_format}" alt="Etichetta QR" src="data:image/png;base64,${this._label.png_base64}" />`:x`<div class="note">Preparo l'etichetta…</div>`}
        <div class="note">Inquadra il QR con l'app Home Assistant quando prendi la bottiglia: verrà tolta dalla cantina.</div>
        <div class="row">
          <button class="btn small" @click=${this._printOnPrinter}>🖨️ Stampante etichette</button>
          <button class="btn small" ?disabled=${!this._label} @click=${this._printInBrowser}>Stampa dal browser</button>
        </div>
      </div>
      ${this._otherReason?x`<div class="reasons">
            ${Object.entries(this.data.reasons).filter(([t])=>"drank"!==t&&"deleted"!==t).map(([t,e])=>x`<button class="btn small" ?disabled=${this._busy}
                @click=${()=>this._remove(t)}>${e}</button>`)}
            <button class="btn small danger" ?disabled=${this._busy} title="Toglie la bottiglia senza lasciarla nello storico"
              @click=${()=>confirm(`Eliminare "${Nt(this.bottle)}"? È come se non fosse mai stata inserita: non finisce nello storico.`)&&this._remove("deleted")}>🗑 Elimina (inserita per errore)</button>
          </div>`:A}
    `}_renderViewFoot(){return x`<div class="dialog-foot">
      <button class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("move",{detail:{bottle:this.bottle}}))}>↔ Sposta</button>
      <button class="btn" @click=${()=>{this._values=Object.fromEntries(["type",...It.map(t=>t.key)].map(t=>[t,this.bottle[t]??""])),this._sameWine=!0,this._editing=!0}}>✏️ Modifica</button>
      <button class="btn" @click=${()=>this._otherReason=!this._otherReason}>Altro…</button>
      ${this.bottle.opened_at?A:x`<button class="btn" ?disabled=${this._busy} title="Aperta ma non finita: ti ricordo di finirla"
            @click=${this._open}>🍾 Aperta</button>`}
      <button class="btn primary" ?disabled=${this._busy} @click=${()=>{this._stars=null,this._tasting="",this._rating=!0}}>🍷 ${this.bottle.opened_at?"Finita":"Bevuta"}</button>
    </div>`}_renderMaturity(t){const e=function(t,e=(new Date).getFullYear()){const i=t.drink_from||null,s=t.drink_until||null;let a=t.drink_peak||null;if(!s&&!a)return null;a&&i&&a<i&&(a=i),a&&s&&a>s&&(a=s);const o=i??Math.min(a??s,s??a)-3,r=s??a+4;let n,l;e>r?[n,l]=["past","Oltre la finestra: da bere subito"]:e<o?[n,l]=["young","Ancora giovane: meglio aspettare"]:a&&Math.abs(e-a)<=1?[n,l]=["peak","Al massimo: è il momento giusto"]:[n,l]=a&&e<a?["rising",`In crescita: al meglio nel ${a}`]:a?["declining","Dopo il picco: da bere presto"]:["rising","Pronto da bere"];const d=Math.max(1,r-o+1),c=t=>Math.min(100,Math.max(0,(t-o+.5)/d*100));return{start:o,end:r,peak:a,phase:n,label:l,today:c(e),peakPos:a?c(a):null}}(t),i=this.data.ai&&!t.drink_peak?x`<button class="btn small" ?disabled=${this._busy} @click=${this._estimatePeak}>✨ Stima il picco</button>`:A;return e?x`<div class="maturity ph-${e.phase}">
      <div class="m-head"><span class="m-label">${e.label}</span>${i}</div>
      <div class="m-bar" style=${null!=e.peakPos?`background:linear-gradient(90deg,#5c6bc0 0%,#7cb342 ${Math.max(0,e.peakPos-22)}%,#e3b341 ${Math.max(0,e.peakPos-4)}%,#e3b341 ${Math.min(100,e.peakPos+4)}%,#ef6c00 ${Math.min(100,e.peakPos+22)}%,#8d2b2b 100%)`:""}>
        ${null!=e.peakPos?x`<span class="m-peak" style="left:${e.peakPos}%" title="Picco ${e.peak}"></span>`:A}
        <span class="m-today" style="left:${e.today}%" title="Oggi"></span>
      </div>
      <div class="m-scale"><span>${e.start}</span>
        ${e.peak&&null!=e.peakPos&&e.peakPos>14&&e.peakPos<86?x`<span class="m-peak-label" style="left:${e.peakPos}%">picco ${e.peak}</span>`:A}
        <span>${e.end}</span></div>
    </div>`:this.data.ai?x`<div class="maturity empty">${i}</div>`:A}async _aiComplete(t,e,i,s){this._busy=!0;try{const a=this.bottle,o=await this.card.ws({type:"tapon/ai_fill",wine:{name:a.name,producer:a.producer,vintage:a.vintage,type:a.type,region:a.region,grape:a.grape}}),r=o.wine||{},n={};for(const e of t)r[e]&&!a[e]&&(n[e]=r[e]);if("drink_peak"in n){const t=Number(n.drink_from??a.drink_from)||0,e=Number(n.drink_until??a.drink_until)||9999;n.drink_peak=Math.min(e,Math.max(t,Number(n.drink_peak)))}if(!n[e])return void this.card.toast(s);await this.card.ws({type:"tapon/update_bottle",bottle_id:a.id,changes:n,same_wine:!0});const l=o.searched&&o.sources?.length?` (dal web: ${o.sources.slice(0,2).join(", ")})`:"";this.card.toast(i(n)+l)}catch{}finally{this._busy=!1}}_renderService(t){const e=Lt(t);return e.length||this.data.ai?x`<div class="service">
      ${e.length?e.map(t=>x`<span class="svc">${t}</span>`):x`<button class="btn small" ?disabled=${this._busy} @click=${this._estimateService}>✨ Come servirlo</button>`}
    </div>`:A}async _open(){this._busy=!0;try{const t=await this.card.ws({type:"tapon/open_bottle",bottle_id:this.bottle.id});this.card.toast(`Segnata come aperta: ti ricordo di finirla entro ${t.limit} giorni`),this._close()}finally{this._busy=!1}}_renderRate(){return x`<div class="rate">
      ${this.bottle.reserved_for?x`<div class="note">🔒 Era riservata: «${this.bottle.reserved_for}»</div>`:A}
      <div class="rate-q">Com'era?</div>
      ${Jt(this._stars,t=>this._stars=t,!0)}
      <div class="rate-hint">${["Tocca le stelle per votarla","Deludente","Così così","Buono","Molto buono","Eccezionale"][this._stars||0]}</div>
      <textarea class="tasting" rows="3" maxlength="1000"
        placeholder="Note di degustazione (facoltative): profumi, con cosa l'avete bevuta, se ricomprarla…"
        .value=${this._tasting} @input=${t=>this._tasting=t.target.value}></textarea>
      <div class="note">Il voto resta nello storico e aiuta gli abbinamenti a proporti i vini che ti sono piaciuti di più.</div>
    </div>`}_renderRateFoot(){const t=!this._stars&&!this._tasting.trim();return x`<div class="dialog-foot">
      <button class="btn" ?disabled=${this._busy} @click=${()=>this._rating=!1}>Annulla</button>
      <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._remove("drank",!0)}>
        ${t?"Togli senza voto":"🍷 Salva e togli"}
      </button>
    </div>`}_renderEdit(){const t=this._sameWineCount();return x`
      ${Qt(this.data,this._values,(t,e)=>this._values={...this._values,[t]:e})}
      ${t>1?x`<label class="check"><input type="checkbox" .checked=${this._sameWine}
            @change=${t=>this._sameWine=t.target.checked} />
            Applica a tutte le ${t} bottiglie di questo vino</label>`:A}
    `}_renderEditFoot(){return x`<div class="dialog-foot">
      <button class="btn" @click=${()=>this._editing=!1}>Annulla</button>
      <button class="btn primary" ?disabled=${this._busy} @click=${this._saveEdit}>Salva</button>
    </div>`}};te.styles=[Ht,rt`
      .maturity {
        margin: 6px 0 14px;
      }
      .maturity.empty {
        display: flex;
        justify-content: flex-end;
      }
      .m-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .m-label {
        font-weight: 600;
        font-size: 0.92em;
      }
      .maturity.ph-peak .m-label {
        color: #e3b341;
      }
      .maturity.ph-declining .m-label,
      .maturity.ph-past .m-label {
        color: #ef9a6a;
      }
      .maturity.ph-young .m-label {
        color: #90caf9;
      }
      .m-bar {
        position: relative;
        height: 8px;
        border-radius: 4px;
        background: linear-gradient(90deg, #5c6bc0 0%, #7cb342 30%, #e3b341 55%, #e3b341 62%, #ef6c00 85%, #8d2b2b 100%);
        opacity: 0.85;
      }
      .m-peak {
        position: absolute;
        top: -3px;
        width: 2px;
        height: 14px;
        margin-left: -1px;
        background: rgba(255, 255, 255, 0.7);
      }
      .m-today {
        position: absolute;
        top: 50%;
        width: 14px;
        height: 14px;
        margin: -7px 0 0 -7px;
        border-radius: 50%;
        background: #fff;
        border: 3px solid #1c1a1a;
        box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(0, 0, 0, 0.6);
      }
      .m-peak-label {
        position: absolute;
        transform: translateX(-50%);
      }
      .m-scale {
        position: relative;
        display: flex;
        justify-content: space-between;
        font-size: 0.75em;
        color: var(--secondary-text-color);
        margin-top: 6px;
        font-variant-numeric: tabular-nums;
      }
      .service {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 4px 0 12px;
      }
      .svc {
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--tb-line, var(--divider-color));
        font-size: 0.88em;
      }
      .badge.opened {
        background: rgba(129, 199, 132, 0.2);
        color: #a5d6a7;
      }
      .badge.opened.today {
        background: rgba(227, 179, 65, 0.22);
        color: #e3b341;
      }
      .badge.opened.late {
        background: rgba(229, 57, 53, 0.22);
        color: #ef7a77;
      }
      .res-btn {
        margin-left: auto;
      }
      .reserved {
        margin: 2px 0 14px;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--tb-line, var(--divider-color));
      }
      .reserve-form {
        margin: 2px 0 14px;
        padding: 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.04);
      }
      .reserve-form .row {
        display: flex;
        gap: 6px;
      }
      .past {
        margin: 2px 0 14px;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(227, 179, 65, 0.08);
        border: 1px solid rgba(227, 179, 65, 0.22);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        font-size: 0.92em;
      }
      .past-head {
        color: var(--secondary-text-color);
      }
      .past-notes {
        width: 100%;
        font-style: italic;
        color: var(--secondary-text-color);
      }
      .rate {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        text-align: center;
        padding: 4px 0;
      }
      .rate-q {
        font-family: "Playfair Display", Georgia, serif;
        font-size: 1.35em;
      }
      .rate-hint {
        min-height: 1.2em;
        color: #e3b341;
        font-size: 0.9em;
      }
      .tasting {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid var(--tb-line, var(--divider-color));
        background: rgba(255, 255, 255, 0.04);
        color: var(--primary-text-color);
        font: inherit;
        resize: vertical;
      }
      .hero {
        display: flex;
        gap: 18px;
        align-items: flex-end;
        padding: 26px 24px 18px;
        background:
          radial-gradient(90% 120% at 15% 100%, rgba(155, 44, 63, 0.25), transparent 60%),
          radial-gradient(60% 80% at 100% 0%, rgba(216, 180, 106, 0.08), transparent 60%);
        border-bottom: 1px solid var(--tb-line);
        position: relative;
      }
      .hero .close {
        position: absolute;
        top: 16px;
        right: 16px;
      }
      .hero-bottle {
        width: 62px;
        flex: none;
        filter: drop-shadow(0 12px 14px rgba(0, 0, 0, 0.6));
      }
      .hero-bottle svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .hero-text {
        min-width: 0;
        padding-bottom: 6px;
      }
      .producer {
        color: var(--tb-ink-2);
        margin-top: 4px;
      }
      .vintage {
        font-family: var(--tb-serif);
        font-size: 2.1em;
        color: var(--tb-gold);
        line-height: 1;
        margin-top: 10px;
      }
      .badges {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        align-items: center;
        margin-bottom: 10px;
      }
      .badge {
        border-radius: 10px;
        padding: 2px 9px;
        font-size: 0.8em;
        color: #111;
        font-weight: 600;
      }
      .badge.warn {
        background: #ffa000;
      }
      .badge.bad {
        background: #e53935;
        color: #fff;
      }
      .where {
        font-size: 0.85em;
        color: var(--tb-ink-2);
      }
      .facts {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 4px 12px;
        margin: 0 0 12px;
        font-size: 0.92em;
      }
      dt {
        color: var(--tb-ink-2);
        font-size: 0.85em;
        letter-spacing: 0.04em;
      }
      dd {
        margin: 0;
        white-space: pre-wrap;
      }
      .label-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 16px;
        border-radius: 16px;
        border: 1px solid var(--tb-line);
        background: rgba(255, 255, 255, 0.025);
        text-align: center;
      }
      .label.qr,
      .label.qr30 {
        max-width: 140px;
        padding: 6px;
      }
      .label {
        width: 100%;
        max-width: 300px;
        background: #fff;
        border-radius: 4px;
        image-rendering: pixelated;
      }
      .row,
      .reasons {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        justify-content: center;
      }
      .reasons {
        margin-top: 12px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-top: 12px;
        font-size: 0.9em;
      }
    `],t([zt({attribute:!1})],te.prototype,"card",void 0),t([zt({attribute:!1})],te.prototype,"data",void 0),t([zt({attribute:!1})],te.prototype,"bottle",void 0),t([Mt()],te.prototype,"_label",void 0),t([Mt()],te.prototype,"_editing",void 0),t([Mt()],te.prototype,"_values",void 0),t([Mt()],te.prototype,"_sameWine",void 0),t([Mt()],te.prototype,"_otherReason",void 0),t([Mt()],te.prototype,"_busy",void 0),t([Mt()],te.prototype,"_rating",void 0),t([Mt()],te.prototype,"_stars",void 0),t([Mt()],te.prototype,"_tasting",void 0),t([Mt()],te.prototype,"_reserving",void 0),t([Mt()],te.prototype,"_resFor",void 0),t([Mt()],te.prototype,"_resUntil",void 0),te=t([St("tb-bottle-dialog")],te);let ee=class extends kt{constructor(){super(...arguments),this._drafts={},this._open=null}_close(){this.dispatchEvent(new CustomEvent("close"))}_draft(t){return this._drafts[t.id]||{name:t.name,shelves:[...Rt(t)]}}_edit(t,e){const i=this._draft(t),s={name:i.name,shelves:[...i.shelves]};e(s),this._drafts={...this._drafts,[t.id]:s}}_setShelfCount(t,e){this._edit(t,t=>{e=Math.max(1,Math.min(30,e));const i=t.shelves[t.shelves.length-1]||6;for(;t.shelves.length<e;)t.shelves.push(i);t.shelves.length=e})}_setShelf(t,e,i){this._edit(t,t=>t.shelves[e]=Math.max(1,Math.min(30,i)))}_setAll(t,e){this._edit(t,t=>t.shelves=t.shelves.map(()=>Math.max(1,Math.min(30,e))))}_count(t){return this.data.bottles.filter(e=>e.rack_id===t).length}async _save(t){const e=this._draft(t),i=await this.card.ws({type:"tapon/save_rack",rack:{id:t.id,name:e.name,shelves:e.shelves}}),s={...this._drafts};delete s[t.id],this._drafts=s,this.card.toast(i.displaced?`Salvato. ${i.displaced} bottiglie sono finite in "Da sistemare".`:"Scaffale salvato")}async _delete(t){const e=this._count(t.id);confirm(`Eliminare "${t.name}"?${e?` Le sue ${e} bottiglie restano in cantina, in "Da sistemare".`:""}`)&&(await this.card.ws({type:"tapon/delete_rack",rack_id:t.id}),this.card.toast("Scaffale eliminato"))}async _add(){const t=await this.card.ws({type:"tapon/save_rack",rack:{name:`Scaffale ${this.data.racks.length+1}`,shelves:[8,8,8,8,8]}});this._open=t.rack.id}async _setting(t,e){await this.card.ws({type:"tapon/update_settings",[t]:e})}_stepper(t,e){return x`<span class="stepper">
      <button @click=${()=>e(t-1)} aria-label="meno">−</button>
      <span>${t}</span>
      <button @click=${()=>e(t+1)} aria-label="più">+</button>
    </span>`}_preview(t){const e=Math.max(...t);return x`<div class="preview">
      ${t.map(t=>x`<div class="pv-shelf">
        <div class="pv-row" style="grid-template-columns: repeat(${t}, 1fr); width: ${t/e*100}%">
          ${Array.from({length:t},()=>x`<i></i>`)}
        </div>
        <div class="pv-board"></div>
      </div>`)}
    </div>`}_renderRack(t){const e=this._draft(t),i=!!this._drafts[t.id],s=this._open===t.id||i,a=e.shelves.every(t=>t===e.shelves[0]),o=e.shelves.reduce((t,e)=>t+e,0);return x`<div class="rack ${s?"open":""}">
      <button class="rack-sum" @click=${()=>this._open=s&&!i?null:t.id}>
        <span class="rack-name">${e.name}</span>
        <span class="note">${e.shelves.length} mensole · ${o} posti · ${this._count(t.id)} bottiglie</span>
        <span class="chev">${s?"▴":"▾"}</span>
      </button>
      ${s?x`<div class="rack-edit">
            <div class="cols">
              <div class="controls">
                <label class="field">Nome
                  <input .value=${e.name} @input=${e=>this._edit(t,t=>t.name=e.target.value)} />
                </label>
                <div class="line"><span>Mensole</span>${this._stepper(e.shelves.length,e=>this._setShelfCount(t,e))}</div>
                <div class="line">
                  <span>Bottiglie per mensola${a?"":x` <em class="note">(diverse)</em>`}</span>
                  ${this._stepper(a?e.shelves[0]:Math.max(...e.shelves),e=>this._setAll(t,e))}
                </div>
                <details ?open=${!a}>
                  <summary>Personalizza ogni mensola</summary>
                  ${e.shelves.map((i,s)=>x`<div class="line small">
                    <span>Mensola ${s+1}${0===s?" (in alto)":s===e.shelves.length-1?" (in basso)":""}</span>
                    ${this._stepper(i,e=>this._setShelf(t,s,e))}
                  </div>`)}
                </details>
              </div>
              ${this._preview(e.shelves)}
            </div>
            <div class="rack-foot">
              <button class="btn small danger" @click=${()=>this._delete(t)}>Elimina scaffale</button>
              <span>
                ${i?x`<button class="btn small" @click=${()=>{const e={...this._drafts};delete e[t.id],this._drafts=e}}>Annulla</button>`:A}
                <button class="btn small primary" ?disabled=${!i} @click=${()=>this._save(t)}>Salva</button>
              </span>
            </div>
          </div>`:A}
    </div>`}async _inventory(t){await this.card.ws({type:"tapon/inventory_start",rack_id:t}),this.card.toast("Inventario avviato: scansiona le bottiglie"),this._close()}render(){const t=this.data.settings,e=this.data.racks.reduce((t,e)=>t+Tt(e),0);return x`
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div>
              <div class="eyebrow">La tua cantina</div>
              <div class="dialog-title">Scaffali e impostazioni</div>
            </div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            <div class="section" style="margin-top:4px">Scaffali · ${e} posti</div>
            ${this.data.racks.map(t=>this._renderRack(t))}
            <button class="btn" @click=${this._add}>＋ Nuovo scaffale</button>

            <div class="section">Etichette</div>
            <div class="types" style="margin-bottom:12px">
              ${[["qr","Solo QR · 23 × 23 mm"],["qr30","Solo QR · 30 × 30 mm"],["full","QR e dati del vino · 50 × 30 mm"]].map(([e,i])=>x`<button class="chip ${t.label_format===e?"active":""}"
                  @click=${()=>this._setting("label_format",e)}>${i}</button>`)}
            </div>
            <label class="check">
              <input type="checkbox" .checked=${t.auto_labels}
                @change=${t=>this._setting("auto_labels",t.target.checked)} />
              Stampa l'etichetta QR quando aggiungo una bottiglia
            </label>

            <div class="section">Controllo inventario</div>
            <div class="note" style="margin-bottom:8px">
              Scansiona una per una le bottiglie (con il telefono o con lo scanner): in questa modalità
              non viene tolto nulla, alla fine vedi cosa manca, cosa è fuori posto e cosa risultava già bevuto.
            </div>
            <div class="types" style="margin-bottom:12px">
              <button class="chip" @click=${()=>this._inventory(null)}>Tutta la cantina</button>
              ${this.data.racks.length>1?this.data.racks.map(t=>x`<button class="chip" @click=${()=>this._inventory(t.id)}>Solo ${t.name}</button>`):A}
            </div>

            <div class="section">Finestra di beva</div>
            <div class="note" style="margin-bottom:8px">Avvisami prima che si chiuda:</div>
            <div class="types">
              ${[[90,"3 mesi"],[180,"6 mesi"],[365,"1 anno"]].map(([e,i])=>x`<button class="chip ${t.alert_days===e?"active":""}"
                  @click=${()=>this._setting("alert_days",e)}>${i}</button>`)}
            </div>
          </div>
          <div class="dialog-foot"><button class="btn" @click=${this._close}>Chiudi</button></div>
        </div>
      </div>
    `}};ee.styles=[Ht,rt`
      .rack {
        border: 1px solid var(--tb-line);
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.025);
        margin-bottom: 10px;
        overflow: hidden;
      }
      .rack.open {
        background: rgba(255, 255, 255, 0.04);
      }
      .rack-sum {
        width: 100%;
        display: flex;
        align-items: baseline;
        gap: 10px;
        padding: 14px 16px;
        background: none;
        border: none;
        color: var(--tb-ink);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .rack-name {
        font-family: var(--tb-serif);
        font-size: 1.15em;
        font-weight: 600;
      }
      .chev {
        margin-left: auto;
        color: var(--tb-ink-2);
      }
      .rack-edit {
        padding: 0 16px 14px;
      }
      .cols {
        display: grid;
        grid-template-columns: 1fr 160px;
        gap: 18px;
        align-items: start;
      }
      .controls {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .line {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        font-size: 0.92em;
      }
      .line.small {
        font-size: 0.85em;
        margin-top: 8px;
        color: var(--tb-ink-2);
      }
      details summary {
        cursor: pointer;
        color: var(--tb-gold);
        font-size: 0.85em;
      }
      .preview {
        padding: 12px 10px 10px;
        border-radius: 12px;
        background: linear-gradient(180deg, #1d1a1a, #110f10);
        border: 1px solid var(--tb-line);
        display: flex;
        flex-direction: column;
        gap: 7px;
        align-items: center;
      }
      .pv-shelf {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .pv-row {
        display: grid;
        gap: 2px;
      }
      .pv-row i {
        display: block;
        height: 12px;
        border-radius: 2px 2px 1px 1px;
        background: linear-gradient(180deg, rgba(216, 180, 106, 0.25), rgba(155, 44, 63, 0.55));
      }
      .pv-board {
        width: 100%;
        height: 2px;
        margin-top: 2px;
        background: rgba(255, 255, 255, 0.18);
        border-radius: 1px;
      }
      .rack-foot {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        margin-top: 14px;
      }
      .check {
        display: flex;
        gap: 10px;
        align-items: center;
      }
      @media (max-width: 480px) {
        .cols {
          grid-template-columns: 1fr;
        }
      }
    `],t([zt({attribute:!1})],ee.prototype,"card",void 0),t([zt({attribute:!1})],ee.prototype,"data",void 0),t([Mt()],ee.prototype,"_drafts",void 0),t([Mt()],ee.prototype,"_open",void 0),ee=t([St("tb-racks-dialog")],ee);let ie=class extends kt{constructor(){super(...arguments),this._items=null,this._editing=null,this._stars=null,this._tasting=""}connectedCallback(){super.connectedCallback(),this._load()}async _load(){const t=await this.card.ws({type:"tapon/get_history"});this._items=t.history}_close(){this.dispatchEvent(new CustomEvent("close"))}async _restore(t){const e=await this.card.ws({type:"tapon/restore",history_id:t.history_id});this.card.toast(e.bottle.rack_id?"Rimessa al suo posto":'Rimessa in cantina, in "Da sistemare"'),this._load()}async _delete(t){confirm(`Eliminare "${Nt(t)}" dallo storico? Non si può annullare.`)&&(await this.card.ws({type:"tapon/delete_history",history_id:t.history_id}),this.card.toast("Eliminata dallo storico"),this._load())}_edit(t){this._editing=this._editing===t.history_id?null:t.history_id,this._stars=t.rating??null,this._tasting=t.tasting_notes||""}async _saveRating(t){const e=await this.card.ws({type:"tapon/rate_history",history_id:t.history_id,rating:this._stars,tasting_notes:this._tasting.trim()});this._editing=null,this.card.toast(e?.wishlisted?"Voto salvato. Era l'ultima: messa nei desideri da ricomprare ♡":"Voto salvato"),this._load()}render(){return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div><div class="eyebrow">Bottiglie stappate e non solo</div><div class="dialog-title">Storico</div></div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            ${null===this._items?x`<div class="note">Carico…</div>`:this._items.length?this._items.map(t=>this._renderItem(t)):x`<div class="note">Ancora nessuna bottiglia tolta dalla cantina.</div>`}
          </div>
          <div class="dialog-foot"><button class="btn" @click=${this._close}>Chiudi</button></div>
        </div>
      </div>
    `}_renderItem(t){const e="drank"===t.reason,i=this._editing===t.history_id;return x`<div class="item ${i?"open":""}">
      <div class="line">
        <span class="mini">${Gt(t.type)}</span>
        <div class="text">
          <div>${Nt(t)}</div>
          <div class="note">${this.data.reasons[t.reason]||t.reason} · ${new Date(t.removed_at).toLocaleDateString("it-IT")}
            ${t.producer?x` · ${t.producer}`:A}</div>
          ${e&&!i?x`<button class="vote" @click=${()=>this._edit(t)} title="Vota o scrivi una nota">
                ${t.rating?Jt(t.rating):x`<span class="add-vote">☆ Vota</span>`}
                ${t.tasting_notes?x`<span class="tn">«${t.tasting_notes}»</span>`:A}
              </button>`:A}
        </div>
        <div class="row-actions">
          <button class="btn small" @click=${()=>this._restore(t)}>Rimetti</button>
          <button class="btn small danger" title="Elimina dallo storico" aria-label="Elimina dallo storico"
            @click=${()=>this._delete(t)}>🗑</button>
        </div>
      </div>
      ${i?x`<div class="editor">
            ${Jt(this._stars,t=>this._stars=t,!0)}
            <textarea rows="2" maxlength="1000" placeholder="Note di degustazione…" .value=${this._tasting}
              @input=${t=>this._tasting=t.target.value}></textarea>
            <div class="row">
              <button class="btn small" @click=${()=>this._editing=null}>Annulla</button>
              <button class="btn small primary" @click=${()=>this._saveRating(t)}>Salva</button>
            </div>
          </div>`:A}
    </div>`}};ie.styles=[Ht,rt`
      .item {
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .line {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .vote {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 4px;
        padding: 0;
        background: none;
        border: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        min-width: 0;
      }
      .add-vote {
        font-size: 0.82em;
        color: #e3b341;
      }
      .tn {
        font-size: 0.82em;
        font-style: italic;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .row-actions {
        display: flex;
        gap: 6px;
        flex: none;
      }
      .editor {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 10px 0 4px;
      }
      .editor textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--tb-line, var(--divider-color));
        background: rgba(255, 255, 255, 0.04);
        color: var(--primary-text-color);
        font: inherit;
      }
      .editor .row {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
        width: 100%;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .mini {
        width: 14px;
        flex: none;
      }
      .mini svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .item {
        border-bottom-color: var(--tb-line) !important;
      }
    `],t([zt({attribute:!1})],ie.prototype,"card",void 0),t([zt({attribute:!1})],ie.prototype,"data",void 0),t([Mt()],ie.prototype,"_items",void 0),t([Mt()],ie.prototype,"_editing",void 0),t([Mt()],ie.prototype,"_stars",void 0),t([Mt()],ie.prototype,"_tasting",void 0),ie=t([St("tb-history-dialog")],ie);const se=["Antipasto","Primo","Secondo","Dolce"],ae=["Brasato","Pesce al forno","Crudi di mare","Pizza","Formaggi stagionati","Risotto ai funghi","Dolce"];let oe=class extends kt{constructor(){super(...arguments),this._dish="",this._busy=!1,this._result=null,this._asked="",this._mode="dish",this._courses=["","","",""]}firstUpdated(){this.renderRoot.querySelector("input")?.focus()}_close(){this.dispatchEvent(new CustomEvent("close"))}async _ask(t=this._dish){if((t=t.trim())&&!this._busy){this._dish=t,this._busy=!0,this._result=null;try{this._result=await this.card.ws({type:"tapon/pair",dish:t}),this._asked=t}catch{}finally{this._busy=!1}}}async _askMenu(){const t=this._courses.map(t=>t.trim()).filter(Boolean);if(t.length&&!this._busy){this._busy=!0,this._result=null;try{this._result=await this.card.ws({type:"tapon/pair",courses:t}),this._asked=t.join(" · ")}catch{}finally{this._busy=!1}}}_setMode(t){this._mode!==t&&(this._mode=t,this._result=null)}async _light(t,e){t.length&&(await this.card.ws({type:"tapon/highlight",source:e,query:this._asked,groups:t}),this.card.toast("Illuminate sullo scaffale: si spengono quando ne prendi una"),this._close())}_open(t){this.dispatchEvent(new CustomEvent("open-bottle",{detail:{bottleId:t.bottle_ids[0]}}))}render(){const t=this._result;return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div><div class="eyebrow">Dalla tua cantina</div><div class="dialog-title">Cosa si mangia?</div></div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            <div class="modes">
              <button class="chip ${"dish"===this._mode?"active":""}" @click=${()=>this._setMode("dish")}>Un piatto</button>
              <button class="chip ${"menu"===this._mode?"active":""}" @click=${()=>this._setMode("menu")}>Menu della serata</button>
            </div>
            ${"dish"===this._mode?this._renderDishForm(t):this._renderMenuForm()}
            ${this._busy?x`<div class="note waiting">Il sommelier sta guardando gli scaffali…</div>`:A}
            ${t?t.courses?this._renderMenuResult(t):this._renderResult(t):A}
          </div>
          <div class="dialog-foot"><button class="btn" @click=${this._close}>Chiudi</button></div>
        </div>
      </div>
    `}_renderDishForm(t){return x`
      <form class="ask" @submit=${t=>{t.preventDefault(),this._ask()}}>
        <input class="dish" type="text" placeholder="Es. tagliata al rosmarino, spaghetti alle vongole…"
          .value=${this._dish} maxlength="300"
          @input=${t=>this._dish=t.target.value} />
        <button class="btn primary" type="submit" ?disabled=${this._busy||!this._dish.trim()}>
          ${this._busy?"Ci penso…":"Consiglia"}
        </button>
      </form>
      ${t||this._busy?A:x`<div class="quick">
            ${ae.map(t=>x`<button class="chip" @click=${()=>this._ask(t)}>${t}</button>`)}
          </div>`}
    `}_renderMenuForm(){const t=(t,e)=>this._courses=this._courses.map((i,s)=>s===t?e:i),e=this._courses.some(t=>t.trim());return x`
      <form class="menu" @submit=${t=>{t.preventDefault(),this._askMenu()}}>
        ${this._courses.map((e,i)=>x`<div class="course">
          <span class="num">${i+1}</span>
          <input class="dish" type="text" maxlength="200" .value=${e}
            placeholder=${`${se[i]||"Portata"}${0===i?", es. crudi di mare":1===i?", es. risotto ai funghi":2===i?", es. brasato":", es. crostata"}`}
            @input=${e=>t(i,e.target.value)} />
          ${this._courses.length>1?x`<button type="button" class="close mini-x" title="Togli portata"
                @click=${()=>this._courses=this._courses.filter((t,e)=>e!==i)}>✕</button>`:A}
        </div>`)}
        <div class="menu-actions">
          ${this._courses.length<8?x`<button type="button" class="btn small" @click=${()=>this._courses=[...this._courses,""]}>＋ Portata</button>`:x`<span></span>`}
          <button class="btn primary" type="submit" ?disabled=${this._busy||!e}>
            ${this._busy?"Ci penso…":"Componi i vini"}
          </button>
        </div>
        <div class="note">Lascia vuote le portate che non ci sono.</div>
      </form>
    `}_wineCard(t,e={}){const i={closing:"Da bere presto",past:"Oltre la finestra",wait:"Ancora giovane"},s=e.reason??t.reason;return x`<button class="pick ${e.best?"best":""} ${e.compact?"compact":""}" @click=${()=>this._open(t)}>
      <span class="mini">${Gt(t.type,"closing"===t.status||"past"===t.status?t.status:null)}</span>
      <div class="text">
        <div class="wine">
          ${e.best?x`<span class="badge">Il migliore</span>`:A}
          ${Nt(t)}
          ${i[t.status]?x`<span class="state ${t.status}">${i[t.status]}</span>`:A}
          ${t.opened?x`<span class="state open">🍾 già aperta</span>`:A}
        </div>
        ${t.producer||t.rating?x`<div class="note">${t.producer||""}${t.rating?x`<span class="your">${t.producer?" · ":""}il tuo voto ${Jt(t.rating)} ${Zt(t.rating)}</span>`:A}</div>`:A}
        ${s?x`<div class="reason">${s}</div>`:A}
        ${Lt(t).length?x`<div class="svc-line">${Lt(t).join(" · ")}</div>`:A}
        <div class="where">📍 ${t.locations[0]}${t.bottles>1?x` · ${t.bottles} bottiglie`:A}</div>
      </div>
      <span class="go">›</span>
    </button>`}_renderMenuResult(t){const e=t.courses||[];return x`
      <div class="eyebrow small">Il percorso</div>
      <div class="path">
        ${e.map((t,e)=>x`<div class="step">
          <div class="step-head"><span class="num" style="--c:${Ot[e%Ot.length]}">${e+1}</span>${t.course.charAt(0).toUpperCase()+t.course.slice(1)}</div>
          ${t.wine?this._wineCard(t.wine,{compact:!0,reason:t.reason}):x`<div class="note nothing">Nessun vino della cantina è adatto a questa portata.</div>`}
        </div>`)}
      </div>
      ${e.some(t=>t.wine)?x`<button class="btn primary light" @click=${()=>this._light(e.map((t,e)=>({label:t.course,color:Ot[e%Ot.length],bottle_ids:t.wine?.bottle_ids||[]})).filter(t=>t.bottle_ids.length),"menu")}>💡 Illumina il percorso sullo scaffale</button>`:A}
      ${t.one?x`<div class="eyebrow small">Oppure un vino per tutta la cena</div>${this._wineCard(t.one,{best:!0})}
            <button class="btn small light" @click=${()=>this._light([{label:"Tutta la cena",color:jt,bottle_ids:t.one.bottle_ids}],"pair")}>💡 Illumina questo</button>`:A}
      ${t.advice?x`<div class="advice ${t.source}">${"ai"===t.source?"🍷 ":"ℹ️ "}${t.advice}</div>`:A}
    `}_renderResult(t){return x`
      ${(t.picks||[]).length?x`<div class="eyebrow small">Per «${this._asked}»</div>`:x`<div class="note">Nessun vino della cantina è davvero adatto a «${this._asked}».</div>`}
      ${(t.picks||[]).map((t,e)=>this._wineCard(t,{best:0===e}))}
      ${(t.picks||[]).length?x`<button class="btn primary light" @click=${()=>this._light([{label:this._asked,color:jt,bottle_ids:(t.picks||[]).flatMap(t=>t.bottle_ids)}],"pair")}>
            💡 Illumina sullo scaffale</button>`:A}
      ${t.advice?x`<div class="advice ${t.source}">${"ai"===t.source?"🍷 ":"ℹ️ "}${t.advice}</div>`:A}
    `}};oe.styles=[Ht,rt`
      .ask {
        display: flex;
        gap: 8px;
      }
      .dish {
        flex: 1;
        min-width: 0;
        box-sizing: border-box;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid var(--tb-line, var(--divider-color));
        background: rgba(255, 255, 255, 0.04);
        color: var(--primary-text-color);
        font: inherit;
      }
      .modes {
        display: flex;
        gap: 6px;
        margin-bottom: 12px;
      }
      .menu {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .course {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .light {
        display: block;
        margin: 4px 0 12px auto;
      }
      .step-head .num {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
        box-shadow: 0 0 10px -2px var(--c);
      }
      .num {
        flex: none;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: inline-grid;
        place-items: center;
        font-size: 0.8em;
        font-weight: 600;
        background: rgba(227, 179, 65, 0.16);
        color: #e3b341;
      }
      .mini-x {
        flex: none;
        width: 30px;
        height: 30px;
        font-size: 0.8em;
      }
      .menu-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-top: 4px;
      }
      .path {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 8px;
      }
      .step-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        margin: 6px 0;
      }
      .pick.compact {
        margin-left: 32px;
        width: calc(100% - 32px);
        margin-bottom: 4px;
      }
      .nothing {
        margin-left: 32px;
      }
      .your {
        white-space: nowrap;
      }
      .quick {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
      }
      .waiting {
        margin-top: 16px;
        animation: pulse 1.4s ease-in-out infinite;
      }
      @keyframes pulse {
        50% {
          opacity: 0.45;
        }
      }
      .eyebrow.small {
        margin: 18px 0 8px;
      }
      .pick {
        display: flex;
        align-items: center;
        gap: 14px;
        width: 100%;
        text-align: left;
        margin-bottom: 10px;
        padding: 12px 14px;
        border-radius: 14px;
        border: 1px solid var(--tb-line, var(--divider-color));
        background: rgba(255, 255, 255, 0.03);
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .pick:hover {
        background: rgba(255, 255, 255, 0.06);
      }
      .pick.best {
        border-color: rgba(201, 162, 39, 0.55);
        background: linear-gradient(135deg, rgba(201, 162, 39, 0.1), rgba(255, 255, 255, 0.02));
      }
      .mini {
        width: 22px;
        flex: none;
      }
      .mini svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .wine {
        font-weight: 600;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .badge,
      .state {
        font-size: 0.72em;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: 999px;
        letter-spacing: 0.02em;
      }
      .badge {
        background: rgba(201, 162, 39, 0.22);
        color: #e8c766;
      }
      .state {
        background: rgba(255, 255, 255, 0.08);
        color: var(--secondary-text-color);
      }
      .state.open {
        background: rgba(129, 199, 132, 0.2);
        color: #a5d6a7;
      }
      .svc-line {
        margin-top: 4px;
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }
      .state.closing {
        background: rgba(201, 162, 39, 0.18);
        color: #e8c766;
      }
      .state.past {
        background: rgba(229, 57, 53, 0.18);
        color: #ef7a77;
      }
      .reason {
        margin-top: 6px;
        line-height: 1.4;
      }
      .where {
        margin-top: 6px;
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }
      .go {
        font-size: 1.6em;
        color: var(--secondary-text-color);
      }
      .advice {
        margin-top: 6px;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.04);
        font-size: 0.9em;
        line-height: 1.4;
      }
      .advice.local {
        color: var(--secondary-text-color);
      }
    `],t([zt({attribute:!1})],oe.prototype,"card",void 0),t([zt({attribute:!1})],oe.prototype,"data",void 0),t([Mt()],oe.prototype,"_dish",void 0),t([Mt()],oe.prototype,"_busy",void 0),t([Mt()],oe.prototype,"_result",void 0),t([Mt()],oe.prototype,"_asked",void 0),t([Mt()],oe.prototype,"_mode",void 0),t([Mt()],oe.prototype,"_courses",void 0),oe=t([St("tb-pair-dialog")],oe);let re=class extends kt{_close(){this.dispatchEvent(new CustomEvent("close"))}async _remove(t){await this.card.ws({type:"tapon/wishlist_remove",wish_id:t.id}),this.card.toast(`${Nt(t)} tolto dai desideri`)}render(){const t=this.data.wishlist||[];return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div><div class="eyebrow">Da comprare</div><div class="dialog-title">Lista dei desideri</div></div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            ${t.length?t.map(t=>this._renderWish(t)):x`<div class="empty-wish">
                  <div class="big">♡</div>
                  <div>Ancora vuota.</div>
                  <div class="note">Aggiungi i vini assaggiati al ristorante o da amici: basta una foto dell'etichetta.
                    Anche quando finisci l'ultima bottiglia di un vino a cui hai dato 4 o 5 stelle, finisce qui da solo.</div>
                </div>`}
          </div>
          <div class="dialog-foot">
            <button class="btn" @click=${this._close}>Chiudi</button>
            <button class="btn primary" @click=${()=>this.dispatchEvent(new CustomEvent("add-wish"))}>＋ Aggiungi desiderio</button>
          </div>
        </div>
      </div>
    `}_renderWish(t){const e=this.data.types[t.type];return x`<div class="wish">
      <span class="mini">${Gt(t.type)}</span>
      <div class="text">
        <div class="title">
          ${Nt(t)}
          ${"rebuy"===t.source?x`<span class="tag">Da ricomprare</span>`:A}
        </div>
        <div class="note">${[t.producer,e?.label,t.region].filter(Boolean).join(" · ")}</div>
        ${t.rating?x`<div class="note">Il tuo voto ${Jt(t.rating)}</div>`:A}
        ${t.where?x`<div class="note">📍 ${t.where}</div>`:A}
        ${t.wish_notes?x`<div class="note italic">${t.wish_notes}</div>`:A}
      </div>
      <div class="acts">
        <button class="btn small primary" title="L'ho comprato: mettilo in cantina"
          @click=${()=>this.dispatchEvent(new CustomEvent("buy",{detail:{wish:t}}))}>🛒 Comprato</button>
        <button class="btn small" title="Togli dalla lista" @click=${()=>this._remove(t)}>✕</button>
      </div>
    </div>`}};re.styles=[Ht,rt`
      .wish {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--tb-line, var(--divider-color));
      }
      .mini {
        width: 18px;
        flex: none;
      }
      .mini svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-weight: 600;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .tag {
        font-size: 0.72em;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(227, 179, 65, 0.2);
        color: #e3b341;
      }
      .italic {
        font-style: italic;
      }
      .acts {
        display: flex;
        gap: 6px;
        flex: none;
      }
      .empty-wish {
        text-align: center;
        padding: 18px 8px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .empty-wish .big {
        font-size: 2.4em;
        color: #e3b341;
      }
    `],t([zt({attribute:!1})],re.prototype,"card",void 0),t([zt({attribute:!1})],re.prototype,"data",void 0),re=t([St("tb-wishlist-dialog")],re);let ne=class extends kt{constructor(){super(...arguments),this._history=[],this._done=new Set,this._busy=!1}connectedCallback(){super.connectedCallback(),this.report?.found_taken.length&&this.card.ws({type:"tapon/get_history"}).then(t=>this._history=t.history)}_close(){this.dispatchEvent(new CustomEvent("close"))}async _removeMissing(t){this._busy=!0;try{const e=await this.card.ws({type:"tapon/remove_bottles",bottle_ids:t,reason:"missing"});t.forEach(t=>this._done.add(t)),this._done=new Set(this._done),this.card.toast(`${e.removed} bottiglie tolte come "non trovate": le ritrovi nello storico`)}finally{this._busy=!1}}async _restore(t){this._busy=!0;try{for(const e of t)await this.card.ws({type:"tapon/restore",history_id:e});t.forEach(t=>this._done.add(t)),this._done=new Set(this._done),this.card.toast(t.length>1?`${t.length} bottiglie rimesse in cantina`:"Rimessa in cantina")}finally{this._busy=!1}}render(){const t=this.report,e=new Map(this.data.bottles.map(t=>[t.id,t])),i=t.missing.filter(t=>!this._done.has(t)).map(t=>e.get(t)).filter(Boolean),s=t.misplaced.map(t=>e.get(t)).filter(Boolean),a=t.found_taken.filter(t=>!this._done.has(t)).map(t=>this._history.find(e=>e.history_id===t)).filter(Boolean),o=this.data.racks.find(e=>e.id===t.rack_id),r=!(i.length||s.length||t.found_taken.length||t.unknown);return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div><div class="eyebrow">Inventario${o?` · ${o.name}`:""}</div>
              <div class="dialog-title">${t.seen} su ${t.total} trovate</div></div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            ${r?x`<div class="ok">✓ Tutto in ordine: la cantina corrisponde all'app.</div>`:A}

            ${i.length?x`<div class="section">Non trovate (${i.length})</div>
                  <div class="note">Sono nell'app ma non le hai scansionate. Se sono davvero sparite, toglile.</div>
                  ${i.map(t=>this._row(t,Dt(t,this.data.racks)))}
                  <button class="btn small danger" ?disabled=${this._busy} @click=${()=>this._removeMissing(i.map(t=>t.id))}>
                    Togli tutte le ${i.length} come "non trovate"</button>`:A}

            ${a.length?x`<div class="section">Risultavano già tolte (${a.length})</div>
                  <div class="note">Le hai scansionate, quindi sono ancora in cantina: rimettile.</div>
                  ${a.map(t=>this._row(t,`Tolta il ${new Date(t.removed_at).toLocaleDateString("it-IT")}`))}
                  <button class="btn small primary" ?disabled=${this._busy}
                    @click=${()=>this._restore(a.map(t=>t.history_id))}>Rimetti in cantina</button>`:A}

            ${s.length?x`<div class="section">Fuori posto (${s.length})</div>
                  <div class="note">Trovate in ${o?.name||"questo scaffale"}, ma registrate altrove. Tocca per aprirle e spostarle.</div>
                  ${s.map(t=>this._row(t,`Registrata in: ${Dt(t,this.data.racks)}`,!0))}`:A}

            ${t.unknown?x`<div class="section">Codici sconosciuti</div>
                  <div class="note">${t.unknown} QR non corrispondono a nessuna bottiglia: forse etichette vecchie da sostituire.</div>`:A}
          </div>
          <div class="dialog-foot"><button class="btn" @click=${this._close}>Chiudi</button></div>
        </div>
      </div>
    `}_row(t,e,i=!1){return x`<div class="row ${i?"link":""}"
      @click=${i?()=>this.dispatchEvent(new CustomEvent("open-bottle",{detail:{bottleId:t.id}})):null}>
      <span class="mini">${Gt(t.type)}</span>
      <div class="text"><div>${Nt(t)}${t.producer?x` <span class="note">· ${t.producer}</span>`:A}</div>
        <div class="note">${e}</div></div>
      ${i?x`<span class="go">›</span>`:A}
    </div>`}};ne.styles=[Ht,rt`
      .ok {
        padding: 14px;
        border-radius: 12px;
        background: rgba(46, 125, 50, 0.16);
        color: #a5d6a7;
        text-align: center;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 0;
        border-bottom: 1px solid var(--tb-line, var(--divider-color));
      }
      .row.link {
        cursor: pointer;
      }
      .mini {
        width: 12px;
        flex: none;
      }
      .mini svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .go {
        color: var(--secondary-text-color);
        font-size: 1.4em;
      }
      .note + .btn,
      .row + .btn {
        margin-top: 10px;
      }
    `],t([zt({attribute:!1})],ne.prototype,"card",void 0),t([zt({attribute:!1})],ne.prototype,"data",void 0),t([zt({attribute:!1})],ne.prototype,"report",void 0),t([Mt()],ne.prototype,"_history",void 0),t([Mt()],ne.prototype,"_done",void 0),t([Mt()],ne.prototype,"_busy",void 0),ne=t([St("tb-inventory-dialog")],ne);let le=class extends kt{constructor(){super(...arguments),this._text="",this._busy="",this._photo="",this._result=null}_close(){this.dispatchEvent(new CustomEvent("close"))}async _onPhoto(t){const e=t.target,i=e.files?.[0];e.value="",i&&(this._photo=await Kt(i),this._check({image:this._photo},"Leggo l'etichetta…"))}_onText(t){t.preventDefault();const e=this._text.trim();if(!e)return;const i=e.match(/\b(19|20)\d\d\b/),s=e.replace(/\b(19|20)\d\d\b/,"").replace(/\s+/g," ").trim();this._photo="",this._check({wine:{name:s,...i?{vintage:Number(i[0])}:{}}},"Cerco…")}async _check(t,e){this._busy=e,this._result=null;try{this._result=await this.card.ws({type:"tapon/check_wine",...t})}catch{}finally{this._busy=""}}async _wish(){const t=this._result.wine;await this.card.ws({type:"tapon/wishlist_add",wine:t,where:"",wish_notes:""}),this.card.toast(`${Nt(t)} aggiunto ai desideri`),this._result={...this._result,wished:[{...t,match:"same",wish_id:"",source:"manual"}]}}async _light(){const t=this._result.cellar.flatMap(t=>t.bottle_ids);await this.card.ws({type:"tapon/highlight",source:"search",query:Nt(this._result.wine),groups:[{label:Nt(this._result.wine),color:jt,bottle_ids:t}]}),this._close()}render(){return x`
      ${Yt}
      <div class="overlay" popover="manual" ${tt} @click=${this._close}>
        <div class="dialog" @click=${t=>t.stopPropagation()}>
          <div class="dialog-head">
            <div><div class="eyebrow">In enoteca o al ristorante</div><div class="dialog-title">Ce l'ho già?</div></div>
            <button class="close" @click=${this._close}>✕</button>
          </div>
          <div class="dialog-body">
            <div class="ask">
<div class="shot-wrap">
                            <label class="shot ${this._photo?"has":""} ${this.data.ai?"":"off"}"
                title=${this.data.ai?"Fotografa l'etichetta":"Serve la chiave Gemini nelle opzioni"}>
                ${this._photo?x`<img src=${this._photo} alt="Etichetta" />`:x`<span>📷</span>`}
                <span class="shot-label">${this._photo?"Un'altra":"Scatta una foto"}</span>
                <input type="file" accept="image/*" capture="environment" ?disabled=${!this.data.ai||!!this._busy}
                  @change=${this._onPhoto} />
              </label>
              <label class="gallery ${!this.data.ai||this._busy?"off":""}" title="Scegli una foto già fatta">
                🖼 Galleria
                <input type="file" accept="image/*" ?disabled=${!this.data.ai||!!this._busy} @change=${this._onPhoto} />
              </label>
              </div>
              <form class="by-name" @submit=${this._onText}>
                <span class="note">oppure scrivi nome e annata</span>
                <div class="row">
                  <input class="dish" type="text" placeholder="Es. Barolo Cannubi 2016" .value=${this._text}
                    @input=${t=>this._text=t.target.value} />
                  <button class="btn primary" type="submit" ?disabled=${!!this._busy||!this._text.trim()}>Cerca</button>
                </div>
              </form>
            </div>
            ${this._busy?x`<div class="note waiting">${this._busy}</div>`:A}
            ${this._result?this._renderResult(this._result):A}
          </div>
          <div class="dialog-foot"><button class="btn" @click=${this._close}>Chiudi</button></div>
        </div>
      </div>
    `}_renderResult(t){const e=t.wine,i=t.cellar.filter(t=>"same"===t.match),s=i.reduce((t,e)=>t+e.bottles,0),a=t.drunk.find(t=>"same"===t.match)||t.drunk.find(t=>"vintage"===t.match);let o;o=s?["yes","Sì, ce l'hai: "+(1===s?"1 bottiglia":`${s} bottiglie`)]:t.cellar.some(t=>"vintage"===t.match)?["almost","Hai lo stesso vino, ma di un'altra annata"]:t.cellar.length?["almost","Non proprio questo, ma qualcosa di simile"]:a?["no","Non in cantina, ma l'hai già bevuto"]:["no","No, non ce l'hai"];const r=t.wished.some(t=>"same"===t.match);return x`
      <div class="seen">
        <span class="mini">${Gt(e.type||"red")}</span>
        <div><div class="seen-title">${Nt(e)}</div>
          <div class="note">${[e.producer,e.region].filter(Boolean).join(" · ")}</div></div>
      </div>
      <div class="verdict ${o[0]}">${o[1]}</div>

      ${t.cellar.length?x`<div class="section">In cantina</div>
            ${t.cellar.map(t=>x`<div class="found">
              <div><b>${Nt(t)}</b>${t.producer?x` <span class="note">· ${t.producer}</span>`:A}
                ${"similar"===t.match?x`<span class="pill">simile</span>`:A}</div>
              <div class="note">${t.bottles} ${1===t.bottles?"bottiglia":"bottiglie"} · 📍 ${[...new Set(t.locations)].slice(0,2).join("; ")}
                ${t.reserved?x` · 🔒 ${t.reserved} riservat${1===t.reserved?"a":"e"}`:A}</div>
            </div>`)}`:A}

      ${t.drunk.length?x`<div class="section">Già bevuto</div>
            ${t.drunk.map(t=>x`<div class="found">
              <div><b>${Nt(t)}</b> <span class="note">· ${1===t.times?"una volta":`${t.times} volte`}, l'ultima il
                ${new Date(t.last).toLocaleDateString("it-IT")}</span></div>
              ${t.rating?x`<div>${Jt(t.rating)} <span class="note">${Zt(t.rating)}</span></div>`:A}
              ${t.notes?x`<div class="note italic">«${t.notes}»</div>`:A}
            </div>`)}`:A}

      ${t.wished.length?x`<div class="section">Nella lista dei desideri</div>
            ${t.wished.map(t=>x`<div class="found"><b>${Nt(t)}</b>
              ${"rebuy"===t.source?x`<span class="pill gold">da ricomprare</span>`:A}</div>`)}`:A}

      <div class="acts">
        ${t.cellar.length?x`<button class="btn small" @click=${this._light}>💡 Illumina</button>`:A}
        ${r?A:x`<button class="btn small" @click=${this._wish}>♡ Aggiungi ai desideri</button>`}
        <button class="btn small primary" @click=${()=>this.dispatchEvent(new CustomEvent("buy",{detail:{wine:e}}))}>
          🛒 L'ho comprato</button>
      </div>
    `}};le.styles=[Ht,rt`
      .ask {
        display: flex;
        gap: 14px;
        align-items: stretch;
      }
      .shot {
        flex: none;
        width: 110px;
        min-height: 110px;
        border-radius: 14px;
        border: 1px dashed rgba(255, 255, 255, 0.25);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        overflow: hidden;
        position: relative;
        font-size: 1.6em;
        text-align: center;
      }
      .shot.off {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .shot img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.45;
      }
      .shot-label {
        font-size: 0.5em;
        position: relative;
        padding: 0 6px;
      }
      .shot input,
      .gallery input {
        display: none;
      }
      .shot-wrap {
        flex: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .gallery {
        font-size: 0.8em;
        padding: 3px 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        cursor: pointer;
        white-space: nowrap;
      }
      .gallery.off {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .by-name {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
      }
      .by-name .row {
        display: flex;
        gap: 8px;
      }
      .dish {
        flex: 1;
        min-width: 0;
        box-sizing: border-box;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid var(--tb-line, var(--divider-color));
        background: rgba(255, 255, 255, 0.04);
        color: var(--primary-text-color);
        font: inherit;
      }
      .waiting {
        margin-top: 16px;
        animation: pulse 1.4s ease-in-out infinite;
      }
      @keyframes pulse {
        50% {
          opacity: 0.45;
        }
      }
      .seen {
        display: flex;
        gap: 12px;
        align-items: center;
        margin-top: 18px;
      }
      .mini {
        width: 18px;
        flex: none;
      }
      .mini svg {
        width: 100%;
        display: block;
        overflow: visible;
      }
      .seen-title {
        font-weight: 600;
        font-size: 1.05em;
      }
      .verdict {
        margin: 12px 0 4px;
        padding: 12px 14px;
        border-radius: 12px;
        font-weight: 600;
      }
      .verdict.yes {
        background: rgba(46, 125, 50, 0.18);
        color: #a5d6a7;
      }
      .verdict.almost {
        background: rgba(227, 179, 65, 0.14);
        color: #e3b341;
      }
      .verdict.no {
        background: rgba(255, 255, 255, 0.05);
      }
      .found {
        padding: 8px 0;
        border-bottom: 1px solid var(--tb-line, var(--divider-color));
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .pill {
        font-size: 0.72em;
        padding: 1px 7px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        margin-left: 6px;
      }
      .pill.gold {
        background: rgba(227, 179, 65, 0.2);
        color: #e3b341;
      }
      .italic {
        font-style: italic;
      }
      .acts {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: flex-end;
        margin-top: 14px;
      }
      @media (max-width: 480px) {
        .ask {
          flex-direction: column;
        }
        .shot {
          width: 100%;
          min-height: 90px;
        }
      }
    `],t([zt({attribute:!1})],le.prototype,"card",void 0),t([zt({attribute:!1})],le.prototype,"data",void 0),t([Mt()],le.prototype,"_text",void 0),t([Mt()],le.prototype,"_busy",void 0),t([Mt()],le.prototype,"_photo",void 0),t([Mt()],le.prototype,"_result",void 0),le=t([St("tb-check-dialog")],le);let de=class extends kt{constructor(){super(...arguments),this._config={type:"custom:tapon-card"},this._data=null,this._error="",this._typeFilter="",this._query="",this._dialog=null,this._moving=null,this._toast="",this._subscribing=!1,this._toastSeq=0,this._drag=null,this._justDropped=!1,this._scrollBox=null,this._scrollRaf=0,this._startMove=t=>{this._moving=t.detail.bottle,this._dialog=null},this._blockScroll=t=>{this._drag&&t.preventDefault()},this._pointerMove=t=>{const e=this._press;if(e&&t.pointerId===e.id){if(!this._drag){const i=Math.hypot(t.clientX-e.x,t.clientY-e.y);if(e.mouse&&i>6?this._beginDrag():i>10&&this._cancelPress(),!this._drag)return}t.preventDefault(),this._drag={...this._drag,x:t.clientX,y:t.clientY,target:this._slotAt(t.clientX,t.clientY)}}},this._pointerUp=t=>{if(!this._press||t.pointerId!==this._press.id)return;const e=this._drag;if(this._cancelPress(),this._endDrag(),!e)return;this._justDropped=!0,setTimeout(()=>this._justDropped=!1,50);const i=this._slotAt(t.clientX,t.clientY),s=e.bottle;if(!i)return;const[a,o,r]=i.split("|");if(a===s.rack_id&&Number(o)===s.row&&Number(r)===s.col)return;const n=this._data?.bottles.find(t=>t.rack_id===a&&t.row===Number(o)&&t.col===Number(r));this.ws({type:"tapon/move_bottle",bottle_id:s.id,rack_id:a,row:Number(o),col:Number(r)}).then(()=>this.toast(n?`Scambiate: ${Nt(s)} ↔ ${Nt(n)}`:`${Nt(s)} spostata`))},this._pointerCancel=()=>{this._cancelPress(),this._endDrag()},this._autoScroll=()=>{if(!this._drag)return;const t=this._scrollBox;if(t){const e=t===document.scrollingElement?{top:0,bottom:window.innerHeight}:t.getBoundingClientRect(),i=this._drag.y,s=70,a=i<e.top+s?-Math.ceil((e.top+s-i)/6):i>e.bottom-s?Math.ceil((i-(e.bottom-s))/6):0;a&&(t.scrollTop+=a,this._drag={...this._drag,target:this._slotAt(this._drag.x,this._drag.y)})}this._scrollRaf=requestAnimationFrame(this._autoScroll)}}setConfig(t){this._config={...t}}static getStubConfig(){return{type:"custom:tapon-card"}}getCardSize(){return 8}getGridOptions(){return{columns:"full",min_columns:6}}connectedCallback(){super.connectedCallback(),this.addEventListener("touchmove",this._blockScroll,{passive:!1}),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("touchmove",this._blockScroll),this._endDrag(),clearTimeout(this._retryTimer),this._unsub?.(),this._unsub=void 0}updated(t){t.has("hass")&&this.hass&&!this._unsub&&!this._subscribing&&this._subscribe()}async _subscribe(){if(!this._unsub&&!this._subscribing&&this.hass?.connection){this._subscribing=!0;try{this._unsub=await this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=""},{type:"tapon/subscribe"})}catch(t){this._error="unknown_command"===t?.code?"L'integrazione Tapon non è installata: aggiungila da Impostazioni → Dispositivi e servizi.":`Impossibile caricare la cantina: ${t?.message||t}`,clearTimeout(this._retryTimer),this._retryTimer=window.setTimeout(()=>{this.isConnected&&!this._unsub&&this._subscribe()},15e3)}finally{this._subscribing=!1}}}async ws(t){try{return await this.hass.callWS(t)}catch(t){throw this.toast(t?.message||"Operazione non riuscita"),t}}toast(t){this._toast=t,this._toastSeq++,clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>this._toast="",3500)}_onCell(t,e,i,s){if(!this._justDropped)if(this._data?.inventory)s&&this.ws({type:"tapon/take_code",code:`tapon-${s.code}`});else{if(this._moving){const a=this._moving;if(this._moving=null,s?.id===a.id)return;return void this.ws({type:"tapon/move_bottle",bottle_id:a.id,rack_id:t.id,row:e,col:i}).then(()=>this.toast(s?"Bottiglie scambiate di posto":"Bottiglia spostata"))}this._dialog=s?{kind:"bottle",bottleId:s.id}:{kind:"add",rackId:t.id,row:e,col:i}}}_pressStart(t,e){if(this._data?.inventory||this._moving||"mouse"===t.pointerType&&0!==t.button)return;this._cancelPress();const i="mouse"===t.pointerType,s=t.pointerId,a=i?0:window.setTimeout(()=>this._beginDrag(),350);this._press={bottle:e,id:s,x:t.clientX,y:t.clientY,timer:a,mouse:i},window.addEventListener("pointermove",this._pointerMove,{passive:!1}),window.addEventListener("pointerup",this._pointerUp),window.addEventListener("pointercancel",this._pointerCancel)}_cancelPress(){this._press&&clearTimeout(this._press.timer),this._press=void 0,this._drag||this._unlisten()}_unlisten(){window.removeEventListener("pointermove",this._pointerMove),window.removeEventListener("pointerup",this._pointerUp),window.removeEventListener("pointercancel",this._pointerCancel)}_beginDrag(){const t=this._press;t&&(clearTimeout(t.timer),this._drag={bottle:t.bottle,x:t.x,y:t.y,target:null},this._scrollBox=this._findScrollBox(),navigator.vibrate?.(15),this._autoScroll())}_endDrag(){cancelAnimationFrame(this._scrollRaf),this._scrollBox=null,this._drag&&(this._drag=null),this._unlisten()}_slotAt(t,e){const i=this.renderRoot,s=i.elementFromPoint?.(t,e)||null,a=s?.closest?.(".cell");return a?.dataset.slot||null}_findScrollBox(){let t=this;for(;t;)if(t=t.assignedSlot||t.parentNode||t.host||null,t instanceof HTMLElement){const e=getComputedStyle(t).overflowY;if(("auto"===e||"scroll"===e)&&t.scrollHeight>t.clientHeight+4)return t}return document.scrollingElement||null}_renderGhost(){const t=this._drag;return t?x`<div class="ghost" popover="manual" ${tt} style="left:${t.x}px;top:${t.y}px">
      ${Gt(t.bottle.type,t.bottle.alert)}
      <span>${Nt(t.bottle)}</span>
    </div>`:A}render(){const t=this._data;return x`
      <ha-card>
        ${Yt}
        ${this._error?x`<div class="empty">${this._error}</div>`:t?this._renderBody(t):x`<div class="empty">Carico la cantina…</div>`}
        ${this._renderGhost()}
        ${this._toast?Pt(this._toastSeq,x`<div class="toast" popover="manual" ${tt}>${this._toast}</div>`):A}
      </ha-card>
      ${t?this._renderDialog(t):A}
    `}_renderBody(t){const e=t.bottles.length,i=t.racks.reduce((t,e)=>t+Tt(e),0),s=t.bottles.filter(t=>"closing"===t.alert).length,a=t.bottles.filter(t=>"past"===t.alert).length,o=t.bottles.filter(t=>!t.rack_id&&!t.opened_at),r=t.bottles.filter(t=>t.opened_at).sort((t,e)=>(e.opened_days??0)-(t.opened_days??0)),n=Object.fromEntries(Object.keys(t.types).map(e=>[e,t.bottles.filter(t=>t.type===e).length])),l=Math.round(Number(this._config.columns))||0,d=l?Math.max(1,Math.min(6,l,t.racks.length||1)):0;return x`
      <div class="header">
        <div class="title">
          <span class="logo">🍷</span>
          <div>
            <div class="name">${this._config.title||"Tapon"}</div>
            <div class="sub">${e} bottiglie · ${i-t.racks.reduce((e,i)=>e+this._inRack(t,i).length,0)} posti liberi${this._renderValue(t)}</div>
          </div>
        </div>
        ${this._renderClimate(t)}
        <div class="actions">
          <button class="btn primary" @click=${()=>this._dialog={kind:"add",rackId:null,row:null,col:null}}>
            ＋ Aggiungi
          </button>
          <button class="btn" title="Che vino apro con questo piatto?" @click=${()=>this._dialog={kind:"pair"}}>🍽 Abbina</button>
          <button class="btn" title="In enoteca: ce l'ho già?" @click=${()=>this._dialog={kind:"check"}}>📷 Ce l'ho?</button>
          <button class="btn" title="Lista dei desideri" @click=${()=>this._dialog={kind:"wishlist"}}>
            ♡ Desideri${t.wishlist?.length?x` <span class="count">${t.wishlist.length}</span>`:A}
          </button>
          <button class="btn" title="Storico" @click=${()=>this._dialog={kind:"history"}}>🕓 Storico</button>
          <button class="btn" title="Scaffali e impostazioni" @click=${()=>this._dialog={kind:"racks"}}>⚙︎</button>
        </div>
      </div>

      ${s||a?x`<div class="banner">
            ${s?x`<span>🍷 <b>${s}</b> da bere presto</span>`:A}
            ${a?x`<span>⚠️ <b>${a}</b> oltre la finestra di beva</span>`:A}
            <span class="hint">cartellino dorato: da bere presto · rosso: oltre la finestra</span>
          </div>`:A}

      ${t.inventory?this._renderInventoryBanner(t,t.inventory):A}

      ${this._moving?x`<div class="banner moving">
            Tocca la nuova posizione per <b>${Nt(this._moving)}</b>
            <button class="btn small" @click=${()=>this._moving=null}>Annulla</button>
          </div>`:A}

      <div class="filters">
        <button class="chip ${this._typeFilter?"":"active"}" @click=${()=>this._typeFilter=""}>Tutti ${e}</button>
        ${Object.entries(t.types).map(([t,e])=>x`<button
            class="chip ${this._typeFilter===t?"active":""}"
            @click=${()=>this._typeFilter=this._typeFilter===t?"":t}
          ><span class="dot" style="background:${e.color}"></span>${e.label} ${n[t]||0}</button>`)}
        <input class="search" type="search" placeholder="Cerca vino, produttore, annata…"
          .value=${this._query} @input=${t=>this._query=t.target.value} />
        ${this._renderLightButton(t)}
      </div>

      ${t.highlight?.groups.length?this._renderLitBanner(t):A}

      <div class="racks ${d?"fixed":""}" style=${d?`--tb-columns:${d}`:""}>
        ${t.racks.map(e=>this._renderRack(t,e))}
      </div>

      ${r.length?x`<div class="unplaced">
            <div class="section-title">🍾 Aperte (${r.length})</div>
            <div class="list">
              ${r.map(e=>x`<button class="list-item opened ${e.opened_state||""}"
                  @click=${()=>this._dialog={kind:"bottle",bottleId:e.id}}>
                  <span class="dot" style="background:${t.types[e.type]?.color}"></span>${Nt(e)}
                  <span class="od">${qt(e)}</span>
                </button>`)}
            </div>
          </div>`:A}
      ${o.length?x`<div class="unplaced">
            <div class="section-title">Da sistemare (${o.length})</div>
            <div class="list">
              ${o.map(e=>x`<button class="list-item ${this._dims(e)?"dim":""} ${this._drag?.bottle.id===e.id?"dragging":""}"
                  @pointerdown=${t=>this._pressStart(t,e)}
                  @contextmenu=${t=>t.preventDefault()}
                  @click=${()=>!this._justDropped&&(this._dialog={kind:"bottle",bottleId:e.id})}>
                  <span class="dot" style="background:${t.types[e.type]?.color}"></span>${Nt(e)}
                </button>`)}
            </div>
          </div>`:A}
      ${t.racks.length?A:x`<div class="empty">Nessuno scaffale: creane uno da ⚙︎.</div>`}
    `}_renderLightButton(t){if(!this._query.trim()&&!this._typeFilter)return A;const e=t.bottles.filter(t=>!this._dims(t));if(!e.length||t.inventory)return A;const i=[this._typeFilter?t.types[this._typeFilter]?.label:"",this._query.trim()].filter(Boolean).join(" · ");return x`<button class="btn small light-btn" title="Evidenzia sullo scaffale finché non ne prendi una"
      @click=${async()=>{await this.ws({type:"tapon/highlight",source:"search",query:i,groups:[{label:i,color:jt,bottle_ids:e.map(t=>t.id)}]}),this._query="",this._typeFilter=""}}>💡 Illumina ${e.length}</button>`}_renderLitBanner(t){const e=t.highlight;return x`<div class="banner lit">
      <span>💡</span>
      <div class="legend">
        ${e.groups.map(t=>x`<span class="lg"><span class="lgdot" style="--hl:${t.color}"></span>${t.label||"Selezione"}
          <span class="muted">${t.bottle_ids.length}</span></span>`)}
      </div>
      <span class="hint">restano accese finché non ne prendi una</span>
      <button class="btn small" @click=${()=>this.ws({type:"tapon/highlight_clear"})}>Spegni</button>
    </div>`}_renderInventoryBanner(t,e){const i=t.racks.find(t=>t.id===e.rack_id),s=e.last;return x`<div class="banner inventory">
      <div class="inv-text">
        <b>📋 Inventario${i?` · ${i.name}`:""}</b>
        <span class="inv-count">${e.seen}/${e.total} trovate</span>
        ${s?x`<span class="hint">Ultima: ${s.name?`${s.name}${s.vintage?` ${s.vintage}`:""} `:""}${{ok:"✓",again:"↺ già contata",misplaced:"⚠ fuori posto",found_taken:"↩ risultava già tolta",unknown:"? codice sconosciuto"}[s.result]||""}</span>`:x`<span class="hint">Scansiona i QR, o tocca le bottiglie che vedi</span>`}
      </div>
      <div class="inv-progress"><span style="width:${e.total?Math.round(e.seen/e.total*100):0}%"></span></div>
      <div class="inv-actions">
        <button class="btn small" @click=${()=>this.ws({type:"tapon/inventory_stop"}).then(()=>this.toast("Inventario annullato"))}>Annulla</button>
        <button class="btn small primary" @click=${async()=>{const t=await this.ws({type:"tapon/inventory_stop"});this._dialog={kind:"inventory",report:t.inventory}}}>Fine: vedi risultato</button>
      </div>
    </div>`}_renderValue(t){const e=t.value;if(!e||!e.priced)return A;const i=e.total.toLocaleString("it-IT",{style:"currency",currency:"EUR",maximumFractionDigits:0}),s=e.bottles-e.priced;return x` · <span class="value" title=${s?`Valore delle ${e.priced} bottiglie con prezzo (${s} senza prezzo)`:"Valore della cantina"}>${i}${s?"*":""}</span>`}_renderClimate(t){const e=t.climate;if(!e||!e.temperature_entity&&!e.humidity_entity)return A;const i=(t,e,i,s,a,o)=>{if(!t)return A;const r=this.hass?.states?.[t],n=r?Number(r.state):NaN,l=!isNaN(n),d=l?n<s?"low":n>a?"high":"ok":"na",c=l?n.toLocaleString("it-IT",{maximumFractionDigits:1}):"—";return x`<button class="climate ${d}" title=${"ok"===d?`${o} ideale (${s}–${a} ${i})`:"na"===d?`${o} non disponibile`:`${o} troppo ${"low"===d?"bassa":"alta"}: ideale ${s}–${a} ${i}`}
        @click=${()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}>
        <span class="ci">${e}</span><b>${c}</b><span class="cu">${i}</span>
      </button>`};return x`<div class="climates">
      ${i(e.temperature_entity,"🌡","°C",e.temperature_min,e.temperature_max,"Temperatura")}
      ${i(e.humidity_entity,"💧","%",e.humidity_min,e.humidity_max,"Umidità")}
    </div>`}_invClass(t,e){const i=t.inventory;return!i||i.rack_id&&e.rack_id!==i.rack_id?"":i.missing.includes(e.id)?"unseen":"seen"}_inRack(t,e){return t.bottles.filter(t=>t.rack_id===e.id&&null!=t.row&&null!=t.col)}_dims(t){return this._typeFilter&&t.type!==this._typeFilter||!function(t,e){if(!e)return!0;const i=Ut([t.name,t.producer,t.vintage,t.region,t.country,t.grape,t.notes,t.code].filter(Boolean).join(" "));return Ut(e).split(/\s+/).every(t=>i.includes(t))}(t,this._query)}_renderRack(t,e){const i=this._inRack(t,e),s=new Map(i.map(t=>[`${t.row}:${t.col}`,t])),a=Rt(e),o=new Map;for(const e of t.highlight?.groups||[])for(const t of e.bottle_ids)o.has(t)||o.set(t,e.color);return x`
      <div class="rack ${o.size?"lighting":""}">
        <div class="rack-head"><span>${e.name}</span><span class="muted">${i.length}/${Tt(e)}</span></div>
        <div class="shelves">
          ${a.map((i,a)=>x`<div class="shelf">
            <div class="grid" style="grid-template-columns: repeat(${i}, minmax(0, 34px))">
              ${Array.from({length:i},(i,r)=>{const n=s.get(`${a}:${r}`),l=`${e.id}|${a}|${r}`,d=this._drag?.bottle.id;return x`<button
                  data-slot=${l}
                  class="cell ${n?"full":"free"} ${d&&d===n?.id?"dragging":""} ${d&&this._drag?.target===l&&d!==n?.id?n?"drop swap":"drop":""} ${n&&this._dims(n)?"dim":""} ${n&&this._moving?.id===n.id?"moving":""} ${n?.reserved_for?"reserved":""} ${n?this._invClass(t,n):""} ${n&&o.has(n.id)?"lit":""}"
                  style=${n&&o.has(n.id)?`--hl:${o.get(n.id)}`:""}
                  title=${n?`${Nt(n)}${n.producer?` · ${n.producer}`:""}${n.reserved_for?` · 🔒 ${n.reserved_for}`:""}`:`Mensola ${a+1}, posto ${r+1}: libero`}
                  @click=${()=>this._onCell(e,a,r,n)}
                  @pointerdown=${n?t=>this._pressStart(t,n):null}
                  @contextmenu=${t=>n&&t.preventDefault()}
                >${n?Gt(n.type,n.alert):Vt}</button>`})}
            </div>
            <div class="board"></div>
          </div>`)}
        </div>
      </div>
    `}_renderDialog(t){const e=this._dialog;if(!e)return A;const i=()=>this._dialog=null;switch(e.kind){case"add":return x`<tb-add-dialog .card=${this} .data=${t} .rackId=${e.rackId} .row=${e.row} .col=${e.col}
          .mode=${e.mode||"cellar"} .prefill=${e.prefill||null} .wishId=${e.wishId||null} @close=${i}></tb-add-dialog>`;case"wishlist":return x`<tb-wishlist-dialog .card=${this} .data=${t} @close=${i}
          @add-wish=${()=>this._dialog={kind:"add",rackId:null,row:null,col:null,mode:"wish"}}
          @buy=${t=>this._dialog={kind:"add",rackId:null,row:null,col:null,mode:"cellar",prefill:t.detail.wish,wishId:t.detail.wish.id}}></tb-wishlist-dialog>`;case"check":return x`<tb-check-dialog .card=${this} .data=${t} @close=${i}
          @buy=${t=>this._dialog={kind:"add",rackId:null,row:null,col:null,mode:"cellar",prefill:t.detail.wine}}></tb-check-dialog>`;case"inventory":return x`<tb-inventory-dialog .card=${this} .data=${t} .report=${e.report} @close=${i}
          @open-bottle=${t=>this._dialog={kind:"bottle",bottleId:t.detail.bottleId}}></tb-inventory-dialog>`;case"bottle":{const s=t.bottles.find(t=>t.id===e.bottleId);return s?x`<tb-bottle-dialog .card=${this} .data=${t} .bottle=${s} @close=${i} @move=${this._startMove}></tb-bottle-dialog>`:A}case"racks":return x`<tb-racks-dialog .card=${this} .data=${t} @close=${i}></tb-racks-dialog>`;case"pair":return x`<tb-pair-dialog .card=${this} .data=${t} @close=${i}
          @open-bottle=${t=>this._dialog={kind:"bottle",bottleId:t.detail.bottleId}}></tb-pair-dialog>`;case"history":return x`<tb-history-dialog .card=${this} .data=${t} @close=${i}></tb-history-dialog>`}}};de.styles=[Ht,rt`
      :host {
        display: block;
        min-width: 0;
        max-width: 100%;
      }
      ha-card {
        overflow: hidden;
        position: relative;
        container-type: inline-size;
        container-name: tb;
        max-width: 100%;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 16px 16px 8px;
        flex-wrap: wrap;
      }
      .title {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .logo {
        font-size: 1.8em;
      }
      .name {
        font-family: "Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif;
        font-size: 1.55em;
        font-weight: 600;
        letter-spacing: 0.01em;
      }
      .value {
        color: #e3b341;
        font-variant-numeric: tabular-nums;
      }
      .sub,
      .muted {
        color: var(--secondary-text-color);
        font-size: 0.85em;
      }
      .climates {
        display: flex;
        gap: 6px;
        margin-left: auto;
        margin-right: 6px;
      }
      .climate {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        padding: 7px 12px;
        border-radius: 999px;
        border: 1px solid var(--tb-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--tb-ink, var(--primary-text-color));
        font: inherit;
        cursor: pointer;
      }
      .climate b {
        font-size: 1.05em;
        font-variant-numeric: tabular-nums;
      }
      .climate .cu,
      .climate .ci {
        font-size: 0.8em;
        color: var(--tb-ink-2);
      }
      .climate.low,
      .climate.high {
        border-color: rgba(255, 160, 0, 0.6);
        background: rgba(255, 160, 0, 0.12);
      }
      .climate.na {
        opacity: 0.5;
      }
      @container tb (max-width: 599px) {
        .climates {
          margin-left: 0;
          order: 3;
          width: 100%;
        }
      }
      .actions {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .banner {
        margin: 4px 16px 8px;
        padding: 8px 12px;
        border-radius: 10px;
        background: rgba(255, 152, 0, 0.12);
        display: flex;
        gap: 14px;
        flex-wrap: wrap;
        align-items: center;
        font-size: 0.9em;
      }
      .banner.moving {
        background: rgba(33, 150, 243, 0.15);
        justify-content: space-between;
      }
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85em;
      }
      .filters {
        display: flex;
        gap: 6px;
        padding: 4px 16px 10px;
        flex-wrap: wrap;
        align-items: center;
      }
      .search {
        flex: 1 1 180px;
        min-width: 150px;
        padding: 7px 10px;
        border-radius: 18px;
        border: 1px solid var(--divider-color);
        background: var(--card-background-color);
        color: var(--primary-text-color);
        font: inherit;
      }
      .racks {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
        gap: 14px;
        padding: 4px 16px 16px;
      }
      /* Colonne decise dalla larghezza reale della scheda (non dello schermo):
         al massimo --tb-columns, ma vanno a capo quando ogni rastrelliera
         scenderebbe sotto i 240px (es. barra laterale di HA aperta). */
      .racks.fixed {
        grid-template-columns: repeat(
          auto-fit,
          minmax(max(min(240px, 100%), calc((100% - (var(--tb-columns) - 1) * 14px) / var(--tb-columns))), 1fr)
        );
      }
      .rack {
        min-width: 0;
        border-radius: 18px;
        padding: 14px 14px 18px;
        background:
          radial-gradient(120% 60% at 50% 0%, rgba(255, 255, 255, 0.06), transparent 60%),
          linear-gradient(180deg, #1d1a1a, #121011);
        border: 1px solid rgba(255, 255, 255, 0.06);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .rack-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        color: #f1e9df;
        font-weight: 600;
        letter-spacing: 0.02em;
        padding: 0 2px 14px;
      }
      .rack-head .muted {
        color: #9b928a;
        font-variant-numeric: tabular-nums;
      }
      .shelves {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .shelf {
        position: relative;
      }
      .board {
        height: 5px;
        margin: 2px -6px 0;
        border-radius: 2px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04) 60%, rgba(0, 0, 0, 0.4));
        box-shadow: 0 6px 10px rgba(0, 0, 0, 0.35);
      }
      .grid {
        display: grid;
        gap: 7px;
        justify-content: center;
      }
      .cell {
        aspect-ratio: 24 / 64;
        border: none;
        background: none;
        padding: 0;
        cursor: pointer;
        position: relative;
        transition: transform 0.18s ease, opacity 0.2s, filter 0.2s;
      }
      .cell svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .cell.full {
        filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.5));
      }
      .cell.full:hover {
        transform: translateY(-5px);
        filter: drop-shadow(0 10px 8px rgba(0, 0, 0, 0.6));
      }
      .cell.free:hover svg path {
        fill: rgba(255, 255, 255, 0.08);
        stroke: rgba(255, 255, 255, 0.45);
      }
      .cell .tag {
        transform-box: fill-box;
        transform-origin: 0 0;
        animation: tb-sway 4s ease-in-out infinite;
      }
      @keyframes tb-sway {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(-4deg); }
      }
      .light-btn {
        flex: none;
      }
      .banner.lit {
        background: rgba(255, 226, 176, 0.08);
        border: 1px solid rgba(255, 226, 176, 0.18);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        flex: 1;
      }
      .lg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .lgdot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--hl);
        box-shadow: 0 0 8px 2px var(--hl);
      }
      .rack.lighting .cell.full:not(.lit) {
        opacity: 0.35;
      }
      .cell.lit {
        z-index: 1;
        filter: drop-shadow(0 0 5px var(--hl)) drop-shadow(0 0 12px var(--hl));
        animation: tb-glow 2.2s ease-in-out infinite;
      }
      .cell.lit::before {
        content: "";
        position: absolute;
        left: -40%;
        right: -40%;
        bottom: -10px;
        height: 14px;
        border-radius: 50%;
        background: radial-gradient(closest-side, var(--hl), transparent);
        opacity: 0.85;
        pointer-events: none;
      }
      @keyframes tb-glow {
        50% {
          filter: drop-shadow(0 0 3px var(--hl)) drop-shadow(0 0 7px var(--hl));
        }
      }
      .cell.reserved::after {
        content: "🔒";
        position: absolute;
        top: -2px;
        right: -4px;
        font-size: 9px;
        filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.8));
      }
      .cell.unseen {
        opacity: 0.28;
        filter: grayscale(0.6);
      }
      .cell.seen::before {
        content: "✓";
        position: absolute;
        left: 50%;
        bottom: -3px;
        transform: translateX(-50%);
        z-index: 1;
        font-size: 10px;
        font-weight: 700;
        line-height: 14px;
        width: 14px;
        border-radius: 50%;
        text-align: center;
        background: #2e7d32;
        color: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
      }
      .count {
        display: inline-block;
        min-width: 18px;
        padding: 0 5px;
        border-radius: 999px;
        background: rgba(227, 179, 65, 0.2);
        color: #e3b341;
        font-size: 0.8em;
        line-height: 18px;
        text-align: center;
      }
      .banner.inventory {
        background: rgba(46, 125, 50, 0.16);
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
      }
      .inv-text {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        align-items: baseline;
      }
      .inv-count {
        font-variant-numeric: tabular-nums;
      }
      .inv-progress {
        height: 4px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .inv-progress span {
        display: block;
        height: 100%;
        background: #4caf50;
        transition: width 0.3s ease;
      }
      .inv-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .cell.dim {
        opacity: 0.15;
        filter: grayscale(0.7);
      }
      .cell,
      .list-item {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .cell.dragging,
      .list-item.dragging {
        opacity: 0.25;
      }
      .cell.drop svg path {
        fill: rgba(216, 180, 106, 0.25);
        stroke: var(--tb-gold, #d8b46a);
      }
      .cell.drop {
        transform: translateY(-4px);
      }
      .cell.swap {
        outline: 2px dashed var(--tb-gold, #d8b46a);
        outline-offset: 2px;
        border-radius: 4px;
      }
      .ghost[popover] {
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        overflow: visible;
        pointer-events: none;
        transform: translate(-50%, -85%) rotate(-8deg);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        color: #fff;
      }
      .ghost svg {
        width: 30px;
        height: 80px;
        filter: drop-shadow(0 12px 10px rgba(0, 0, 0, 0.6));
      }
      .ghost span {
        font-size: 0.75em;
        background: rgba(0, 0, 0, 0.7);
        padding: 2px 8px;
        border-radius: 999px;
        white-space: nowrap;
        transform: rotate(8deg);
      }
      .cell.moving {
        outline: 2px solid #2196f3;
        outline-offset: 2px;
        border-radius: 4px;
      }
      .unplaced {
        padding: 0 16px 16px;
      }
      .section-title {
        font-weight: 600;
        margin-bottom: 6px;
      }
      .list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .list-item {
        display: flex;
        align-items: center;
        gap: 6px;
        border: 1px solid var(--divider-color);
        background: none;
        color: inherit;
        border-radius: 16px;
        padding: 5px 10px;
        cursor: pointer;
        font: inherit;
      }
      .list-item .od {
        font-size: 0.8em;
        color: var(--secondary-text-color);
      }
      .list-item.opened.today {
        border-color: rgba(227, 179, 65, 0.6);
      }
      .list-item.opened.today .od {
        color: #e3b341;
      }
      .list-item.opened.late {
        border-color: rgba(229, 57, 53, 0.6);
      }
      .list-item.opened.late .od {
        color: #ef7a77;
      }
      .list-item.dim {
        opacity: 0.3;
      }
      .empty {
        padding: 24px 16px;
        text-align: center;
        color: var(--secondary-text-color);
      }
      .toast {
        position: fixed;
        left: 50%;
        bottom: 28px;
        max-width: min(520px, 90vw);
        text-align: center;
        transform: translateX(-50%);
        background: rgba(20, 16, 17, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(8px);
        color: #f2ebe3;
        padding: 10px 18px;
        border-radius: 999px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        z-index: 1001;
        font-size: 0.9em;
        z-index: 2;
      }
      .toast[popover] {
        inset: auto auto 28px 50%;
        margin: 0;
        width: max-content;
        height: auto;
        overflow: visible;
      }
    `],t([zt({attribute:!1})],de.prototype,"hass",void 0),t([Mt()],de.prototype,"_config",void 0),t([Mt()],de.prototype,"_data",void 0),t([Mt()],de.prototype,"_error",void 0),t([Mt()],de.prototype,"_typeFilter",void 0),t([Mt()],de.prototype,"_query",void 0),t([Mt()],de.prototype,"_dialog",void 0),t([Mt()],de.prototype,"_moving",void 0),t([Mt()],de.prototype,"_toast",void 0),t([Mt()],de.prototype,"_toastSeq",void 0),t([Mt()],de.prototype,"_drag",void 0),de=t([St("tapon-card")],de),window.customCards=window.customCards||[],window.customCards.push({type:"tapon-card",name:"Tapon",description:"La tua cantina: scaffali, bottiglie, QR e finestre di beva",preview:!1});export{de as TaponCard};
