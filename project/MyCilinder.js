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

        const alphaAng = (2 * Math.PI) / this.slices;
        const stackHeight = 1 / this.stacks; // Divide total height by stacks
        
        // ====== LATERAL FACES ======
        for (let j = 0; j < this.stacks; j++) {
            let z1 = j * stackHeight;
            let z2 = (j + 1) * stackHeight;

            for (let i = 0; i < this.slices; i++) {
                const ang = i * alphaAng;
                const nextAng = (i + 1) * alphaAng;

                const x1 = Math.cos(ang), y1 = Math.sin(ang);
                const x2 = Math.cos(nextAng), y2 = Math.sin(nextAng);

                // Define vertices for this quad
                this.vertices.push(x1, y1, z1);
                this.vertices.push(x2, y2, z1);
                this.vertices.push(x1, y1, z2);
                this.vertices.push(x2, y2, z2);

                // Normals per vertex (cylinder style)
                this.normals.push(x1, y1, 0);
                this.normals.push(x2, y2, 0);
                this.normals.push(x1, y1, 0);
                this.normals.push(x2, y2, 0);

                let baseIndex = (j * this.slices + i) * 4;
                
                // Two triangles per quad
                this.indices.push(baseIndex, baseIndex + 1, baseIndex + 2);
                this.indices.push(baseIndex + 1, baseIndex + 3, baseIndex + 2);
            }
        }

        // ====== BOTTOM CAP ======
        const centerBottomIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, -1);

        let bottomStartIndex = this.vertices.length / 3;

        for (let i = 0; i < this.slices; i++) {
            const ang = i * alphaAng;
            const x = Math.cos(ang), y = Math.sin(ang);
            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, -1); // Z- normal
        }

        for (let i = 0; i < this.slices; i++) {
            const curr = bottomStartIndex + i;
            const next = bottomStartIndex + ((i + 1) % this.slices);
            this.indices.push(centerBottomIndex, next, curr);
        }

        // ====== TOP CAP ======
        const centerTopIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 1);
        this.normals.push(0, 0, 1);

        let topStartIndex = this.vertices.length / 3;

        for (let i = 0; i < this.slices; i++) {
            const ang = i * alphaAng;
            const x = Math.cos(ang), y = Math.sin(ang);
            this.vertices.push(x, y, 1);
            this.normals.push(0, 0, 1);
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
