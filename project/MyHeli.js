// MyHeli.js
import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MyCilinder } from './MyCilinder.js';
import { MyCone } from './MyCone.js';      
import { MyDoublePlane } from './MyDoublePlane.js';   
import { MySphereOut } from './MySphereOut.js';

export class MyHeli extends CGFobject {
  constructor(scene, iX = 0, iY = 10, iZ = -10) {
    super(scene);
    this.scene = scene;

    // Geometrias
    this.cabin = new MySphereOut(scene, 20, 20);
    this.nose = new MyCone(scene, 20, 1);
    this.tail = new MyCilinder(scene, 20, 1);
    this.rotorBlade = new MyDoublePlane(scene, 2);
    this.rotorAxis = new MyCilinder(scene, 16, 1);
    this.backRotorBlade = new MyDoublePlane(scene, 2);
    this.skidLeg = new MyCilinder(scene, 8, 1);
    this.skidBar = new MyCilinder(scene, 8, 1);
    this.bucket = new MyCilinder(scene,16,1);
    this.topRotorHolder = new MyCilinder(scene, 16, 1);
    this.backRotorHolder = new MyCilinder(scene, 16, 1);
    this.water = new MyCilinder(scene, 16, 1);
    this.flying = false;
    this.tilt = 0;
    this.velocity = 0;
    this.hasWater = 0;

    this.waterDrops = []; 
    this.dropRadius = 0.12; 
    this.dropSpeed = 0.5;

    // Estado animável
    this.rotorAngle    = 0;
    this.backRotorAngle= 0;
    this.pos = {
        x: iX === undefined ? 0 : iX,
        y: iY === undefined ? 10 : iY,
        z: iZ === undefined ? -10 : iZ
    };
    this.rotY = 0;

    this.initAppearances();
  }

  initAppearances() {
    // Cabine
    this.cabinApp = new CGFappearance(this.scene);
    this.cabinApp.setAmbient (0.2,0.1,0.1,1);
    this.cabinApp.setDiffuse (0.7,0.1,0.1,1);
    this.cabinApp.setSpecular(0.4,0.4,0.4,1);
    this.cabinApp.setShininess(50);

    // Nariz
    this.noseApp = this.cabinApp;

    // Cauda
    this.tailApp = new CGFappearance(this.scene);
    this.tailApp.setAmbient (0.3,0.0,0.0,1);
    this.tailApp.setDiffuse (0.8,0.0,0.0,1);

    // Hélices
    this.rotorApp = new CGFappearance(this.scene);
    this.rotorApp.setAmbient (0.1,0.1,0.1,1);
    this.rotorApp.setDiffuse (0.3,0.3,0.3,1);

    // Trem
    this.skidApp = new CGFappearance(this.scene);
    this.skidApp.setAmbient(0.2,0.2,0.2,1);
    this.skidApp.setDiffuse(0.6,0.6,0.6,1);

    this.waterApp = new CGFappearance(this.scene);
    this.waterApp.setAmbient(0.1, 0.1, 0.3, 1);
    this.waterApp.setDiffuse(0.2, 0.4, 0.7, 1);
    this.waterApp.setSpecular(0.6, 0.6, 0.8, 1);
    this.waterApp.setShininess(50);
    this.waterApp.setTexture(new CGFtexture(this.scene, "textures/waterTex.jpg"));
    this.waterApp.setTextureWrap("REPEAT", "REPEAT");

    // Faixa branca
    this.whiteApp = new CGFappearance(this.scene);
    this.whiteApp.setAmbient(1, 1, 1, 1);
    this.whiteApp.setDiffuse(1, 1, 1, 1);
    this.whiteApp.setSpecular(0.8, 0.8, 0.8, 1);
    this.whiteApp.setShininess(50);

    // Vidro Azul
    this.glassApp = new CGFappearance(this.scene);
    this.glassApp.setAmbient(0.2, 0.4, 0.8, 0.5); // azul claro, alpha 0.5
    this.glassApp.setDiffuse(0.2, 0.4, 0.8, 0.5);
    this.glassApp.setSpecular(0.8, 0.8, 1.0, 0.5);
    this.glassApp.setShininess(100);
  }

  turn(v) {
    this.rotY += v;
  }

  update(t) {
    // Hélices giram
    const s1 = 0.01, s2 = -0.02;
    if(this.flying) {
      this.rotorAngle     = (t * s1) % (2*Math.PI);
      this.backRotorAngle = (t * s2) % (2*Math.PI);
    }

    for (const drop of this.waterDrops) {
      if (!drop.active) continue;
      drop.y += drop.vy;
      drop.x += drop.vx;
      drop.z += drop.vz;
      drop.vy -= 0.03;
      for (const tree of this.scene.forest.trees) {
        if (!tree.fire) continue;
        const dx = drop.x - tree.x;
        const dz = drop.z - tree.z - 30;
        const dist = Math.sqrt(dx*dx + dz*dz);
        const hitRadius = tree.scale; // Adjust as needed

        if (dist < hitRadius && drop.y <= tree.canopyHeight) {
          tree.fire = false;
          tree.fireModel = null;
           // Deactivate the drop
        }
      }
      if (drop.y <= 0) {
        drop.active = false; // Deactivate the drop when it hits the ground
      }
    }
    this.waterDrops = this.waterDrops.filter(drop => drop.active);
  }

  getPosition() {
    return [this.pos.x, this.pos.y, this.pos.z];
  }

  throwWater() {
    // Create several drops with random horizontal offsets
    for (let i = 0; i < 8; i++) {
      const angle = (2 * Math.PI * i) / 8;
      this.waterDrops.push({
        x: this.pos.x,
        y: this.pos.y - 1.6, // Adjust to bucket bottom
        z: this.pos.z,
        vy: -this.dropSpeed * (0.8 + 0.4 * Math.random()), // Randomize speed a bit
        vx: Math.cos(angle) * 0.05,
        vz: Math.sin(angle) * 0.05,
        active: true
      });
    }
    this.hasWater--;
  }

  displayWaterDrops() {
    for (const drop of this.waterDrops) {
      if (!drop.active) continue;
      this.scene.pushMatrix();
      this.waterApp.apply();
      this.scene.translate(drop.x, drop.y, drop.z);
      this.scene.scale(this.dropRadius, this.dropRadius, this.dropRadius);
      if (!this.dropSphere) this.dropSphere = new MySphereOut(this.scene, 10, 10);
      this.dropSphere.display();
      this.scene.popMatrix();
    }
  }

  display() {
    this.scene.pushMatrix();
    // posição e orientação geral
    this.scene.translate(this.pos.x, this.pos.y, this.pos.z);
    this.scene.rotate(this.rotY,0,1,0);
    this.scene.rotate(this.tilt, 0, 0, 1); // tilt along X axis

    // 1) Cabine
    this.scene.pushMatrix();
    this.scene.translate(0,0.5,0);
    this.scene.scale(1.7,1,1);
    this.cabinApp.apply();
    this.cabin.display();
    this.scene.popMatrix();

    // 1.1) Faixa branca
    this.scene.pushMatrix();
    this.scene.translate(0, 0.5, 0);
    this.scene.scale(1.71, 0.1, 1.1); 
    this.scene.rotate(Math.PI/2, 0, 1, 0); 
    this.whiteApp.apply();
    this.cabin.display();
    this.scene.popMatrix();

    // 1.6) Vidro azul translúcido
  this.scene.pushMatrix();
  this.scene.translate(0.5, 0.7, 0); // ligeiramente à frente
  this.scene.scale(1.2, 0.7, 0.7); 
  this.glassApp.apply();
  this.cabin.display();
  this.scene.popMatrix();
    // 2) Nariz cónico
    this.scene.pushMatrix();
    this.scene.translate(1.3,0.5,0);
    this.scene.rotate(-Math.PI/2,0,0,1);
    this.scene.scale(0.3,0.3,0.6);
    this.noseApp.apply();
    //this.nose.display();
    this.scene.popMatrix();

    // 3) Cauda
    this.scene.pushMatrix();
    this.scene.translate(-6,0.5,0);
    this.scene.scale(5,0.15,0.15);
    this.scene.rotate(Math.PI / 2,0,1,0);
    this.tailApp.apply();
    this.tail.display();
    this.scene.popMatrix();

    // 4) Hélices superior
    this.rotorApp.apply();
    this.scene.pushMatrix();
    this.scene.translate(0, 1.7, 0);
    this.scene.rotate(this.rotorAngle, 0, 1, 0);

    // First blade (along X axis, in XZ plane)
    this.scene.pushMatrix();
    this.scene.rotate(Math.PI / 2, 1, 0, 0); // Rotate to align with XZ plane
    this.scene.scale(6, 0.4, 1);
    this.rotorBlade.display();
    this.scene.popMatrix();

    // Second blade (along Z axis, in XZ plane, 90 degrees to the first)
    this.scene.pushMatrix();
    this.scene.rotate(Math.PI / 2, 0, 1, 0); // Rotate 90º around Y to align with Z axis 
    this.scene.rotate(Math.PI / 2, 1, 0, 0); // Rotate to align with XZ plane
    this.scene.scale(6, 0.4, 1);
    this.rotorBlade.display();
    this.scene.popMatrix();

    this.scene.popMatrix();
    
    // 5) Eixo da hélice
    this.scene.pushMatrix();
    this.scene.translate(0, 1.7, 0); // Position at the top of the heli
    this.scene.rotate(Math.PI/2, 1, 0, 0); // Rotate with the rotor
    this.scene.scale(0.08, 0.08, 0.6); // Thin and tall
    this.topRotorHolder.display();
    this.scene.popMatrix();

    // 6) Hélice traseira
    this.scene.pushMatrix();
    this.scene.translate(-5.8,0.5,0.25);
    this.scene.rotate(Math.PI/2,0,1,0);
    this.scene.rotate(this.backRotorAngle,1,0,0);
    this.scene.pushMatrix();
    this.scene.scale(0.1,1,2);
    this.backRotorBlade.display();
    this.scene.popMatrix();
    this.scene.popMatrix();

    // 7) eixo da hélice traseira
    this.scene.pushMatrix();
    this.scene.translate(-5.8,0.5,0.1);
    this.scene.rotate(Math.PI/2,0,0,1);
    this.scene.scale(0.05,0.05,0.2);
    this.backRotorHolder.display();
    this.scene.popMatrix();

    
    const legY = -0.2, legX=0.7, legZ=0.8;
    if(this.flying) {
      // 8) Cordas
      [[0,0.1],[0,-0.1]].forEach(offset=>{
        this.scene.pushMatrix();
          this.scene.translate(offset[0],legY -1.4,offset[1]);
          this.scene.rotate(-Math.PI/2,1,0,0);
          this.scene.scale(0.01,0.01,1.5);
          this.skidLeg.display();
        this.scene.popMatrix();
      });
      // Balde
      this.scene.pushMatrix();
      this.scene.translate(0,legY-1.6,0);
      this.scene.rotate(-Math.PI/2,1,0,0);
      this.scene.scale(0.3, 0.3, 0.3);
      this.bucket.display();
      this.scene.popMatrix();
    }
    // 7) Trem de aterragem
    // pernas
    this.skidApp.apply();
    [-1,1].forEach(sx=>{
      [-0.8,0.8].forEach(sz=>{
        this.scene.pushMatrix();
          this.scene.translate(sx*legX,legY+0.6,sz*legZ);
          this.scene.rotate(Math.PI/2,1,0,0);
          this.scene.scale(0.03,0.03,1.6);
          this.skidLeg.display();
        this.scene.popMatrix();
      });
    });
    // barras
    [-0.8,0.8].forEach(sz=>{
      this.scene.pushMatrix();
        this.scene.translate(0,legY - 0.96,sz*legZ-0.05);
        this.scene.scale(1.6,0.05,0.1);
        this.skidBar.display();
      this.scene.popMatrix();
    });


    if (this.hasWater > 0) {
      this.scene.pushMatrix();
      this.waterApp.apply();
      this.scene.translate(0, legY - 1.575, 0);
      this.scene.rotate(-Math.PI/2,1,0,0);
      this.scene.scale(0.26, 0.26, 0.28);
      this.water.display();
      this.scene.popMatrix();
    }
    this.scene.popMatrix();
  }
}
