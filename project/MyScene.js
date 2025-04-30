import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyBuilding } from "./MyBuilding.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyPlane } from "./MyPlane.js";
import { MyGround } from "./MyGround.js";
import { MyTree } from "./MyTree.js";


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
    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.setUpdatePeriod(50);

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);

    this.buildingWidth = 15;
    this.buildingHeigth = 6;

    // Create earth texture and panorama

    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
    this.earthTexture = new CGFtexture(this, "textures/background.jpg");
    this.groundTexture = new CGFtexture(this, "textures/ground.jpg");
    this.ground = new MyGround(this, this.groundTexture);
    this.panorama = new MyPanorama(this, this.earthTexture);
    this.building = new MyBuilding(this, this.buildingWidth, this.buildingHeigth, 2, this.windowTexture, [0.5, 0.5, 0.5, 1]);

    this.trees = [];

      for (let i = 0; i < 100; i++) { // 50 árvores
          let tree = new MyTree(this);

          let x = (Math.random() - 0.5) * 60; // posição X aleatória entre -450 e 450
          let z = (Math.random() - 0.5) * 60; // posição Y aleatória entre -450 e 450
          let scale = 1 + Math.random() * 1.5; // escala entre 0.5 e 2.0
          let angle = (Math.random() - 0.5) * 0.3; // inclinação entre -0.15 e 0.15 rad (pequena inclinação)
          let sides = 6 + Math.floor(Math.random() * 6); // número de lados entre 6 e 11

          this.trees.push({
              obj: tree,
              x: x,
              z: z,
              scale: scale,
              angle: angle,
              sides: sides
          });
      }


  }
  
  initLights() {
    this.lights[0].setPosition(50, 50, 50, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();

    this.lights[1].setPosition(-30, 20, 60, 1);
    this.lights[1].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[1].enable();
    this.lights[1].update();

    this.lights[2].setPosition(10, -20, 20, 1);
    this.lights[2].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[2].enable();
    this.lights[2].update();

    // In MyScene.js initLights() method
    this.lights[3].setPosition(0, 50, 0, 1);
    this.lights[3].setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.lights[3].setSpecular(0.0, 0.0, 0.0, 1.0);
    this.lights[3].setConstantAttenuation(0.2);  // Make light reach far
    this.lights[3].setLinearAttenuation(0.001);  // Slow falloff
    this.lights[3].enable();
    this.lights[3].update();
  }
  
  initCameras() {
    this.camera = new CGFcamera(0.4, 0.1, 1000, vec3.fromValues(100, 100, 100), vec3.fromValues(0, 0, 0));
  }
  
  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      keysPressed = true;
    }
    if (keysPressed)
      console.log(text);
  }

  update(t) {
    this.checkKeys();
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  updateBuilding() {
    this.building.updateWidth(this.buildingWidth);
    this.building.updateHeight(this.buildingHeight);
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

    this.setDefaultAppearance();

    this.ground.display();

    this.panorama.display();

    this.building.display();

    // Draw trees
    for (let tree of this.trees) {
        this.pushMatrix();
        this.translate(tree.x, 0, tree.z);
        this.scale(tree.scale, tree.scale, tree.scale);
        this.rotate(tree.angle, 1, 0, 0); 
        tree.obj.display();
        this.popMatrix();
    }
  }
}
