import {CGFobject} from '../lib/CGF.js';

/**
* MyDoublePlane (with built-in offset to avoid z-fighting)
* @constructor
 * @param scene - Reference to MyScene object
 * @param nDivs - number of divisions in both directions of the surface
 * @param minS - minimum texture coordinate in S
 * @param maxS - maximum texture coordinate in S
 * @param minT - minimum texture coordinate in T
 * @param maxT - maximum texture coordinate in T
 * @param offset - small offset between the two sides (default: 0.001)
*/
export class MyDoublePlane extends CGFobject {
    constructor(scene, nrDivs, minS, maxS, minT, maxT, offset = 0.03) {
        super(scene);
        nrDivs = typeof nrDivs !== 'undefined' ? nrDivs : 1;
        this.nrDivs = nrDivs;
        this.patchLength = 1.0 / nrDivs;
        this.minS = minS || 0;
        this.maxS = maxS || 1;
        this.minT = minT || 0;
        this.maxT = maxT || 1;
        this.q = (this.maxS - this.minS) / this.nrDivs;
        this.w = (this.maxT - this.minT) / this.nrDivs;
        this.offset = offset;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
        this.indices = [];

        // First side (normal +Z, slightly above Z=0)
        let yCoord = 0.5;
        for (let j = 0; j <= this.nrDivs; j++) {
            let xCoord = -0.5;
            for (let i = 0; i <= this.nrDivs; i++) {
                this.vertices.push(xCoord, yCoord, this.offset / 2);
                this.normals.push(0, 0, 1);
                this.texCoords.push(this.minS + i * this.q, this.minT + j * this.w);
                xCoord += this.patchLength;
            }
            yCoord -= this.patchLength;
        }

        // Second side (normal -Z, slightly below Z=0)
        yCoord = 0.5;
        for (let j = 0; j <= this.nrDivs; j++) {
            let xCoord = -0.5;
            for (let i = 0; i <= this.nrDivs; i++) {
                this.vertices.push(xCoord, yCoord, -this.offset / 2);
                this.normals.push(0, 0, -1);
                this.texCoords.push(this.minS + i * this.q, this.minT + j * this.w);
                xCoord += this.patchLength;
            }
            yCoord -= this.patchLength;
        }

        // Indices for first side (CCW)
        let ind = 0;
        for (let j = 0; j < this.nrDivs; j++) {
            for (let i = 0; i <= this.nrDivs; i++) {
                this.indices.push(ind);
                this.indices.push(ind + this.nrDivs + 1);
                ind++;
            }
            if (j + 1 < this.nrDivs) {
                this.indices.push(ind + this.nrDivs);
                this.indices.push(ind);
            }
        }

        // Indices for second side (CW)
        const offset = (this.nrDivs + 1) * (this.nrDivs + 1);
        ind = 0;
        for (let j = 0; j < this.nrDivs; j++) {
            for (let i = 0; i <= this.nrDivs; i++) {
                this.indices.push(offset + ind + this.nrDivs + 1);
                this.indices.push(offset + ind);
                ind++;
            }
            if (j + 1 < this.nrDivs) {
                this.indices.push(offset + ind);
                this.indices.push(offset + ind + this.nrDivs);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLE_STRIP;
        this.initGLBuffers();
    }

    setFillMode() { 
        this.primitiveType = this.scene.gl.TRIANGLE_STRIP;
    }

    setLineMode() { 
        this.primitiveType = this.scene.gl.LINES;
    }
}