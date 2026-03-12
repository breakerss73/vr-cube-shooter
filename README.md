# 🎮 VR Cube Shooter - Meta Quest

## 📋 Description
Jeu de tir VR immersif pour Meta Quest avec :
- ✅ Contrôleurs tactiles (grabbing, pointing, shooting)
- ✅ Téléportation avec joystick
- ✅ Interface utilisateur VR interactive
- ✅ Objets interactifs grabbables
- ✅ Système de score et de niveaux
- ✅ Effets visuels et particules

## 🎯 Objectif du jeu
Détruisez les cubes ROUGES (ennemis) et évitez de toucher les cubes BLEUS (alliés) !
- Cubes rouges : +10 points × niveau
- Cubes bleus : -20 points
- Survivez le plus longtemps possible !

## 🎮 Contrôles Meta Quest

### Contrôleurs
- **Trigger (gâchette)** : Tirer des projectiles
- **Grip (poignée)** : Attraper et manipuler les objets
- **Joystick** : Téléportation (pointez et relâchez)
- **Bouton A** : Tir alternatif

### Mouvements
- **Téléportation** : Utilisez le joystick pour pointer où vous voulez aller
- **Rotation** : Rotation physique dans l'espace réel
- **Déplacement** : Via gamepad si connecté

## 📦 Installation sur Meta Quest

### Méthode 1 : Via navigateur Meta Quest (RECOMMANDÉ)
1. **Ouvrez le navigateur** sur votre Meta Quest
2. **Hébergez le jeu** sur un serveur web ou utilisez GitHub Pages
3. **Accédez à l'URL** dans le navigateur Quest
4. **Cliquez sur "Entrer en VR"** en bas à droite
5. Le jeu démarre en mode VR immersif !

### Méthode 2 : Hébergement local
1. **Sur votre PC**, installez un serveur web simple :
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Ou avec Node.js
   npx http-server -p 8000
   ```

2. **Trouvez votre IP locale** :
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

3. **Connectez votre Quest au même réseau WiFi**

4. **Dans le navigateur Quest**, allez à :
   ```
   http://[VOTRE_IP]:8000
   ```

### Méthode 3 : GitHub Pages (hébergement gratuit)
1. **Créez un repository GitHub**
2. **Uploadez tous les fichiers** (index.html, game.js, manifest.json, README.md)
3. **Activez GitHub Pages** dans Settings → Pages
4. **Accédez au lien** depuis le navigateur Quest
5. **Entrez en mode VR**

### Méthode 4 : Meta Quest Developer Hub (pour développeurs)
1. **Activez le mode développeur** sur votre Quest
2. **Installez Meta Quest Developer Hub** sur PC
3. **Utilisez SideQuest** ou **ADB** pour installer l'application
4. Cette méthode nécessite de convertir en APK (plus complexe)

## 🛠️ Technologies utilisées
- **A-Frame 1.4.2** : Framework WebVR
- **A-Frame Extras** : Contrôles et mouvements
- **Super-Hands** : Interactions tactiles avancées
- **Three.js** : Moteur 3D (inclus dans A-Frame)

## 📁 Structure des fichiers
```
meta-quest-game/
├── index.html          # Page principale VR
├── game.js            # Logique du jeu
├── manifest.json      # Configuration PWA
├── README.md          # Ce fichier
└── INSTALLATION.md    # Guide d'installation détaillé
```

## 🎨 Fonctionnalités

### Gameplay
- **Ennemis dynamiques** : Spawning progressif avec difficulté croissante
- **Système de vie** : 3 vies, game over si toutes perdues
- **Niveaux** : Augmentation automatique tous les 10 ennemis détruits
- **Score** : Points basés sur le niveau actuel

### VR Features
- **Téléportation parabolique** : Arc visuel pour se déplacer
- **Grab & Drop** : Objets manipulables dans l'environnement
- **UI immersive** : Panneaux d'information en 3D
- **Armes virtuelles** : Canons sur chaque contrôleur
- **Effets visuels** : Explosions de particules

### Environnement
- **Sol quadrillé** : Grille 30×30 mètres
- **Éclairage dynamique** : Lumière ambiante + directionnelle + point
- **Skybox** : Ciel spatial bleu foncé
- **Ombres** : Rendu des ombres en temps réel

## 🔧 Personnalisation

### Modifier la difficulté
Dans `game.js`, ligne 208 :
```javascript
gameState.difficulty = 1 + (gameState.level - 1) * 0.3;
```
Augmentez le multiplicateur (0.3) pour une difficulté plus rapide.

### Changer les couleurs
Dans `index.html` :
- Ennemis : ligne 268 `color: '#FF0000'` (rouge)
- Alliés : ligne 268 `color: '#0000FF'` (bleu)
- Sol : ligne 41 `color: '#1a472a'` (vert)
- Ciel : ligne 37 `color: '#001133'` (bleu nuit)

### Ajuster le spawn rate
Dans `game.js`, ligne 96 :
```javascript
gameState.spawnInterval = setInterval(spawnEnemies, 3000 / gameState.difficulty);
```
Changez 3000 (millisecondes) pour modifier la fréquence.

## 🐛 Dépannage

### Le jeu ne charge pas
- Vérifiez votre connexion internet
- Assurez-vous que les CDN A-Frame sont accessibles
- Consultez la console navigateur (F12 sur PC)

### Les contrôleurs ne fonctionnent pas
- Vérifiez que vous êtes bien en mode VR
- Redémarrez le navigateur Quest
- Assurez-vous que les contrôleurs sont appairés

### Performance lente
- Réduisez le nombre de particules (ligne 236, particleCount)
- Diminuez la taille de la grille (ligne 52, gridSize)
- Supprimez les effets d'ombre

### Téléportation ne marche pas
- Cliquez sur le joystick puis pointez
- Vérifiez que le sol a bien l'ID "ground"
- Testez avec les deux contrôleurs

## 📱 Compatibilité
- ✅ Meta Quest 2
- ✅ Meta Quest 3
- ✅ Meta Quest Pro
- ⚠️ Quest 1 (performances réduites possibles)
- 🌐 Navigateurs VR compatibles WebXR

## 🚀 Améliorations futures
- [ ] Sons et effets audio
- [ ] Plus de types d'ennemis
- [ ] Power-ups et bonus
- [ ] Multijoueur local
- [ ] Sauvegarde des high scores
- [ ] Boss de fin de niveau
- [ ] Armes multiples
- [ ] Environnements variés

## 📄 Licence
Ce projet est libre d'utilisation pour un usage personnel et éducatif.

## 👨‍💻 Support
Pour toute question ou problème :
1. Vérifiez la section Dépannage
2. Consultez la documentation A-Frame : https://aframe.io
3. Testez d'abord sur PC avec un navigateur WebXR

## 🎉 Bon jeu !
Profitez de votre expérience VR et atteignez le meilleur score !
