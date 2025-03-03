import {CGFinterface, dat} from '../lib/CGF.js';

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

        //Checkbox element in GUI
        this.gui.add(this.scene, 'displayAxis').name('Display Axis');

        this.gui.add(this.scene, 'displayPinkTriangle').name('Display Pink');

        this.gui.add(this.scene, 'displayRedTriangle').name('Display Red');

        this.gui.add(this.scene, 'displayPurpleTriangle').name('Display Purple');

        this.gui.add(this.scene, 'displayOrangeTriangle').name('Display Orange');

        this.gui.add(this.scene, 'displayBlueTriangle').name('Display Blue');

        this.gui.add(this.scene, 'displayDiamond').name('Display Diamond');

         this.gui.add(this.scene, 'displayTangram').name('Display Tangram');


        
        //Slider element in GUI
        this.gui.add(this.scene, 'scaleFactor', 0.1, 5).name('Scale Factor');

        return true;
    }
}