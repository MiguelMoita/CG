import { CGFobject } from '../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyWindow } from './MyWindow.js';
import { MyDoor } from './MyDoor.js';
import { MyPlane } from './MyPlane.js';
import { CGFappearance } from '../lib/CGF.js';
import { CGFtexture } from "../lib/CGF.js";
import { CGFshader } from '../lib/CGF.js';

export class MyBuilding extends CGFobject {
    constructor(scene, width, levels, windows, windowTexture, color,useShader = true) {

        super(scene);
        this.levels = levels;
        this.width = width;
        this.windowTexture = windowTexture;
        this.color = color;
        this.windows = windows;
        this.useShader = useShader;


        this.cube = new MyUnitCube(scene);
        this.windowQuad = new MyWindow(scene, windowTexture);
        this.topQuad = new MyPlane(scene, 1);

        this.door = new MyDoor(scene, new CGFtexture(scene, 'textures/door.jpg'));
        this.elipse = new CGFappearance(scene);
        this.elipse.setTexture(new CGFtexture(scene, "textures/elipse.jpg"))
        this.h = new CGFappearance(scene);
        this.h.setTexture(new CGFtexture(scene, "textures/H.jpg"));

		// Create a material for the building
		this.material = new CGFappearance(scene);
		this.material.setAmbient(color[0] * 0.7, color[1] * 0.7, color[2] * 0.7, color[3]);
		this.material.setDiffuse(color[0], color[1], color[2], color[3]);
		this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
		this.material.setShininess(10.0);
        this.material.setTexture(new CGFtexture(scene, "textures/tijoloTex.jpg"));

        this.brickShader = new CGFshader(scene.gl, "shaders/brick.vert", "shaders/brick.frag");
        this.brickShader.setUniformsValues({ uSampler2D: 0, uNormalMap: 1 });


        this.brickTexture = new CGFtexture(scene, "textures/tijoloTex.jpg");
        this.brickNormal = new CGFtexture(scene, "textures/tijolo.jpg"); 


       
    }

   displayCube(x, y, z, width, height) {
    this.scene.pushMatrix();

    if (this.useShader) {
    this.scene.setActiveShader(this.brickShader);
    this.brickTexture.bind(0);
    this.brickNormal.bind(1);
} else {
    this.material.apply();
}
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
                this.scene.scale(0.5, 0.5, 1); // Scale window quad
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

        // === TOPO DO CENTER CUBE (texturas sobrepostas) ===
        this.scene.pushMatrix();
        this.scene.translate(0, this.levels, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // deita o plano para ficar plano XZ
        this.scene.scale(unitWidth, unitWidth, 1); // ajusta ao tamanho do topo

        this.elipse.apply();
        this.topQuad.display();

        // Pequeno deslocamento para evitar z-fighting
        this.scene.translate(0, 0, 0.01);
        this.scene.scale(0.5, 0.5, 1);
        this.h.apply();
        this.topQuad.display();

        this.scene.popMatrix();

        // === PORTA NO CENTER CUBE ===
        this.scene.pushMatrix();
        this.scene.translate(0, 0.25, unitWidth * 0.51); // ligeiramente à frente da parede frontal
        this.scene.scale(0.6, 0.5, 1); // ajustar tamanho
        this.door.display();
        this.scene.popMatrix();


    }
}
