import { CGFobject } from '../lib/CGF.js';

/**
 * MyPyramid
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
 */
export class MyPyramid extends CGFobject {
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
        this.texCoords = []; // Add texture coordinates
    
        var ang = 0;
        var alphaAng = 2 * Math.PI / this.slices;
    
        // Add the side faces of the pyramid
        for (var i = 0; i < this.slices; i++) {
            var sa = Math.sin(ang);
            var saa = Math.sin(ang + alphaAng);
            var ca = Math.cos(ang);
            var caa = Math.cos(ang + alphaAng);
    
            // Add vertices for the triangle
            this.vertices.push(0, 1, 0); // Top vertex
            this.vertices.push(ca, 0, -sa); // Bottom-left vertex
            this.vertices.push(caa, 0, -saa); // Bottom-right vertex
    
            // Compute the normal for the triangle
            var normal = [
                saa - sa,
                ca * saa - sa * caa,
                caa - ca
            ];
    
            // Normalize the normal
            var nsize = Math.sqrt(
                normal[0] * normal[0] +
                normal[1] * normal[1] +
                normal[2] * normal[2]
            );
            normal[0] /= nsize;
            normal[1] /= nsize;
            normal[2] /= nsize;
    
            // Push the normal once for each vertex of this triangle
            this.normals.push(...normal);
            this.normals.push(...normal);
            this.normals.push(...normal);
    
            // Add texture coordinates for the side faces
            this.texCoords.push(0.5, 1.0); // Top vertex
            this.texCoords.push(0.0, 0.0); // Bottom-left vertex
            this.texCoords.push(1.0, 0.0); // Bottom-right vertex
    
            // Add indices for the triangle
            this.indices.push(3 * i, 3 * i + 1, 3 * i + 2);
    
            ang += alphaAng;
        }
    
        // Add the bottom face of the pyramid
        var centerIndex = this.vertices.length / 3; // Index of the center vertex
        this.vertices.push(0, 0, 0); // Center of the base
        this.normals.push(0, -1, 0); // Normal pointing down
        this.texCoords.push(0.5, 0.5); // Center texture coordinate
    
        ang = 0;
        for (var i = 0; i < this.slices; i++) {
            var sa = Math.sin(ang);
            var ca = Math.cos(ang);
    
            // Add vertices for the base
            this.vertices.push(ca, 0, -sa); // Outer vertex
            this.normals.push(0, -1, 0); // Normal pointing down
            this.texCoords.push(0.5 + 0.5 * ca, 0.5 - 0.5 * sa); // Map to texture space
    
            // Add indices for the base triangle (reverse order for CCW winding)
            if (i < this.slices - 1) {
                this.indices.push(centerIndex, centerIndex + i + 2, centerIndex + i + 1);
            } else {
                this.indices.push(centerIndex, centerIndex + 1, centerIndex + i + 1); // Wrap around to the first vertex
            }
    
            ang += alphaAng;
        }
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Called when user interacts with GUI to change object's complexity.
     * @param {integer} complexity - changes number of slices
     */
    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity); // complexity varies 0-1, so slices vary 3-12

        // Reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}