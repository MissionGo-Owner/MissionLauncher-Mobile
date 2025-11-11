
# MissionLauncher - Mobile (React Native / Expo) Template

This is an Expo-based React Native scaffold for **MissionLauncher v1.0.3r Reborn**.

## Goals
- AI-native mobile launcher (React Native)
- Fluent-style setup wizard (first-run) driven by AI greeting (text)
- Styles: MeeGo inspired, Pixel experience, MissionStyle
- Modes: Friendly, Focus, Game
- Local Express proxy for OpenAI calls (server/server.js)

## Quick start (development on Android / Termux)
1. Install Termux and packages (if using Termux): `pkg install nodejs git -y`
2. Install Expo CLI on your development machine: `npm install -g expo-cli`
3. In project dir:
   ```bash
   npm install
   npm run start
   ```
4. Start the local proxy (in a separate terminal): `node server/server.js`
5. Set your OpenAI key in environment: `export OPENAI_API_KEY="sk-..."`
6. Open the Expo dev client on Android or emulator and run the app.

## GitHub & Play Store
- Initialize a GitHub repo and push this template.
- Use Expo build or EAS to produce an APK / AAB for Play Store.

## Notes
- This is a scaffold: polish UI, add permissions (launcher, accessibility) and implement deeper Android integrations before publishing to Play Store.
- Keep OpenAI API key secure. For production, use a secure backend or key management.
