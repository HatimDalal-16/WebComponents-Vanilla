-----------<ui-button> Web component doc---------------------
So here what we have this instead of using basic HTML button tag we have our own <ui-button>.
So here for understanding

1. each web component has its JS.
2. Has its own appreacnce aka css
3. Can talk outside world like have events.
   The casing is called Shadow DOM.
   This is like saying:
   My gadget works the same everywhere, and no random external CSS or JavaScript from the page is allowed to mess with its insides.

You built a button that:
Supports multiple styles: primary, secondary, danger
Supports multiple sizes: sm, md, lg
Triggers a custom event when clicked
Uses Shadow DOM so its styles don’t leak or get overwritten.

How it works -

1. Component defination
   class UIButton extends HTMLElement { ... }
   customElements.define("ui-button", UIButton);
   This is basically you telling the browser:
   “Hey, whenever someone writes <ui-button>, use this class to build it.”
   Like a blueprint.

2. Constructor -
   The constructor runs the moment the component is created in memory.
   (not yet on screen)
   the browser says:
   "Okay I need to create a ui-button object"
   So it calls your constructor().
   Real-world analogy:
   Constructor = the moment a factory builds the product, before it’s shipped or used.

3. super() -
   You’re extending HTMLElement, which is the parent class.
   simply tells JavaScript:
   “Hey, before I continue,
   please run the constructor of HTMLElement,
   becuse I’m still part of that family.”
   Without super(), the browser goes:
   “You’re trying to create an HTML element
   but you didn’t initialize the HTML part.
   What am I supposed to do?”
   So you MUST call it.
   Real-world analogy:
   You’re renovating a house.
   Before you add floors or walls,
   you need the foundation,
   which only the parent class (HTMLElement) provides.
   super() lays the foundation.

4. Shadow DOM creation
   this.attachShadow({ mode: "open" });
   Analogy:
   You place the button inside a glass box. You can see inside, but you can’t mess with it from the outside.

5. Attributes
   The component listens to:
   ["variant", "size", "disabled"]
   These are like knobs on the gadget. You twist them, and the button changes behavior or appearance.

6. Rendering
   Inside render(), you create the HTML and CSS that live inside the shadow box.
   Tailwind-like classes are hardcoded as CSS.
   Then you apply class combinations based on the variant and size.

7. Click event
   I havent added the code here as this can be where you can explore and get better understanding.
   But I have already added "button-click" cutom event as custom events are cleaner and reusable. hence not used ONCLICK="..."
   Yall can take it forward.
