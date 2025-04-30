import {CGFobject} from '../lib/CGF.js';
/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // Front face
            -0.5, -0.5,  0.5,  // 0
             0.5, -0.5,  0.5,  // 1
            -0.5,  0.5,  0.5,  // 2
             0.5,  0.5,  0.5,  // 3
        
            // Back face
             0.5, -0.5, -0.5,  // 4
            -0.5, -0.5, -0.5,  // 5
             0.5,  0.5, -0.5,  // 6
            -0.5,  0.5, -0.5,  // 7
        
            // Top face
            -0.5,  0.5,  0.5,  // 8
             0.5,  0.5,  0.5,  // 9
            -0.5,  0.5, -0.5,  // 10
             0.5,  0.5, -0.5,  // 11
        
            // Bottom face
            -0.5, -0.5, -0.5,  // 12
             0.5, -0.5, -0.5,  // 13
            -0.5, -0.5,  0.5,  // 14
             0.5, -0.5,  0.5,  // 15
        
            // Right face
             0.5, -0.5,  0.5,  // 16
             0.5, -0.5, -0.5,  // 17
             0.5,  0.5,  0.5,  // 18
             0.5,  0.5, -0.5,  // 19
        
            // Left face
            -0.5, -0.5, -0.5,  // 20
            -0.5, -0.5,  0.5,  // 21
            -0.5,  0.5, -0.5,  // 22
            -0.5,  0.5,  0.5   // 23
        ];
        
        this.indices = [
            // Front
            0, 1, 2,
            3, 2, 1,
            // Back
            4, 5, 6,
            7, 6, 5,
            // Top
            8, 9, 10,
            11, 10, 9,
            // Bottom
            12, 13, 14,
            15, 14, 13,
            // Right
            16, 17, 18,
            19, 18, 17,
            // Left
            20, 21, 22,
            23, 22, 21
        ];
        
        this.normals = [
            // Front
             0,  0,  1,
             0,  0,  1,
             0,  0,  1,
             0,  0,  1,
        
            // Back
             0,  0, -1,
             0,  0, -1,
             0,  0, -1,
             0,  0, -1,
        
            // Top
             0,  1,  0,
             0,  1,  0,
             0,  1,  0,
             0,  1,  0,
        
            // Bottom
             0, -1,  0,
             0, -1,  0,
             0, -1,  0,
             0, -1,  0,
        
            // Right
             1,  0,  0,
             1,  0,  0,
             1,  0,  0,
             1,  0,  0,
        
            // Left
            -1,  0,  0,
            -1,  0,  0,
            -1,  0,  0,
            -1,  0,  0
        ];

        // In MyUnitCube.js initBuffers() method - add texture coordinates:
        this.texCoords = [
            // Front face
            0.0, 1.0,
            1.0, 1.0,
            0.0, 0.0,
            1.0, 0.0,
            
            // Back face
            0.0, 1.0,
            1.0, 1.0,
            0.0, 0.0,
            1.0, 0.0,
            
            // Top face
            -5.0, 5.0,
            5.0, 5.0,
            -5.0, -5.0,
            5.0, -5.0,
            
            // Bottom face
            0.0, 1.0,
            1.0, 1.0,
            0.0, 0.0,
            1.0, 0.0,
            
            // Right face
            0.0, 1.0,
            1.0, 1.0,
            0.0, 0.0,
            1.0, 0.0,
            
            // Left face
            0.0, 1.0,
            1.0, 1.0,
            0.0, 0.0,
            1.0, 0.0
        ];
        
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
        this.updateTexCoordsGLBuffers();

    }

    updateWidth(width) {
        this.width = width;
    }
    
    updateHeight(height) {
        this.height = height;
    }
    display() {
        this.scene.pushMatrix();
        
        if (this.width !== undefined && this.width !== null) {
            this.scene.scale(this.width, 1, this.width);
        }
        
        super.display();
        this.scene.popMatrix();
    }
}

