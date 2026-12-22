# ABC 360 Frappe app

Private ABC-specific extension for ERPNext/Frappe v15. Keep ERPNext core untouched. This scaffold intentionally has no DocTypes or business actions until the Phase 1 fit-gap confirms the native-record mapping and owners approve the rules.

The app applies ABC 360 site naming and the supplied logo when installed. It bundles the Lato regular and bold font files under the SIL Open Font License for the Desk and website UI. The brand theme samples the logo's green `#047A0C`, lime `#86C504`, gold `#FFD98A`, and white `#FFFFFF`.

## Create/attach to a v15 Bench

From a Bench created with the Frappe `version-15` branch:

```bash
bench get-app /home/tamilarasan/Documents/ABC360/ABC360-Project/abc360
bench --site <sandbox-site> install-app abc360
```

The Bench must also have ERPNext v15 installed. Replace `<sandbox-site>` with a local synthetic-data site name.
