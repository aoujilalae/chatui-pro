# ChatUI-Pro — NeoCare Medical Hub

> Interface conversationnelle pour ARIA (Automated Response Intelligence Assistant)  
> Projet de synthèse — Module : Développer un chatbot avec React

---

## Contexte

NeoCare Medical Hub est une clinique futuriste déployant **ARIA**, un assistant conversationnel médical intelligent disponible 24h/24 depuis un tableau de bord interne. Ce projet consiste à développer l'interface React complète de gestion de ce chatbot.

---

## Installation & Lancement

```bash
# 1. Cloner / décompresser le projet
cd chatui-pro

# 2. Installer les dépendances
npm install

# 3. Lancer en mode développement
npm run dev

# 4. Build de production
npm run build
```

L'application sera disponible sur `http://localhost:5173`

---

## Fonctionnalités

- **Chat** : messages avec ARIA, bulles différenciées agent/ARIA, horodatage, indicateur de frappe animé, touche Entrée supportée
- **Réponses simulées** : sélection pseudo-aléatoire depuis `responses.json` avec détection de mots-clés, délai simulé de 1 à 2,5 secondes
- **Redux** : historique complet des messages, profil agent, préférences — persistants lors de la navigation
- **Dashboard** : statistiques de session (messages, heure de début), accès rapide
- **Paramètres** : nom d'affichage, sélection d'avatar (5 choix), mode sombre/clair, notifications, sons
- **Mode sombre/clair** : thème médical adapté, bascule instantanée
- **Responsive** : mobile et desktop
- **Accessibilité** : `aria-label`, `role`, focus visible, `aria-live`, labels sémantiques
- **Page 404** personnalisée

---

## Stack technique

|   Technologie     |           Usage                          |
|-------------------|------------------------------------------|
| React 18          |        Composants fonctionnels, hooks    |
| Redux Toolkit     |        Store global, 3 slices            |
| React Router v7   |        Navigation, 3+ routes             |
|         Vite      |                Build tool                |
| CSS custom        | Design system, variables CSS, responsive |

---

## Structure Redux

- `messagesSlice` — historique des messages + timestamp de session
- `userSlice` — nom et avatar de l'agent
- `settingsSlice` — darkMode, notifications, sons

---

## Routes

|     Route   |         Vue            |
|-------------|------------------------|
|      `/`    |        Dashboard       |
|    `/chat`  | Salon de chat ARIA     |
| `/settings` | Paramètres utilisateur |
|    `*`      |      Page 404          |

---
## Choix techniques
- **Vite** plutôt que Create React App pour des performances de dev supérieures
- **CSS custom variables** pour le système de thèmes sans dépendance externe
- **Polices Syne + DM Sans** pour une esthétique médicale-futuriste distincte
- Détection de mots-clés normalisée (accents supprimés) pour une meilleure couverture

