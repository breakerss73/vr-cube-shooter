// Game State
const gameState = {
    score: 0,
    lives: 3,
    level: 1,
    isPlaying: false,
    enemies: [],
    bullets: [],
    spawnInterval: null,
    difficulty: 1,
    enemiesDestroyed: 0
};

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const scene = document.querySelector('a-scene');
    
    scene.addEventListener('loaded', function() {
        console.log('Scene loaded - VR Cube Shooter ready!');
        initializeGame();
    });
});

function initializeGame() {
    // Create floor grid
    createFloorGrid();
    
    // Setup controller listeners
    setupControllers();
    
    // Setup start button
    setupStartButton();
    
    // Setup grabbable objects demo
    createGrabbableObjects();
}

function createFloorGrid() {
    const grid = document.getElementById('floor-grid');
    const gridSize = 30;
    const step = 2;
    
    for (let x = -gridSize/2; x <= gridSize/2; x += step) {
        const line1 = document.createElement('a-box');
        line1.setAttribute('width', gridSize);
        line1.setAttribute('height', 0.02);
        line1.setAttribute('depth', 0.02);
        line1.setAttribute('position', `0 0 ${x}`);
        line1.setAttribute('color', '#0a3320');
        grid.appendChild(line1);
        
        const line2 = document.createElement('a-box');
        line2.setAttribute('width', 0.02);
        line2.setAttribute('height', 0.02);
        line2.setAttribute('depth', gridSize);
        line2.setAttribute('position', `${x} 0 0`);
        line2.setAttribute('color', '#0a3320');
        grid.appendChild(line2);
    }
}

function setupControllers() {
    const leftHand = document.getElementById('leftHand');
    const rightHand = document.getElementById('rightHand');
    
    // Shooting with trigger
    leftHand.addEventListener('triggerdown', function() {
        if (gameState.isPlaying) shoot(leftHand);
    });
    
    rightHand.addEventListener('triggerdown', function() {
        if (gameState.isPlaying) shoot(rightHand);
    });
    
    // Alternative: A button for shooting
    leftHand.addEventListener('abuttondown', function() {
        if (gameState.isPlaying) shoot(leftHand);
    });
    
    rightHand.addEventListener('abuttondown', function() {
        if (gameState.isPlaying) shoot(rightHand);
    });
}

function setupStartButton() {
    const startButton = document.getElementById('start-button');
    
    // Click to start
    startButton.addEventListener('click', startGame);
    
    // Grab to start
    startButton.addEventListener('grab-start', startGame);
}

function createGrabbableObjects() {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
    
    for (let i = 0; i < 5; i++) {
        const obj = document.createElement('a-box');
        const angle = (i / 5) * Math.PI * 2;
        const radius = 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        obj.setAttribute('position', `${x} 1 ${z}`);
        obj.setAttribute('width', 0.15);
        obj.setAttribute('height', 0.15);
        obj.setAttribute('depth', 0.15);
        obj.setAttribute('color', colors[i]);
        obj.setAttribute('class', 'grabbable');
        obj.setAttribute('dynamic-body', 'shape: box; mass: 1');
        obj.setAttribute('shadow', '');
        obj.setAttribute('hoverable', '');
        obj.setAttribute('grabbable', '');
        obj.setAttribute('stretchable', '');
        obj.setAttribute('draggable', '');
        
        document.querySelector('a-scene').appendChild(obj);
    }
}

function startGame() {
    if (gameState.isPlaying) return;
    
    gameState.isPlaying = true;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.level = 1;
    gameState.difficulty = 1;
    gameState.enemiesDestroyed = 0;
    
    updateUI();
    
    // Hide start button
    const startButton = document.getElementById('start-button');
    startButton.setAttribute('visible', 'false');
    
    // Start spawning enemies
    spawnEnemies();
    gameState.spawnInterval = setInterval(spawnEnemies, 3000 / gameState.difficulty);
}

function spawnEnemies() {
    if (!gameState.isPlaying) return;
    
    const count = Math.floor(1 + gameState.level / 2);
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => spawnEnemy(), i * 500);
    }
}

function spawnEnemy() {
    const enemy = document.createElement('a-box');
    const spawnZone = document.getElementById('spawn-zone');
    
    // Random spawn position
    const angle = Math.random() * Math.PI * 2;
    const distance = 8 + Math.random() * 5;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    const y = 1 + Math.random() * 2;
    
    // Determine enemy type (80% bad, 20% good)
    const isBad = Math.random() > 0.2;
    const color = isBad ? '#FF0000' : '#0000FF';
    
    enemy.setAttribute('position', `${x} ${y} ${z}`);
    enemy.setAttribute('width', 0.5);
    enemy.setAttribute('height', 0.5);
    enemy.setAttribute('depth', 0.5);
    enemy.setAttribute('color', color);
    enemy.setAttribute('metalness', 0.5);
    enemy.setAttribute('class', 'enemy');
    enemy.setAttribute('data-is-bad', isBad);
    enemy.setAttribute('shadow', '');
    
    // Animation - move towards player
    const camera = document.getElementById('camera');
    const targetPos = camera.object3D.position;
    
    enemy.setAttribute('animation', {
        property: 'position',
        to: `${targetPos.x} ${y} ${targetPos.z}`,
        dur: 8000 / gameState.difficulty,
        easing: 'linear'
    });
    
    // Rotation animation
    enemy.setAttribute('animation__rotate', {
        property: 'rotation',
        to: '360 360 360',
        dur: 3000,
        loop: true,
        easing: 'linear'
    });
    
    spawnZone.appendChild(enemy);
    gameState.enemies.push(enemy);
    
    // Check collision with player
    setTimeout(() => {
        checkEnemyCollision(enemy);
    }, 8000 / gameState.difficulty);
}

function checkEnemyCollision(enemy) {
    if (!enemy.parentNode) return; // Already destroyed
    
    const isBad = enemy.getAttribute('data-is-bad') === 'true';
    
    if (isBad) {
        // Bad enemy reached player - lose life
        gameState.lives--;
        updateUI();
        
        if (gameState.lives <= 0) {
            endGame();
        }
    }
    
    // Remove enemy
    enemy.parentNode.removeChild(enemy);
    const index = gameState.enemies.indexOf(enemy);
    if (index > -1) {
        gameState.enemies.splice(index, 1);
    }
}

function shoot(controller) {
    const bullet = document.createElement('a-sphere');
    const pos = controller.object3D.position.clone();
    const rotation = controller.object3D.rotation.clone();
    
    // Get camera position for world coordinates
    const camera = document.getElementById('camera');
    const rig = document.getElementById('rig');
    const rigPos = rig.object3D.position;
    
    bullet.setAttribute('radius', 0.05);
    bullet.setAttribute('color', '#FFFF00');
    bullet.setAttribute('position', `${rigPos.x + pos.x} ${rigPos.y + pos.y} ${rigPos.z + pos.z}`);
    bullet.setAttribute('class', 'bullet');
    
    // Calculate direction
    const direction = new THREE.Vector3(0, 0, -1);
    direction.applyQuaternion(controller.object3D.quaternion);
    
    const speed = 20;
    const target = {
        x: rigPos.x + pos.x + direction.x * speed,
        y: rigPos.y + pos.y + direction.y * speed,
        z: rigPos.z + pos.z + direction.z * speed
    };
    
    bullet.setAttribute('animation', {
        property: 'position',
        to: `${target.x} ${target.y} ${target.z}`,
        dur: 1000,
        easing: 'linear'
    });
    
    document.querySelector('a-scene').appendChild(bullet);
    gameState.bullets.push(bullet);
    
    // Visual feedback on gun
    const gun = controller.querySelector('[id$="-gun"]');
    if (gun) {
        gun.emit('shoot');
        gun.setAttribute('material', 'color', '#FF6600');
        setTimeout(() => {
            gun.setAttribute('material', 'color', '#444');
        }, 100);
    }
    
    // Check for hits
    setTimeout(() => checkBulletHits(bullet), 50);
    
    // Remove bullet after animation
    setTimeout(() => {
        if (bullet.parentNode) {
            bullet.parentNode.removeChild(bullet);
            const index = gameState.bullets.indexOf(bullet);
            if (index > -1) {
                gameState.bullets.splice(index, 1);
            }
        }
    }, 1100);
}

function checkBulletHits(bullet) {
    const bulletPos = bullet.object3D.position;
    
    gameState.enemies.forEach(enemy => {
        if (!enemy.parentNode) return;
        
        const enemyPos = enemy.object3D.position;
        const distance = bulletPos.distanceTo(enemyPos);
        
        if (distance < 0.5) {
            const isBad = enemy.getAttribute('data-is-bad') === 'true';
            
            if (isBad) {
                // Good hit!
                gameState.score += 10 * gameState.level;
                gameState.enemiesDestroyed++;
                
                // Create explosion effect
                createExplosion(enemyPos, '#FF6600');
                
                // Check level up
                if (gameState.enemiesDestroyed % 10 === 0) {
                    levelUp();
                }
            } else {
                // Hit good enemy - lose points
                gameState.score = Math.max(0, gameState.score - 20);
                createExplosion(enemyPos, '#0066FF');
            }
            
            // Remove enemy
            enemy.parentNode.removeChild(enemy);
            const index = gameState.enemies.indexOf(enemy);
            if (index > -1) {
                gameState.enemies.splice(index, 1);
            }
            
            updateUI();
        }
    });
}

function createExplosion(position, color) {
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('a-sphere');
        particle.setAttribute('radius', 0.05);
        particle.setAttribute('color', color);
        particle.setAttribute('position', `${position.x} ${position.y} ${position.z}`);
        
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = 1 + Math.random();
        const targetX = position.x + Math.cos(angle) * distance;
        const targetY = position.y + (Math.random() - 0.5) * distance;
        const targetZ = position.z + Math.sin(angle) * distance;
        
        particle.setAttribute('animation', {
            property: 'position',
            to: `${targetX} ${targetY} ${targetZ}`,
            dur: 500,
            easing: 'easeOutQuad'
        });
        
        particle.setAttribute('animation__fade', {
            property: 'components.material.material.opacity',
            from: 1,
            to: 0,
            dur: 500
        });
        
        document.getElementById('particles').appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 550);
    }
}

function levelUp() {
    gameState.level++;
    gameState.difficulty = 1 + (gameState.level - 1) * 0.3;
    
    // Clear existing spawn interval
    if (gameState.spawnInterval) {
        clearInterval(gameState.spawnInterval);
    }
    
    // Set new spawn rate
    gameState.spawnInterval = setInterval(spawnEnemies, 3000 / gameState.difficulty);
    
    updateUI();
    
    // Visual feedback
    const vrUI = document.getElementById('vr-ui');
    vrUI.setAttribute('animation__pulse', {
        property: 'scale',
        from: '1 1 1',
        to: '1.2 1.2 1.2',
        dur: 300,
        dir: 'alternate',
        loop: 2
    });
}

function updateUI() {
    // Update HTML overlay
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('lives').textContent = gameState.lives;
    document.getElementById('level').textContent = gameState.level;
    
    // Update VR UI
    document.getElementById('vr-score').setAttribute('value', `Score: ${gameState.score}`);
    document.getElementById('vr-lives').setAttribute('value', `Vies: ${gameState.lives}`);
    document.getElementById('vr-level').setAttribute('value', `Niveau: ${gameState.level}`);
}

function endGame() {
    gameState.isPlaying = false;
    
    // Stop spawning
    if (gameState.spawnInterval) {
        clearInterval(gameState.spawnInterval);
    }
    
    // Remove all enemies
    gameState.enemies.forEach(enemy => {
        if (enemy.parentNode) {
            enemy.parentNode.removeChild(enemy);
        }
    });
    gameState.enemies = [];
    
    // Show game over message
    const gameOverText = document.createElement('a-text');
    gameOverText.setAttribute('value', `GAME OVER!\nScore Final: ${gameState.score}\nNiveau: ${gameState.level}`);
    gameOverText.setAttribute('position', '0 2 -3');
    gameOverText.setAttribute('align', 'center');
    gameOverText.setAttribute('width', 4);
    gameOverText.setAttribute('color', '#FF0000');
    gameOverText.setAttribute('id', 'game-over-text');
    document.querySelector('a-scene').appendChild(gameOverText);
    
    // Show restart button
    setTimeout(() => {
        const startButton = document.getElementById('start-button');
        startButton.setAttribute('visible', 'true');
        startButton.querySelector('a-text').setAttribute('value', 'REJOUER');
        
        if (gameOverText.parentNode) {
            gameOverText.parentNode.removeChild(gameOverText);
        }
    }, 3000);
}

// Additional A-Frame components
AFRAME.registerComponent('hoverable', {
    init: function() {
        this.el.addEventListener('mouseenter', function() {
            this.setAttribute('scale', '1.1 1.1 1.1');
        });
        this.el.addEventListener('mouseleave', function() {
            this.setAttribute('scale', '1 1 1');
        });
    }
});

console.log('VR Cube Shooter - Game Script Loaded');
