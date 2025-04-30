import { CGFobject } from '../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';
import { CGFappearance } from '../lib/CGF.js';

export class MyGround extends CGFobject {
    constructor(scene, floorTexture) {
        super(scene);
        this.floorTexture = floorTexture;

        this.cube = new MyUnitCube(scene);

		// Create a material for the building
		this.material = new CGFappearance(scene);
		this.material.setAmbient(0.2, 0.2, 0.2, 1.0); // Moderate ambient light
		this.material.setDiffuse(0.7, 0.7, 0.7, 0.7);
		this.material.setSpecular(0.1, 0.1, 0.1, 1.0);

        this.material.setTexture(floorTexture);
		this.material.setTextureWrap('MIRRORED_REPEAT', 'MIRRORED_REPEAT');
    }

    display() {
        // Set the texture coordinates for the cube
        // Apply the material and display the cube

        this.material.apply();
        this.scene.pushMatrix();
        this.scene.scale(400, 0.01, 400); // Scale to make it a floor
        this.cube.display();
        this.scene.popMatrix();
    }
}
