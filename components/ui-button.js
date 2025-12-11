class UIButton extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "size", "disabled"];
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.handleClick = this.handleClick.bind(this);
  }
  connectedCallback() {
    this.render();
    this.shadowRoot
      .querySelector("button")
      .addEventListener("click", this.handleClick);
  }
  disconnectedCallback() {
    this.shadowRoot
      .querySelector("button")
      .removeEventListener("click", this.handleClick);
  }
  handleClick(e) {
    this.dispatchEvent(
      new CustomEvent("button-click", { bubbles: true, composed: true })
    );
  }
  render() {
    const variant = this.getAttribute("variant") || "primary";
    const size = this.getAttribute("size") || "md";
    const disabled = this.hasAttribute("disabled");

    const TW = `
      .rounded { border-radius: 0.375rem; }
      .font-medium { font-weight: 500; }
      .cursor-not-allowed { cursor: not-allowed; }
      .opacity-50 { opacity: 0.5; }
      .px-2 { padding-left: .5rem; padding-right: .5rem; }
      .py-1 { padding-top: .25rem; padding-bottom: .25rem; }
      .px-4 { padding-left: 1rem; padding-right: 1rem; }
      .py-2 { padding-top: .5rem; padding-bottom: .5rem; }
      .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
      .py-3 { padding-top: .75rem; padding-bottom: .75rem; }
      .text-white { color: white; }
      .text-black { color: black; }
      .bg-blue-600 { background-color: #2563eb; }
      .bg-gray-200 { background-color: #e5e7eb; }
      .bg-red-600 { background-color: #dc2626; }
      .hover\\:bg-blue-700:hover { background-color: #1d4ed8; }
      .hover\\:bg-gray-300:hover { background-color: #d1d5db; }
      .hover\\:bg-red-700:hover { background-color: #b91c1c; }
    `;

    const variants = {
      primary: "bg-blue-600 hover:bg-blue-700 text-white",
      secondary: "bg-gray-200 hover:bg-gray-300 text-black",
      danger: "bg-red-600 hover:bg-red-700 text-white",
    };
    const sizeClasses = {
      sm: "px-2 py-1",
      md: "px-4 py-2",
      lg: "px-6 py-3",
    };

    this.shadowRoot.innerHTML = `
      <style>
        ${TW}
        .text-sm { font-size: 0.875rem; }
        .text-lg { font-size: 1rem; }
        button { border: none; }
        </style>
        <button class="rounded font-medium ${variants[variant]} ${
      sizeClasses[size]
    } ${disabled ? "cursor-not-allowed opacity-50" : ""}" ${
      disabled ? "disabled" : ""
    }>
            <slot></slot>
        </button>   
    `;
  }
}
customElements.define("ui-button", UIButton);
