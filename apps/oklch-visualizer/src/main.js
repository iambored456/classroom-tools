import './styles.css'

import * as culori from 'culori';
import {
    COLOR_SPACES, getGamutEdgePath, evenlySpacedHues, findMaxGamutEdgeIndex,
    lockedPaletteChroma, maxChromaStep, toCartesian
} from '@classroom-tools/oklch-colors';

// DOM Elements
const lightnessSlider = document.getElementById('lightness-slider');
const chromaSlider = document.getElementById('chroma-slider');
const colorCountInput = document.getElementById('color-count');
const hueCanvas = document.getElementById('hue-canvas');
const paletteContainer = document.getElementById('palette-container');
const paletteStrip = document.getElementById('palette-strip');
const previewSummary = document.getElementById('preview-summary');
const startHueInput = document.getElementById('start-hue-input');
const findMaxLBtn = document.getElementById('find-max-l-btn');
const lightnessStatus = document.getElementById('lightness-status');
const findMaxCBtn = document.getElementById('find-max-c-btn');
const lockToEdgeCheckbox = document.getElementById('lock-to-edge-checkbox');
const sweetSpotSlider = document.getElementById('sweet-spot-slider');
const threeDContainer = document.getElementById('three-d-container');
const threeDControls = document.getElementById('three-d-controls');
const threeDStatus = document.getElementById('three-d-status');
const toggleFullGamutCheckbox = document.getElementById('toggle-full-gamut');
const toggleSafeGamutCheckbox = document.getElementById('toggle-safe-gamut');
const copyHexBtn = document.getElementById('copy-hex-btn');
const hueMarkersContainer = document.getElementById('hue-markers-container');
const lightnessValueInput = document.getElementById('lightness-value-input');
const chromaValueInput = document.getElementById('chroma-value-input');
const threeDInstructions = document.getElementById('three-d-instructions');
const sweetSpotValueInput = document.getElementById('sweet-spot-value-input');
const lcGraphCanvas = document.getElementById('lc-graph-canvas');
const findMaxSweetSpotBtn = document.getElementById('find-max-sweet-spot-btn');
const paletteTableBody = document.getElementById('palette-table-body');
const flipPaletteCheckbox = document.getElementById('flip-palette-checkbox');
const spiralModeCheckbox = document.getElementById('spiral-mode-checkbox');
const spiralColorCountInput = document.getElementById('spiral-color-count');
const spiralLMinInput = document.getElementById('spiral-lmin-input');
const spiralLMaxInput = document.getElementById('spiral-lmax-input');
const hueTurnsInput = document.getElementById('hue-turns-input');
const spiralPerHueEdgeCheckbox = document.getElementById('spiral-per-hue-edge-checkbox');
const applyPitchMappingBtn = document.getElementById('apply-pitch-mapping-btn');


// App State
let THREE;
let OrbitControlsCtor;
let threeDModulePromise = null;
let scene, camera, renderer, controls, paletteGroup, gamutMesh, safeGamutMesh;
let is3DInitialized = false;
let sweetSpotPath = [];
let currentPalette = [];
const lastValidInputs = new Map();
const chromaStep = Number(chromaSlider.step);
const lightnessControls = document.getElementById('lightness-controls');
const chromaControls = document.getElementById('chroma-controls');
const edgeControls = [
    sweetSpotSlider, sweetSpotValueInput, findMaxSweetSpotBtn,
    ...document.querySelectorAll('.stepper[data-for="sweet-spot-slider"]')
];

let colorSpace = document.querySelector('[data-color-space][aria-pressed="true"]').dataset.colorSpace;
const activeSpace = () => COLOR_SPACES[colorSpace];
const pitchLabels = [
    'A0','A#0','B0','C1','C#1','D1','D#1','E1','F1','F#1','G1','G#1',
    'A1','A#1','B1','C2','C#2','D2','D#2','E2','F2','F#2','G2','G#2',
    'A2','A#2','B2','C3','C#3','D3','D#3','E3','F3','F#3','G3','G#3',
    'A3','A#3','B3','C4','C#4','D4','D#4','E4','F4','F#4','G4','G#4',
    'A4','A#4','B4','C5','C#5','D5','D#5','E5','F5','F#5','G5','G#5',
    'A5','A#5','B5','C6','C#6','D6','D#6','E6','F6','F#6','G6','G#6',
    'A6','A#6','B6','C7','C#7','D7','D#7','E7','F7','F#7','G7','G#7',
    'A7','A#7','B7','C8'
];

async function ensureThreeDDependencies() {
    if (!threeDModulePromise) {
        threeDModulePromise = Promise.all([
            import('three'),
            import('three/addons/controls/OrbitControls.js')
        ]).then(([threeModule, orbitControlsModule]) => {
            THREE = threeModule;
            OrbitControlsCtor = orbitControlsModule.OrbitControls;
        }).catch((error) => {
            threeDModulePromise = null;
            throw error;
        });
    }

    await threeDModulePromise;
}

async function init3D() {
    await ensureThreeDDependencies();

    const containerWidth = threeDContainer.clientWidth;
    const containerHeight = threeDContainer.clientHeight;
    
    if (containerWidth === 0 || containerHeight === 0) {
        throw new Error('Could not determine container size for the 3D view.');
    }

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, containerWidth / containerHeight, 0.1, 1000);
    camera.position.set(0, 0.5, 1.8);
    camera.lookAt(0, 0.5, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(containerWidth, containerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    controls = new OrbitControlsCtor(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0.5, 0);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(1, 2, 3);
    scene.add(ambientLight, directionalLight);

    paletteGroup = new THREE.Group();
    scene.add(paletteGroup);

    if (!gamutMesh) gamutMesh = createGamutShellMesh();
    scene.add(gamutMesh);
    
    if (!safeGamutMesh) safeGamutMesh = createSafeGamutShellMesh();
    scene.add(safeGamutMesh);

    gamutMesh.visible = toggleFullGamutCheckbox.checked;
    safeGamutMesh.visible = toggleSafeGamutCheckbox.checked;

    is3DInitialized = true;
    update3DVisualization();
    
    function animate() {
        if (!renderer) return;
        controls.update();
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }
    animate();
    threeDContainer.appendChild(renderer.domElement);
    threeDControls.classList.remove('hidden');
    threeDInstructions.classList.remove('hidden');
    threeDStatus.remove();
}

function oklchToLab3D(l, c, h) {
    const lab = toCartesian({ l, c, h });
    return new THREE.Vector3(lab.a * 2.0, lab.l, lab.b * 2.0);
}

function createGamutShellMesh() {
    const geometry = new THREE.BufferGeometry();
    const positions = [], colors = [], indices = [];
    const l_steps = 40, h_steps = 72;
    // Three.js vertex attributes use linear sRGB internally.
    const toLinearRgb = culori.converter('lrgb');
    for (let i = 0; i <= l_steps; i++) {
        const l = i / l_steps;
        for (let j = 0; j <= h_steps; j++) {
            const h = (j / h_steps) * 360;
            const colorAtCusp = { mode: colorSpace, l, h, c: findMaxChromaForLAndH(l, h) };
            positions.push(...oklchToLab3D(colorAtCusp.l, colorAtCusp.c, colorAtCusp.h).toArray());
            const rgb = toLinearRgb(colorAtCusp);
            colors.push(rgb.r, rgb.g, rgb.b);
        }
    }
    for (let i = 0; i < l_steps; i++) {
        for (let j = 0; j < h_steps; j++) {
            const a = i * (h_steps + 1) + j, b = a + 1;
            const c = (i + 1) * (h_steps + 1) + (j + 1), d = (i + 1) * (h_steps + 1) + j;
            indices.push(a, b, d, b, c, d);
        }
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
        vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.9
    }));
}

function createSafeGamutShellMesh() {
    const geometry = new THREE.BufferGeometry();
    const vertices = [], indices = [];
    const l_steps = 20, h_steps = 36;
    for (let i = 0; i <= l_steps; i++) {
        const l = i / l_steps;
        const safeChroma = sweetSpotPath[Math.round(l * (sweetSpotPath.length - 1))].c;
        for (let j = 0; j <= h_steps; j++) {
            const h = (j / h_steps) * 360;
            vertices.push(...oklchToLab3D(l, safeChroma, h).toArray());
        }
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    for (let i = 0; i < l_steps; i++) {
        for (let j = 0; j < h_steps; j++) {
            const a = i * (h_steps + 1) + j, b = i * (h_steps + 1) + (j + 1);
            const c = (i + 1) * (h_steps + 1) + (j + 1), d = (i + 1) * (h_steps + 1) + j;
            indices.push(a, b, d, b, c, d);
        }
    }
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xaaaaee, wireframe: true, roughness: 0.7, side: THREE.DoubleSide }));
}

function update3DVisualization() {
    if (!is3DInitialized) return;
    const oldGeometries = new Set();
    for (const child of [...paletteGroup.children]) {
        oldGeometries.add(child.geometry);
        child.material.dispose();
        paletteGroup.remove(child);
    }
    oldGeometries.forEach(geometry => geometry.dispose());
    const sphereGeometry = new THREE.SphereGeometry(0.03, 32, 16);
    
    currentPalette.forEach(color => {
        const material = new THREE.MeshStandardMaterial({
            color: color.inGamut ? color.hex : 0xffffff,
            roughness: 0.5
        });
        const sphere = new THREE.Mesh(sphereGeometry, material);
        sphere.position.copy(oklchToLab3D(color.oklch.l, color.oklch.c, color.oklch.h));
        paletteGroup.add(sphere);
    });
}

function drawLCGraph(l, c) {
    const ctx = lcGraphCanvas.getContext('2d');
    const { width, height } = lcGraphCanvas;
    const left = 48, right = width - 16, top = 14, bottom = height - 32;
    const maxC = activeSpace().maxChroma;
    const x = lightness => left + lightness * (right - left);
    const y = chroma => bottom - chroma / maxC * (bottom - top);
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = '#4a4a6e';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let i = 1; i < 4; i++) {
        ctx.moveTo(left, y(i * maxC / 4));
        ctx.lineTo(right, y(i * maxC / 4));
        ctx.moveTo(x(i / 4), top);
        ctx.lineTo(x(i / 4), bottom);
    }
    ctx.stroke();

    ctx.strokeStyle = '#b0b0d0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();

    ctx.fillStyle = '#b7c3ea';
    ctx.font = '12px "Atkinson Hyperlegible", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('0', left, bottom + 15);
    ctx.fillText('1', right, bottom + 15);
    ctx.fillText('Lightness', (left + right) / 2, height - 6);
    ctx.textAlign = 'right';
    ctx.fillText(String(maxC), left - 5, top + 4);
    ctx.fillText('0', left - 5, bottom + 4);
    ctx.save();
    ctx.translate(13, (top + bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('Chroma', 0, 0);
    ctx.restore();

    if (lockToEdgeCheckbox.checked && !spiralModeCheckbox.checked) {
        ctx.strokeStyle = '#00aaff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        sweetSpotPath.forEach((point, index) => {
            if (index === 0) ctx.moveTo(x(point.l), y(point.c));
            else ctx.lineTo(x(point.l), y(point.c));
        });
        ctx.stroke();
    }

    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x(l), y(c), 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    const subject = spiralModeCheckbox.checked ? 'Spiral midpoint' : 'Palette';
    lcGraphCanvas.setAttribute('aria-label', `${subject} lightness ${l.toFixed(3)}, chroma ${c.toFixed(3)}`);
}

function readNumericInput(input, min = -Infinity, max = Infinity) {
    const value = Number(input.value);
    if (input.value.trim() && input.validity.valid && Number.isFinite(value) && value >= min && value <= max) {
        lastValidInputs.set(input, value);
    }
    return lastValidInputs.get(input) ?? Number(input.defaultValue);
}

function paletteColor(index, l, c, h) {
    const oklch = { mode: colorSpace, l, c, h };
    return {
        index,
        pitch: pitchLabels[index] ?? `#${index + 1}`,
        oklch,
        hex: culori.formatHex(oklch),
        inGamut: culori.displayable(oklch)
    };
}

function safePaletteChroma(l, hues) {
    return lockedPaletteChroma(colorSpace, l, hues, sweetSpotPath, chromaStep);
}

function updateApp() {
    lightnessStatus.textContent = '';
    const spiral = spiralModeCheckbox.checked;
    const locked = lockToEdgeCheckbox.checked && !spiral;
    lockToEdgeCheckbox.disabled = spiral;
    colorCountInput.disabled = spiral;
    lightnessControls.disabled = spiral || locked;
    chromaControls.disabled = spiral || locked;
    edgeControls.forEach(control => { control.disabled = !locked; });

    const count = readNumericInput(spiral ? spiralColorCountInput : colorCountInput);
    const startHue = readNumericInput(startHueInput) % 360;
    let l = Number(lightnessSlider.value);
    let c = Number(chromaSlider.value);

    if (spiral) {
        const lMin = readNumericInput(spiralLMinInput, 0, 1);
        const lMax = readNumericInput(spiralLMaxInput, 0, 1);
        const turns = readNumericInput(hueTurnsInput);
        const coordinatesAt = t => {
            const lightness = lMin + (lMax - lMin) * t;
            const angle = startHue + (turns * t % 1) * 360;
            const hue = (angle % 360 + 360) % 360;
            const chroma = spiralPerHueEdgeCheckbox.checked
                ? maxChromaStep(colorSpace, lightness, [hue], activeSpace().maxChroma, chromaStep)
                : safePaletteChroma(lightness, [hue]);
            return { l: lightness, c: chroma, h: hue };
        };
        currentPalette = Array.from({ length: count }, (_, index) => {
            const point = coordinatesAt(index / (count - 1));
            return paletteColor(index, point.l, point.c, point.h);
        });
        ({ l, c } = coordinatesAt(0.5));
    } else {
        const hues = evenlySpacedHues(count, startHue);
        if (locked) {
            l = sweetSpotPath[Number(sweetSpotSlider.value)].l;
            c = safePaletteChroma(l, hues);
            lightnessSlider.value = l;
            chromaSlider.value = c;
            if (document.activeElement !== sweetSpotValueInput) sweetSpotValueInput.value = l.toFixed(3);
        }
        currentPalette = hues.map((h, index) => paletteColor(index, l, c, h));
    }

    if (document.activeElement !== lightnessValueInput) lightnessValueInput.value = Number(lightnessSlider.value).toFixed(3);
    if (document.activeElement !== chromaValueInput) chromaValueInput.value = Number(chromaSlider.value).toFixed(3);
    drawLCGraph(l, c);
    renderPalette();
    drawHueGradient(l, c);
    update3DVisualization();
}

function displayedPalette() {
    return flipPaletteCheckbox.checked ? [...currentPalette].reverse() : currentPalette;
}

function renderPalette() {
    const colors = displayedPalette();
    renderPaletteSwatches(colors);
    renderPaletteTable(colors);
}

function renderPaletteSwatches(colors) {
    paletteContainer.replaceChildren();
    paletteStrip.replaceChildren();
    let outside = 0;
    colors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color.inGamut ? color.hex : '#555';
        const label = document.createElement('span');
        label.textContent = color.hex;
        swatch.appendChild(label);

        const band = document.createElement('span');
        band.title = `${color.pitch} · ${color.hex}`;
        if (color.inGamut) {
            band.style.backgroundColor = color.hex;
        } else {
            swatch.classList.add('out-of-gamut');
            band.className = 'out-of-gamut';
            band.title += ' · Outside sRGB';
            outside++;
        }
        paletteStrip.appendChild(band);
        paletteContainer.appendChild(swatch);
    });
    previewSummary.textContent = `${colors.length} colors` + (outside ? ` · ${outside} outside sRGB` : '');
}

function renderPaletteTable(colors) {
    paletteTableBody.replaceChildren();
    colors.forEach(color => {
        const row = document.createElement('tr');

        const colorCell = document.createElement('td');
        const swatch = document.createElement('div');
        swatch.className = 'table-swatch';
        swatch.style.backgroundColor = color.inGamut ? color.hex : '#555';
        swatch.style.width = '28px';
        swatch.style.height = '28px';
        swatch.style.borderRadius = '6px';
        swatch.style.border = '1px solid rgba(0,0,0,0.15)';
        colorCell.appendChild(swatch);

        const pitchCell = document.createElement('td');
        pitchCell.textContent = color.pitch;

        const hexCell = document.createElement('td');
        hexCell.textContent = color.hex;

        const oklchCell = document.createElement('td');
        const { l, c, h } = color.oklch;
        oklchCell.textContent = `L ${l.toFixed(3)}, C ${c.toFixed(3)}, H ${h.toFixed(1)}`;

        row.appendChild(colorCell);
        row.appendChild(pitchCell);
        row.appendChild(hexCell);
        row.appendChild(oklchCell);
        paletteTableBody.appendChild(row);
    });
}

function drawHueGradient(l, c) {
    const ctx = hueCanvas.getContext('2d');
    const width = hueCanvas.width;
    for (let x = 0; x < width; x++) {
        const h = (x / width) * 360;
        ctx.fillStyle = culori.displayable({ mode: colorSpace, l, c, h }) ? culori.formatHex({ mode: colorSpace, l, c, h }) : '#808080';
        ctx.fillRect(x, 0, 1, hueCanvas.height);
    }
    hueMarkersContainer.innerHTML = '';
    currentPalette.forEach(color => {
        const marker = document.createElement('div');
        marker.className = 'hue-marker';
        marker.style.left = `${color.oklch.h / 360 * 100}%`;
        hueMarkersContainer.appendChild(marker);
    });
}

// The full 3D surface uses finer chroma resolution than the palette slider.
function findMaxChromaForLAndH(l, h, maxC = activeSpace().maxChroma) {
    let low = 0;
    let high = maxC;
    let result = 0;
    for (let i = 0; i < 14; i++) {
        const mid = (low + high) / 2;
        if (culori.displayable({ mode: colorSpace, l, c: mid, h })) {
            result = mid;
            low = mid;
        } else {
            high = mid;
        }
    }
    return result;
}

function findMaxSafeLightnessForC(c, hues) {
    for (let i = sweetSpotPath.length - 1; i >= 0; i--) {
        const point = sweetSpotPath[i];
        if (c <= point.c && hues.every(h => culori.displayable({ mode: colorSpace, l: point.l, c, h }))) {
            return point.l;
        }
    }
    return null;
}

function precalculateSweetSpotPath() {
    sweetSpotPath = getGamutEdgePath(colorSpace, chromaStep);
}

function changeColorSpace(mode) {
    if (!COLOR_SPACES[mode] || mode === colorSpace) return;
    colorSpace = mode;
    const { label, maxChroma } = activeSpace();
    chromaSlider.max = maxChroma;
    document.querySelectorAll('[data-color-space]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.colorSpace === mode));
    });
    document.querySelector('h1').textContent = `${label} Visualizer`;
    document.title = `${label} Visualizer`;
    document.getElementById('palette-space-heading').textContent = `${label} (L, C, H)`;
    document.getElementById('color-space-note').textContent = mode === 'oklch-plus'
        ? 'Using experimental Oklch+ lightness and chroma. The same L/C/H values produce different colours; HEX output stays sRGB.'
        : 'Using standard OKLCH. Switch spaces with the same L/C/H values to compare palettes.';
    copyHexBtn.title = `Copy pitch names, HEX codes, and ${label} coordinates as tab-separated values`;
    precalculateSweetSpotPath();
    if (is3DInitialized) {
        for (const mesh of [gamutMesh, safeGamutMesh]) {
            scene.remove(mesh);
            mesh.geometry.dispose();
            mesh.material.dispose();
        }
        gamutMesh = createGamutShellMesh();
        safeGamutMesh = createSafeGamutShellMesh();
        gamutMesh.visible = toggleFullGamutCheckbox.checked;
        safeGamutMesh.visible = toggleSafeGamutCheckbox.checked;
        scene.add(gamutMesh, safeGamutMesh);
    }
    updateApp();
}

function init() {
    document.querySelectorAll('[data-color-space]').forEach(button => {
        button.addEventListener('click', () => changeColorSpace(button.dataset.colorSpace));
    });
    precalculateSweetSpotPath();
    sweetSpotSlider.max = sweetSpotPath.length - 1;

    const allControls = [
        lightnessSlider,
        chromaSlider,
        colorCountInput,
        sweetSpotSlider,
        spiralModeCheckbox,
        spiralColorCountInput,
        spiralLMinInput,
        spiralLMaxInput,
        hueTurnsInput,
        spiralPerHueEdgeCheckbox,
        startHueInput
    ];
    allControls.filter(Boolean).forEach(control => control.addEventListener('input', updateApp));
    
    flipPaletteCheckbox.addEventListener('input', renderPalette);
    startHueInput.addEventListener('blur', () => {
        startHueInput.value = readNumericInput(startHueInput) % 360;
    });
    hueCanvas.addEventListener('click', event => {
        const rect = hueCanvas.getBoundingClientRect();
        const x = Math.max(0, Math.min(hueCanvas.clientWidth, event.clientX - rect.left - hueCanvas.clientLeft));
        startHueInput.value = (Math.round(x / hueCanvas.clientWidth * 3600) / 10) % 360;
        updateApp();
    });

    findMaxCBtn.addEventListener('click', () => {
        chromaSlider.value = safePaletteChroma(Number(lightnessSlider.value), currentPalette.map(color => color.oklch.h));
        updateApp();
    });
    findMaxLBtn.addEventListener('click', () => {
        const lightness = findMaxSafeLightnessForC(Number(chromaSlider.value), currentPalette.map(color => color.oklch.h));
        if (lightness === null) {
            lightnessStatus.textContent = 'Lower chroma to find a lightness that keeps every hue in sRGB.';
            return;
        }
        lightnessSlider.value = lightness;
        updateApp();
    });

    findMaxSweetSpotBtn.addEventListener('click', () => {
        if (sweetSpotPath.length === 0) return;
        sweetSpotSlider.value = findMaxGamutEdgeIndex(sweetSpotPath);
        updateApp();
    });

    lockToEdgeCheckbox.addEventListener('change', () => {
        if (lockToEdgeCheckbox.checked) {
            sweetSpotSlider.value = Math.round(Number(lightnessSlider.value) * Number(sweetSpotSlider.max));
        }
        updateApp();
    });

    function linkValueInput(input, slider, scale = 1) {
        input.addEventListener('input', () => {
            const value = Number(input.value) * scale;
            if (input.value.trim() && Number.isFinite(value) && value >= Number(slider.min) && value <= Number(slider.max)) {
                slider.value = value;
                updateApp();
            }
        });
        input.addEventListener('blur', () => {
            input.value = (Number(slider.value) / scale).toFixed(3);
        });
    }
    linkValueInput(lightnessValueInput, lightnessSlider);
    linkValueInput(chromaValueInput, chromaSlider);
    linkValueInput(sweetSpotValueInput, sweetSpotSlider, Number(sweetSpotSlider.max));

    document.querySelectorAll('.stepper').forEach(button => {
        button.addEventListener('click', (e) => {
            const slider = document.getElementById(e.target.dataset.for);
            const step = parseFloat(e.target.dataset.step);
            if (!slider || isNaN(step)) return;
            const current = parseFloat(slider.value) || 0;
            let next = current + step;
            if (slider.min !== '') next = Math.max(parseFloat(slider.min), next);
            if (slider.max !== '') next = Math.min(parseFloat(slider.max), next);
            if (slider.type === 'number' && Number.isInteger(step)) {
                slider.value = Math.round(next);
            } else {
                slider.value = next.toFixed(4);
            }
            updateApp();
        });
    });

    copyHexBtn.addEventListener('click', () => {
        const header = 'index\thex\tspace\tL\tC\tH\tpitch';
        const rows = displayedPalette().map(({ index, hex, oklch, pitch }) =>
            [index, hex, activeSpace().label, oklch.l.toFixed(3), oklch.c.toFixed(3), oklch.h.toFixed(1), pitch].join('\t')
        );
        const payload = [header, ...rows].join('\n');
        navigator.clipboard.writeText(payload).then(() => {
            copyHexBtn.textContent = 'Copied!';
            setTimeout(() => { copyHexBtn.textContent = 'Copy palette (TSV)'; }, 1500);
        });
    });
    
    toggleFullGamutCheckbox.addEventListener('change', (e) => { if (gamutMesh) gamutMesh.visible = e.target.checked; });
    toggleSafeGamutCheckbox.addEventListener('change', (e) => { if (safeGamutMesh) safeGamutMesh.visible = e.target.checked; });

    if (applyPitchMappingBtn) {
        applyPitchMappingBtn.addEventListener('click', () => {
            if (spiralModeCheckbox) spiralModeCheckbox.checked = true;
            if (spiralColorCountInput) spiralColorCountInput.value = 88;
            if (hueTurnsInput) hueTurnsInput.value = 7.25; // 87 steps * 30° = 2610° ≈ 7.25 turns
            if (spiralLMinInput) spiralLMinInput.value = spiralLMinInput.value || '0.350';
            if (spiralLMaxInput) spiralLMaxInput.value = spiralLMaxInput.value || '0.900';
            startHueInput.value = 270; // A0 at 270°
            updateApp();
        });
    }
    
    window.addEventListener('resize', () => {
        if (!is3DInitialized || !renderer) return;

        const containerWidth = threeDContainer.clientWidth;
        const containerHeight = threeDContainer.clientHeight;
        if (containerWidth === 0 || containerHeight === 0) return;
        
        camera.aspect = containerWidth / containerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(containerWidth, containerHeight);
    });

    updateApp();
    requestAnimationFrame(async () => {
        try {
            await init3D();
        } catch (error) {
            is3DInitialized = false;
            controls?.dispose();
            renderer?.dispose();
            console.error('Failed to initialize 3D view.', error);
            threeDStatus.textContent = 'The 3D view couldn’t load.';
        } finally {
            threeDContainer.removeAttribute('aria-busy');
        }
    });
}

window.addEventListener('load', init);
