import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const Skills3D = () => {
  const mountRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);

  const skills = [
    { name: 'Azure', color: 0x4ECDC4, size: 1.2, position: [0, 2, 0] },
    { name: 'CCNA', color: 0xA78BFA, size: 1.3, position: [3, 0, 2] },
    { name: 'SAP MM', color: 0x3B82F6, size: 1.1, position: [-3, 0, 2] },
    { name: 'React', color: 0xFF6B6B, size: 1.0, position: [2, -2, -1] },
    { name: 'Node.js', color: 0x4ECDC4, size: 0.9, position: [-2, -2, -1] },
    { name: 'Docker', color: 0xA78BFA, size: 0.8, position: [0, -3, 2] },
    { name: 'Linux', color: 0x3B82F6, size: 0.9, position: [4, 1, -2] },
    { name: 'Git', color: 0xFF6B6B, size: 0.7, position: [-4, 1, -2] },
    { name: 'VLANs', color: 0xA78BFA, size: 0.8, position: [1, 3, -1] },
    { name: 'OSPF', color: 0x4ECDC4, size: 0.8, position: [-1, 3, -1] },
  ];

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x1a1a2e, 5, 15);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create skill nodes
    const nodes = [];
    const connections = [];

    skills.forEach((skill, index) => {
      // Create sphere for each skill
      const geometry = new THREE.SphereGeometry(skill.size * 0.5, 32, 32);
      const material = new THREE.MeshPhongMaterial({
        color: skill.color,
        emissive: skill.color,
        emissiveIntensity: 0.3,
        shininess: 100,
        transparent: true,
        opacity: 0.9
      });
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(...skill.position);
      sphere.userData = { name: skill.name, originalColor: skill.color };
      scene.add(sphere);
      nodes.push(sphere);

      // Create glow effect
      const glowGeometry = new THREE.SphereGeometry(skill.size * 0.6, 32, 32);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: skill.color,
        transparent: true,
        opacity: 0.2
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      glow.position.set(...skill.position);
      scene.add(glow);

      // Create particles around sphere
      const particleCount = 20;
      const particleGeometry = new THREE.BufferGeometry();
      const particlePositions = [];

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = skill.size * 0.8;
        particlePositions.push(
          Math.cos(angle) * radius + skill.position[0],
          Math.sin(angle) * radius + skill.position[1],
          skill.position[2]
        );
      }

      particleGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(particlePositions, 3)
      );

      const particleMaterial = new THREE.PointsMaterial({
        color: skill.color,
        size: 0.1,
        transparent: true,
        opacity: 0.6
      });

      const particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);
    });

    // Create connections between nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].position.distanceTo(nodes[j].position);
        if (distance < 5) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            nodes[i].position,
            nodes[j].position
          ]);
          const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xA78BFA,
            transparent: true,
            opacity: 0.2
          });
          const line = new THREE.Line(lineGeometry, lineMaterial);
          scene.add(line);
          connections.push(line);
        }
      }
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x4ECDC4, 1, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xA78BFA, 1, 50);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (event) => {
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodes);

      // Reset all nodes
      nodes.forEach(node => {
        node.material.emissiveIntensity = 0.3;
        node.scale.set(1, 1, 1);
      });

      if (intersects.length > 0) {
        const hoveredNode = intersects[0].object;
        hoveredNode.material.emissiveIntensity = 0.8;
        hoveredNode.scale.set(1.2, 1.2, 1.2);
        setHoveredSkill(hoveredNode.userData.name);
      } else {
        setHoveredSkill(null);
      }
    };

    mountRef.current.addEventListener('mousemove', onMouseMove);

    // Animation loop
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      // Rotate entire scene
      scene.rotation.y = time * 0.1;

      // Animate nodes
      nodes.forEach((node, index) => {
        node.position.y += Math.sin(time + index) * 0.002;
        node.rotation.x += 0.01;
        node.rotation.y += 0.01;
      });

      // Pulse connections
      connections.forEach((connection, index) => {
        connection.material.opacity = 0.1 + Math.sin(time + index) * 0.1;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Skills Universe</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Interactive 3D visualization of my technology stack. Hover to explore connections!
          </p>
        </motion.div>

        <div className="relative">
          {/* 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            ref={mountRef}
            className="w-full h-[600px] rounded-2xl glass-effect overflow-hidden cursor-pointer"
          />

          {/* Hovered Skill Display */}
          {hoveredSkill && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-8 left-1/2 transform -translate-x-1/2 px-6 py-3 glass-effect rounded-full text-white font-semibold text-lg shadow-xl"
            >
              {hoveredSkill}
            </motion.div>
          )}

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
          >
            <p className="text-sm text-gray-400 glass-effect px-6 py-3 rounded-full">
              🖱️ Move your mouse to interact • Scene auto-rotates
            </p>
          </motion.div>
        </div>

        {/* Skill Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4"
        >
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-effect p-4 rounded-lg text-center"
            >
              <div
                className="w-4 h-4 rounded-full mx-auto mb-2"
                style={{ backgroundColor: `#${skill.color.toString(16).padStart(6, '0')}` }}
              />
              <p className="text-sm text-gray-300 font-medium">{skill.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills3D;
