import { CGFobject } from '../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyWindow } from './MyWindow.js';
import { MyDoor } from './MyDoor.js';
import { MyPlane } from './MyPlane.js';
import { CGFappearance } from '../lib/CGF.js';
import { CGFtexture } from "../lib/CGF.js";
import { CGFshader } from '../lib/CGF.js';
import { MySign } from './MySign.js';
import { MySphereOut } from './MySphereOut.js';

export class MyBuilding extends CGFobject {
    constructor(scene, width, levels, windows, windowTexture, color,useShader = false) {

        super(scene);
        this.levels = levels;
        this.width = width;
        this.windowTexture = windowTexture;
        this.color = color;
        this.windows = windows;
        this.useShader = useShader;
        this.showUP = false;
        this.showDown = false;


        this.cube = new MyUnitCube(scene);
        this.windowQuad = new MyWindow(scene, windowTexture);
        this.topQuad = new MyPlane(scene, 1);

        this.door = new MyDoor(scene, new CGFtexture(scene, 'textures/door.jpg'));
        this.sign = new MySign(scene, new CGFtexture(scene, 'textures/bombeiros.jpg'));

        this.h = new CGFappearance(scene);
        this.h.setTexture(new CGFtexture(scene, "textures/H.jpg"));
        this.up = new CGFappearance(scene);
        this.up.setTexture(new CGFtexture(scene, "textures/UP.jpg"));
        this.down = new CGFappearance(scene);
        this.down.setTexture(new CGFtexture(scene, "textures/DOWN.jpg"));

        // Create a material for the building
        this.material = new CGFappearance(scene);
        this.material.setAmbient(color[0] * 0.2, color[1] * 0.2, color[2] * 0.2, color[3]);
        this.material.setDiffuse(color[0]* 0.7, color[1]* 0.7, color[2]* 0.7, color[3]);
        this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.material.setTexture(new CGFtexture(scene, "textures/wall.jpg"));

        this.whiteMaterial = new CGFappearance(scene);
        this.whiteMaterial.setAmbient(0.2, 0.2, 0.2, 1.0);
        this.whiteMaterial.setDiffuse(0.8, 0.8, 0.8, 1.0);
        this.whiteMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);


        this.brickShader = new CGFshader(scene.gl, "shaders/brick.vert", "shaders/brick.frag");
        this.brickShader.setUniformsValues({ uSampler2D: 0, uNormalMap: 1 });


        this.brickTexture = new CGFtexture(scene, "textures/wall.jpg");
        this.brickNormal = new CGFtexture(scene, "textures/tijolo.jpg"); 

        this.cornerLight = new MySphereOut(scene, 8, 8);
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
        this.width
        if (this.useShader) {
            this.scene.setActiveShader(this.scene.defaultShader);
        }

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

    updateWidth(width) {
        this.width = width;
        this.cube.updateWidth(width);
        this.topQuad.updateWidth(width);
    }

    updateHeight(height) {
        this.levels = height;
        this.cube.updateHeight(height);
    }

    updateWindows(windows) {
        this.windows = windows;
    }

    updateWindowTexture(texture) {
        this.windowTexture = texture;
        this.windowQuad.updateTexture(texture);
    }

    setShowUP(show) {
        this.showUP = show;
    }

    setShowDown(show) {
        this.showDown = show;
    }

    setColor(r, g, b) {
        this.material.setAmbient(0.2 *r, 0.2 *g, 0.2 *b, 1);
        this.material.setDiffuse(0.7 *r, 0.7 *g, 0.7 *b, 1);
        this.material.setSpecular(0.2 *r, 0.2*g, 0.2*b, 1);

        this.whiteMaterial.setAmbient(0.2 *r, 0.2 *g, 0.2 *b, 1);
        this.whiteMaterial.setDiffuse(0.7 *r, 0.7 *g, 0.7 *b, 1);
        this.whiteMaterial.setSpecular(0.2 *r, 0.2*g, 0.2*b, 1);

        this.h.setAmbient(0.2 *r, 0.2 *g, 0.2 *b, 1);
        this.h.setDiffuse(0.7 *r, 0.7 *g, 0.7 *b, 1);
        this.h.setSpecular(0.2 *r, 0.2*g, 0.2*b, 1);

        this.up.setAmbient(0.2 *r, 0.2 *g, 0.2 *b, 1);
        this.up.setDiffuse(0.7 *r, 0.7 *g, 0.7 *b, 1);
        this.up.setSpecular(0.2 *r, 0.2*g, 0.2*b, 1);

        this.down.setAmbient(0.2 *r, 0.2 *g, 0.2 *b, 1);
        this.down.setDiffuse(0.7 *r, 0.7 *g, 0.7 *b, 1);
        this.down.setSpecular(0.2 *r, 0.2*g, 0.2*b, 1);
    }

    display() {
        const unitWidth = this.width / 3;

        // === Center Cube ===
        this.displayCube(0, 0, 0, unitWidth, this.levels);
        this.displayWindows(0, this.levels, unitWidth, true); // Skip ground floor

        // === Left Cube ===
        this.displayCube(-unitWidth, 0, 0, unitWidth, this.levels - 1);
        this.displayWindows(-unitWidth, this.levels - 1, unitWidth);
        //this.scene.setActiveShader(this.scene.defaultShader);

        // === White top on Left Cube ===
        this.scene.pushMatrix();
        this.scene.translate(-unitWidth, this.levels - 0.99, 0); // Move to top of left cube
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // Rotate so plane is horizontal
        this.scene.scale(unitWidth, unitWidth, 1); // Match cube width
        this.whiteMaterial.apply();
        this.topQuad.display(); // Same plane you use for the H and ellipse
        this.scene.popMatrix();

        // === Right Cube ===
        this.displayCube(unitWidth, 0, 0, unitWidth, this.levels - 1);
        this.displayWindows(unitWidth, this.levels - 1, unitWidth);

        // === White top on Right Cube ===
        //this.scene.setActiveShader(this.scene.defaultShader);

        this.scene.pushMatrix();
        this.scene.translate(unitWidth, this.levels - 0.99, 0); // Move to top of right cube
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // Rotate so plane is horizontal
        this.scene.scale(unitWidth, unitWidth, 1); // Match cube width
        this.whiteMaterial.apply();
        this.topQuad.display();
        this.scene.popMatrix();



        // === TOPO DO CENTER CUBE (texturas sobrepostas) ===
        this.scene.pushMatrix();
        this.scene.translate(0, this.levels + 0.01, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // deita o plano para ficar plano XZ
        this.scene.scale(unitWidth, unitWidth, 1); // ajusta ao tamanho do topo

        let useAlt = false;
        if (this.showUP || this.showDown) {
            const t = performance.now() / 1000; // seconds
            useAlt = Math.floor(t) % 2 === 1; // true for 0.5s, false for 0.5s
        }

        if (this.showUP && useAlt) {
            this.up.apply();
        } else if (this.showDown && useAlt) {
            this.down.apply();
        } else {
            this.h.apply();
        }
        this.topQuad.display();

        this.scene.popMatrix();
        
        const lightActive = this.showUP || this.showDown;
        const lightSize = unitWidth * 0.03;
        const y = this.levels;
        const positions = [
            [ unitWidth/2 - lightSize/2, y,  unitWidth/2 - lightSize/2], // Front right
            [-unitWidth/2 + lightSize/2, y,  unitWidth/2 - lightSize/2], // Front left
            [ unitWidth/2 - lightSize/2, y, -unitWidth/2 + lightSize/2], // Back right
            [-unitWidth/2 + lightSize/2, y, -unitWidth/2 + lightSize/2], // Back left
        ];
        const baseShininess = 0;
        const maxShininess = 50;
        let pulse = 0;
        if (lightActive) {
            const t = performance.now() / 1000;
            pulse = 0.5 + 0.5 * Math.sin(t * 6); // 0 to 1 to 0
        }

        for (const [x, y, z] of positions) {
            this.scene.pushMatrix();
            this.scene.translate(x, y, z);
            this.scene.scale(lightSize, lightSize, lightSize);

            const tempApp = new CGFappearance(this.scene);
            // Always blue base
            tempApp.setAmbient(0.1, 0.1, 0.1, 1);
            tempApp.setDiffuse(0.2, 0.2, 0.2, 1);
            tempApp.setSpecular(0.2, 0.2, 0.2, 1);

            // Pulse yellow emission and shininess
            if (lightActive && pulse > 0.01) {
                tempApp.setEmission(0.8*pulse, 0.8*pulse, 0.3* pulse, 1); // yellow emission
                tempApp.setShininess(baseShininess + (maxShininess - baseShininess) * pulse);
            } else {
                tempApp.setEmission(0, 0, 0, 1);
                tempApp.setShininess(baseShininess);
            }

            tempApp.apply();
            this.cornerLight.display();
            this.scene.popMatrix();
        }



        // === PORTA NO CENTER CUBE ===
        this.scene.pushMatrix();
        this.scene.translate(0, 0, unitWidth * 0.51); // ligeiramente à frente da parede frontal
        this.scene.scale(0.5, 0.8, 1); // ajustar tamanho
        this.door.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0.9, unitWidth * 0.52); // ligeiramente à frente da parede frontal
        this.scene.scale(1, 1, 1); // ajustar tamanho
        this.sign.display();
        this.scene.popMatrix();

    }
}
