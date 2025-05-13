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

    this.buildingWidth = 20;
    this.buildingHeigth = 6;
    this.windowsLevel = 2;
    this.selectedWindow = 0;

    // Create earth texture and panorama

    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
    this.windowTexture2 = new CGFtexture(this, "textures/window2.png");
    this.windowTexture3 = new CGFtexture(this, "textures/window3.png");
    this.windowTextures = [this.windowTexture, this.windowTexture2, this.windowTexture3];
    this.windowsIDs = { 'Metal Window': 0, 'Blue Window': 1, 'Wooden Window': 2 };  
    this.earthTexture = new CGFtexture(this, "textures/background.jpg");
    this.groundTexture = new CGFtexture(this, "textures/ground.jpg");
    this.ground = new MyGround(this, this.groundTexture);
    this.panorama = new MyPanorama(this, this.earthTexture);
    this.building = new MyBuilding(this, this.buildingWidth, this.buildingHeigth, this.windowsLevel, this.windowTexture, [0.5, 0.5, 0.5, 1]);

    // In MyScene.js, replace your current tree generation code with this:
    this.trees = [];

    // Define grid parameters
    const gridSize = 7;           // 6x6 grid
    const gridSideLength = 60;    // 80 units per side
    const cellSize = gridSideLength / gridSize;  // Size of each cell
    const gridOffset = gridSideLength / 2;       // To center the grid around origin

    // Create trees in a grid pattern
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        // Create a new tree
        let tree = new MyTree(this);
        
        // Calculate base position of this grid cell
        const baseX = (col * cellSize) - gridOffset + (cellSize/2);
        const baseZ = (row * cellSize) - gridOffset + (cellSize/2);
        
        // Add random offset within the cell (±30% of cell size)
        const offsetRange = cellSize * 0.3;
        const x = baseX + (Math.random() * offsetRange * 2 - offsetRange);
        const z = baseZ + (Math.random() * offsetRange * 2 - offsetRange);
        
        // Random properties for each tree
        const scale = 2 + Math.random() * 1.5;  // Scale between 1 and 2.5
        const angle = (Math.random() - 0.5) * 0.3;  // Slight random tilt
        const sides = 6 + Math.floor(Math.random() * 6);  // Between 6 and 11 sides
        
        // Add tree to the array with its parameters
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
    this.camera = new CGFcamera(0.4, 0.1, 10000, vec3.fromValues(100, 100, 100), vec3.fromValues(0, 10, 0));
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

  updateBuildingHeigth() {
    this.building.updateHeight(this.buildingHeigth + 1);
  }

  updateBuildingWidth() {
    this.building.updateWidth(this.buildingWidth);
  }

  updateWindows() {
    this.building.updateWindows(this.windowsLevel);
  }

  updateWindowTexture() {
    const selectedWindowIndex = this.selectedWindow;
    const newTexture = this.windowTextures[selectedWindowIndex]
    this.building.updateWindowTexture(newTexture);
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
    
    this.panorama.display();

    this.pushMatrix();
    this.translate(0, 10, 0);

    this.ground.display();


    this.pushMatrix();
    this.translate(0, 0, -10);

    this.building.display();

    this.popMatrix();


    this.pushMatrix();
    this.translate(0, 0, 30);

    // Draw trees
    for (let tree of this.trees) {
        this.pushMatrix();
        this.translate(tree.x, 0, tree.z);
        this.scale(tree.scale/ 1.2, tree.scale, tree.scale/1.2);
        this.rotate(tree.angle, 1, 0, 0); 
        tree.obj.display();
        this.popMatrix();
    }

    this.popMatrix();

    this.popMatrix();
  }
}
