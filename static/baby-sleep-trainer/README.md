# Project website

Static project site for Baby Sleep Trainer. The landing page is `index.html`; the live Flutter
web build is placed in `app/` and embedded in the hero with an iframe:

```html
<iframe src="app/" title="Baby Sleep Trainer interactive web demo"></iframe>
```

## Build

From `plugins/baby_sleep_trainer`:

```bash
./tool/build_website.sh
```

The script:

1. builds the Flutter web app with
   `--base-href /static/baby-sleep-trainer/app/`;
2. copies the site source to `build/website/`;
3. copies the web build to `build/website/app/`;
4. refreshes the icon, feature graphic and screenshot WebPs;
5. adds `.nojekyll`.

Preview locally with a root that preserves the deployment path:

```bash
mkdir -p /tmp/gbst-preview/static
ln -sfn "$PWD/build/website" /tmp/gbst-preview/static/baby-sleep-trainer
cd /tmp/gbst-preview && python3 -m http.server 8080
# http://127.0.0.1:8080/static/baby-sleep-trainer/
```

## Publish

```bash
DEPLOY_DIR="$HOME/Projects/ljmatan.github.io/static/baby-sleep-trainer" \
  ./tool/build_website.sh
cd "$HOME/Projects/ljmatan.github.io"
git add static/baby-sleep-trainer
git commit -m "Update Baby Sleep Trainer site"
git push origin main
```

Live URL: <https://ljmatan.github.io/static/baby-sleep-trainer/>

## Content

- `index.html` — landing page, features, presets, screenshots, guidance, FAQ and the iframe demo.
- `privacy-policy.html`, `terms-and-conditions.html`, `cookie-agreement.html` — public legal pages.
- `testing.html` — closed-test invitation page.
- `assets/` — fonts and screenshot WebPs.
- `app/` — generated Flutter web build (not in source control).

The app's `GbstConfig.legalBaseUrl` points at this folder, so changing the path requires updating
the plugin config and the Play privacy-policy URL.
