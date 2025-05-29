#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;

// Parâmetros das ondas de Gerstner
uniform vec3 Direction1;
uniform vec3 Direction2;
uniform vec3 Direction3;
uniform float WaveLength1;
uniform float WaveLength2;
uniform float WaveLength3;
uniform float WaveHeight1;
uniform float WaveHeight2;
uniform float WaveHeight3;
uniform float Steepness1;
uniform float Steepness2;
uniform float Steepness3;
uniform float TimeShift1;
uniform float TimeShift2;
uniform float TimeShift3;

varying vec2 vTextureCoord;

const float PI = 3.14159265359;

vec3 gerstnerWave(vec3 pos, vec3 dir, float height, float length, float steepness, float timeShift) {
    float k = 2.0 * PI / length;
    float speed = sqrt(9.8 / k);
    float phase = k * dot(pos.xz, dir.xz) - speed * timeFactor * timeShift;
    float Q = steepness / (k * height);

    float disp = height * sin(phase);
    float xDisp = Q * height * dir.x * cos(phase);
    float zDisp = Q * height * dir.z * cos(phase);

    return vec3(xDisp, disp, zDisp);
}

void main() {
    vTextureCoord = aTextureCoord;

    vec3 pos = aVertexPosition;

    vec3 wave1 = gerstnerWave(pos, normalize(Direction1), WaveHeight1, WaveLength1, Steepness1, TimeShift1);
    vec3 wave2 = gerstnerWave(pos, normalize(Direction2), WaveHeight2, WaveLength2, Steepness2, TimeShift2);
    vec3 wave3 = gerstnerWave(pos, normalize(Direction3), WaveHeight3, WaveLength3, Steepness3, TimeShift3);

    vec3 displaced = pos + wave1 + wave2 + wave3;

    gl_Position = uPMatrix * uMVMatrix * vec4(displaced, 1.0);
}