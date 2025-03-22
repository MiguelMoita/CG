import { CGFobject, CGFappearance } from '../lib/CGF.js';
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
    this.parallelogram = new MyParallelogram(scene);

    this.greenMaterial = new CGFappearance(scene);
    this.greenMaterial.setAmbient(0.3, 1.0, 0.3, 1.0);
    this.greenMaterial.setDiffuse(0.3, 1.0, 0.3, 1.0);
    this.greenMaterial.setSpecular(0.7, 1.0, 0.7, 1.0);
    this.greenMaterial.setShininess(10.0);
    this.greenMaterial.loadTexture('images/tangram.png');
    this.greenMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.redMaterial = new CGFappearance(scene);
    this.redMaterial.setAmbient(1.0, 0.0, 0.0, 1.0);
    this.redMaterial.setDiffuse(1.0, 0.0, 0.0, 1.0);
    this.redMaterial.setSpecular(1.0, 0.3, 0.3, 1.0);
    this.redMaterial.setShininess(10.0);
    this.redMaterial.loadTexture('images/tangram.png');
    this.redMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.pinkMaterial = new CGFappearance(scene);
    this.pinkMaterial.setAmbient(1.0, 0.4, 0.7, 1.0);
    this.pinkMaterial.setDiffuse(1.0, 0.4, 0.7, 1.0);
    this.pinkMaterial.setSpecular(1.0, 0.5, 0.8, 1.0);
    this.pinkMaterial.setShininess(10.0);
    this.pinkMaterial.loadTexture('images/tangram.png');
    this.pinkMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
    this.purpleMaterial = new CGFappearance(scene);
    this.purpleMaterial.setAmbient(0.5, 0.0, 0.5, 1.0);  
    this.purpleMaterial.setDiffuse(0.5, 0.0, 0.5, 1.0);
    this.purpleMaterial.setSpecular(0.9, 0.0, 0.9, 1.0); 
    this.purpleMaterial.setShininess(10.0);
    this.purpleMaterial.loadTexture('images/tangram.png');
    this.purpleMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.orangeMaterial = new CGFappearance(scene);
    this.orangeMaterial.setAmbient(1.0, 0.5, 0.0, 1.0);
    this.orangeMaterial.setDiffuse(1.0, 0.5, 0.0, 1.0);
    this.orangeMaterial.setSpecular(1.0, 0.6, 0.0, 1.0);
    this.orangeMaterial.setShininess(10.0);
    this.orangeMaterial.loadTexture('images/tangram.png');
    this.orangeMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.blueMaterial = new CGFappearance(scene);
    this.blueMaterial.setAmbient(0.5, 0.7, 1.0, 1.0); 
    this.blueMaterial.setDiffuse(0.5, 0.7, 1.0, 1.0);
    this.blueMaterial.setSpecular(0.6, 0.8, 1.0, 1.0);
    this.blueMaterial.setShininess(10.0);
    this.blueMaterial.loadTexture('images/tangram.png');
    this.blueMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.yellowMaterial = new CGFappearance(scene);
    this.yellowMaterial.setAmbient(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setSpecular(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setShininess(10.0);
    this.yellowMaterial.loadTexture('images/tangram.png');
    this.yellowMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.whiteMaterial = new CGFappearance(scene);
    this.whiteMaterial.setAmbient(1.0, 1.0, 1.0, 1.0);
    this.whiteMaterial.setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.whiteMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
    this.whiteMaterial.setShininess(10.0);
    this.whiteMaterial.loadTexture('images/tangram.png');
    this.whiteMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    display() {

    this.scene.pushMatrix();
    this.scene.diamondMaterial.apply();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(0.7, -3.5, 0);
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.diamond.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.purpleMaterial.apply();
    this.purpleTriangle.texCoords = [0, 0, 0.25, 0.25, 0, 0.5];
    this.purpleTriangle.updateTexCoordsGLBuffers();
    this.scene.translate(1, -3, 0);
    this.purpleTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.pinkMaterial.apply();
    this.pinkTriangle.texCoords = [0, 0.5, 0.5, 1, 0, 1];
    this.pinkTriangle.updateTexCoordsGLBuffers();
    this.scene.scale(1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4), 1/Math.cos(Math.PI/4));
    this.scene.translate(1.4, -1.4, 0);
    this.scene.rotate(-Math.PI / 4, 0, 0, 1);
    this.pinkTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.redMaterial.apply();
    this.redTriangle.texCoords = [0.5, 0.5, 0.75, 0.75, 0.25, 0.75];
    this.redTriangle.updateTexCoordsGLBuffers();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(Math.PI * 1.5, 0, 0, 1);
    this.redTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.orangeMaterial.apply();
    this.orangeTriangle.texCoords = [1, 0, 1, 1, 0.5, 0.5];
    this.orangeTriangle.updateTexCoordsGLBuffers();
    this.scene.translate(1, 2, 0);
    this.scene.scale(2, 2, 2);
    this.orangeTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.blueMaterial.apply();
    this.blueTriangle.texCoords = [0, 0, 1, 0, 0.5, 0.5];
    this.blueTriangle.updateTexCoordsGLBuffers();
    this.scene.translate(1, 2, 0);
    this.scene.rotate(Math.PI, 0, 0, 1);
    this.scene.scale(2, 2, 2);
    this.blueTriangle.display();
    this.scene.popMatrix();


    this.scene.pushMatrix();
    this.yellowMaterial.apply();
    //this.yellowMaterial.texCoords = [0.5, 0.5, 0.75, 0.75, 0.25, 0.75, 0.75, 0.25];
    //this.yellowMaterial.updateTexCoordsGLBuffers();
    this.scene.translate(1, 4, 0);
    this.scene.scale(-1, 1, 1);
    this.scene.rotate(Math.PI * 0.4, 0, 0, 1);
    this.parallelogram.display();
    this.scene.popMatrix();
    }

    enableNormalViz() {
        this.diamond.enableNormalViz();
        this.redTriangle.enableNormalViz();
        this.purpleTriangle.enableNormalViz();
        this.pinkTriangle.enableNormalViz();
        this.orangeTriangle.enableNormalViz();
        this.blueTriangle.enableNormalViz();
        this.parallelogram.enableNormalViz();
    }
    
    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.redTriangle.disableNormalViz();
        this.purpleTriangle.disableNormalViz();
        this.pinkTriangle.disableNormalViz();
        this.orangeTriangle.disableNormalViz();
        this.blueTriangle.disableNormalViz();
        this.parallelogram.disableNormalViz();
    }
}