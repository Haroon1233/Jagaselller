var player;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0', width: '0',
        videoId: 'xvtmMA1zb-k',
        playerVars: { 'autoplay': 0, 'controls': 0, 'start': 20 },
        events: { 'onReady': onPlayerReady }
    });
}
function onPlayerReady(event) {
    document.getElementById('start-btn').addEventListener('click', function() {
        player.playVideo();
        document.getElementById('overlay').style.display = 'none';
        document.getElementById('main-content').style.display = 'flex';
        AOS.init({ duration: 1000 });
        initThree();
    });
}

function initThree() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg'), antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 30;
    const geometry = new THREE.BufferGeometry();
    const verts = [];
    for(let i=0; i<2000; i++) { verts.push(THREE.MathUtils.randFloatSpread(100), THREE.MathUtils.randFloatSpread(100), THREE.MathUtils.randFloatSpread(100)); }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const material = new THREE.PointsMaterial({ color: 0xff4b2b, size: 0.1 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    function animate() { requestAnimationFrame(animate); points.rotation.y += 0.001; renderer.render(scene, camera); }
    animate();
}
