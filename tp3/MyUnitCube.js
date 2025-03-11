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
            -0.5, -0.5, 0.5,	//0 - BFL → Bottom Front Left (inferior, frontal, esquerdo)
			0.5, -0.5, 0.5,	    //1 - BFR → Bottom Front Right (inferior, frontal, direito)
			-0.5, 0.5, 0.5,	    //2 - TFL → Top Front Left (superior, frontal, esquerdo)
            0.5, 0.5, 0.5,	    //3 - TFR → Top Front Right (superior, frontal, direito)
            -0.5, -0.5, -0.5,	//4 - BBL → Bottom Back Left (inferior, traseiro, esquerdo)
			0.5, -0.5, -0.5,	//5 - BBR → Bottom Back Right (inferior, traseiro, direito)
			-0.5, 0.5, -0.5,	//6 - TBL → Top Back Left (superior, traseiro, esquerdo)
            0.5, 0.5, -0.5	    //7 - TBR → Top Back Right (superior, traseiro, direito)
        ];

        //Counter-clockwise reference of vertices
        this.indices = [

			2, 3, 6,
			7, 6, 3,

			5, 1, 0,
			4, 5, 0,

			1, 5, 3,
			7, 3, 5,

			2, 4, 0,
			4, 2, 6,

			3, 2, 0,
			1, 3, 0,

			5, 4, 7,
			6, 7, 4

		];

        this.normals = [
            0, 0, -1,			//0
            0, 0, 1,			//1
            0, 0, 1,			//2
            0, 0, -1,			//3
            0, 0, -1,			//4
            0, 0, 1,			//5
            0, 0, 1,			//6
            0, 0, -1,			//7
        ];
        
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();

    }

    display() {
        this.scene.pushMatrix();
        super.display();
        this.scene.popMatrix();
    }
}

