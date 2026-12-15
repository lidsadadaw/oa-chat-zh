# OA Chat Chinese UI

[简体中文](README.md) · [MIT license](LICENSE)

An independent, unofficial Simplified Chinese interface for [OA Chat](https://chat.openanonymity.ai/). This Chrome and Edge extension uses a bundled dictionary of 178 entries. The toolbar switch restores the English labels without reloading the page.

## Try it offline

Download and extract the repository. Open `demo.html` in a browser and switch languages. The example conversation stays in English and Chinese while the controls change. Open `tests/check.html` for seven offline checks. Neither page requires a wallet, account or build step.

## Install

1. Open `chrome://extensions` or `edge://extensions` on desktop and enable Developer mode.
2. Choose **Load unpacked** and select the folder containing `manifest.json`. Keep this folder in place.
3. Refresh OA Chat and use the extension popup to switch languages. Chinese is enabled by default.

## Privacy and scope

The content script runs only in top-level pages on `https://chat.openanonymity.ai/*`. This grants it access to the page. It matches labels on selected controls and excludes known message, conversation title, attachment and input areas. The extension stores one local language preference. It has no background service, analytics or remote translation calls.

Some labels and dialogs remain in English. Verify the original wording before relying on payment, authorization or privacy information. The extension leaves the underlying service settings unchanged. It is independent of the Open Anonymity Project.

The implementation was tested against offline DOM fixtures with a simulated storage API. Signed-in end-to-end testing is still pending. Changes to OA Chat can affect which controls match.

## Help with translations

Please file issues in this repository with the English label, proposed Chinese wording, location and browser version. Use invented examples and omit private conversations, account details, wallet addresses and credentials. For patches, edit `labels.js`, run the offline checks and verify that switching back restores the English text.
