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
			1, 0, 0,	// 2
			2, 0, 0,	// 3
			2, 1, 0,	// 4
			3, 1, 0,	// 5

			// Back face vertices (duplicated)
			0, 0, 0,	// 6
			1, 1, 0,	// 7
			1, 0, 0,	// 8
			2, 0, 0,	// 9
			2, 1, 0,	// 10
			3, 1, 0,    // 11
		];

		// Indices for front face (CCW winding)
		this.indices = [
			3, 4, 5,
			1, 2, 0,
			3, 2, 1,
			4, 3, 1,

			// Indices for back face (CW winding, using duplicated vertices)
			
			6, 8, 7,
			7, 8, 9,
			7, 9, 10,
			11, 10, 9
		];

		// Normals — front: +Z, back: -Z
		this.normals = [
			// Front normals
			0, 0, 1,	// 0
			0, 0, 1,	// 1
			0, 0, 1,	// 2
			0, 0, 1,	// 3
			0, 0, 1,	// 4
			0, 0, 1,	// 5

			// Back normals
			0, 0, -1,	// 6
			0, 0, -1,	// 7
			0, 0, -1,	// 8
			0, 0, -1,	// 9
			0, 0, -1,	// 10
			0, 0, -1,	// 11
		];

		this.texCoords = [
			0.25, 0.75,  // 0
			0.5,  0.5,   // 1
			0.5,  0.75,  // 2
			0.75, 0.75,  // 3
			0.75, 0.5,   // 4
			1.0,  0.5,    // 5

			0.25, 0.75,  // 6
			0.5,  0.5,   // 7
			0.5,  0.75,  // 8
			0.75, 0.75,  // 9
			0.75, 0.5,   // 10
			1.0,  0.5    // 11
		];

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}
}
