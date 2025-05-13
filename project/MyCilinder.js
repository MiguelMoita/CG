import { CGFobject } from '../lib/CGF.js';

export class MyCilinder extends CGFobject {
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
    
        const alphaAng = (2 * Math.PI) / this.slices;
    
        // ====== SIDE SURFACE ======
        for (let i = 0; i <= this.slices; i++) {
            const ang = i * alphaAng;
            const x = Math.cos(ang), y = Math.sin(ang);

            // Bottom vertex
            this.vertices.push(x, y, 0);
            this.normals.push(x, y, 0); // Normals point outward
            this.texCoords.push(i / this.slices, 1); // Map along the height (bottom)

            // Top vertex
            this.vertices.push(x, y, 1);
            this.normals.push(x, y, 0); // Normals point outward
            this.texCoords.push(i / this.slices, 0); // Map along the height (top)
        }

        for (let i = 0; i < this.slices; i++) {
            const curr = i * 2;
            const next = (i + 1) * 2;

            // Ensure counter-clockwise winding order
            this.indices.push(curr, next, curr + 1);
            this.indices.push(curr + 1, next, next + 1);
        }
    
        // ====== BOTTOM CAP ======
        const centerBottomIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, -1); // Z- normal
        this.texCoords.push(0.5, 0.5); // Center of the bottom cap
    
        let bottomStartIndex = this.vertices.length / 3;
    
        for (let i = 0; i < this.slices; i++) {
            const ang = i * alphaAng;
            const x = Math.cos(ang), y = Math.sin(ang);
            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, -1); // Z- normal
            this.texCoords.push((x + 1) / 2, (y + 1) / 2); // Map x, y to [0, 1] range
        }
    
        for (let i = 0; i < this.slices; i++) {
            const curr = bottomStartIndex + i;
            const next = bottomStartIndex + ((i + 1) % this.slices);
            this.indices.push(centerBottomIndex, next, curr);
        }
    
        // ====== TOP CAP ======
        const centerTopIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 1);
        this.normals.push(0, 0, 1); // Z+ normal
        this.texCoords.push(0.5, 0.5); // Center of the top cap
    
        let topStartIndex = this.vertices.length / 3;
    
        for (let i = 0; i < this.slices; i++) {
            const ang = i * alphaAng;
            const x = Math.cos(ang), y = Math.sin(ang);
            this.vertices.push(x, y, 1);
            this.normals.push(0, 0, -1); // Z+ normal
            this.texCoords.push((x + 1) / 2, (y + 1) / 2); // Map x, y to [0, 1] range
        }
    
        for (let i = 0; i < this.slices; i++) {
            const curr = topStartIndex + i;
            const next = topStartIndex + ((i + 1) % this.slices);
            this.indices.push(centerTopIndex, curr, next);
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
