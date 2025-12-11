class mostBasic extends HTMLElement {
  constructor() {
    super();
    // I have made this basic web component to understand how it is rendering.HTMLElement
    // Like you can try to delete the script line in index.html and see the changes. and then keep and see so can understand how its working.
    const test = this.innerHTML;
    this.innerHTML = `
    <div>
    <p>Loading...</p>
    The worlds Most basic web-component.
    <h1>${test}</h1>
    </div>
    `;
  }
}

customElements.define("most-basic", mostBasic);
