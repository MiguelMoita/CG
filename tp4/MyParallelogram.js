import {CGFobject} from '../lib/CGF.js';

export class MyParallelogram extends CGFobject {
	constructor(scene) {
		super(scene);
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			// Front face vertices
			0, 0, 0,	// 0
			1, 1, 0,	// 1
			3, 1, 0,	// 2
			2, 0, 0,	// 3

			// Back face vertices (duplicated)
			0, 0, 0,	// 4
			1, 1, 0,	// 5
			3, 1, 0,	// 6
			2, 0, 0,	// 7
		];

		
		this.indices = [
			// Indices for front face (CCW winding)
			0, 1, 2,
			0, 2, 3,

			// Indices for back face (CW winding, using duplicated vertices)
			4,6,5,
			4,7,6,
		];

		// Normals — front: +Z, back: -Z
		this.normals = [
			// Front normals
			0, 0, 1,	// 0
			0, 0, 1,	// 1
			0, 0, 1,	// 2
			0, 0, 1,	// 3

			// Back normals
			0, 0, -1,	// 4
			0, 0, -1,	// 5
			0, 0, -1,	// 6
			0, 0, -1,	// 7
		];

		this.texCoords = [
			1, 1,  		// 0
			0.75, 0.75,  // 1
			0.25, 0.75,  // 2
			0.5, 1,  	// 3

			1, 1,  		// 0
			0.75, 0.75,  // 1
			0.25, 0.75,  // 2
			0.5, 1,  	// 3

		];

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}
}
