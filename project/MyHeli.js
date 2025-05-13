import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCilinder } from './MyCilinder.js';
import { MyPlane } from './MyPlane.js';
import { MyBucket } from './MyBucket.js';

export class MyHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;

        this.body = new MySphere(scene, 20, 20); // Cabeça
        this.tail = new MyCilinder(scene, 8, 1); // Cauda
        this.mainRotor = new MyPlane(scene, 2);
        this.backRotor = new MyPlane(scene, 2);

        this.skidLeft = new MyCilinder(scene, 8, 1);
        this.skidRight = new MyCilinder(scene, 8, 1);

        this.bucket = new MyBucket(scene); // Balde pendurado

        // Texturas e materiais
        this.bodyAppearance = new CGFappearance(scene);
        this.bodyAppearance.setAmbient(0.3, 0.1, 0.1, 1);
        this.bodyAppearance.setDiffuse(0.8, 0.1, 0.1, 1);
        this.bodyAppearance.setSpecular(0.5, 0.5, 0.5, 1);
        this.bodyAppearance.setShininess(50);

        this.rotorAppearance = new CGFappearance(scene);
        this.rotorAppearance.setAmbient(0.1, 0.1, 0.1, 1);
        this.rotorAppearance.setDiffuse(0.2, 0.2, 0.2, 1);

        this.skidAppearance = new CGFappearance(scene);
        this.skidAppearance.setAmbient(0.3, 0.3, 0.3, 1);
        this.skidAppearance.setDiffuse(0.6, 0.6, 0.6, 1);
    }

    display() {
        // Corpo (cabine)
        this.scene.pushMatrix();
        this.scene.translate(0, 2, 0);
        this.scene.scale(1.5, 1, 1);
        this.bodyAppearance.apply();
        this.body.display();
        this.scene.popMatrix();

        // Cauda
        this.scene.pushMatrix();
        this.scene.translate(-3.5, 2, 0);
        this.scene.rotate(Math.PI / 2, 0, 0, 1);
        this.scene.scale(0.3, 4, 0.3);
        this.bodyAppearance.apply();
        this.tail.display();
        this.scene.popMatrix();

        // Hélice principal (em cima)
        this.scene.pushMatrix();
        this.scene.translate(0, 3, 0);
        this.scene.scale(8, 1, 0.1);
        this.rotorAppearance.apply();
        this.mainRotor.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 3, 0);
        this.scene.scale(0.1, 1, 8);
        this.mainRotor.display();
        this.scene.popMatrix();

        // Hélice traseira (na cauda)
        this.scene.pushMatrix();
        this.scene.translate(-6.5, 2, 0);
        this.scene.scale(0.1, 1, 1);
        this.backRotor.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-6.5, 2, 0);
        this.scene.scale(1, 1, 0.1);
        this.backRotor.display();
        this.scene.popMatrix();

        // Pista
        this.skidAppearance.apply();

        this.scene.pushMatrix();
        this.scene.translate(-1, 0.5, 1);
        this.scene.scale(0.1, 0.1, 3);
        this.skidLeft.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-1, 0.5, -1);
        this.scene.scale(0.1, 0.1, 3);
        this.skidRight.display();
        this.scene.popMatrix();

        // Balde pendurado
        this.scene.pushMatrix();
        this.scene.translate(0, -1, 0);
        this.bucket.display();
        this.scene.popMatrix();
    }
}
