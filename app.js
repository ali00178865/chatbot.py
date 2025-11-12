// Scene setup
let scene, camera, renderer;
let currentSlide = 0;
const totalSlides = 6;

// 3D Objects
let phone, particles = [], textMeshes = [], cubes = [];
let animationId;

// Slide data
const slides = [
    {
        title: "Phone Addiction",
        content: "A Modern Epidemic",
        cameraPosition: { x: 0, y: 0, z: 5 },
        setup: setupSlide1
    },
    {
        title: "The Statistics",
        content: "Average person checks phone 96 times per day",
        cameraPosition: { x: 3, y: 2, z: 5 },
        setup: setupSlide2
    },
    {
        title: "Mental Health Impact",
        content: "Anxiety • Depression • Sleep Disorders • FOMO",
        cameraPosition: { x: -3, y: 1, z: 5 },
        setup: setupSlide3
    },
    {
        title: "Physical Health Effects",
        content: "Eye Strain • Neck Pain • Poor Posture • Reduced Activity",
        cameraPosition: { x: 0, y: -2, z: 6 },
        setup: setupSlide4
    },
    {
        title: "Social Consequences",
        content: "Reduced face-to-face interaction and relationship quality",
        cameraPosition: { x: 2, y: 0, z: 4 },
        setup: setupSlide5
    },
    {
        title: "Breaking Free",
        content: "Set boundaries • Digital detox • Mindful usage • Real connections",
        cameraPosition: { x: 0, y: 0, z: 5 },
        setup: setupSlide6
    }
];

function init() {
    // Scene
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x667eea, 1, 15);

    // Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x667eea, 0);
    document.getElementById('container').appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff00ff, 0.8, 100);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Create initial scene
    createPhone();
    createParticles();
    
    // Setup first slide
    setupSlide1();
    updateUI();

    // Event listeners
    document.getElementById('next-btn').addEventListener('click', nextSlide);
    document.getElementById('prev-btn').addEventListener('click', prevSlide);
    document.addEventListener('keydown', handleKeyPress);
    window.addEventListener('resize', onWindowResize);

    // Start animation
    animate();
}

function createPhone() {
    // Phone body
    const phoneGeometry = new THREE.BoxGeometry(1.5, 3, 0.2);
    const phoneMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x1a1a1a,
        shininess: 100,
        specular: 0x444444
    });
    phone = new THREE.Mesh(phoneGeometry, phoneMaterial);
    phone.position.set(0, 0, 0);
    scene.add(phone);

    // Phone screen
    const screenGeometry = new THREE.BoxGeometry(1.3, 2.6, 0.05);
    const screenMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x00ffff,
        emissive: 0x0088ff,
        emissiveIntensity: 0.5
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 0, 0.13);
    phone.add(screen);

    // Home button
    const buttonGeometry = new THREE.CircleGeometry(0.15, 32);
    const buttonMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const button = new THREE.Mesh(buttonGeometry, buttonMaterial);
    button.position.set(0, -1.2, 0.13);
    phone.add(button);
}

function createParticles() {
    const particleGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const particleMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.8
    });

    for (let i = 0; i < 100; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
        );
        particle.userData.velocity = {
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02
        };
        particles.push(particle);
        scene.add(particle);
    }
}

function createFloatingCubes(count, color) {
    clearCubes();
    for (let i = 0; i < count; i++) {
        const size = Math.random() * 0.5 + 0.3;
        const geometry = new THREE.BoxGeometry(size, size, size);
        const material = new THREE.MeshPhongMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.7
        });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 5
        );
        cube.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        cube.userData.rotationSpeed = {
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02
        };
        cubes.push(cube);
        scene.add(cube);
    }
}

function clearCubes() {
    cubes.forEach(cube => scene.remove(cube));
    cubes = [];
}

// Slide setups
function setupSlide1() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    phone.rotation.set(0, 0, 0);
    clearCubes();
}

function setupSlide2() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    createFloatingCubes(30, 0xff6b6b);
}

function setupSlide3() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    createFloatingCubes(40, 0x4ecdc4);
}

function setupSlide4() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    createFloatingCubes(35, 0xffe66d);
}

function setupSlide5() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    createFloatingCubes(25, 0xa8e6cf);
}

function setupSlide6() {
    phone.visible = true;
    phone.position.set(0, 0, 0);
    createFloatingCubes(20, 0x95e1d3);
}

function animate() {
    animationId = requestAnimationFrame(animate);

    // Rotate phone
    if (phone && phone.visible) {
        phone.rotation.y += 0.005;
        phone.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
    }

    // Animate particles
    particles.forEach(particle => {
        particle.position.x += particle.userData.velocity.x;
        particle.position.y += particle.userData.velocity.y;
        particle.position.z += particle.userData.velocity.z;

        if (Math.abs(particle.position.x) > 10) particle.userData.velocity.x *= -1;
        if (Math.abs(particle.position.y) > 10) particle.userData.velocity.y *= -1;
        if (Math.abs(particle.position.z) > 10) particle.userData.velocity.z *= -1;
    });

    // Animate cubes
    cubes.forEach(cube => {
        cube.rotation.x += cube.userData.rotationSpeed.x;
        cube.rotation.y += cube.userData.rotationSpeed.y;
        cube.rotation.z += cube.userData.rotationSpeed.z;
    });

    // Smooth camera transition
    const targetPos = slides[currentSlide].cameraPosition;
    camera.position.x += (targetPos.x - camera.position.x) * 0.05;
    camera.position.y += (targetPos.y - camera.position.y) * 0.05;
    camera.position.z += (targetPos.z - camera.position.z) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

function updateSlide() {
    slides[currentSlide].setup();
    updateUI();
}

function updateUI() {
    // Update counter
    document.getElementById('current-slide').textContent = currentSlide + 1;
    document.getElementById('total-slides').textContent = totalSlides;

    // Update title and content with fade effect
    const titleEl = document.getElementById('slide-title');
    const contentEl = document.getElementById('slide-content');
    
    titleEl.classList.remove('visible');
    contentEl.classList.remove('visible');
    
    setTimeout(() => {
        titleEl.textContent = slides[currentSlide].title;
        contentEl.textContent = slides[currentSlide].content;
        titleEl.classList.add('visible');
        contentEl.classList.add('visible');
    }, 100);

    // Update buttons
    document.getElementById('prev-btn').disabled = currentSlide === 0;
    document.getElementById('next-btn').disabled = currentSlide === totalSlides - 1;
}

function handleKeyPress(event) {
    if (event.key === 'ArrowRight') nextSlide();
    if (event.key === 'ArrowLeft') prevSlide();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize on load
window.addEventListener('load', init);
