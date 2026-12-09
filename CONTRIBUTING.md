# Contributing

Thanks for helping improve DMP Multi Zalo.

## Ground rules
- Do not commit secrets, tokens, API keys, certificates, private keys, Zalo profiles, databases, payloads, installers, or build artifacts.
- Keep approval-first safety: Muse/MCP must not gain approve/send endpoints or tools that bypass the app owner.
- Do not add credential collection, captcha bypass, or spam automation.
- Keep changes modular; fix the module that owns the bug.
- Update README/CHANGELOG/docs when behavior changes.

## Development
```powershell
npm ci
npm run build
cd src-tauri
cargo check
cargo test
```

## Pull requests
Describe the change, manual Windows test steps, screenshots for UI changes, and any safety/limitation impact. UI fixes need a real screenshot from the Windows app, not only a builder claim.
