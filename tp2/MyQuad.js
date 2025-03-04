import {CGFobject} from '../lib/CGF.js';
/**
 * MyQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyQuad extends CGFobject {
	constructor(scene) {
		super(scene);
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			-0.5, -0.5, 0,	// BL
			0.5, -0.5, 0,   // BR
			0.5, 0.5, 0,    // TR
            -0.5, 0.5, 0,   // TL
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 2, 3,
            1, 2, 0,
		];

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;
		
		

		this.initGLBuffers();
	}

    display() {
        this.scene.pushMatrix();
        this.scene.whiteMaterial.apply();
        super.display();
        this.scene.popMatrix();
    }
}

