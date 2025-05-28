import { CGFinterface, dat } from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);

        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        var f0 = this.gui.addFolder('Building');
        f0.add(this.scene, 'buildingWidth', 10, 30).name("Building Width").step(1).onChange(this.scene.updateBuildingWidth.bind(this.scene));
        f0.add(this.scene, 'buildingHeigth', 1, 9).name("Building Height").step(1).onChange(this.scene.updateBuildingHeigth.bind(this.scene));
        f0.add(this.scene, 'windowsLevel', 2, 5).name("No of Windows").step(1).onChange(this.scene.updateWindows.bind(this.scene));
        f0.add(this.scene, 'selectedWindow', this.scene.windowsIDs).name('Window Texture').onChange(this.scene.updateWindowTexture.bind(this.scene));

        var f1 = this.gui.addFolder('Forest');
        f1.add(this.scene, 'forestCols', 5, 20).name("Forest Columns").step(1).onChange(() => {
            clearTimeout(this.updateTimeout);
            this.updateTimeout = setTimeout(() => this.scene.updateForestColumns(), 200);
          });  
        f1.add(this.scene, 'forestRows', 5, 20).name("Forest Rows").step(1).onChange(() => {
            clearTimeout(this.updateTimeout);
            this.updateTimeout = setTimeout(() => this.scene.updateForestColumns(), 200);
          });

        var f2 = this.gui.addFolder('Helicopter');
        f2.add(this.scene, 'flyingHeigth', 10, 20)
            .name("Flying Height")
            .step(0.1)
            .onChange(this.scene.updateFlyingHeight.bind(this.scene));

        f2.add(this.scene, 'speedFactor', 0.1, 3.0).name("SpeedFactor").step(0.1);

        this.initKeys();

        return true;
    }

    initKeys() {
        // create reference from the scene to the GUI
        this.scene.gui = this;

        // disable the processKeyboard function
        this.processKeyboard = function () { };

        // create a named array to store which keys are being pressed
        this.activeKeys = {};

        document.addEventListener("keydown", this.processKeyDown.bind(this));
        document.addEventListener("keyup", this.processKeyUp.bind(this));

    }
    processKeyDown(event) {
        // called when a key is pressed down
        // mark it as active in the array
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        // called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        // returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }

}