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
        this.initMaterials();
        }

    initMaterials() {
    // Green Diamond
    this.greenMaterial = new CGFappearance(this);
    this.greenMaterial.setAmbient(0, 1, 0, 1.0);
    this.greenMaterial.setDiffuse(0, 0.5, 0, 1.0);
    this.greenMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.greenMaterial.setShininess(50.0);

    // Purple Triangle
    this.purpleMaterial = new CGFappearance(this);
    this.purpleMaterial.setAmbient(0.5, 0, 0.5, 1.0);
    this.purpleMaterial.setDiffuse(0.4, 0, 0.4, 1.0);
    this.purpleMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.purpleMaterial.setShininess(50.0);

    // Pink Triangle
    this.pinkMaterial = new CGFappearance(this);
    this.pinkMaterial.setAmbient(1, 0.75, 0.8, 1.0);
    this.pinkMaterial.setDiffuse(1, 0.5, 0.6, 1.0);
    this.pinkMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.pinkMaterial.setShininess(50.0);

    // Red Triangle
    this.redMaterial = new CGFappearance(this);
    this.redMaterial.setAmbient(1, 0, 0, 1.0);
    this.redMaterial.setDiffuse(0.8, 0, 0, 1.0);
    this.redMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.redMaterial.setShininess(50.0);

    // Orange Triangle
    this.orangeMaterial = new CGFappearance(this);
    this.orangeMaterial.setAmbient(1, 0.5, 0, 1.0);
    this.orangeMaterial.setDiffuse(0.9, 0.4, 0, 1.0);
    this.orangeMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.orangeMaterial.setShininess(50.0);

    // Blue Triangle
    this.blueMaterial = new CGFappearance(this);
    this.blueMaterial.setAmbient(0, 0, 1, 1.0);
    this.blueMaterial.setDiffuse(0, 0, 0.8, 1.0);
    this.blueMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.blueMaterial.setShininess(50.0);

    // Yellow Parallelogram
    this.yellowMaterial = new CGFappearance(this);
    this.yellowMaterial.setAmbient(1, 1, 0, 1.0);
    this.yellowMaterial.setDiffuse(0.8, 0.8, 0, 1.0);
    this.yellowMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
    this.yellowMaterial.setShininess(50.0);
}


    display() {
    
    this.scene.pushMatrix();
    this.greenMaterial.apply();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(0.7, -3.5, 0);
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.diamond.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.purpleMaterial.apply();
    this.scene.translate(1, -3, 0);
    this.purpleTriangle.display();
    this.scene.popMatrix();

    
    this.scene.pushMatrix();
    this.pinkMaterial.apply();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(1.4, -1.4, 0);
    this.scene.rotate(-Math.PI / 4, 0, 0, 1);
    this.pinkTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.redMaterial.apply();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(Math.PI * 1.5, 0, 0, 1);
    this.redTriangle.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.orangeMaterial.apply();
    this.scene.translate(1, 2, 0);
    this.scene.scale(2, 2, 2);
    this.orangeTriangle.display();
    this.scene.popMatrix();

    
    this.scene.pushMatrix();
    this.blueMaterial.apply();
    this.scene.translate(1, 2, 0);
    this.scene.rotate(Math.PI, 0, 0, 1);
    this.scene.scale(2, 2, 2);
    this.blueTriangle.display();
    this.scene.popMatrix();

   
    this.scene.pushMatrix();
    this.yellowMaterial.apply();
    this.scene.translate(1, 4, 0);
    this.scene.scale(-1, 1, 1);
    this.scene.rotate(Math.PI * 0.4, 0, 0, 1);
    this.Parallelogram.display();
    this.scene.popMatrix();
    }
}