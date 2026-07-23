(function() {
    var container = document.getElementById('particles');
    if (!container) return;

    // Clear any existing contents (like static theme fallbacks)
    container.innerHTML = '';

    // Three.js variables
    var scene, camera, renderer, particleSystem;
    var particleCount = 1500;
    var geometry, material;
    var positions = [];
    var initialPositions = [];
    var mouseX = 0, mouseY = 0;
    var targetCameraX = 0, targetCameraY = 0;
    var currentCameraX = 0, currentCameraY = 0;

    var windowHalfX = window.innerWidth / 2;
    var windowHalfY = window.innerHeight / 2;

    function init() {
        // Create Scene
        scene = new THREE.Scene();

        // Create Perspective Camera
        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 10000);
        camera.position.z = 800;

        // Create BufferGeometry
        geometry = new THREE.BufferGeometry();
        
        // Generate random points in a 3D field
        for (var i = 0; i < particleCount; i++) {
            var x = (Math.random() - 0.5) * 2000;
            var y = (Math.random() - 0.5) * 2000;
            var z = (Math.random() - 0.5) * 1500;

            positions.push(x, y, z);
            initialPositions.push(x, y, z);
        }

        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

        // Create Material (custom colored circles using built-in points)
        material = new THREE.PointsMaterial({
            color: 0xc70039, // Red accent theme color
            size: 3.5,
            transparent: true,
            opacity: 0.7,
            sizeAttenuation: true,
            depthWrite: false
        });

        // Create Particle System
        particleSystem = new THREE.Points(geometry, material);
        scene.add(particleSystem);

        // WebGL Renderer
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        // Set canvas styling to float behind page content
        var canvas = renderer.domElement;
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none'; // Essential so it does not block navigation link clicks
        canvas.style.zIndex = '0';

        container.appendChild(canvas);

        // Event Listeners
        document.addEventListener('mousemove', onDocumentMouseMove, false);
        window.addEventListener('resize', onWindowResize, false);
        
        // Listen to color customization dynamically
        // Since custom styles are appended in index.html dynamically, we can poll or update the color
        setInterval(detectThemeColor, 1000);
    }

    function onDocumentMouseMove(event) {
        mouseX = (event.clientX - windowHalfX) * 0.2;
        mouseY = (event.clientY - windowHalfY) * 0.2;
    }

    function onWindowResize() {
        windowHalfX = window.innerWidth / 2;
        windowHalfY = window.innerHeight / 2;

        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function detectThemeColor() {
        // Detect current theme color by reading class styling
        var colorElement = document.querySelector('.color');
        if (colorElement) {
            var color = window.getComputedStyle(colorElement).color;
            if (color) {
                // Parse rgb(r, g, b) or hex
                var match = color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
                if (match) {
                    var r = parseInt(match[1]);
                    var g = parseInt(match[2]);
                    var b = parseInt(match[3]);
                    material.color.setRGB(r / 255, g / 255, b / 255);
                }
            }
        }
    }

    var clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        var elapsedTime = clock.getElapsedTime();
        var posArray = geometry.attributes.position.array;

        // Wave animation logic
        for (var i = 0; i < particleCount; i++) {
            var i3 = i * 3;
            // Oscillate the Y position slightly using sine waves
            var ix = initialPositions[i3];
            var iz = initialPositions[i3 + 2];
            posArray[i3 + 1] = initialPositions[i3 + 1] + Math.sin(elapsedTime + (ix * 0.005) + (iz * 0.003)) * 60;
        }
        
        geometry.attributes.position.needsUpdate = true;

        // Rotate the entire particle system slightly
        particleSystem.rotation.y = elapsedTime * 0.02;

        // Smooth camera movement (mouse parallax)
        targetCameraX = mouseX;
        targetCameraY = -mouseY;

        currentCameraX += (targetCameraX - currentCameraX) * 0.05;
        currentCameraY += (targetCameraY - currentCameraY) * 0.05;

        camera.position.x = currentCameraX;
        camera.position.y = currentCameraY;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    // Initialize & animate
    init();
    animate();
})();
