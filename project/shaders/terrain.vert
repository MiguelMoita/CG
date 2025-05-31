#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;
uniform sampler2D uMask;
uniform float normScale;

varying vec2 vTextureCoord;
varying float vMask;

void main() {
    vTextureCoord = aTextureCoord;
    vMask = texture2D(uMask, aTextureCoord).r;

    vec3 pos = aVertexPosition;

    if (vMask < 0.5) {
        float wave1 = 0.3 * sin(timeFactor * 0.7 + aTextureCoord.x * 12.0 + aTextureCoord.y * 7.0);
        float wave2 = 0.15 * sin(timeFactor * 1.1 + aTextureCoord.x * 25.0 - aTextureCoord.y * 13.0);
        float wave3 = 0.08 * sin(timeFactor * 0.4 - aTextureCoord.x * 40.0 + aTextureCoord.y * 20.0);
        pos.y += normScale * (wave1 + wave2 + wave3);
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}