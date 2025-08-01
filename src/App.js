import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js
<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
    <title>3D Shooter на three.js</title>
      <style>
          body { margin: 0; overflow: hidden; }
              #score { position: absolute; top: 10px; left: 10px; color: white; font-family: Arial, sans-serif; font-size: 20px; z-index: 1; }
                  canvas { display: block; }
                    </style>
                    </head>
                    <body>
                      <div id="score">Очки: 0</div>
                        <script src="https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js"></script>
                          <script>
                              let scene, camera, renderer;
                                  let player;
                                      let bullets = [];
                                          let enemies = [];
                                              let score = 0;
                                                  let shootCooldown = 0;
                                                      let enemySpawnTimer = 0;

                                                          const bulletSpeed = 0.2;
                                                              const enemyЗрозуміло! Хочеш 3D-шутер. Для браузера можна зробити простий 3D шутер із бібліотекою three.js — це популярний фреймворк для 3D-графіки в JavaScript.

                                                              Ось базовий приклад 3D-шутера в браузері:

                                                              import React, { useRef, useEffect } from "react";
                                                              import * as THREE from "three";

                                                              const Shooter3D = () => {
                                                                const mountRef = useRef(null);

                                                                  useEffect(() => {
                                                                      const width = mountRef.current.clientWidth;
                                                                          const height = mountRef.current.clientHeight;

                                                                              // Сцена, камера, рендерер
                                                                                  const scene = new THREE.Scene();
                                                                                      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
                                                                                          camera.position.z = 5;

                                                                                              const renderer = new THREE.WebGLRenderer({ antialias: true });
                                                                                                  renderer.setSize(width, height);
                                                                                                      mountRef.current.appendChild(renderer.domElement);

                                                                                                          // Гравець — синя коробка
                                                                                                              const geometry = new THREE.BoxGeometry(1, 1, 1);
                                                                                                                  const material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
                                                                                                                      const player = new THREE.Mesh(geometry, material);
                                                                                                                          player.position.y = -2;
                                                                                                                              scene.add(player);

                                                                                                                                  // Вороги — червоні кулі
                                                                                                                                      const enemies = [];
                                                                                                                                          const enemyGeometry = new THREE.SphereGeometry(0.3, 16, 16);
                                                                                                                                              const enemyMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

                                                                                                                                                  // Кулі — жовті маленькі сфери
                                                                                                                                                      const bullets = [];
                                                                                                                                                          const bulletGeometry = new THREE.SphereGeometry(0.1, 8, 8);
                                                                                                                                                              const bulletMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });

                                                                                                                                                                  let shootCooldown = 0;
                                                                                                                                                                      let enemySpawnTimer = 0;
                                                                                                                                                                          let score = 0;

                                                                                                                                                                              // Рух гравця вліво/вправо
                                                                                                                                                                                  const keys = {};
                                                                                                                                                                                      window.addEventListener("keydown", (e) => {
                                                                                                                                                                                            keys[e.code] = true;
                                                                                                                                                                                                });
                                                                                                                                                                                                    window.addEventListener("keyup", (e) => {
                                                                                                                                                                                                          keys[e.code] = false;
                                                                                                                                                                                                              });

                       https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min
                       .js                                                                                                                                                                                           function animate() {
                                                                                                                                                                                                                        requestAnimationFrame(animate);

                                                                                                                                                                                                                              // Рух гравця
                                                                                                                                                                                                                                    if (keys["Arrow

