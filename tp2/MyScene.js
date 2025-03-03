import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js"; 
import { MyParalelogram } from "./MyParallelogram.js";
import { MyTangram } from "./MyTangram.js";
import { CGFappearance } from "../lib/CGF.js";


/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);
    
    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.diamond = new MyDiamond(this);
    this.redTriangle = new MyTriangle(this);
    this.pinkTriangle = new MyTriangle(this);
    this.purpleTriangle = new MyTriangle(this);
    this.orangeTriangle = new MyTriangle(this);
    this.blueTriangle = new MyTriangle(this);
    this.paralelogram = new MyParalelogram(this);


    this.greenMaterial = new CGFappearance(this);
    this.greenMaterial.setAmbient(0.5, 1.0, 0.5, 1.0);
    this.greenMaterial.setDiffuse(0.5, 1.0, 0.5, 1.0);
    this.greenMaterial.setSpecular(0.5, 1.0, 0.5, 1.0);
    this.greenMaterial.setShininess(10.0);

    this.redMaterial = new CGFappearance(this);
    this.redMaterial.setAmbient(1.0, 0.0, 0.0, 1.0);
    this.redMaterial.setDiffuse(1.0, 0.0, 0.0, 1.0);
    this.redMaterial.setSpecular(1.0, 0.0, 0.0, 1.0);
    this.redMaterial.setShininess(10.0);

    this.pinkMaterial = new CGFappearance(this);
    this.pinkMaterial.setAmbient(1.0, 0.4, 0.7, 1.0);
    this.pinkMaterial.setDiffuse(1.0, 0.4, 0.7, 1.0);
    this.pinkMaterial.setSpecular(1.0, 0.4, 0.7, 1.0);
    this.pinkMaterial.setShininess(10.0);
    
    this.purpleMaterial = new CGFappearance(this);
    this.purpleMaterial.setAmbient(0.5, 0.0, 0.5, 1.0);  
    this.purpleMaterial.setDiffuse(0.5, 0.0, 0.5, 1.0);
    this.purpleMaterial.setSpecular(0.8, 0.0, 0.8, 1.0); 
    this.purpleMaterial.setShininess(10.0);

    this.orangeMaterial = new CGFappearance(this);
    this.orangeMaterial.setAmbient(1.0, 0.5, 0.0, 1.0);
    this.orangeMaterial.setDiffuse(1.0, 0.5, 0.0, 1.0);
    this.orangeMaterial.setSpecular(1.0, 0.5, 0.0, 1.0);
    this.orangeMaterial.setShininess(10.0);

    this.blueMaterial = new CGFappearance(this);
    this.blueMaterial.setAmbient(0.0, 0.0, 1.0, 1.0);
    this.blueMaterial.setDiffuse(0.0, 0.0, 1.0, 1.0);
    this.blueMaterial.setSpecular(0.0, 0.0, 1.0, 1.0);
    this.blueMaterial.setShininess(10.0);

    this.yellowMaterial = new CGFappearance(this);
    this.yellowMaterial.setAmbient(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setSpecular(1.0, 1.0, 0.0, 1.0);
    this.yellowMaterial.setShininess(10.0);
  
    

    //Objects connected to MyInterface
    this.displayAxis = true;
    this.displayDiamond = true;
    this.displayPinkTriangle = true;
    this.displayPurpleTriangle = true;
    this.displayOrangeTriangle = true;
    this.displayBlueTriangle = true;
    this.displayParalelogram = true;
    this.displayRedTriangle = true;
    this.scaleFactor = 1;
  }
  initLights() {
    this.lights[0].setPosition(15, 2, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      0.4,
      0.1,
      500,
      vec3.fromValues(15, 15, 15),
      vec3.fromValues(0, 0, 0)
    );
  }
  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
    this.setShininess(10.0);
  }
  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();


    // Draw axis
    if (this.displayAxis) this.axis.display();
    if (this.displayDiamond) {
      this.greenMaterial.apply();
      this.pushMatrix();
      this.translate(1,-5,0);
      this.rotate(Math.PI / 4,0,0,1);
      this.scale(1/Math.cos(Math.PI/4),1/Math.cos(Math.PI/4),1/Math.cos(Math.PI/4));
      this.diamond.display();
      this.popMatrix();
    }
    if (this.displayPurpleTriangle) {
      this.purpleMaterial.apply();
      this.pushMatrix();
      this.translate(1,-3,0);
      this.purpleTriangle.display();
      this.popMatrix();
    }

    if (this.displayPinkTriangle) {
      this.pinkMaterial.apply();
      this.pushMatrix();
      this.translate(2, -2, 0);
      this.rotate(-Math.PI/4, 0, 0, 1);
      this.scale(1 / Math.cos(Math.PI / 4), 1 / Math.cos(Math.PI / 4), 1 / Math.cos(Math.PI / 4));
      this.pinkTriangle.display();
      this.popMatrix();
    }

    if (this.displayRedTriangle) {
      this.redMaterial.apply();
      this.pushMatrix();
      this.translate(1, -1, 0);
      this.rotate(Math.PI*1.5, 0, 0, 1);
      this.redTriangle.display();
      this.popMatrix();
    }

    if (this.displayOrangeTriangle) {
      this.orangeMaterial.apply();
      this.pushMatrix();
      this.translate(1, 2, 0);
      this.scale(2,2,2);
      this.orangeTriangle.display();
      this.popMatrix();
    }

    if (this.displayBlueTriangle) {
      this.blueMaterial.apply();
      this.pushMatrix();
      this.translate(1, 2, 0);
      this.rotate(Math.PI, 0, 0, 1);
      this.scale(2, 2, 2);
      this.blueTriangle.display();
      this.popMatrix();
    }

    if (this.displayParalelogram) {
      this.yellowMaterial.apply();
      this.pushMatrix();
      this.translate(1, 4, 0);
      this.rotate(Math.PI*0.4,0,0,1);
      this.paralelogram.display();
      this.popMatrix();
    }

    this.setDefaultAppearance();

    var sca = [
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      1.0,
    ];

    this.multMatrix(sca);



    // ---- BEGIN Primitive drawing section
    // ---- END Primitive drawing section
  }
}
