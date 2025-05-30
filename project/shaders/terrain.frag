#ifdef GL_ES
precision mediump float;
#endif

uniform sampler2D uGrass;
uniform sampler2D uWater;
uniform float timeFactor;

varying float vMask;
varying vec2 vTextureCoord;

void main() {
    // Lê as texturas
    vec4 grass = texture2D(uGrass, vTextureCoord * 8.0);
    vec2 waterUV = vTextureCoord + vec2(timeFactor * 0.02, 0.0);
    vec4 water = texture2D(uWater, waterUV);

    // Mistura: branco=relva, preto=água
    gl_FragColor = mix(water, grass, vMask);
}