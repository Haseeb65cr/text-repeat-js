# text-repeat-js

Repeat text in JavaScript, with a separator and optional numbering. One small file, no dependencies. Works in Node and in the browser.

Try it in the browser: [live demo](https://haseeb65cr.github.io/text-repeat-js/).

Want the result without writing code? Use the free online version: [Text Repeater](https://textrepeattool.com).

## Use it

Copy `index.js` into your project.

```js
import { repeatText, countVisible } from "./index.js";

repeatText("ha", 3, { separator: " " });        // "ha ha ha"
repeatText("Guest", 2, { numbered: true });     // "1. Guest\n2. Guest"
repeatText("x", 2, { numbered: true, pad: 3 }); // "001. x\n002. x"

countVisible("👨‍👩‍👧"); // 1  ("👨‍👩‍👧".length is 8)
```

## Options

| Option | Default | What it does |
|---|---|---|
| `separator` | `"\n"` | Goes between copies, never after the last one |
| `numbered` | `false` | Adds `1. `, `2. ` and so on |
| `start` | `1` | First number |
| `pad` | `0` | Minimum digits, so `3` gives `001` |
| `maxLength` | `10000000` | Throws a `RangeError` before building a longer result |

The length check runs before the text is built, so a typo like 100000000 copies gives an error instead of a frozen tab.

`countVisible` needs `Intl.Segmenter`, which current browsers and Node have.

## Test

```
npm test
```

## More

- [Repeat a string in Python and JavaScript](https://textrepeattool.com/guides/repeat-string-in-python-javascript)

This project and Text Repeater are made by the same person. MIT license.
