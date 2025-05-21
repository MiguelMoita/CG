import { CGFobject } from '../lib/CGF.js';

/**
 * MySphereOut
 * Same as MySphere, but with normals pointing outwards (for outside viewing)
 */
export class MySphereOut extends CGFobject {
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
        this.texCoords = [];

        const totalStacks = this.stacks * 2;
        const deltaPhi = Math.PI / totalStacks;
        const deltaTheta = 2 * Math.PI / this.slices;

        // Add top pole first
        this.vertices.push(0, 0, 1);
        // Normal for outside viewing
        this.normals.push(0, 0, 1);
        this.texCoords.push(0.5, 0);

        // Generate vertices and normals (excluding poles)
        for (let stack = 1; stack < totalStacks; stack++) {
            const phi = stack * deltaPhi;
            const sinPhi = Math.sin(phi);
            const cosPhi = Math.cos(phi);

            // Texture coordinate v component (vertical)
            const v = stack / totalStacks;

            for (let slice = 0; slice <= this.slices; slice++) {
                // We use <= to create a seam vertex
                const theta = slice * deltaTheta;
                const x = Math.cos(theta) * sinPhi;
                const y = Math.sin(theta) * sinPhi;
                const z = cosPhi;

                // Texture coordinate u component (horizontal)
                const u = slice / this.slices;

                this.vertices.push(x, y, z);
                // Normal for outside viewing
                this.normals.push(x, y, z);
                this.texCoords.push(u, v);
            }
        }

        // Add bottom pole last
        this.vertices.push(0, 0, -1);
        // Normal for outside viewing
        this.normals.push(0, 0, -1);
        this.texCoords.push(0.5, 1);

        const topPoleIndex = 0;
        const bottomPoleIndex = this.vertices.length / 3 - 1;

        // Create triangles connecting to top pole - counter-clockwise winding for outside viewing
        for (let slice = 0; slice < this.slices; slice++) {
            this.indices.push(
                topPoleIndex,
                slice + 1,
                ((slice + 1) % this.slices) + 1
            );
        }

        // Create triangles for the body of the sphere - counter-clockwise winding for outside viewing
        for (let stack = 0; stack < totalStacks - 2; stack++) {
            const firstIndexInStack = 1 + stack * (this.slices + 1);

            for (let slice = 0; slice < this.slices; slice++) {
                const current = firstIndexInStack + slice;
                const next = current + 1;
                const nextRow = current + this.slices + 1;
                const nextRowNext = nextRow + 1;

                // Two triangles per quad - counter-clockwise winding for outside view
                this.indices.push(current, nextRow, next);
                this.indices.push(next, nextRow, nextRowNext);
            }
        }

        // Create triangles connecting to bottom pole - counter-clockwise winding for outside viewing
        const firstIndexInLastStack = 1 + (totalStacks - 2) * (this.slices + 1);

        for (let slice = 0; slice < this.slices; slice++) {
            const current = firstIndexInLastStack + slice;
            const next = current + 1;

            this.indices.push(
                current,
                bottomPoleIndex,
                next
            );
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity);
        this.stacks = 3 + Math.round(3 * complexity);
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}