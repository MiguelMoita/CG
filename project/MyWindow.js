import { CGFobject, CGFappearance } from '../lib/CGF.js';

export class MyWindow extends CGFobject {
	constructor(scene, texture, coords) {
		super(scene);
		this.initBuffers();

		this.material = new CGFappearance(scene);

		// More balanced lighting to preserve texture
		this.material.setAmbient(0.7, 0.7, 0.7, 1.0);   // Moderate ambient light
		this.material.setDiffuse(0.9, 0.9, 0.9, 1.0);   // Let diffuse carry most of the brightness
		this.material.setSpecular(0.2, 0.2, 0.2, 1.0);  // Some mild shininess
		this.material.setShininess(10.0);

		// Texture settings
		this.material.setTexture(texture);
		this.material.setTextureWrap('REPEAT', 'REPEAT');



		if (coords != undefined)
			this.updateTexCoords(coords);
	}
	
	initBuffers() {
		this.vertices = [
			-0.5, -0.5, 0,
			 0.5, -0.5, 0,
			-0.5,  0.5, 0,
			 0.5,  0.5, 0
		];

		this.indices = [
			0, 1, 2,
			1, 3, 2
		];

		this.normals = [
			0, 0, 1,
			0, 0, 1,
			0, 0, 1,
			0, 0, 1
		];

		this.texCoords = [
			0, 1,
			1, 1,
			0, 0,
			1, 0
		];

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}

	display() {
		this.material.apply(); // Use the appearance with the texture
		super.display();
	}

	updateTexCoords(coords) {
		this.texCoords = [...coords];
		this.updateTexCoordsGLBuffers();
	}

	updateTexture(texture) {
		this.material.setTexture(texture);
		this.material.apply();
		this.updateTexCoordsGLBuffers();
	}
}
