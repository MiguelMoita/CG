import { CGFobject, CGFappearance } from '../lib/CGF.js';

export class MyDoor extends CGFobject {
	constructor(scene, texture) {
		super(scene);
		this.initBuffers();

		this.material = new CGFappearance(scene);
		this.material.setAmbient(0.7, 0.7, 0.7, 1.0);
		this.material.setDiffuse(0.9, 0.9, 0.9, 1.0);
		this.material.setSpecular(0.2, 0.2, 0.2, 1.0);
		this.material.setShininess(10.0);
		this.material.setTexture(texture);
		this.material.setTextureWrap('REPEAT', 'REPEAT');
	}

	initBuffers() {
		this.vertices = [
			-0.5, 0.0, 0,
			 0.5, 0.0, 0,
			-0.5, 1.0, 0,
			 0.5, 1.0, 0
		];

		this.indices = [ 0, 1, 2, 1, 3, 2 ];

		this.normals = [ 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1 ];

		this.texCoords = [ 0, 1, 1, 1, 0, 0, 1, 0 ];

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}

	display() {
		this.material.apply();
		super.display();
	}
}
