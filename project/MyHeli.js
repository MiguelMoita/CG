// MyHeli.js
import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPlane } from './MyPlane.js';
import { MyCone } from './MyCone.js';         

export class MyHeli extends CGFobject {
  constructor(scene, iX = 0, iY = 10, iZ = -10) {
    super(scene);
    this.scene = scene;

    // Geometrias
    this.cabin = new MySphere(scene, 20, 20);
    this.nose = new MyCone(scene, 20, 1);
    this.tail = new MyCilinder(scene, 20, 1);
    this.rotorBlade = new MyPlane(scene, 2);
    this.rotorAxis = new MyCilinder(scene, 16, 1);
    this.backRotorBlade = new MyPlane(scene, 2);
    this.skidLeg = new MyCilinder(scene, 8, 1);
    this.skidBar = new MyCilinder(scene, 8, 1);
    this.bucket = new MyCilinder(scene,16,1);
    this.flying = false;

    // Estado animável
    this.rotorAngle    = 0;
    this.backRotorAngle= 0;
    this.pos = {
        x: iX === undefined ? 0 : iX,
        y: iY === undefined ? 10 : iY,
        z: iZ === undefined ? -10 : iZ
    };
    this.rotY          = 0;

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
  }

  update(t) {
    // Hélices giram
    const s1 = 0.015, s2 = -0.02;
    this.rotorAngle     = (t * s1) % (2*Math.PI);
    this.backRotorAngle = (t * s2) % (2*Math.PI);
  }

  getPosition() {
    return [this.pos.x, this.pos.y, this.pos.z];
  }

  display() {
    this.scene.pushMatrix();
    // posição e orientação geral
    this.scene.translate(this.pos.x, this.pos.y, this.pos.z);
    this.scene.scale(3,3,3);
    this.scene.rotate(this.rotY,0,1,0);

    // 1) Cabine
    this.scene.pushMatrix();
    this.scene.translate(0,0.5,0);
    this.scene.scale(1.5,1,1);
    this.cabinApp.apply();
    this.cabin.display();
    this.scene.popMatrix();

    // 2) Nariz cónico
    this.scene.pushMatrix();
    this.scene.translate(1.5,0.5,0);
    this.scene.rotate(-Math.PI/2,0,0,1);
    this.scene.scale(0.3,0.3,0.6);
    this.noseApp.apply();
    this.nose.display();
    this.scene.popMatrix();

    // 3) Cauda
    this.scene.pushMatrix();
    this.scene.translate(-6,0.5,0);
    this.scene.scale(5,0.15,0.15);
    this.scene.rotate(Math.PI / 2,0,1,0);
    this.tailApp.apply();
    this.tail.display();
    this.scene.popMatrix();

    // 4) Hélices coaxiais
    this.rotorApp.apply();
    const hgt = 1.5;
    // Hélice superior (horária)
    this.scene.pushMatrix();
    this.scene.translate(0,hgt,0);
    this.scene.rotate(this.rotorAngle,0,1,0);
    [[6,0.1],[0.1,6]].forEach(scale=>{
      this.scene.pushMatrix();
        this.scene.scale(scale[0],1,scale[1]);
        this.rotorBlade.display();
      this.scene.popMatrix();
    });
    this.scene.popMatrix();
    // Hélice inferior (anti-horária)
    this.scene.pushMatrix();
    this.scene.translate(0,hgt-0.1,0);
    this.scene.rotate(-this.rotorAngle,0,1,0);
    [[5.8,0.1],[0.1,5.8]].forEach(scale=>{
      this.scene.pushMatrix();
        this.scene.scale(scale[0],1,scale[1]);
        this.rotorBlade.display();
      this.scene.popMatrix();
    });
    this.scene.popMatrix();

    // 5) Eixo central do rotor
    this.scene.pushMatrix();
    this.scene.translate(0,hgt-0.2,0);
    this.scene.scale(0.1,0.3,0.1);
    this.rotorAxis.display();
    this.scene.popMatrix();

    // 6) Hélice traseira
    this.scene.pushMatrix();
    this.scene.translate(-5.8,0.5,0);
    this.scene.rotate(Math.PI/2,0,1,0);
    this.scene.rotate(this.backRotorAngle,1,0,0);
    [[0.1,2],[0.1,-2]].forEach(scale=>{
      this.scene.pushMatrix();
        this.scene.scale(scale[0],1,scale[1]);
        this.backRotorBlade.display();
      this.scene.popMatrix();
    });
    this.scene.popMatrix();

    
    const legY = -0.2, legX=0.7, legZ=1.0;
    if(this.flying) {
      // 8) Cordas
      [[0,0.1],[0,-0.1]].forEach(offset=>{
        this.scene.pushMatrix();
          this.scene.translate(offset[0],legY -0.8,offset[1]);
          this.scene.rotate(-Math.PI/2,1,0,0);
          this.scene.scale(0.01,0.01,1);
          this.skidLeg.display();
        this.scene.popMatrix();
      });
      // Balde
      this.scene.pushMatrix();
      this.scene.translate(0,legY-1,0);
      this.scene.rotate(-Math.PI/2,1,0,0);
      this.scene.scale(0.3, 0.3, 0.3);
      this.bucket.display();
      this.scene.popMatrix();
    }
    else {
      // 7) Trem de aterragem
      this.skidApp.apply();
      [-1,1].forEach(sx=>{
        [-1,1].forEach(sz=>{
          this.scene.pushMatrix();
            this.scene.translate(sx*legX,legY,sz*legZ);
            this.scene.scale(0.05,1.0,0.05);
            this.skidLeg.display();
          this.scene.popMatrix();
        });
      });
      [-1,1].forEach(sz=>{
        this.scene.pushMatrix();
          this.scene.translate(0,legY+0.5,sz*legZ);
          this.scene.scale(1.6,0.05,0.05);
          this.skidBar.display();
        this.scene.popMatrix();
      });
    }
    
    
    

    this.scene.popMatrix();
  }
}
