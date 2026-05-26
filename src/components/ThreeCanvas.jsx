import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    
    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 6.5;

    // WebGL Renderer with alpha transparency
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    // Dynamic color directional light 1
    const dirLight1 = new THREE.DirectionalLight(0xc5a059, 2.5);
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    // Soft white directional light 2
    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight2.position.set(-5, -5, 2);
    scene.add(dirLight2);

    // Dynamic color point light tracking the cursor
    const cursorLight = new THREE.PointLight(0xffffff, 4.0, 15, 1.2);
    cursorLight.position.set(0, 0, 4);
    scene.add(cursorLight);

    // --- 1. Procedural 3D Swimming Koi Fish ---
    const fishGroup = new THREE.Group();
    scene.add(fishGroup);

    // Fish materials
    const fishGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a059,
      metalness: 0.18,
      roughness: 0.1,
      transmission: 0.6,
      thickness: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });

    const fishWhiteMat = new THREE.MeshPhysicalMaterial({
      color: 0xfafafa,
      metalness: 0.08,
      roughness: 0.12,
      transmission: 0.65,
      thickness: 1.0,
      clearcoat: 1.0
    });

    const fishEyeMat = new THREE.MeshBasicMaterial({ color: 0x050505 });
    const fishFinMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a059,
      transmission: 0.85,
      transparent: true,
      opacity: 0.7,
      roughness: 0.1,
      side: THREE.DoubleSide
    });

    // Segment 0: Head (Parent of segment chain)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), fishGoldMat);
    head.scale.set(1.0, 0.9, 1.25);
    fishGroup.add(head);

    // Eyes
    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), fishEyeMat);
    leftEye.position.set(0.18, 0.08, 0.15);
    head.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), fishEyeMat);
    rightEye.position.set(-0.18, 0.08, 0.15);
    head.add(rightEye);

    // Barbels (Koi whiskers)
    const barbelGeo = new THREE.ConeGeometry(0.012, 0.18, 4);
    barbelGeo.rotateX(Math.PI / 2);
    
    const leftBarbel = new THREE.Mesh(barbelGeo, fishFinMat);
    leftBarbel.position.set(0.12, -0.1, 0.3);
    leftBarbel.rotation.set(0.2, 0.3, -0.2);
    head.add(leftBarbel);

    const rightBarbel = new THREE.Mesh(barbelGeo, fishFinMat);
    rightBarbel.position.set(-0.12, -0.1, 0.3);
    rightBarbel.rotation.set(0.2, -0.3, 0.2);
    head.add(rightBarbel);

    // Segment 1 (Torso Front) - Child of Head
    const segment1 = new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 16), fishWhiteMat);
    segment1.position.set(0, 0, -0.42);
    head.add(segment1);

    // Pectoral Fins (Left & Right) - Mounted on Torso Front
    const pectoralGeo = new THREE.ConeGeometry(0.14, 0.42, 3);
    pectoralGeo.rotateX(Math.PI / 2);
    pectoralGeo.scale(0.08, 1.0, 1.4);
    
    const leftPectoral = new THREE.Mesh(pectoralGeo, fishFinMat);
    leftPectoral.position.set(0.28, -0.05, 0.05);
    leftPectoral.rotation.set(0.1, 0.3, -0.75);
    segment1.add(leftPectoral);

    const rightPectoral = new THREE.Mesh(pectoralGeo, fishFinMat);
    rightPectoral.position.set(-0.28, -0.05, 0.05);
    rightPectoral.rotation.set(0.1, -0.3, 0.75);
    segment1.add(rightPectoral);

    // Dorsal Fin - Mounted on Torso Front
    const dorsalGeo = new THREE.ConeGeometry(0.1, 0.5, 3);
    dorsalGeo.rotateX(Math.PI / 2);
    dorsalGeo.scale(0.05, 1.4, 0.75);
    const dorsalFin = new THREE.Mesh(dorsalGeo, fishFinMat);
    dorsalFin.position.set(0, 0.3, -0.15);
    dorsalFin.rotation.set(-0.25, 0, 0);
    segment1.add(dorsalFin);

    // Segment 2 (Torso Back) - Child of Segment 1
    const segment2 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), fishGoldMat);
    segment2.position.set(0, 0, -0.38);
    segment1.add(segment2);

    // Segment 3 (Tail Front) - Child of Segment 2
    const segment3 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), fishWhiteMat);
    segment3.position.set(0, 0, -0.32);
    segment2.add(segment3);

    // Segment 4 (Tail End) - Child of Segment 3
    const segment4 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), fishGoldMat);
    segment4.position.set(0, 0, -0.24);
    segment3.add(segment4);

    // Caudal Fin (Tail Fin) - Child of Segment 4
    const caudalFinGeo = new THREE.ConeGeometry(0.16, 0.5, 3);
    caudalFinGeo.rotateX(Math.PI / 2);
    caudalFinGeo.scale(0.08, 1.7, 0.95);
    const caudalFin = new THREE.Mesh(caudalFinGeo, fishFinMat);
    caudalFin.position.set(0, 0, -0.26);
    segment4.add(caudalFin);

    // Joint list for wave flex animation propagation
    const spineJoints = [head, segment1, segment2, segment3, segment4, caudalFin];

    // --- 2. School of Companion Fish Particles ---
    const schoolCount = 18;
    const school = [];
    const schoolGroup = new THREE.Group();
    scene.add(schoolGroup);

    const smallFishGeo = new THREE.ConeGeometry(0.04, 0.22, 4);
    smallFishGeo.rotateX(Math.PI / 2);

    for (let i = 0; i < schoolCount; i++) {
      const smallFish = new THREE.Mesh(smallFishGeo, fishFinMat);
      schoolGroup.add(smallFish);
      school.push({
        mesh: smallFish,
        offset: new THREE.Vector3(
          (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 1.0,
          (Math.random() - 0.5) * 1.5 - 1.2
        ),
        followFactor: 0.04 + Math.random() * 0.03
      });
    }

    // --- 3. Interactive 3D Showcase divisions for projects ---
    const chambersGroup = new THREE.Group();
    scene.add(chambersGroup);

    const chambers = [];
    const chamberCount = 3;
    const chamberPositions = [
      new THREE.Vector3(1.8, 0, -0.5),   // Project 1: Right side
      new THREE.Vector3(-1.8, -4.0, -0.5), // Project 2: Left side (vertically offset)
      new THREE.Vector3(1.8, -8.0, -0.5)  // Project 3: Right side (vertically offset)
    ];

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a059,
      metalness: 0.15,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 0.35,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide
    });

    const panelSize = 1.5;
    const thickness = 0.04;
    const flatGeo = new THREE.BoxGeometry(panelSize, panelSize, thickness);

    // Outline Box Geometry variables for cleanup
    const frameGeo = new THREE.BoxGeometry(panelSize, panelSize, panelSize);
    const edges = new THREE.EdgesGeometry(frameGeo);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xc5a059, linewidth: 2.0 });

    // Individual hologram geometries for cleanup
    const hologramGeometries = [];

    for (let i = 0; i < chamberCount; i++) {
      const chamber = new THREE.Group();
      chamber.position.copy(chamberPositions[i]);
      chambersGroup.add(chamber);

      const panelGroup = new THREE.Group();
      chamber.add(panelGroup);

      const panels = [];

      // Top & Bottom
      const topPanel = new THREE.Mesh(flatGeo, glassMat);
      topPanel.position.set(0, panelSize / 2, 0);
      topPanel.rotation.x = Math.PI / 2;
      panelGroup.add(topPanel);
      panels.push({ mesh: topPanel, direction: new THREE.Vector3(0, 1, 0) });

      const bottomPanel = new THREE.Mesh(flatGeo, glassMat);
      bottomPanel.position.set(0, -panelSize / 2, 0);
      bottomPanel.rotation.x = Math.PI / 2;
      panelGroup.add(bottomPanel);
      panels.push({ mesh: bottomPanel, direction: new THREE.Vector3(0, -1, 0) });

      // Left & Right
      const leftPanel = new THREE.Mesh(flatGeo, glassMat);
      leftPanel.position.set(-panelSize / 2, 0, 0);
      leftPanel.rotation.y = Math.PI / 2;
      panelGroup.add(leftPanel);
      panels.push({ mesh: leftPanel, direction: new THREE.Vector3(-1, 0, 0) });

      const rightPanel = new THREE.Mesh(flatGeo, glassMat);
      rightPanel.position.set(panelSize / 2, 0, 0);
      rightPanel.rotation.y = Math.PI / 2;
      panelGroup.add(rightPanel);
      panels.push({ mesh: rightPanel, direction: new THREE.Vector3(1, 0, 0) });

      // Front & Back
      const frontPanel = new THREE.Mesh(flatGeo, glassMat);
      frontPanel.position.set(0, 0, panelSize / 2);
      panelGroup.add(frontPanel);
      panels.push({ mesh: frontPanel, direction: new THREE.Vector3(0, 0, 1) });

      const backPanel = new THREE.Mesh(flatGeo, glassMat);
      backPanel.position.set(0, 0, -panelSize / 2);
      panelGroup.add(backPanel);
      panels.push({ mesh: backPanel, direction: new THREE.Vector3(0, 0, -1) });

      // Golden Brackets
      const frame = new THREE.LineSegments(edges, lineMat);
      chamber.add(frame);

      // Themed Hologram Core
      let hologram;
      if (i === 0) {
        hologram = new THREE.Group();
        const tGeo = new THREE.TorusGeometry(0.22, 0.02, 8, 24);
        hologramGeometries.push(tGeo);
        for (let j = 0; j < 4; j++) {
          const part = new THREE.Mesh(tGeo, fishFinMat);
          part.rotation.x = Math.random() * Math.PI;
          part.rotation.y = Math.random() * Math.PI;
          hologram.add(part);
        }
      } else if (i === 1) {
        const icoGeo = new THREE.IcosahedronGeometry(0.45, 0);
        hologramGeometries.push(icoGeo);
        hologram = new THREE.Mesh(icoGeo, fishGoldMat);
      } else {
        hologram = new THREE.Group();
        const sphereG = new THREE.SphereGeometry(0.05, 8, 8);
        hologramGeometries.push(sphereG);
        for (let j = 0; j < 10; j++) {
          const angle = (j / 10) * Math.PI * 2;
          const y = (j / 10) * 0.7 - 0.35;
          const nodeL = new THREE.Mesh(sphereG, fishFinMat);
          nodeL.position.set(Math.sin(angle) * 0.3, y, Math.cos(angle) * 0.3);
          hologram.add(nodeL);
          
          const nodeR = new THREE.Mesh(sphereG, fishFinMat);
          nodeR.position.set(-Math.sin(angle) * 0.3, y, -Math.cos(angle) * 0.3);
          hologram.add(nodeR);
        }
      }
      chamber.add(hologram);

      chambers.push({
        group: chamber,
        panels: panels,
        hologram: hologram,
        hoverProgress: 0,
        targetHover: 0
      });
    }

    // --- 4. Digital Ocean Background Particle Grid ---
    const gridRows = 45;
    const gridCols = 45;
    const particleCount = gridRows * gridCols;
    
    const particlePositions = new Float32Array(particleCount * 3);
    const gridSpacing = 0.35;
    const gridWidth = gridCols * gridSpacing;
    const gridHeight = gridRows * gridSpacing;

    let gridIdx = 0;
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const x = c * gridSpacing - gridWidth / 2;
        const z = r * gridSpacing - gridHeight / 2 - 2;
        const y = -2.2;

        particlePositions[gridIdx++] = x;
        particlePositions[gridIdx++] = y;
        particlePositions[gridIdx++] = z;
      }
    }

    const gridGeometry = new THREE.BufferGeometry();
    gridGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    
    const gridMaterial = new THREE.PointsMaterial({
      color: 0xc5a059,
      size: 0.035,
      transparent: true,
      opacity: 0.28,
      sizeAttenuation: true
    });

    const gridPoints = new THREE.Points(gridGeometry, gridMaterial);
    scene.add(gridPoints);

    // --- Interaction States ---
    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);
    const targetPointLightPos = new THREE.Vector3(0, 0, 4);
    
    let scrollY = 0;
    let targetScrollY = 0;
    let clickShockwave = 0;
    let shockwaveIntensity = 0;

    // --- Event Listeners ---
    const handleMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      targetPointLightPos.x = targetMouse.x * 6;
      targetPointLightPos.y = targetMouse.y * 4.5;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleClick = () => {
      clickShockwave = 1.0;
      fishSwimBoost = 2.5;

      // School scatters
      school.forEach((item) => {
        const scatter = new THREE.Vector3(
          (Math.random() - 0.5) * 1.5,
          (Math.random() - 0.5) * 1.0,
          (Math.random() - 0.5) * 1.5
        );
        item.mesh.position.add(scatter);
      });
    };

    let hoveredChamberIndex = -1;
    const handleProjectHover = (e) => {
      const { index } = e.detail;
      hoveredChamberIndex = index;
      chambers.forEach((item, indexIdx) => {
        item.targetHover = indexIdx === index ? 1.0 : 0.0;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('click', handleClick);
    window.addEventListener('project-hover', handleProjectHover);

    // --- Animation Variables ---
    const clock = new THREE.Clock();
    let fishSwimBoost = 1.0;
    const prevFishPos = new THREE.Vector3();

    // --- Animation Loop ---
    const animate = () => {
      requestAnimationFrame(animate);

      const time = clock.getElapsedTime();
      const deltaTime = Math.min(clock.getDelta(), 0.1);

      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;
      
      scrollY += (targetScrollY - scrollY) * 0.06;
      const normalizedScroll = scrollY / (document.body.scrollHeight - window.innerHeight || 1);

      clickShockwave += (0 - clickShockwave) * 0.08;
      shockwaveIntensity = Math.max(clickShockwave, 0);

      fishSwimBoost += (1.0 - fishSwimBoost) * 0.05;

      // --- Light Cursor Follow ---
      cursorLight.position.lerp(targetPointLightPos, 0.1);

      // --- 1. Procedural 3D Fish Swim Calculations ---
      const baseSwimSpeed = 3.6 * fishSwimBoost;
      const wiggleAmp = 0.18 * fishSwimBoost;
      spineJoints.forEach((joint, i) => {
        if (i === 0) {
          joint.rotation.y = Math.sin(time * baseSwimSpeed) * (wiggleAmp * 0.4);
        } else if (i < spineJoints.length - 1) {
          joint.rotation.y = Math.sin(time * baseSwimSpeed - i * 0.45) * wiggleAmp;
        } else {
          joint.rotation.y = Math.sin(time * baseSwimSpeed - i * 0.45) * (wiggleAmp * 1.6);
        }
      });

      // Pectoral fin flapping
      leftPectoral.rotation.z = -0.75 + Math.sin(time * baseSwimSpeed) * 0.15;
      rightPectoral.rotation.z = 0.75 - Math.sin(time * baseSwimSpeed) * 0.15;

      // Lissajous-curve swimming path in 3D viewport space
      const pathTime = time * 0.28 * fishSwimBoost;
      const targetFishPos = new THREE.Vector3(
        Math.sin(pathTime) * 4.8,
        Math.cos(pathTime * 2.0) * 1.8 - (normalizedScroll * 4.0),
        Math.sin(pathTime * 1.4) * 1.8 - 1.2
      );

      // Track trajectory and align fish orientation
      prevFishPos.copy(fishGroup.position);
      fishGroup.position.lerp(targetFishPos, 0.04);
      
      const travelDir = fishGroup.position.clone().sub(prevFishPos).normalize();
      if (travelDir.lengthSq() > 0.0001) {
        const lookTarget = fishGroup.position.clone().add(travelDir);
        fishGroup.lookAt(lookTarget);
        
        const rollBank = travelDir.x * 0.42;
        fishGroup.rotation.z = rollBank;
      }

      // --- 2. School particles following main fish ---
      school.forEach((item) => {
        const targetPos = fishGroup.position.clone();
        const relativeOffset = item.offset.clone().applyQuaternion(fishGroup.quaternion);
        targetPos.add(relativeOffset);

        item.mesh.position.lerp(targetPos, item.followFactor);
        item.mesh.quaternion.slerp(fishGroup.quaternion, 0.06);
        item.mesh.rotation.y += Math.sin(time * 9 + item.offset.x) * 0.12;
      });

      // --- 3. 3D Project Chambers Scroll Mapping & Hover Animations ---
      const targetChambersGroupPos = new THREE.Vector3(0, 0, 0);
      let targetColor = new THREE.Color(0xc5a059);

      let targetGridPos = new THREE.Vector3(0, -2.2, -2);
      let targetGridRotationX = 0;
      let targetGridRotationY = 0;
      let targetGridOpacity = 0.28;

      if (normalizedScroll < 0.18) {
        targetChambersGroupPos.y = -8.0;
        targetColor.set(0xc5a059);
      } 
      else if (normalizedScroll < 0.38) {
        targetChambersGroupPos.y = -8.0;
        targetColor.set(0xc5a059);
        
        targetGridPos.set(0, -2.5, -3);
        targetGridRotationX = 0.3;
        targetGridRotationY = 0.1;
        targetGridOpacity = 0.18;
      } 
      else if (normalizedScroll < 0.52) {
        targetChambersGroupPos.y = -8.0;
        targetColor.set(0x88ccff);
        
        targetGridPos.set(0, 0.5, -3.5);
        targetGridRotationX = 1.45;
        targetGridRotationY = 0;
        targetGridOpacity = 0.42;
      } 
      else if (normalizedScroll < 0.61) {
        targetChambersGroupPos.y = 0;
        targetColor.set(0x00f0ff);
        
        targetGridPos.set(0, -2.2, -2);
        targetGridRotationX = 0.1;
        targetGridRotationY = -0.1;
        targetGridOpacity = 0.32;
      } 
      else if (normalizedScroll < 0.70) {
        targetChambersGroupPos.y = 4.0;
        targetColor.set(0xff8c00);
        
        targetGridPos.set(0, -2.2, -2.5);
        targetGridRotationX = -0.1;
        targetGridRotationY = 0.15;
        targetGridOpacity = 0.35;
      } 
      else if (normalizedScroll < 0.78) {
        targetChambersGroupPos.y = 8.0;
        targetColor.set(0x00ffaa);
        
        targetGridPos.set(0, -2.0, -2);
        targetGridRotationX = 0.2;
        targetGridRotationY = -0.2;
        targetGridOpacity = 0.32;
      } 
      else {
        targetChambersGroupPos.y = 12.0;
        targetColor.set(0xc5a059);
        
        targetGridPos.set(0, -1.2, -1.5);
        targetGridRotationX = 0.8;
        targetGridRotationY = time * 0.12;
        targetGridOpacity = 0.38;
      }

      chambersGroup.position.lerp(targetChambersGroupPos, 0.05);

      chambers.forEach((item, idx) => {
        item.hoverProgress += (item.targetHover - item.hoverProgress) * 0.08;
        
        item.panels.forEach((p) => {
          const baseOffset = 0.75;
          const expansion = item.hoverProgress * 0.45;
          p.mesh.position.copy(p.direction).multiplyScalar(baseOffset + expansion);
        });

        if (idx === 0) {
          item.hologram.rotation.y = time * 0.8;
          item.hologram.rotation.x = time * 0.4;
        } else if (idx === 1) {
          item.hologram.rotation.y = time * 1.1;
          item.hologram.rotation.z = time * 0.55;
        } else {
          item.hologram.rotation.y = time * 0.9;
        }

        item.group.rotation.y = time * (0.05 + item.hoverProgress * 0.4);
      });

      // Lerp environment colors
      gridMaterial.color.lerp(targetColor, 0.05);
      cursorLight.color.lerp(targetColor, 0.05);
      dirLight1.color.lerp(targetColor, 0.05);

      // --- 4. Digital Ocean Waves ---
      const gridPositionAttr = gridGeometry.attributes.position;
      const tempParticle = new THREE.Vector3();
      const waveFreq = 0.35;
      const waveHeight = 0.35;

      gridPoints.position.lerp(targetGridPos, 0.04);
      gridPoints.rotation.x = THREE.MathUtils.lerp(gridPoints.rotation.x, targetGridRotationX, 0.04);
      gridPoints.rotation.y = THREE.MathUtils.lerp(gridPoints.rotation.y, targetGridRotationY, 0.04);
      gridMaterial.opacity = THREE.MathUtils.lerp(gridMaterial.opacity, targetGridOpacity, 0.04);

      for (let i = 0; i < gridPositionAttr.count; i++) {
        tempParticle.fromBufferAttribute(gridPositionAttr, i);
        
        const waveX = Math.sin(tempParticle.x * waveFreq + time * 1.1);
        const waveZ = Math.cos(tempParticle.z * waveFreq + time * 0.9);
        
        const scrollRipple = Math.sin(tempParticle.x * 0.5 + normalizedScroll * 10) * 0.15;
        const distToMouse = Math.hypot(tempParticle.x - mouse.x * 5, tempParticle.z - mouse.y * 3);
        const mouseRipple = distToMouse < 2.5 ? Math.sin(distToMouse * 3 - time * 5) * 0.12 * (2.5 - distToMouse) : 0;

        gridPositionAttr.setY(i, (waveX * waveZ * waveHeight) + scrollRipple + mouseRipple);
      }
      gridPositionAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('project-hover', handleProjectHover);
      window.removeEventListener('resize', handleResize);
      
      // Dispose geometries
      head.geometry.dispose();
      segment1.geometry.dispose();
      segment2.geometry.dispose();
      segment3.geometry.dispose();
      segment4.geometry.dispose();
      caudalFin.geometry.dispose();
      leftPectoral.geometry.dispose();
      rightPectoral.geometry.dispose();
      dorsalFin.geometry.dispose();
      leftEye.geometry.dispose();
      rightEye.geometry.dispose();
      leftBarbel.geometry.dispose();
      rightBarbel.geometry.dispose();
      
      smallFishGeo.dispose();
      flatGeo.dispose();
      frameGeo.dispose();
      edges.dispose();
      gridGeometry.dispose();
      
      hologramGeometries.forEach(geo => geo.dispose());

      // Dispose materials
      fishGoldMat.dispose();
      fishWhiteMat.dispose();
      fishFinMat.dispose();
      fishEyeMat.dispose();
      glassMat.dispose();
      lineMat.dispose();
      gridMaterial.dispose();
      
      renderer.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  );
}
