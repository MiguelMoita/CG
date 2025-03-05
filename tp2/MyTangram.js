    import { CGFobject } from '../lib/CGF.js';
    import { MyDiamond } from './MyDiamond.js';
    import { MyParallelogram } from './MyParallelogram.js';
    import { MyTriangle } from './MyTriangle.js';

    export class MyTangram extends CGFobject {
        constructor(scene) {
            super(scene);
        this.diamond = new MyDiamond(scene);
        this.redTriangle = new MyTriangle(scene);
        this.purpleTriangle = new MyTriangle(scene);
        this.pinkTriangle = new MyTriangle(scene);
        this.orangeTriangle = new MyTriangle(scene);
        this.blueTriangle = new MyTriangle(scene);
        this.Parallelogram = new MyParallelogram(scene);
        }

    display() {
    
    this.scene.pushMatrix();
    this.scene.greenMaterial.apply();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(0.7, -3.5, 0);
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.diamond.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.scene.purpleMaterial.apply();
    this.scene.translate(1, -3, 0);
    this.purpleTriangle.display();
    this.scene.popMatrix();

    
    this.scene.pushMatrix();
    this.scene.pinkMaterial.apply();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(1.4, -1.4, 0);
    this.scene.rotate(-Math.PI / 4, 0, 0, 1);
    this.pinkTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.scene.redMaterial.apply();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(Math.PI * 1.5, 0, 0, 1);
    this.redTriangle.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.scene.orangeMaterial.apply();
    this.scene.translate(1, 2, 0);
    this.scene.scale(2, 2, 2);
    this.orangeTriangle.display();
    this.scene.popMatrix();

    
    this.scene.pushMatrix();
    this.scene.blueMaterial.apply();
    this.scene.translate(1, 2, 0);
    this.scene.rotate(Math.PI, 0, 0, 1);
    this.scene.scale(2, 2, 2);
    this.blueTriangle.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.scene.yellowMaterial.apply();
    this.scene.translate(1, 4, 0);
    this.scene.scale(-1, 1, 1);
    this.scene.rotate(Math.PI * 0.4, 0, 0, 1);
    this.Parallelogram.display();
    this.scene.popMatrix();
    }
}