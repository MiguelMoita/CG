import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPlane } from './MyPlane.js';
import { MyBucket } from './MyBucket.js';

export class MyHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;

        // Geometria
        this.cabin = new MySphere(scene, 20, 20);
        this.tail = new MyCilinder(scene, 8, 1);
        this.rotorBlade = new MyPlane(scene, 2); 
        this.rotorAxis = new MyCilinder(scene, 16, 1);
        this.skidBar = new MyCilinder(scene, 8, 1);
        this.skidLeg = new MyCilinder(scene, 8, 1);
        this.noseCone = new MySphere(scene, 10, 10);
        this.bucket = new MyBucket(scene);

        // Rotação dos rotores
        this.rotorAngle = 0;
        this.backRotorAngle = 0;

        this.initAppearances();
    }

    initAppearances() {
        this.cabinAppearance = new CGFappearance(this.scene);
        this.cabinAppearance.setAmbient(0.2, 0.1, 0.1, 1);
        this.cabinAppearance.setDiffuse(0.6, 0.1, 0.1, 1);
        this.cabinAppearance.setSpecular(0.4, 0.4, 0.4, 1);
        this.cabinAppearance.setShininess(50);

        this.tailAppearance = new CGFappearance(this.scene);
        this.tailAppearance.setAmbient(0.3, 0.0, 0.0, 1);
        this.tailAppearance.setDiffuse(0.7, 0.0, 0.0, 1);

        this.rotorAppearance = new CGFappearance(this.scene);
        this.rotorAppearance.setAmbient(0.1, 0.1, 0.1, 1);
        this.rotorAppearance.setDiffuse(0.3, 0.3, 0.3, 1);

        this.skidAppearance = new CGFappearance(this.scene);
        this.skidAppearance.setAmbient(0.2, 0.2, 0.2, 1);
        this.skidAppearance.setDiffuse(0.6, 0.6, 0.6, 1);
    }

    update(t) {
        // Gira hélices suavemente baseado no tempo (ms)
        const speed = 0.005;
        this.rotorAngle = (t * speed) % (2 * Math.PI);
        this.backRotorAngle = (t * speed * 2) % (2 * Math.PI); // mais rápida
    }

    display() {
        // Cabine
        this.scene.pushMatrix();
        this.scene.translate(0, 2.5, 0);
        this.scene.scale(1.5, 1.0, 1.0);
        this.cabinAppearance.apply();
        this.cabin.display();
        this.scene.popMatrix();

        // Cone frontal (nariz)
        this.scene.pushMatrix();
        this.scene.translate(1.5, 2.5, 0);
        this.scene.scale(0.3, 0.3, 0.3);
        this.cabinAppearance.apply();
        this.noseCone.display();
        this.scene.popMatrix();

        // Cauda
        this.scene.pushMatrix();
        this.scene.translate(-3.5, 2.5, 0);
        this.scene.rotate(Math.PI / 2, 0, 0, 1);
        this.scene.scale(0.2, 4.5, 0.2);
        this.tailAppearance.apply();
        this.tail.display();
        this.scene.popMatrix();

        // Hélice principal 
        this.rotorAppearance.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 3.6, 0);
        this.scene.rotate(this.rotorAngle, 0, 1, 0); // rotação
        for (let i = 0; i < 2; i++) {
            this.scene.pushMatrix();
            if (i === 0) this.scene.scale(6, 1, 0.1);
            else this.scene.scale(0.1, 1, 6);
            this.rotorBlade.display();
            this.scene.popMatrix();
        }
        this.scene.popMatrix();

        // Eixo do rotor principal
        this.scene.pushMatrix();
        this.scene.translate(0, 3.3, 0);
        this.scene.scale(0.1, 0.3, 0.1);
        this.rotorAxis.display();
        this.scene.popMatrix();

        // Hélice traseira girando
        this.scene.pushMatrix();
        this.scene.translate(-6.3, 2.5, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0); // girar para eixo X
        this.scene.rotate(this.backRotorAngle, 1, 0, 0); // rotação traseira
        for (let i = 0; i < 2; i++) {
            this.scene.pushMatrix();
            if (i === 0) this.scene.scale(0.1, 1, 2);
            else this.scene.scale(0.1, 1, -2);
            this.rotorBlade.display();
            this.scene.popMatrix();
        }
        this.scene.popMatrix();

        // Trem de aterragem
        this.skidAppearance.apply();
        const legHeight = 1.0;
        const legX = 0.7;
        const legZ = 1.0;

        // Pernas
        [-1, 1].forEach(signX => {
            [-1, 1].forEach(signZ => {
                this.scene.pushMatrix();
                this.scene.translate(signX * legX, legHeight, signZ * legZ);
                this.scene.scale(0.05, legHeight, 0.05);
                this.skidLeg.display();
                this.scene.popMatrix();
            });
        });

        // Barras horizontais
        [-1, 1].forEach(signZ => {
            this.scene.pushMatrix();
            this.scene.translate(0, 0.5, signZ * legZ);
            this.scene.scale(1.6, 0.05, 0.05);
            this.skidBar.display();
            this.scene.popMatrix();
        });

        // Cordas do balde
        this.scene.pushMatrix();
        this.scene.translate(0.1, -0.1, 0.1);
        this.scene.scale(0.01, 1.0, 0.01);
        this.skidLeg.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-0.1, -0.1, -0.1);
        this.scene.scale(0.01, 1.0, 0.01);
        this.skidLeg.display();
        this.scene.popMatrix();

        // Balde
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.bucket.display();
        this.scene.popMatrix();
    }
}
