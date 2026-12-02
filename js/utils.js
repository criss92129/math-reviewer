// // — — — — — — — — — — — — — — — — — — — — — — Utilities — — — — — — — — — — — — — — — — — — — —

/**
 * @typedef {Record<string, HTMLElement | null | undefined>} DOMLookup
 */
/**
 * @template T
 * @callback OperandChecker
 * @param {T} firstOperand
 * @param {...T} restOperands
 * @returns {boolean}
 */
/**
 * @template T
 * @callback ValueChecker
 * @param {...T} restOperands
 * @returns {boolean}
 */

/**
 * From `utils.js`
 * 
 * Used to delay certain operations within the code
 * @param {number} ms 
 * @returns {Promise<any>}
 */
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// — — — — — — — — — — — — — — — — — — — — Getters of HTML Elements — — — — — — — — — — — — — — — — — — — —

/**
 * From `utils.js`
 * 
 * Shorthand way of writing `document.getElementById(id);`
 * @param {string} id 
 * @returns {HTMLElement | null}
 * @example
 * const x = getID("id");
 */
const getID = id => document.getElementById(id);

/**
 * From `utils.js`
 * 
 * @example
 * // Shorthand version of 
 * const x = document.getElementById("id");
 * const y = document.getElementById("id2");
 * // simplified as:
 * const [x, y] = getIDs("id", "id2");
 * @param  {...string} ids 
 * @returns {(HTMLElement | null)[]}
 */
const getIDs = (...ids) => ids.map(id => getID(id));

/**
 * From `utils.js`
 * 
 * Shorthand version of `document.querySelector(selector);`
 * @param {string} selector 
 * @returns {Element | null}
 * @example
 * const x = getQuery("anyCSSselector");
 */
const getQuery = selector => document.querySelector(selector);

/**
 * From `utils.js`
 * 
 * Shorthand version of `document.querySelectorAll(selector);`
 * @param {string} selector 
 * @returns {NodeListOf<Element>}
 * @example
 * const x = getQueryAll("anyCSSselector");
 */
const getQueryAll = selector => document.querySelectorAll(selector);

/**
 * From `utils.js`
 * 
 * @example
 * const [childElement1, childElement2] = getQuerysFrom(parentElement, "anyCSSselector1", "anyCSSselector2");
 * @param {HTMLElement} primaryElement 
 * @param  {...string} elements 
 * @returns {(HTMLElement | null)[]}
 */
const getQuerysFrom = (primaryElement, ...elements) => elements.map(element => primaryElement.querySelector(element));

/**
 * From `utils.js`
 * 
 * Slices a camelCase name to a specific number of words.
 * @param {string | symbol} prop
 * @param {number} [maxWords]
 */
const sliceCamel = (prop, maxWords) => {
    const str = String(prop);
    if (!maxWords) return str;

    const words = str.split(/(?=[A-Z])/);
    return words.slice(0, maxWords).join("");
};

/**
 * From `utils.js`
 */
const $ = {
    /**
     * Shorthand version of `const variable = getID("variable");`
     * @type {DOMLookup & ((wordCount?: number) => DOMLookup)}
     * @example ````js
     * const { x } = $.id;
     * ````
     * Can also be used like `getID();`
     * @example ````js
     * const { "elementID": variableName } = $.id;
     * ````
     * Also used to get the element's id by the first few words, allowing longer variable names
     * @example ````js
     * const { lovelyButton } = $.id(1);
     * // is the same as
     * const lovelyButton = getID("lovely");
     * ````
     */
    id: new Proxy(
        /** @type {DOMLookup & ((wordCount?: number) => DOMLookup)} */
        (() => {}),
        {
            get: (_, prop) =>
                getID(String(prop)),

            apply: (_, __, [wordCount]) =>
                /** @type {DOMLookup} */
                (new Proxy({}, {
                    get: (_, prop) =>
                        getID(sliceCamel(prop, wordCount))
                }))
        }
    ),
    /**
     * Similar to `$.id`, but converts the `camelCase` of the variable name into `kebab-case`
     * @type {DOMLookup}
     * @example
     * const variableName = $.idCamelToKebab;
     * // is the same as
     * const variableName = getID("variable-name");
     */
    idCamelToKebab: new Proxy({}, {
        get(_, prop){
            const kebabId = String(prop).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            return getID(kebabId);
        }
    }),
    /**
     * Shorthand version of ``const className = document.querySelector(`.${className}`);``
     * @example ````js
     * const { className } = $.class;
     * ````
     * Can also be used like ``getQuery(`.className`);``
     * @example ````js
     * const { "className": variableName } = $.class;
     * // is the same as
     * const variableName = getQuery(".className");
     * ````
     * Also used to get the element's class by the first few words, allowing longer variable names
     * @example ````js
     * const { lovelyButton } = $.class(1);
     * // is the same as
     * const lovelyButton = getQuery(".lovely");
     * ````
     * @type {DOMLookup & ((wordCount?: number) => DOMLookup)}
     */
    class: new Proxy(
        /** @type {DOMLookup & ((wordCount?: number) => DOMLookup)} */
        (() => {}),
        {
            get: (_, prop) =>
                getQuery(`.${String(prop)}`),

            apply: (_, __, [wordCount]) =>
                /** @type {DOMLookup} */
                (new Proxy({}, {
                    get: (_, prop) =>
                        getQuery(`.${sliceCamel(prop, wordCount)}`)
                }))
        }
    ),
    /**
     * Similar to `$.id`, but converts the `camelCase` of the variable name into `kebab-case`
     * @type {DOMLookup}
     * @example
     * const variableName = $.idCamelToKebab;
     * // is the same as
     * const variableName = getID("variable-name");
     */
    classCamelToKebab: new Proxy({}, {
        get(_, prop){
            const kebabClass = String(prop).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            return getQuery(`.${kebabClass}`);
        }
    }),
    /**
     * Shorthand of `const element = document.createElement("element");`
     * @example 
     * const { p } = $.element;
     * // returns the <p> HTML Element
     */
    element: new Proxy({}, {
        get: (_, prop) =>
            document.createElement(String(prop))
    }),
    css: new Proxy({}, {
        get: (_, prop) =>
            document.querySelector(String(prop))
    }),
    /**
     * Instantiates a class using the destructured property name as its constructor argument.
     * @template T
     * @param {new (arg: string) => T} ClassRef
     * @returns {Record<string, T>}
     */
    object: (ClassRef) => new Proxy({}, {
        get: (_, arg) => 
            new ClassRef(String(arg))
    }),
    dataset: new Proxy({}, {
        get: (_, prop) =>
            document.querySelector(`[data-${prop}]`)
    }),
    datasetAll: new Proxy({}, {
        get: (_, prop) =>
            document.querySelectorAll(`[data-${prop}]`)
    }),
    /**
     * Returns a localStorage item by the variable's name.
     * @example
     * const savedDarkMode = JSON.parse(localStorage.getItem("darkMode"));
     * // simplified as:
     * const { savedDarkMode } = $.localStorage;
     */
    localStorage: new Proxy({}, {
        get: (_, prop) => {
            const cut = String(prop).substring(5);
            const item = cut.charAt(0).toLowerCase() + cut.slice(1);
            return JSON.parse(localStorage.getItem(item));
        }
    }),
    /**
     * @param {HTMLElement} element 
     * @param {string} string 
     * @param {boolean} newLineBreak 
     */
    addToElement: (element, string, newLineBreak=true) => 
        element.innerHTML += newLineBreak ? string.replaceAll("\n","<br>") : string
};

// — — — — — — — — — — — — — — — — — — — — — — Event Listeners — — — — — — — — — — — — — — — — — — — —

/**
 * From `utils.js`
 * 
 * Shorthand version of `element.addEventListener(eventName, callback, ...extra);`
 * @param {HTMLElement} element 
 * @param {string} eventName 
 * @param {EventListenerOrEventListenerObject} callback 
 * @param  {(boolean | AddEventListenerOptions)[]} extra 
 * @returns {void}
 * @example
 * addEveLis(button, "click", () => { 
 *   // do some code 
 * }, { once: true });
 */
const addEveLis = (element, eventName, callback, ...extra) => element.addEventListener(eventName, callback, ...extra);

/**
 * From `utils.js`
 * 
 * Shorthand version of `element.removeEventListener(eventName, callback, ...extra);`
 * @param {HTMLElement} element 
 * @param {string} eventName 
 * @param {EventListenerOrEventListenerObject} callback 
 * @param  {(boolean | AddEventListenerOptions)[]} extra 
 * @returns {void}
 * @example
 * function doThis(){
 *   // do some code
 * }
 * 
 * addEveLis(element, "click", doThis)
 * remEveLis(element, "click", doThis);
 */
const remEveLis = (element, eventName, callback, ...extra) => element.removeEventListener(eventName, callback, ...extra);

/**
 * From `utils.js`
 * 
 * Specifically used within `utils.js` and nowhere else.
 * Used to make various shorthand addEveLis()'s like onClick(), etc.
 * @param {string} type 
 * @returns {(element: HTMLElement, callback: EventListenerOrEventListenerObject, ...extra: (boolean | AddEventListenerOptions)[]) => void}
 */
const addEveLisMaker = type => (element, callback, ...extra) => addEveLis(element, type, callback, ...extra);

/**
 * From `utils.js`
 * 
 * Specifically used within `utils.js` and nowhere else.
 * Used to make various shorthand addEveLisMaker's functions into targetting multiple elements at once.
 * Those elements would share the same event type and callback
 * @param {Function} mainCallback 
 * @returns {(elements: HTMLElement[], callback: EventListenerOrEventListenerObject, ...extra: (boolean | AddEventListenerOptions)[]) => any}
 */
const multiMaker = mainCallback => (elements, callback, ...extra) => elements.forEach(element => mainCallback(element, callback, ...extra));

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "click", callback, ...extra);`
 */
const onClick = addEveLisMaker("click");

/**
 * From `utils.js`
 * 
 * @example
 * // Shorthand version of
 * function doThis(){
 *   // do some code
 * }
 * 
 * onClick(x, doThis);
 * onClick(y, doThis);
 * // simplified as:
 * function doThis(){
 *   // do some code
 * }
 * 
 * onClickMulti([x, y], doThis);
 */
const onClickMulti = multiMaker(onClick);

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "play", callback, ...extra);`
 */
const onPlay = addEveLisMaker("play");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "pause", callback, ...extra);`
 */
const onPause = addEveLisMaker("pause");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "change", callback, ...extra);`
 */
const onChange = addEveLisMaker("change");

/**
 * From `utils.js`
 * 
 * @example
 * // Shorthand version of
 * function doThis(){
 *   // do some code
 * }
 * 
 * onChange(x, doThis);
 * onChange(y, doThis);
 * // simplified as:
 * function doThis(){
 *   // do some code
 * }
 * 
 * onChangeMulti([x, y], doThis);
 */
const onChangeMulti = multiMaker(onChange);

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "timeupdate", callback, ...extra);`
 */
const onTimeUpdate = addEveLisMaker("timeupdate");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "ended", callback, ...extra);`
 */
const onEnded = addEveLisMaker("ended");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "dblclick", callback, ...extra);`
 */
const onDblClick = addEveLisMaker("dblclick");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "mousedown", callback, ...extra);`
 */
const onMouseDown = addEveLisMaker("mousedown");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "loadedmetadata", callback, ...extra);`
 */
const onLoadedMetaData = addEveLisMaker("loadedmetadata");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "keydown", callback, ...extra);`
 */
const onKeyDown = addEveLisMaker("keydown");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "keyup", callback, ...extra);`
 */
const onKeyUp = addEveLisMaker("keyup");

/**
 * From `utils.js`
 * 
 * Shorthand version of `addEveLis(element, "input", callback, ...extra);`
 */
const onInput = addEveLisMaker("input");

// — — — — — — — — — — — — — — — — — — — — — — Comparison Functions — — — — — — — — — — — — — — — — — — — —

/**
 * From `utils.js`
 * 
 * Checks if `firstOperand` is strictly equal to at least one of the remaining operands (`x === y || x === z`).
 * @type {OperandChecker<any>} 
 */
const someEqualToThese = (firstOperand, ...restOperands) => restOperands.some(operand => operand === firstOperand);

/**
 * From `utils.js`
 * 
 * Checks if `firstOperand` is strictly equal to all of the remaining operands (`x === y && x === z`).
 * @type {OperandChecker<any>} 
 */
const allEqualToThese = (firstOperand, ...restOperands) => restOperands.every(operand => operand === firstOperand);

/**
 * From `utils.js`
 * 
 * Checks if `firstOperand` is not strictly equal to at least one of the remaining operands (`x !== y || x !== z`).
 * @type {OperandChecker<any>} 
 */
const someNotEqualToThese = (firstOperand, ...restOperands) => !allEqualToThese(firstOperand, ...restOperands);

/**
 * From `utils.js`
 * 
 * Checks if `firstOperand` is not strictly equal to all of the remaining operands (`x !== y && x !== z`).
 * @type {OperandChecker<any>} 
 */
const allNotEqualToThese = (firstOperand, ...restOperands) => !someEqualToThese(firstOperand, ...restOperands);

/**
 * From `utils.js`
 * 
 * Checks if one of the values are truthy.
 * @type {ValueChecker<any>}
 */
const someTruthy = (...restOperands) => restOperands.some(Boolean);

/**
 * From `utils.js`
 * 
 * Checks if all values are truthy.
 * @type {ValueChecker<any>}
 */
const allTruthy = (...restOperands) => restOperands.every(Boolean);

/**
 * From `utils.js`
 * 
 * Checks if any values are faulty.
 * @type {ValueChecker<any>} 
 */
const someFalsy = (...restOperands) => !allTruthy(...restOperands);

/**
 * From `utils.js`
 * 
 * Checks if all values are falsy.
 * @type {ValueChecker<any>}
 */
const allFalsy = (...restOperands) => !someTruthy(...restOperands);

/**
 * From `utils.js`
 * 
 * Checks if any values are `null` or `undefined`.
 * @type {ValueChecker<any>}
 */
const someNullish = (...restOperands) => restOperands.some(op => op == null);

/**
 * From `utils.js`
 * 
 * Checks if every property passed in is in the given object.
 * @type {OperandChecker<any>}
 */
const allIn = (object, ...properties) => properties.every(property => property in object);


// — — — — — — — — — — — — — — — — — — — — — — Toggling Elements — — — — — — — — — — — — — — — — — — — —

/**
 * From `utils.js`
 * 
 * This is for toggling the text within the button.
 * @param {HTMLElement} button 
 * @param {string} text 
 */
function toggleText(button, element, text){
  button.textContent = element.style.display !== "none" ? `Hide ${text}` : `Show ${text}`;
}

/**
 * From `utils.js`
 * 
 * Toggle a content block
 * @param {HTMLElement} element 
 * @returns 
 */
function toggleBlock(element, type="block"){
  const isHidden = getComputedStyle(element).display === "none";
  element.style.display = isHidden ? type : "none";
}
