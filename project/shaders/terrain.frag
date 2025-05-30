#ifdef GL_ES
precision mediump float;
#endif

uniform sampler2D uGrass;
uniform sampler2D uWater;
uniform sampler2D uMask;
varying float vMask;
varying vec2 vTextureCoord;
uniform float timeFactor;

void main() {
    float mask = vMask;
    vec4 grass = texture2D(uGrass, vTextureCoord * 8.0);
    vec4 water = texture2D(uWater, vTextureCoord * 8.0 + vec2(timeFactor*0.02,0.0));
    gl_FragColor = mix(water, grass, mask);
}