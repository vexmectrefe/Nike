gsap.registerPlugin(ScrollTrigger);


/* =========================
   SPLIT TEXT
========================= */
function splitText(selector){
  document.querySelectorAll(selector).forEach(title => {
    const text = title.textContent.trim();
    title.innerHTML = "";

    text.split("").forEach(letter => {
      const span = document.createElement("span");
      span.classList.add("char");
      span.innerHTML = letter === " " ? "&nbsp;" : letter;
      title.appendChild(span);
    });
  });
}

splitText(".split-title");


/* =========================
   SESSÃO 1
========================= */
const heroOneChars = document.querySelectorAll(".title-one .char");

gsap.set(heroOneChars, {
  opacity: 0,
  yPercent: 120,
  scaleY: 2.3,
  scaleX: .7
});

gsap.set(".image-wrap", {
  opacity: 0,
  y: 90
});

const tlHero = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero-one",
    start: "top top",
    end: "+=1200",
    scrub: 0.5,
    pin: true,
    anticipatePin: 1
  }
});

tlHero.to(heroOneChars, {
  opacity: 1,
  yPercent: 0,
  scaleY: 1,
  scaleX: 1,
  stagger: .03,
  ease: "back.inOut(2)",
  duration: 1.3
});

tlHero.to(".image-wrap", {
  opacity: 1,
  y: 0,
  duration: .9,
  ease: "power3.out"
}, "-=.25");

tlHero.to(".image-wrap img", {
  scale: 1,
  duration: 1.3,
  ease: "power2.out"
}, "-=.8");

tlHero.to(".hero-text", {
  y: -90,
  duration: 1
}, "-=.3");


/* =========================
   SESSÃO 2 - CARDS
========================= */
/* =========================
   SESSÃO 2 - TN CLEAN BUILD
========================= */

const cleanBuildData = [
  {
    step: "01 / 04",
    title: "Base Structure",
    desc: "A sola entra primeiro. É onde o impacto encontra estabilidade.",
    word: "BUILD"
  },
  {
    step: "02 / 04",
    title: "Air System",
    desc: "O amortecimento aparece como energia comprimida embaixo do movimento.",
    word: "AIR"
  },
  {
    step: "03 / 04",
    title: "Fluid Lines",
    desc: "As linhas laterais formam o DNA visual do TN: velocidade, tensão e identidade.",
    word: "FLOW"
  },
  {
    step: "04 / 04",
    title: "Final Form",
    desc: "O ícone completo aparece com presença, rua e impacto.",
    word: "ICON"
  }
];

const cleanStep = document.querySelector(".tn-clean-step");
const cleanTitle = document.querySelector(".tn-clean-title");
const cleanDesc = document.querySelector(".tn-clean-desc");
const cleanBg = document.querySelector(".tn-clean-bg");
const cleanImages = document.querySelectorAll(".tn-clean-img");

let currentCleanIndex = 0;

function updateCleanBuild(index){
  const item = cleanBuildData[index];

  cleanImages.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });

  gsap.to(".tn-clean-header", {
    opacity:0,
    y:18,
    duration:.16,
    onComplete:() => {
      cleanStep.textContent = item.step;
      cleanTitle.textContent = item.title;
      cleanDesc.textContent = item.desc;
      cleanBg.textContent = item.word;

      gsap.fromTo(".tn-clean-header",
        { opacity:0, y:-14 },
        { opacity:1, y:0, duration:.32, ease:"power2.out" }
      );

      gsap.fromTo(".tn-clean-bg",
        { opacity:.02, scale:1.12 },
        { opacity:.045, scale:1, duration:.45, ease:"power2.out" }
      );
    }
  });
}

ScrollTrigger.create({
  trigger:".tn-clean-build",
  start:"top top",
  end:"+=2600",
  scrub:.7,
  pin:".tn-clean-sticky",
  anticipatePin:1,
  onUpdate:self => {
    const index = Math.min(3, Math.floor(self.progress * 4));

    if(index !== currentCleanIndex){
      currentCleanIndex = index;
      updateCleanBuild(index);
    }
  }
});
/* =========================
   SESSÃO 3 - SWOOSH 3D
========================= */
function initSwoosh3D(){
  const canvas = document.getElementById("swoosh3d");
  if(!canvas) return;

  const section = document.querySelector(".swoosh-3d-section");

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  scene.add(new THREE.AmbientLight(0xffffff, 3));

  const light1 = new THREE.DirectionalLight(0xffffff, 4);
  light1.position.set(6, 5, 7);
  scene.add(light1);

  const light2 = new THREE.DirectionalLight(0xffffff, 2);
  light2.position.set(-5, -3, 4);
  scene.add(light2);

  let swooshModel = null;
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;
  let mouseActive = false;

  window.addEventListener("mousemove", function(e){
    const rect = canvas.getBoundingClientRect();

    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    targetX = mouseX;
    targetY = mouseY;
  });

  const loader = new THREE.GLTFLoader();

  loader.load(
    "./assets/models/nike-swoosh.glb",

    function(gltf){
      const swoosh = gltf.scene;
      swooshModel = swoosh;

      scene.add(swoosh);

      const box = new THREE.Box3().setFromObject(swoosh);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      swoosh.position.x -= center.x;
      swoosh.position.y -= center.y;
      swoosh.position.z -= center.z;

      const maxAxis = Math.max(size.x, size.y, size.z);
      swoosh.scale.setScalar(4.4 / maxAxis);

      swoosh.traverse(function(child){
        if(child.isMesh){
          child.frustumCulled = false;

          if(child.material){
            child.material.color = new THREE.Color(0xffffff);
            child.material.metalness = 0.12;
            child.material.roughness = 0.42;
            child.material.wireframe = true;
            child.material.needsUpdate = true;
          }
        }
      });

      /* COMEÇA GIGANTE, CORTADO E TORTO */
      swoosh.position.set(8, -4, 0);
      swoosh.rotation.set(1.35, -2.4, 1.15);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1700",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          onLeave: () => mouseActive = true,
          onEnterBack: () => mouseActive = false
        }
      });

      /* ETAPA 1 — ENTRA FAZENDO CURVA */
     tl.to(swoosh.position, {
 x: -2.5,
  y: -0.15,
  z: 0,
      }, 0);

      tl.to(swoosh.rotation, {
        x: 0.8,
        y: -1.2,
        z: 0.55,
        duration: 0.45,
        ease: "power2.out"
      }, 0);

      tl.to(swoosh.scale, {
        x: 3.2 / maxAxis,
        y: 3.2 / maxAxis,
        z: 3.2 / maxAxis,
        duration: 0.45,
        ease: "power2.out"
      }, 0);

      /* ETAPA 2 — CENTRALIZA */
    tl.to(swoosh.position, {
  x: -3.6,
  y: -0.15,
  z: 0,
  duration: 0.55,
  ease: "power3.out"
});

      tl.to(swoosh.rotation, {
        x: 0,
        y: 0,
        z: -0.12,
        duration: 0.55,
        ease: "power2.out"
      }, "-=0.55");

      tl.to(swoosh.scale, {
        x: 2.7 / maxAxis,
        y: 2.7 / maxAxis,
        z: 2.7 / maxAxis,
        duration: 0.55,
        ease: "power2.out"
      }, "-=0.55");

      /* WIRE → SÓLIDO */
      tl.to({}, {
        duration: 0.15,
        onComplete: () => {
          swoosh.traverse(function(child){
            if(child.isMesh && child.material){
              child.material.wireframe = false;
              child.material.needsUpdate = true;
            }
          });
        },
        onReverseComplete: () => {
          swoosh.traverse(function(child){
            if(child.isMesh && child.material){
              child.material.wireframe = true;
              child.material.needsUpdate = true;
            }
          });
        }
      });

      /* TEXTO GIGANTE REAGINDO */
      tl.to(".swoosh-bg-word", {
        y: -180,
        scale: 1.18,
        opacity: 0.035,
        duration: 1
      }, 0);

      tl.to(".swoosh-info", {
        y: -70,
        opacity: 1,
        duration: 1
      }, 0);
    },

    undefined,

    function(error){
      console.error("Erro ao carregar nike-swoosh.glb:", error);
    }
  );

  function animate(){
    requestAnimationFrame(animate);

    if(swooshModel && mouseActive){
      const baseX = -3.6;
      const baseY = -0.15;

      const targetPosX = baseX + targetX * 0.3;
      const targetPosY = baseY - targetY * 0.18;

      const targetRotX = -targetY * 0.18;
      const targetRotY = targetX * 0.35;
      const targetRotZ = -0.12 + targetX * 0.06;

      swooshModel.position.x += (targetPosX - swooshModel.position.x) * 0.045;
      swooshModel.position.y += (targetPosY - swooshModel.position.y) * 0.045;

      swooshModel.rotation.x += (targetRotX - swooshModel.rotation.x) * 0.045;
      swooshModel.rotation.y += (targetRotY - swooshModel.rotation.y) * 0.045;
      swooshModel.rotation.z += (targetRotZ - swooshModel.rotation.z) * 0.045;
    }

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", function(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

initSwoosh3D();
/* =========================
   SESSÃO 4 - STATUE NIKE
========================= */

function initStatueFinale(){
  const canvas = document.getElementById("statue3d");
  if(!canvas) return;

  const section = document.querySelector(".statue-finale-section");
  const stage = document.querySelector(".statue-stage");

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha:true,
    antialias:true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  scene.add(new THREE.AmbientLight(0xffffff, 2.8));

  const keyLight = new THREE.DirectionalLight(0xffffff, 4.5);
  keyLight.position.set(4, 6, 7);
  scene.add(keyLight);

  const sideLight = new THREE.DirectionalLight(0xffffff, 2);
  sideLight.position.set(-5, 2, 5);
  scene.add(sideLight);

  const loader = new THREE.GLTFLoader();

  loader.load(
    "./assets/models/statue-nike.glb",

    function(gltf){
      const statue = gltf.scene;
      scene.add(statue);

      const box = new THREE.Box3().setFromObject(statue);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      statue.position.x -= center.x;
      statue.position.y -= center.y;
      statue.position.z -= center.z;

      const maxAxis = Math.max(size.x, size.y, size.z);
      statue.scale.setScalar(4.3 / maxAxis);

      statue.position.set(0, 0, 0);
      statue.rotation.set(-0.1, -0.5, 0);

      statue.traverse(function(child){
        if(child.isMesh){
          child.frustumCulled = false;

          if(child.material){
            child.material.color = new THREE.Color(0xf2f2f2);
            child.material.metalness = 0.08;
            child.material.roughness = 0.5;
            child.material.needsUpdate = true;
          }
        }
      });

      const tl = gsap.timeline({
        scrollTrigger:{
          trigger: section,
          start: "top top",
          end: "+=1600",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1
        }
      });

      /*
        SCROLL INVERTIDO:
        você rola pra baixo,
        mas a composição inteira vem DE CIMA.
        Palavra + 3D descem juntos.
      */
      tl.fromTo(stage,
        {
          y: "-120vh"
        },
        {
          y: "0vh",
          duration: 1,
          ease: "power3.out"
        },
        0
      );

      tl.fromTo(statue.rotation,
        {
          x: -0.35,
          y: -1.2,
          z: 0.2
        },
        {
          x: 0,
          y: 0.25,
          z: 0,
          duration: 1,
          ease: "power2.out"
        },
        0
      );

      tl.fromTo(".statue-bg-word",
        {
          scale: 1.25,
          opacity: 0.04
        },
        {
          scale: 1,
          opacity: 0.09,
          duration: 1,
          ease: "power2.out"
        },
        0
      );

      tl.to(".statue-shadow", {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        ease: "power2.out"
      }, 0.45);

      tl.to(".statue-info", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out"
      }, 0.62);

      gsap.to(statue.position, {
        y: "+=0.12",
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(statue.rotation, {
        y: "+=0.08",
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    },

    undefined,

    function(error){
      console.error("Erro ao carregar statue-nike.glb:", error);
    }
  );

  function animate(){
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", function(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

initStatueFinale();
