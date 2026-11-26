# Age Verdict Ledger

Use this free offline worksheet after playing [I Know Your Age](https://iknowyourage.co/). Enter the displayed guess and the calibration you chose. No account, game history or internet connection is required for the calculation. The worksheet cannot infer anyone’s age.

## Compare a round
Install the supplied tarball with `npm install ./age-verdict-ledger-1.0.0.tgz` using Node 18 or later. Run `npx --no-install age-verdict 32 29`. The difference is −3 years because the guess was three years high. The absolute distance is 3, the stamp is CLOSE CALL and withinOneYear is false. To read two whitespace-separated values from stdin, run `echo '32 29' | npx --no-install age-verdict -`.

The browser edition accepts the same two values. Select Compare ages, then Download JSON. Open the saved file and check predicted, actual and difference. Changing either field clears the previous result. The source edition uses JavaScript modules and needs a local HTTP server, for example `python3 -m http.server 8000` from this directory. Open localhost port 8000. For Chromium, unpack the extension ZIP and use Load unpacked in developer mode.

## Reading the result
The guess must be an integer from 10 through 70. Calibration allows 10 through 85. Absolute differences of 0, 1–2, 3–4 and 5 or more yield BULLSEYE, SO CLOSE!, CLOSE CALL and FOOLED ME! respectively. Only distances 0 and 1 count toward the within-one-year flag. Invalid values produce a message and CLI exit code 2. Success returns JSON and exits 0.

Use fictional values when sharing the JSON. This worksheet reproduces the comparison of two numbers. It does not replay questions, compute confidence or measure the game’s accuracy across players.

## License
MIT covers this standalone worksheet. The linked game and its assets are outside the scope of this distribution.
