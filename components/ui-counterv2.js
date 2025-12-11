class UICounterV2 extends HTMLElement {
  static get observedAttributes() {
    return ["start", "min", "max", "shadow"];
  }
  constructor() {
    super();
    this.value = 0;
    this.useShadow = false;
    this.increment = this.increment.bind(this);
    this.decrement = this.decrement.bind(this);
  }
  connectedCallback() {
    this.useShadow = this.hasAttribute("shadow");
    this.root = this.useShadow ? this.attachShadow({ mode: "closed" }) : this;
    this.render();
    this.bindEvents();
  }
  disconnectedCallback() {
    this.unbindEvents();
  }
  attributeChangedCallback() {
    this.render();
  }
  increment() {
    this.changeValue(1);
  }
  decrement() {
    this.changeValue(-1);
  }
  changeValue(delta) {
    const min = this.getAttribute("min") ?? -Infinity;
    const max = this.getAttribute("max") ?? Infinity;
    let next = this.value + delta;
    this.value = Math.max(min, Math.min(max, next));
    this.updateValue();
    this.dispatchEvent(
      new CustomEvent("counter-change", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      })
    );
  }
  bindEvents() {
    this.root
      .querySelector(".inc")
      .addEventListener("button-click", this.increment);
    this.root
      .querySelector(".dec")
      .addEventListener("button-click", this.decrement);
  }
  unbindEvents() {
    if (!this.root) return;
    this.root
      .querySelector(".inc")
      ?.removeEventListener("button-click", this.increment);

    this.root
      .querySelector(".dec")
      ?.removeEventListener("button-click", this.decrement);
  }
  updateValue() {
    const el = this.root.querySelector(".value");
    if (el) el.textContent = this.value;
  }
  render() {
    const TW = `
        :host {
        color: initial;
        font-weight: initial;
        font-family: initial;
      }
        .flex { display:flex; }
        .gap-2 { gap: .5rem; }
        .items-center { align-items:center; }
        .px-3 { padding-left:.75rem; padding-right:.75rem; }
        .py-1 { padding-top:.25rem; padding-bottom:.25rem; }
        .rounded { border-radius: .375rem; }
        .border { border: 1px solid #d1d5db; }
        .text-center { text-align:center; }
        .min-w-8 { min-width:2rem; }
        `;

    this.value = parseInt(this.getAttribute("start")) || 0;

    this.root.innerHTML = `
      <style>${TW}</style>

      <div class="flex items-center gap-2">
        <ui-button variant="primary" size="sm" class="dec">-</ui-button>
        <div class="value min-w-8 text-center">${this.value}</div>
        <ui-button variant="primary" size="sm" class="inc">+</ui-button>
      </div>
    `;
  }
}

customElements.define("ui-counter-v2", UICounterV2);
