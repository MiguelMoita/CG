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
uniform sampler2D uWaterMap;
uniform float normScale;

varying vec2 vTextureCoord;
varying float vMask;

void main() {
    vTextureCoord = aTextureCoord;
    vMask = texture2D(uMask, aTextureCoord).r;

    vec3 pos = aVertexPosition;

    // Só anima a água (zona preta da máscara)
    if (vMask < 0.5) {
        vec4 filter = texture2D(uWaterMap, aTextureCoord + vec2(timeFactor * 0.05, 0.0));
        // Aumenta o fator para ver melhor a ondulação
        pos += aVertexNormal * normScale * (filter.b - 0.5) * 2.0;
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}