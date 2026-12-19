# Images and icons

Checkpoints 1.1.1.a to 1.1.1.h and 1.4.5.a.

## Classify first

| Image | Text alternative |
| --- | --- |
| Active, inside a link or button | The destination or action, not the picture |
| Informative | The same information, in fewer than about 150 characters |
| Decorative | `alt=""`, or `aria-hidden="true"` on an SVG |
| Complex, such as a chart | A short name, and the full information in text nearby |
| CSS background with meaning | The meaning in text |
| CAPTCHA | Its purpose, and an alternative in another form |
| Text in an image | The same words. Use real text unless it is a logo |

Ask: if the text replaced the image, would anything be lost?

## Failures to look for

- No alternative text. VoiceOver says "Unlabelled image" or reads the file name.
- A file name, or a word such as "image" or "decorative icon".
- Text that does not match the picture. Only a person can see this.
- An icon button with no name.
- A warning shown only by an icon or color.

Text that repeats the words next to it, such as "Microsoft Continue with Microsoft", is a best practice issue. Use `alt=""` on that icon.

## Icons

- Hide a decorative SVG with `aria-hidden="true"`.
- Put the name on the button, not on the icon.
- An icon font prints a hidden character. Hide it and give the control a name. A `title` is spoken as a description in VoiceOver, but do not rely on it.

## What the tool does

It finds missing names, file names, placeholder words, repeated text, unhidden SVGs, and background images with names such as "warning". The report lists every larger image next to its text under "Other items to review". Compare each pair yourself.
