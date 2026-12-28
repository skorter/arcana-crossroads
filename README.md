# Arcana: Crossroads

_The tarot app that wants you to stop needing it._

Arcana: Crossroads is an Android app for beginner tarot readers who read for friends and family. It works alongside a physical deck: it shows a few keywords per card during a reading, listens to how you explain each card, and gradually hides the hints as you learn your deck.

This is my second individual project for the Mobile semester.

> **Status:** in development. Phase 1 (project setup) is finished. The features below are planned and are built step by step.

## The problem

Beginner readers need card meanings at hand to feel confident. But looking them up on a phone interrupts the conversation, and they never learn their deck. More help makes them dependent, and less help makes them give up.

**Research question:** How can we support beginner tarot readers during readings for others, without making them dependent on the app or breaking the connection with the person they are reading for?

## Planned features

| Part         | What it does                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------- |
| **Read**     | Scan the cards for past, present and future, see 2–3 keywords per card, and explain them out loud |
| **Grimoire** | A diary with your own interpretations and how well you know each card                             |
| **Learn**    | Practise explaining cards to a pretend client                                                     |

The app never writes the reading for you. Card meanings come only from a guidebook PDF that you import yourself.

## Tech stack

| Technology                               | Why                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------- |
| React Native + Expo (SDK 58), TypeScript | One codebase, and access to the camera, microphone and light sensor   |
| SQLite (`expo-sqlite`)                   | Readings and progress stay on the phone and work offline              |
| Supabase Edge Functions                  | Process the PDF and keep the AI key out of the app                    |
| Gemini API                               | Picks keywords from the guidebook text and plays the practice clients |
| Jest                                     | Automatic tests for the app's logic                                   |

## Architecture

The app has three layers. A file only uses code from its own layer or a lower one.

![Component diagram of the app](docs/component-diagram.png)

The folders follow this diagram:

```text
src/app/          screens and tabs (Expo Router)              Presentation
src/components/   reusable parts, such as the card tile       Presentation
src/logic/        cards, reading, grimoire, learn, theme      Logic
src/services/     speech, card recognition, light, AI client  Data & services
src/data/         database and repositories                   Data & services
supabase/         backend functions
```

## Run the app

You need [Node.js](https://nodejs.org) (LTS) and an Android phone with [Expo Go](https://expo.dev/go).

```bash
git clone https://github.com/skorter/arcana-crossroads.git
cd arcana-crossroads
npm install
npx expo start
```

Scan the QR code with Expo Go. Your phone and laptop need to be on the same Wi-Fi. If they can't connect, log in with `npx expo login` and use `npx expo start --tunnel`.

## Privacy

- The app only listens when the person you read for agrees, and asks this for every reading.
- Speech becomes text on the phone. Audio is never saved.
- Readings stay on the phone. There are no accounts.
- Guidebooks are copyrighted, so they are not included in the app or in this repository.
- The guidebook text and your practice answers are sent to an AI service (Gemini). Real readings are not.
