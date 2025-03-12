import {CGFobject} from '../lib/CGF.js';

export class MyPrism extends CGFobject {
	constructor(scene, slices, stacks) {
		super(scene);

		this.slices = slices;
		this.stacks = stacks;
		this.initBuffers();
	}

	initBuffers() {
		this.vertices = [];
		this.indices = [];
		this.normals = [];

		const alphaAng = 2 * Math.PI / this.slices;
		let baseIndex = 0;

		// ====== LATERAL FACES ======
		for (let i = 0; i < this.slices; i++) {
			const ang = i * alphaAng;
			const nextAng = (i + 1) * alphaAng;

			const x1 = Math.cos(ang),     y1 = Math.sin(ang);
			const x2 = Math.cos(nextAng), y2 = Math.sin(nextAng);

			// Bottom vertices (Z = 0)
			this.vertices.push(x1, y1, 0); // baseIndex
			this.vertices.push(x2, y2, 0); // baseIndex+1

			// Top vertices (Z = 1)
			this.vertices.push(x1, y1, this.stacks); // baseIndex+2
			this.vertices.push(x2, y2, this.stacks); // baseIndex+3

			// Approximate normals for side
			const normalX = Math.cos(ang + alphaAng / 2);
			const normalY = Math.sin(ang + alphaAng / 2);
			for (let j = 0; j < 4; j++) {
				this.normals.push(normalX, normalY, 0);
			}

			// Two triangles for lateral face
			this.indices.push(baseIndex, baseIndex + 1, baseIndex + 2);
			this.indices.push(baseIndex + 1, baseIndex + 3, baseIndex + 2);

			baseIndex += 4;
		}

		// ====== BOTTOM CAP ======
		const centerBottomIndex = this.vertices.length / 3;
		this.vertices.push(0, 0, 0); // center vertex
		this.normals.push(0, 0, -1);

		let bottomStartIndex = this.vertices.length / 3;

		for (let i = 0; i < this.slices; i++) {
			const ang = i * alphaAng;
			const x = Math.cos(ang), y = Math.sin(ang);

			this.vertices.push(x, y, 0);      // duplicate bottom vertex
			this.normals.push(0, 0, -1);      // Z- normal
		}

		for (let i = 0; i < this.slices; i++) {
			const curr = bottomStartIndex + i;
			const next = bottomStartIndex + ((i + 1) % this.slices);
			this.indices.push(centerBottomIndex, next, curr); // triangle fan
		}

		// ====== TOP CAP ======
		const centerTopIndex = this.vertices.length / 3;
		this.vertices.push(0, 0, this.stacks); // center vertex
		this.normals.push(0, 0, 1);

		let topStartIndex = this.vertices.length / 3;

		for (let i = 0; i < this.slices; i++) {
			const ang = i * alphaAng;
			const x = Math.cos(ang), y = Math.sin(ang);

			this.vertices.push(x, y, this.stacks);     // duplicate top vertex
			this.normals.push(0, 0, 1);      // Z+ normal
		}

		for (let i = 0; i < this.slices; i++) {
			const curr = topStartIndex + i;
			const next = topStartIndex + ((i + 1) % this.slices);
			this.indices.push(centerTopIndex, curr, next); // triangle fan
		}

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}

	updateBuffers(complexity) {
		this.slices = 3 + Math.round(9 * complexity);
		this.initBuffers();
		this.initNormalVizBuffers();
	}
}
