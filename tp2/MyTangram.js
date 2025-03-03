    import { CGFobject } from '../lib/CGF.js';
    import { MyDiamond } from './MyDiamond.js';
    import { MyParalelogram } from './MyParallelogram.js';
    import { MyTriangle } from './MyTriangle.js';

    export class MyTangram extends CGFobject {
        constructor(scene) {
            super(scene);
            this.diamond = new MyDiamond(scene);
            this.triangleSmall1 = new MyTriangle(scene);
            this.triangleSmall2 = new MyTriangle(scene);
            this.triangleBig1 = new MyTriangle(scene);
            this.triangleBig2 = new MyTriangle(scene);
            this.triangleMedium = new MyTriangle(scene);
            this.parallelogram = new MyParalelogram(scene);
        }

        display() {
    // Diamond
    this.scene.pushMatrix();
    this.scene.translate(1, -5, 0);
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.diamond.display();
    this.scene.popMatrix();

    // Small Triangle 1
    this.scene.pushMatrix();
    this.scene.translate(1, -3, 0);
    this.triangleSmall1.display();
    this.scene.popMatrix();

    // Medium Triangle
    this.scene.pushMatrix();
    this.scene.translate(2, -2, 0);
    this.scene.rotate(-Math.PI / 4, 0, 0, 1);
    this.triangleMedium.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(Math.PI * 1.5, 0, 0, 1);
    this.triangleSmall2.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.scene.translate(1, 2, 0);
    this.scene.scale(2, 2, 2);
    this.triangleBig1.display();
    this.scene.popMatrix();

    
    this.scene.pushMatrix();
    this.scene.translate(1, 2, 0);
    this.scene.rotate(Math.PI, 0, 0, 1);
    this.scene.scale(2, 2, 2);
    this.triangleBig2.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.scene.translate(1, 4, 0);
    this.scene.rotate(Math.PI * 0.4, 0, 0, 1);
    this.parallelogram.display();
    this.scene.popMatrix();
    }
}