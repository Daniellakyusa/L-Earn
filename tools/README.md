# Editing the site

There is no build step to view the site: open `index.html` in a browser.

| To change… | Edit… |
| --- | --- |
| A page's own content | the `<main>` of that `.html` file |
| Header, menu, footer, contact details, social links | `sync-layout.js`, then run it |
| French text | `i18n.js` (same key as the `data-i18n` in the HTML) |
| Colours | the variables at the top of `style.css` |

After changing the layout, using a new icon, or adding a `data-i18n` key, run:

```
node tools/sync-layout.js
```

It updates every page, embeds the icons used, and lists any missing French text.
