# 📖 Guide d'Installation Complet - VR Cube Shooter

## 🎯 Vue d'ensemble
Ce guide vous accompagne pas à pas pour installer et jouer à VR Cube Shooter sur votre Meta Quest.

---

## 🌐 Méthode 1 : Installation via GitHub Pages (FACILE ⭐)

### Prérequis
- Un compte GitHub (gratuit)
- Votre Meta Quest chargé et connecté au WiFi

### Étapes détaillées

#### 1. Créer un repository GitHub
1. Allez sur https://github.com
2. Connectez-vous ou créez un compte
3. Cliquez sur le bouton **"New"** (nouveau repository)
4. Nommez-le `vr-cube-shooter`
5. Cochez **"Public"**
6. Cliquez **"Create repository"**

#### 2. Uploader les fichiers
1. Dans votre nouveau repository, cliquez **"uploading an existing file"**
2. Glissez-déposez ces 4 fichiers :
   - `index.html`
   - `game.js`
   - `manifest.json`
   - `README.md`
3. Cliquez **"Commit changes"**

#### 3. Activer GitHub Pages
1. Dans votre repository, cliquez sur **"Settings"** (roue crantée)
2. Dans le menu latéral, cliquez **"Pages"**
3. Sous "Source", sélectionnez **"main"** branch
4. Cliquez **"Save"**
5. Attendez 1-2 minutes
6. Rafraîchissez la page
7. Vous verrez une URL comme : `https://[votre-nom].github.io/vr-cube-shooter`

#### 4. Jouer sur Meta Quest
1. Mettez votre Meta Quest
2. Ouvrez le **navigateur Meta Quest**
3. Tapez l'URL GitHub Pages dans la barre d'adresse
4. La page se charge
5. En bas à droite, cliquez sur **"Entrer en VR"** (icône de casque)
6. 🎮 **Le jeu démarre !**

---

## 💻 Méthode 2 : Serveur Local sur PC (MOYEN 🔧)

### Prérequis
- Un PC sur le même réseau WiFi que votre Quest
- Python ou Node.js installé

### Option A : Avec Python

#### 1. Installer Python
- Windows : https://www.python.org/downloads/
- Mac : Déjà installé
- Linux : Déjà installé

#### 2. Lancer le serveur
```bash
# Ouvrez un terminal/invite de commandes
# Allez dans le dossier du jeu
cd chemin/vers/meta-quest-game

# Lancez le serveur
python -m http.server 8000

# Vous devriez voir : "Serving HTTP on 0.0.0.0 port 8000"
```

#### 3. Trouver votre IP
**Windows :**
```bash
ipconfig
# Cherchez "Adresse IPv4" dans "Carte réseau sans fil WiFi"
# Exemple : 192.168.1.45
```

**Mac/Linux :**
```bash
ifconfig
# Cherchez "inet" sous en0 ou wlan0
# Exemple : 192.168.1.45
```

#### 4. Se connecter depuis le Quest
1. Mettez votre Quest
2. Assurez-vous d'être sur le **même WiFi** que le PC
3. Ouvrez le navigateur Meta Quest
4. Tapez : `http://192.168.1.45:8000` (remplacez par votre IP)
5. Cliquez **"Entrer en VR"**

### Option B : Avec Node.js

#### 1. Installer Node.js
Téléchargez depuis : https://nodejs.org

#### 2. Installer http-server
```bash
npm install -g http-server
```

#### 3. Lancer le serveur
```bash
cd chemin/vers/meta-quest-game
http-server -p 8000

# URL affichée, exemple : http://192.168.1.45:8000
```

#### 4. Accéder depuis le Quest
Suivez l'étape 4 de l'Option A ci-dessus

---

## 🔌 Méthode 3 : Installation Native APK (AVANCÉ 🚀)

### Attention
Cette méthode nécessite :
- Mode développeur activé sur le Quest
- Connaissances en développement Android
- Plus de temps et d'efforts

### Prérequis
- Meta Quest Developer Hub installé
- Compte Meta Developer
- Android Studio (optionnel)
- ADB (Android Debug Bridge)

### Étapes

#### 1. Activer le Mode Développeur

1. **Sur smartphone** (avec l'app Meta Quest) :
   - Ouvrez l'app Meta Quest
   - Allez dans Menu → Appareils
   - Sélectionnez votre Quest
   - Allez dans Paramètres → Paramètres pour développeur
   - Activez **Mode développeur**

2. **Sur le Quest** :
   - Paramètres → Système → Développeur
   - Activez **Connexion USB** et **Débogage USB**

#### 2. Installer Meta Quest Developer Hub

1. Téléchargez depuis : https://developer.oculus.com/downloads/
2. Installez sur votre PC
3. Connectez le Quest en USB-C
4. Autorisez le débogage USB sur le Quest (pop-up)

#### 3. Convertir en APK

⚠️ **Complexe** : Cette application WebVR ne se convertit pas facilement en APK natif.

**Options :**
- Utilisez un wrapper comme **Cordova** ou **Capacitor**
- Créez une WebView Android personnalisée
- Utilisez **Unity** ou **Unreal** pour rebuild natif

**Recommandation** : Pour cette application, utilisez plutôt la Méthode 1 ou 2 (navigateur).

---

## 🎮 Première Utilisation

### Au lancement du jeu

1. **Calibration de l'espace** :
   - Définissez votre zone de jeu
   - Assurez-vous d'avoir 2m × 2m d'espace libre minimum

2. **Vérification des contrôleurs** :
   - Les deux contrôleurs doivent être allumés
   - Batterie suffisante (>20%)
   - Voyez-vous les deux mains virtuelles ?

3. **Commencer à jouer** :
   - Cliquez sur le bouton vert **"START GAME"**
   - Ou attrapez-le avec **Grip** puis relâchez
   - Le jeu démarre !

### Tutoriel rapide

1. **Regardez autour de vous** :
   - Rotation physique de la tête
   - Panneau UI en face avec score, vies, niveau

2. **Testez la téléportation** :
   - Appuyez sur le **joystick**
   - Pointez vers le sol
   - Un arc bleu apparaît
   - Relâchez pour vous téléporter

3. **Attrapez un cube** :
   - Approchez votre main d'un cube coloré
   - Maintenez **Grip** (poignée latérale)
   - Bougez votre main
   - Relâchez pour lâcher l'objet

4. **Tirez sur les ennemis** :
   - Des cubes ROUGES apparaissent
   - Visez avec votre contrôleur
   - Appuyez sur **Trigger** (gâchette)
   - Évitez les cubes BLEUS !

---

## 🔧 Configuration Optimale

### Paramètres Quest recommandés

1. **Fréquence de rafraîchissement** :
   - Quest 2 : 90 Hz ou 120 Hz
   - Quest 3 : 90 Hz ou 120 Hz
   - Paramètres → Système → Fréquence

2. **Résolution de rendu** :
   - Par défaut (automatique)
   - Si lent : baissez dans les options

3. **WiFi** :
   - 5 GHz recommandé (si Méthode 2)
   - 2.4 GHz : fonctionne mais plus lent

### Paramètres PC (si serveur local)

1. **Pare-feu** :
   - Autorisez Python/Node.js
   - Port 8000 ouvert

2. **Antivirus** :
   - Peut bloquer le serveur
   - Ajoutez une exception si besoin

---

## 📊 Tests de Performance

### Vérifier que tout fonctionne

- [ ] Chargement complet de la page
- [ ] Mode VR activable
- [ ] Deux contrôleurs visibles
- [ ] Sol et grille visibles
- [ ] UI visible et lisible
- [ ] Téléportation fonctionnelle
- [ ] Tir fonctionnel
- [ ] Ennemis apparaissent
- [ ] Explosions visibles
- [ ] Score s'incrémente

### Si lag ou saccades

1. **Réduire les effets** :
   - Ouvrez `game.js`
   - Ligne 236 : changez `particleCount = 20` → `= 10`

2. **Simplifier la grille** :
   - Ouvrez `game.js`
   - Ligne 52 : changez `step = 2` → `= 4`

3. **Fermer d'autres apps** :
   - Sur le Quest, fermez toutes les apps
   - Sur PC, fermez les programmes inutiles

---

## 🆘 Dépannage Complet

### Problème : "Impossible de se connecter"

**Causes possibles :**
- ❌ PC et Quest sur des WiFi différents
- ❌ Pare-feu bloque le port
- ❌ IP incorrecte
- ❌ Serveur pas lancé

**Solutions :**
1. Vérifiez le WiFi sur les deux appareils
2. Désactivez temporairement le pare-feu
3. Re-vérifiez votre IP avec `ipconfig`
4. Relancez le serveur

### Problème : "Entrer en VR" ne marche pas

**Solutions :**
1. Rafraîchissez la page (tire vers le bas)
2. Videz le cache du navigateur Quest
3. Redémarrez le navigateur Quest
4. Redémarrez complètement le Quest

### Problème : Contrôleurs invisibles

**Solutions :**
1. Vérifiez les piles des contrôleurs
2. Re-pairez les contrôleurs (Paramètres → Appareils)
3. Redémarrez le Quest
4. Testez dans un autre jeu VR d'abord

### Problème : Page blanche

**Solutions :**
1. Ouvrez la console (F12 sur PC)
2. Vérifiez les erreurs JavaScript
3. Testez les URLs CDN dans le navigateur
4. Vérifiez votre connexion internet

### Problème : Téléportation ne fonctionne pas

**Vérifications :**
- Le sol doit être vert et visible
- Utilisez bien le joystick (pas les boutons)
- Un arc bleu doit apparaître
- Pointez vers le sol, pas l'air

**Si toujours bloqué :**
- Testez avec l'autre contrôleur
- Relancez le jeu
- Vérifiez que vous n'êtes pas en mode spectateur

---

## 🎯 Conseils Pro

### Pour une meilleure expérience

1. **Espace de jeu** :
   - Minimum 2m × 2m
   - Sol dégagé
   - Bon éclairage

2. **Confort** :
   - Réglez bien le Quest sur votre tête
   - IPD (écart pupillaire) ajusté
   - Pauses toutes les 20-30 minutes

3. **Performance** :
   - Quest complètement chargé
   - Fermer apps en arrière-plan
   - WiFi 5GHz si possible

4. **Stratégie de jeu** :
   - Bougez beaucoup (téléportation)
   - Anticipez les spawns
   - Priorisez les cubes proches
   - Restez calme aux niveaux élevés

---

## 📞 Ressources Supplémentaires

### Documentation
- A-Frame : https://aframe.io/docs/
- Meta Quest Developer : https://developer.oculus.com
- WebXR : https://immersiveweb.dev

### Communauté
- Reddit : r/OculusQuest
- Discord A-Frame officiel
- Forums Meta Developer

### Mise à jour du jeu
Suivez le repository GitHub pour les nouvelles versions :
- Corrections de bugs
- Nouvelles fonctionnalités
- Optimisations

---

## ✅ Checklist Finale

Avant de commencer :
- [ ] Quest chargé (>50%)
- [ ] Contrôleurs chargés (>20%)
- [ ] WiFi connecté
- [ ] Espace dégagé
- [ ] Fichiers téléchargés/hébergés
- [ ] URL accessible
- [ ] Mode VR testé

**Vous êtes prêt ! Bon jeu ! 🎮🚀**
