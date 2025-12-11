## Counter component explained.

So in this what we have done is utilised both shadow and non shadow dom.

When it appears on the page (connectedCallback)
It checks if it should use Shadow DOM (based on the shadow attribute).
This is choosing between:
A sealed plastic casing (shadow mode)
Exposed wiring (no shadow)
It sets up the UI (buttons, number display)
It connects the buttons click events

When it disappears (disconnectedCallback)
It politely cleans up event listeners so nothing breaks.

As can see have added few basic Attributes like start, min, max, etc
Can play around with it.

## Main Part -- SHADOW DOM BEHAVIOR

If <ui-counter shadow> is used:
this.root = this.attachShadow({ mode: "closed" });
This gives the counter a locked casing.
Nobody outside the component can see or modify its internal HTML or CSS.

If shadow is NOT used:
this.root = this;
The internal HTML is part of the normal page DOM.

###### Main SHOWDOW DOM Context#############

If you inspect the code you can still see the dom tree even after keeping the shadow dom closed.
Is NOT the DOM your component created.
It is only a read-only projection of the rendered output.
To confirm run this query in console-
document.querySelector("ui-counter").shadowRoot
it will return null.
Now try the same for the one which is not a shadow element and you will get some output.
