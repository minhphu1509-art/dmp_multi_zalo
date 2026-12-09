# Security Policy

## Supported version
Security fixes are considered for the latest release line (currently 0.2.x).

## Report a vulnerability
Email PhuDong AI at dmpaidev@gmail.com or contact Zalo 0766771509. Please do not open a public issue containing tokens, API keys, QR codes, account data, or exploit details before the maintainer has had a chance to respond.

## Secret handling
- Zalo passwords are not stored by the app.
- AI API keys and the Muse bridge token are stored in Windows Credential Manager.
- Never commit `.env`, certificates, private keys, databases, Zalo profiles, `installer/payload.zip`, or release binaries.
- If a token/key is exposed, rotate it immediately in the app/provider and remove it from git history before pushing.
