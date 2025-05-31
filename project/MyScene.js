import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyBuilding } from "./MyBuilding.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyPlane } from "./MyPlane.js";
import { MyGround } from "./MyGround.js";
import { MyHeli } from './MyHeli.js';
import { MyForest } from "./MyForest.js";
import { MyTerrain } from './MyTerrain.js';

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

    this.initLights();

    //Background color
    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.gl.enable(this.gl.BLEND);
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);

    this.enableTextures(true);

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);

    this.buildingWidth = 20;
    this.buildingHeigth = 6;
    this.windowsLevel = 2;
    this.selectedWindow = 0;
    this.buildingColor = [0,0,0];

    this.forestCols = 4;
    this.forestRows = 5;
    this.forestSize = 50;

    this.flyingHeigth = 25;
    this.speedFactor = 1.0;

    this.heliGoingCruise = false;
    this.heliReturning = false;
    this.heliBasePos = { x: 0, y: this.buildingHeigth + 1.2, z: -10 };

    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
    this.windowTexture2 = new CGFtexture(this, "textures/window2.png");
    this.windowTexture3 = new CGFtexture(this, "textures/window3.png");
    this.windowTextures = [this.windowTexture, this.windowTexture2, this.windowTexture3];
    this.windowsIDs = { 'Metal Window': 0, 'Blue Window': 1, 'Wooden Window': 2 };  
    this.earthTexture = new CGFtexture(this, "textures/background.jpg");
    this.grassTexture = new CGFtexture(this, "textures/grassTex.jpg");
    this.ground = new MyGround(this, this.groundTexture);
    this.panorama = new MyPanorama(this, this.earthTexture);
    this.building = new MyBuilding(this, this.buildingWidth, this.buildingHeigth, this.windowsLevel, this.windowTexture, [0.5, 0.5, 0.5, 1]);
    this.forest = new MyForest(this, this.forestCols, this.forestRows, this.forestSize); 
    this.heli = new MyHeli(this, undefined, this.buildingHeigth + 1.2, undefined);
    this.terrain = new MyTerrain(this, 400, 200);
    this.setUpdatePeriod(50);
    this.initCameras();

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
    const rotationSpeed = 0.1 *this.speedFactor;
    const heightSpeed = 0.5 * this.speedFactor; 
    const maxTilt = Math.PI / 16; // maximum tilt angle
    const tiltSpeed = 0.03; 

    const maxSpeed = 1 *this.speedFactor;      // Maximum speed
    const accel = 0.1;       // Acceleration per frame
    const decel = 0.05;      // Deceleration per frame

    const lakeX = 40;    // Center X (adjust to your lake's position)
    const lakeZ = -28;   // Center Z
    const lakeRadius = 10; // Should match your MyLake radius

    if (!this.heliGoingCruise && this.heli.flying && !this.heliReturning && !this.heliWatering && !this.heliOnTheWater) {
      if (this.gui.isKeyPressed("KeyW")) {
          this.heli.velocity = Math.max(this.heli.velocity - accel, -maxSpeed);
          this.heli.tilt = Math.max(this.heli.tilt - tiltSpeed, -maxTilt);
      }
      else if (this.gui.isKeyPressed("KeyS")) {
          this.heli.velocity = Math.min(this.heli.velocity + accel, maxSpeed);
          this.heli.tilt = Math.min(this.heli.tilt + tiltSpeed, maxTilt);
      }
      else {
          if (this.heli.velocity > 0) {
              this.heli.velocity = Math.max(this.heli.velocity - decel, 0);
          } else if (this.heli.velocity < 0) {
              this.heli.velocity = Math.min(this.heli.velocity + decel, 0);
          }
          if (this.heli.tilt > 0) {
              this.heli.tilt = Math.max(this.heli.tilt - tiltSpeed, 0);
          } else if (this.heli.tilt < 0) {
              this.heli.tilt = Math.min(this.heli.tilt + tiltSpeed, 0);
          }
      }

      if (this.gui.isKeyPressed("KeyA")) {
        this.heli.rotY += rotationSpeed;
      }

      if (this.gui.isKeyPressed("KeyD")) {
        this.heli.rotY -= rotationSpeed;
      }

      if (this.gui.isKeyPressed("KeyI")) {
        this.heli.pos.y += heightSpeed;
      }

      if (this.gui.isKeyPressed("KeyJ")) {
        this.heli.pos.y -= heightSpeed;
      }
    
    }
    
    if (this.gui.isKeyPressed("KeyL")) {
      if (this.heli.pos.x >= lakeX - lakeRadius &&
          this.heli.pos.x <= lakeX + lakeRadius &&
          this.heli.pos.z >= lakeZ - lakeRadius &&
          this.heli.pos.z <= lakeZ + lakeRadius &&
          this.heli.velocity == 0) {
            this.heliWatering = true;
      }
      else {
        if (!this.heliGoingCruise)
        this.heliReturning = true;
      }
    }

    if (this.gui.isKeyPressed("KeyP")) {
      if (!this.heliReturning && !this.heliWatering) {
        this.heliGoingCruise = true;
        this.heli.flying = true;
        this.heliOnTheWater = false;
      }
    }

    if (this.gui.isKeyPressed("KeyR")) {
      this.resetHeliPosition();
    }

    if (this.gui.isKeyPressed("KeyO")) {
      if (this.heli.hasWater > 0 && !this.heliWatering && !this.heliReturning && !this.heliGoingCruise && !this.heliOnTheWater) {
        this.heli.throwWater();
      }
    }
}

  
  update(t) {
    this.checkKeys();
    this.heli.update(t);
    this.forest.fireModel.update(t);
    this.terrain.update(t);
    
    const heliPos = this.heli.getPosition();
    const newTarget = vec3.create();
    newTarget[0] = heliPos[0];
    newTarget[1] = heliPos[1] + 10;
    newTarget[2] = heliPos[2];
    this.camera.setTarget(newTarget);
    const rotY = this.heli.rotY;
    this.heli.pos.x -= this.heli.velocity * Math.cos(rotY);
    this.heli.pos.z += this.heli.velocity * Math.sin(rotY);


    if (this.heliGoingCruise) {
        if (this.heli.pos.x <= 10) {
          this.building.setShowUP(true);
        }
        const speed = 0.3; // Adjust for how fast you want the heli to rise
        if (Math.abs(this.heli.pos.y - this.flyingHeigth) < speed) {
            this.heli.pos.y = this.flyingHeigth;
            this.heliGoingCruise = false;
            this.building.setShowUP(false);
        } else if (this.heli.pos.y < this.flyingHeigth) {
            this.heli.pos.y += speed;
        } else if (this.heli.pos.y > this.flyingHeigth) {
            this.heli.pos.y -= speed;
        }
    }

    if (this.heliReturning) {
          const base = this.heliBasePos;
          const pos = this.heli.pos;
          const speed = 0.7;
          const epsilon = 0.7;

          // 1. Instantly face the base
          const dx = base.x - pos.x;
          const dz = base.z - pos.z;
          const targetRotY = Math.atan2(dx, dz) - Math.PI / 2;
          let atXZ = false;
          let atRot = false;

          // 2. Move horizontally to base XZ
          const distXZ = Math.hypot(dx, dz);
          if (distXZ > epsilon) {
              this.heli.rotY = targetRotY; // Instantly face base
              this.heli.pos.x += speed * Math.cos(this.heli.rotY);
              this.heli.pos.z -= speed * Math.sin(this.heli.rotY);
              this.heli.tilt = -Math.PI / 16;
          } else {
              // Snap to base XZ
              this.heli.pos.x = base.x;
              this.heli.pos.z = base.z;
              atXZ = true;
          }

          // 3. Once at XZ, rotate smoothly to rotY = 0
          if (atXZ) {
              this.heli.rotY = 0;
              this.heli.tilt = 0;
              atRot = true;
          }
          this.building.setShowDown(true);
          // 4. Once facing forward, descend to base Y
          if (atXZ && atRot) {
              if (Math.abs(pos.y - base.y) > 0.3) {
                  this.heli.pos.y += (pos.y < base.y ? 0.3 : -0.3);
              } else {
                  this.heli.pos.y = base.y;
                  this.heliReturning = false;
                  this.heli.flying = false;
                  this.heli.velocity = 0;
                  this.building.setShowDown(false);
              }
          }
      }
      if (this.heliWatering) {
        if (this.heli.pos.y > 1.5) {
          this.heli.pos.y -= 0.3;
        }
        else {
          this.heli.hasWater = 100;
          this.heliWatering = false;
          this.heliOnTheWater = true;
          this.heli.velocity = 0;
          this.heli.pos.y = 1.2; 
        }
      }
    // Update panorama position to follow camera
    if (this.panorama) {
      this.panorama.updatePosition(
        this.camera.position[0], 
        this.camera.position[1], 
        this.camera.position[2]
      );
    }
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  updateBuildingHeigth() {
    this.building.updateHeight(this.buildingHeigth + 1);
    this.heliBasePos.y = this.buildingHeigth + 2.2;
    if (!this.heli.flying) {
      this.heli.pos.y = this.heliBasePos.y;
    }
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

  updateBuildingColor() {
    const [r, g, b] = this.buildingColor.map(v => v / 255);
    this.building.setColor(r, g, b); // Implement setColor in MyBuilding
  }

  updateForestColumns() {
    this.forest.updateColumns(this.forestCols);
  }

  updateForestRows() {
    this.forest.updateRows(this.forestRows);
  }

  updateForestSize() {
    this.forest.updateSize(this.forestSize);
  }

  updateFlyingHeight() {
    if (this.heli) {
      this.heli.pos.y = this.flyingHeigth;
    }
  }

  resetHeliPosition() {
    // Set these to your desired base values
    this.heli.pos.x = 0;
    this.heli.pos.y = this.buildingHeigth + 1.2;
    this.heli.pos.z = -10;
    this.heli.rotY = 0;
    this.heli.velocity = 0;
    this.heli.tilt = 0;
    this.heli.flying = false;
    this.heliGoingCruise = false;
    this.heliReturning = false;
    this.heli.hasWater = 0;
    this.heliWatering = false;
}
  
  display() {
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

    this.terrain.display();


    this.pushMatrix();
    this.translate(0, 0, -10);
    this.building.display();
    this.popMatrix();


    this.pushMatrix();
    this.translate(0, 0, 30);
    this.forest.display(); 
    this.popMatrix();

    this.pushMatrix();
    this.heli.display();
    this.heli.displayWaterDrops();
    this.popMatrix();

    this.popMatrix();
  }
}
