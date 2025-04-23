import { CGFobject } from '../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyWindow } from './MyWindow.js';
import { CGFappearance } from '../lib/CGF.js';

export class MyBuilding extends CGFobject {
    constructor(scene, width, levels, windows, windowTexture, color) {
        super(scene);
        this.levels = levels;
        this.width = width;
        this.windowTexture = windowTexture;
        this.color = color;
        this.windows = windows;

        this.cube = new MyUnitCube(scene);

		// Create a material for the building
		this.material = new CGFappearance(scene);
		this.material.setAmbient(color[0] * 0.7, color[1] * 0.7, color[2] * 0.7, color[3]);
		this.material.setDiffuse(color[0], color[1], color[2], color[3]);
		this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
		this.material.setShininess(10.0);

        // Create a reusable window quad
        this.windowQuad = new MyWindow(scene, windowTexture);
    }

    displayCube(x, y, z, width, height) {
        this.scene.pushMatrix();
		this.material.apply(); // Apply the building material before drawing
		this.scene.translate(x, y + height / 2, z);
		this.scene.scale(width, height, width);
		this.cube.display();
		this.scene.popMatrix();
    }

    displayWindows(x, floors, width, skipGroundFloor = false) {
        const spacing = width / (this.windows + 1);

        for (let floor = 0; floor < floors; floor++) {
            if (skipGroundFloor && floor === 0) continue;

            const y = floor + 0.5;

            for (let w = 0; w < this.windows; w++) {
                const offsetX = -width / 2 + spacing * (w + 1);
				const zOffset = 0.51 * width;

                this.scene.pushMatrix();
                this.scene.translate(x + offsetX, y, zOffset); // Front-facing Z offset
                this.scene.scale(0.3, 0.3, 1); // Scale window quad
                this.windowQuad.display(); // Let MyWindow handle texture
                this.scene.popMatrix();
            }
        }
    }

    display() {
        const unitWidth = this.width / 3;

        // === Center Cube ===
        this.displayCube(0, 0, 0, unitWidth, this.levels);
        this.displayWindows(0, this.levels, unitWidth, true); // Skip ground floor

        // === Left Cube ===
        this.displayCube(-unitWidth, 0, 0, unitWidth, this.levels - 1);
        this.displayWindows(-unitWidth, this.levels - 1, unitWidth);

        // === Right Cube ===
        this.displayCube(unitWidth, 0, 0, unitWidth, this.levels - 1);
        this.displayWindows(unitWidth, this.levels - 1, unitWidth);

    }
}
