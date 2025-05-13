import { MySphere } from "./MySphere.js";
import { CGFobject, CGFappearance } from '../lib/CGF.js';

export class MyPanorama extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.texture = texture;
        this.sphere = new MySphere (scene, 80, 80);
        this.material = new CGFappearance(this.scene);


        this.material.setAmbient(1.0, 1.0, 1.0, 1.0);  // Full ambient light
        this.material.setDiffuse(0, 0, 0, 1.0);        // No diffuse light
        this.material.setSpecular(0, 0, 0, 1.0);       // No specular light
        this.material.setEmission(1, 1, 1, 1);         // No emission
        this.material.setShininess(1);                 // Minimum shininess (doesn't matter since specular is 0)
        this.material.setTexture(this.texture);
    }

    updatePosition(x, y, z) {
        this.scene.camera.position[0] = x;
        this.scene.camera.position[1] = y;
        this.scene.camera.position[2] = z;
    }

    display() {
        this.scene.pushMatrix();

        // Attach the sphere center to the camera
        this.scene.translate(
            this.scene.camera.position[0],
            this.scene.camera.position[1],
            this.scene.camera.position[2]
        );
        this.scene.scale(200, 200, 200);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.material.apply();
        this.sphere.display();
        this.scene.popMatrix();
    }
}
