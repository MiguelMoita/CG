#ifdef GL_ES
precision mediump float;
#endif

varying float vHeight;

void main() {
    float MaxHeight = 3.0;
    
    float t = clamp(vHeight/(MaxHeight*1.0), 0.0, 1.0);
    vec3 c = mix(vec3(1.0,0.3,0.0), vec3(1.0,1.0,0.0), t);
    float a = 1.0 - smoothstep(0.0, MaxHeight, vHeight);
    gl_FragColor = vec4(c, a);
}