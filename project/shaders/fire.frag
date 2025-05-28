#ifdef GL_ES
precision mediump float;
#endif

varying float vHeight;

void main() {
    vec3 c = mix(vec3(1.0,0.2,0.0), vec3(1.0,1.0,0.0), clamp(vHeight/1.2, 0.0, 1.0));
    
    float a = 1.0 - smoothstep(0.0, 1.2, vHeight);
    gl_FragColor = vec4(c, a);
}