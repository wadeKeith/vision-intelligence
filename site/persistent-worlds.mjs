import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/persistent-worlds/',
  title: t('Martel, GPT‑Ada and the world you come back to', '从 Martel 到 GPT-Ada，绕回来还是同一个世界吗？'),
  description: t('Two islands look identical through the first camera. Orbit the lighthouse to find the difference, then move the sun to see what an edit should change.', '从正面看，两座小岛一模一样。绕灯塔转一圈，找出藏在深度里的差别，再移动太阳，检验场景能否经得起修改。'),
  image: 'persistent-worlds', cover: 'persistent-worlds',
  alt: t('A coastal diorama with a white lighthouse and orange rooftops', '海岸边一座白色灯塔和橙色屋顶的立体场景模型'),
  script: 'persistent-worlds', style: 'persistent-worlds',
  authors: 'VI-Lab', date: '2026-12-27', kind: t('World models', '世界模型'), group: 'vision',
  demo: {id: 'orbit', label: t('Orbit the lighthouse', '环绕灯塔')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const report = 'https://wlt-ai-cdn.art/martel/assets/tech-report/261221/martel.pdf'
  const sections = {
    camera: t('One view, two worlds','一个视角，两个世界'),
    construction: t('How the scene is built','场景如何生成'),
    edit: t('The shadow test','影子实验'),
    evidence: t('What would convince us?', '怎样验证？')
  }
  const body = `
    <section id="camera">
      <h2>${t('Where is the balloon?', '热气球到底在哪里？')}</h2>
      <p>${t('Look at the scene below. An orange balloon floats just off the lighthouse island. Is it a small balloon on this side of the island, or a larger one beyond the rocks? Switch between A and B at 0°. Take your time. Every seam on the balloon lines up.', '看下面这幅场景。灯塔旁有一只橙色热气球飘在海面上。它是靠近你的一个小气球，还是礁石后方更大的一个？先在 0° 切换 A 和 B。仔细看，连气球上的接缝都能对上。')}</p>
      <figure class="experiment pw" id="orbit">
        <div class="pw-tools">
          <h3>${t('Move the camera', '移动相机')}</h3>
          <div class="choices" role="group" aria-label="${t('Balloon placement', '气球位置')}">
            <button data-world="a" aria-pressed="true">A</button>
            <button data-world="b" aria-pressed="false">B</button>
            <button data-world="both" aria-pressed="false">${t('Overlay','叠加')}</button>
          </div>
        </div>
        <canvas id="pw-scene" width="1440" height="1020" role="img" aria-label="${t('A perspective view of a lighthouse island and balloon. Rotate with the camera slider below.', '透视投影下的灯塔小岛和气球。可用下方滑块旋转相机。')}"></canvas>
        <div class="pw-control">
          <label for="pw-angle">${t('Camera angle','相机方位角')}</label>
          <input id="pw-angle" type="range" min="0" max="360" value="0" step="1">
          <output for="pw-angle">0°</output>
        </div>
        <div class="pw-stops" role="group" aria-label="${t('Camera presets','相机预设')}">
          <button data-angle="0">${t('Start','起点')} 0°</button>
          <button data-angle="90">${t('Side','侧面')} 90°</button>
          <button data-angle="180">${t('Back','背面')} 180°</button>
          <button data-angle="360">${t('Return','回到起点')} 360°</button>
        </div>
        <div class="pw-readout">
          <div>
            <span>${t('Gap between projected centers','两种投影的中心间距')}</span>
            <b id="pw-gap" aria-live="polite">0.0 px</b>
          </div>
          <svg viewBox="-32 -2 296 84" role="img" aria-label="${t('Projected gap through one orbit. The two peaks are near the side views.', '环绕一周的投影间距曲线。两个峰值对应两侧视角。')}">
            <path d="M8 4H256 M8 31H256 M8 58H256" stroke="#cad7e4"/>
            <path id="pw-curve" fill="none" stroke="#1853cc" stroke-width="2.4"/>
            <path id="pw-line" d="M0 4V58" stroke="#183248" stroke-dasharray="3 3"/>
            <circle id="pw-marker" r="4.5" fill="#f36721" stroke="white" stroke-width="1.5"/>
            <g font-size="12" fill="#4c6275" text-anchor="end">
              <text x="1" y="9">300</text><text x="1" y="35">150</text><text x="1" y="62">0</text>
            </g>
            <g font-size="12" fill="#4c6275"><text x="6" y="77">0°</text><text x="132" y="77" text-anchor="middle">180°</text><text x="258" y="77" text-anchor="end">360°</text></g>
          </svg>
        </div>
        <figcaption>${t('Drag the scene or use the slider. Overlay draws A in orange and outlines B in blue. The readout compares both positions at every angle on a fixed 960 × 680 image plane. We built this miniature in code. Neither model generated it.', '左右拖动画面或使用滑块。叠加模式用橙色显示 A，用蓝线勾出 B。读数始终比较两者在同一张 960 × 680 参考画面上的位置。小岛是我们用代码制作的几何演示，两款模型均未参与生成。')}</figcaption>
      </figure>
      <p>${t('Try the overlay at 90°. The two projected centers are <strong>276.5 pixels apart</strong>. At 360° the gap is zero again. Both balloons stayed put. A test that compared only departure and arrival would miss the disagreement.', '试着在 90° 打开叠加。两个气球中心的投影相隔 <strong>276.5 像素</strong>。回到 360°，间距又变成了零。在各自的世界里，气球从未动过。只比较出发和返回时的两张照片，就会漏掉这个差别。')}</p>
      <p>${t('We made B by moving every vertex of A a quarter farther along its ray from the first camera. From this first viewpoint the extra size exactly compensates for the extra distance. In a pinhole camera, image position depends on a ratio, such as x divided by depth. Multiply both by 1.25 and the ratio stays fixed. Move the camera sideways and the rays change.', '从相机的初始位置出发，沿着射向 A 各顶点的光线，把每个顶点的距离都增加四分之一，就得到了 B。从第一个机位看，尺寸的增大刚好抵消了距离的增加。在针孔相机里，横向成像位置取决于横向坐标除以深度的结果。两者同乘 1.25，比值不变。相机横向一动，光线就变了。')}</p>
      <details class="aside-note">
        <summary>${t('Reproduce the 276.5 px result', '复算这 276.5 像素')} ${ctx.icon('plus')}</summary>
        <p>${t('Coordinates are in meters, with y up. The camera starts at (0, 7.5, 18), looks at (0, 2.35, 0), and orbits at constant height. The focal length is 1,080 px. At 90° the camera is at (18, 7.5, 0). Project A at (1.9, 6, 2) and B at (2.375, 5.625, −2). Their centers land at (344.08, 137.03) and (619.01, 166.55) px from the top left. The readout takes their Euclidean distance using unrounded coordinates.', '坐标单位为米，y 轴朝上。相机从 (0, 7.5, 18) 出发，始终朝向 (0, 2.35, 0)，等高环绕，焦距为 1,080 像素。转到 90° 时，相机位于 (18, 7.5, 0)。将中心位于 (1.9, 6, 2) 的 A 和 (2.375, 5.625, −2) 的 B 投影，以左上角为原点，分别得到 (344.08, 137.03) 和 (619.01, 166.55) 像素。读数用未取整坐标计算欧氏距离。')}</p>
      </details>
    </section>

    <section id="construction">
      <h2>${t('What survives a cut to a new camera?', '换个机位，场景靠什么延续？')}</h2>
      <p>${t('On December 21, <a href="https://worldlabs.ai/blog/martel">World Labs introduced Martel</a>. Give it one image and it generates an explicit 3D scene that a renderer can revisit. Its default outdoor layout spans an 80 m cube. For textured meshes, overlapping 10 m blocks refine the surfaces. The finest grid spacing is about 0.98 cm[@2612.35454]. That number describes the sampling grid. You still need an independent measurement to know how far the generated wall is from the real one.', '12 月 21 日，<a href="https://worldlabs.ai/blog/martel">World Labs 发布 Martel</a>。给它一张图片，它会生成可以从不同机位反复渲染的三维场景。默认室外布局覆盖边长 80 米的立方体。生成带纹理的网格时，模型用相互重叠的 10 米方块细化表面。最细的网格间距约 0.98 厘米[@2612.35454]。这个数字描述的是采样间距，仅凭它推不出生成的墙离真实墙面有多远。')}</p>
      <p>${t('The <a href="' + report + '#page=5">technical report</a> describes two appearance options. Its Gaussian splats carry the lighting of the generated scene. Its meshes carry material properties that support new lighting. The authors also flag <a href="' + report + '#page=12">noisier results on hidden surfaces</a>. An invented courtyard can be entirely consistent on a second visit.', '<a href="' + report + '#page=5">技术报告</a>描述了两种外观表示。高斯泼溅保留生成时的光照，带有材质参数的网格则可以重新打光。作者还指出，<a href="' + report + '#page=12">背面和遮挡严重的地方噪声更多</a>。即使是一座凭空补出的院子，第二次经过时也可以原封不动。')}</p>
      <p>${t('Two days later, <a href="https://openai.com/index/animating-worlds/">OpenAI’s GPT-Ada preview</a> showed artists building scenes with code and professional 3D tools. In one study, Ada set up the forces on a scarf and a simulator computed its motion. Our proposed check would hold the camera path fixed and change only the wind. Martel lets an artist redraw an alley on a map and regenerate the affected blocks. These two demonstrations hand the artist different controls. Martel can regenerate part of a spatial layout. In the scarf example, Ada lets the artist change a cause and rerun its consequences.', '两天后，<a href="https://openai.com/index/animating-worlds/">OpenAI 展示了 GPT-Ada</a> 如何帮助艺术家用代码和专业三维工具搭建场景。在其中一段演示里，Ada 设定围巾受到的力，模拟器算出布料的运动。我们建议再做一个对照，保留运镜，只改风力。使用 Martel 则可以在地图上重画一条小巷，重新生成受影响的区域。这两段演示交给创作者的控制权有区别。Martel 允许局部重建空间布局，围巾案例里的 Ada 则让人改变一个物理条件，重新计算它的后果。')}</p>
    </section>`

  const edits = `
    <section id="edit">
      <h2>${t('When the sun moves, what follows?', '太阳动了，什么应该跟着动？')}</h2>
      <p>${t('Imagine the director asks for late afternoon. A color adjustment warms the stone beautifully. Then you notice the shadow still ends at the same paving slab. Try lowering the sun in this side view of a six-meter beacon.', '导演希望把时间改成傍晚。调一下色，石墙就有了暖意。可你突然发现，影子仍然停在原来那块地砖上。在这张侧视图里，试着把六米高的航标上方的太阳调低。')}</p>
      <figure class="experiment pw" id="shadow">
        <div class="pw-tools">
          <h3>${t('Relight the headland', '给海岬重新打光')}</h3>
          <button class="action" id="pw-noon">${t('Set to 45°', '调至 45°')}</button>
        </div>
        <svg class="pw-sun" viewBox="0 0 640 294" role="img" aria-label="${t('Side view of two shadow tips. A dashed mark stays at six meters while the blue shadow follows the light.', '侧视图中，虚线停留在六米处，蓝色影子随光线移动。')}">
          <defs>
            <linearGradient id="pw-sky" x2="0" y2="1">
              <stop id="pw-tint" stop-color="#f7c89b"/><stop offset="1" stop-color="#fff1c9"/>
            </linearGradient>
          </defs>
          <rect width="640" height="228" fill="url(#pw-sky)"/>
          <path d="M0 174 54 142 129 169 199 112 269 158 318 131 375 144 408 134 498 167 576 117 640 142V205H0Z" fill="#7998a9" opacity=".4"/>
          <path d="M0 156 59 191 144 167 254 184 359 152 420 174 500 186 640 155V194H0Z" fill="#498093" opacity=".66"/>
          <path fill="#61b4c5" d="M0 191H640V230H0Z"/>
          <path d="M0 198h61m402 6h32m-82 9h34m67-11h119m-103 11h38m-300-8h30m-80 6h39M51 210h51" stroke="#cee9e6" stroke-width="2"/>
          <path d="M0 223H640V294H0Z" fill="#f0dfbd"/>
          <path id="pw-beam" fill="#de8425" fill-opacity=".17" stroke="#8b490e" stroke-dasharray="6 5" stroke-width="2"/>
          <path id="pw-cast" fill="#245db4"/>
          <path d="M322 202V251" stroke="#2c3240" stroke-width="2.8" stroke-dasharray="5 4"/>
          <g fill="#132c49">
            <path d="M157 228 168 140H188L199 228Z" fill="#fff6e3"/>
            <path d="M178 140H188L199 228H178Z" fill="#c0d0d2"/>
            <path d="M163 177H193L196 194H160Z" fill="#ed602e"/>
            <path d="M178 177H193L196 194H178Z" fill="#aa3821"/>
            <rect x="159" y="133" width="38" height="8" rx="2"/>
            <path d="M166 133V108H190V133Z"/>
            <path d="M168 111H177V129H168ZM179 111H188V129H179Z" fill="#ffcd66"/>
            <path d="M178 90 198 109H158Z" fill="#dc5222"/>
            <path d="M178 84V95M159 134V123H197V134" stroke="#132c49" fill="none" stroke-width="2"/>
            <rect x="174" y="204" width="9" height="22" rx="3"/>
          </g>
          <path d="M115 84H100V228H115M178 228V246" stroke="#193954" stroke-width="2" fill="none"/>
          <g fill="#193954" font-size="20" font-weight="650" text-anchor="middle">
            <text x="65" y="163">6 m</text><text x="178" y="273">0</text><text x="322" y="273">6 m</text>
          </g>
          <circle id="pw-star" r="16" fill="#fff8c6" stroke="#e58213" stroke-width="2.5"/>
          <circle id="pw-tip" r="5" cy="228" fill="#0c3c97" stroke="white" stroke-width="2"/>
        </svg>
        <div class="pw-control">
          <label for="pw-light">${t('Sun elevation','太阳高度角')}</label>
          <input id="pw-light" type="range" min="20" max="75" value="30" step="1">
          <output for="pw-light">30°</output>
        </div>
        <div class="pw-readout" aria-live="polite">
          <div><span>${t('New shadow','重算影长')}</span><b id="pw-length">10.39 m</b></div>
          <div><span>${t('Gap to fixed tip','与固定影尖的距离')}</span><b id="pw-error">4.39 m</b></div>
        </div>
        <figcaption>${t('The dashed marker records a shadow at 45°. Blue tracks the tip cast by the beacon’s highest point. With a level surface and parallel rays, the distance from the base center is 6 m divided by the tangent of the sun’s elevation.', '虚线表示太阳高度角为 45° 时的影尖位置。蓝点跟随航标最高点投下的影子。在水平地面和平行光照下，影尖到塔底中心的距离等于 6 米除以太阳高度角的正切值。')}</figcaption>
      </figure>
      <p>${t('At 30°, the new tip is 4.39 m beyond the old one. Repainting the roof should leave that distance alone. Changing the light should move the tip even on a patch of ground the artist never touched. Good editing requires knowing which changes must travel beyond the selection.', '在 30° 时，新影尖比原来远了 4.39 米。重刷屋顶不该改变这个距离。改变光照却应该移动影尖，哪怕画师从未选中过那块地面。一次成功的编辑，有时需要让变化传到选区之外。')}</p>
      <p>${t('This illustration isolates one geometric dependency. <a href="' + report + '#page=11">Martel’s Figure 9</a> shows a generated mesh under three sun positions. GPT-Ada’s film studies show artists revising light and camera settings. Neither demonstration measures shadow error on this beacon.', '这里单独演示一种几何关系。<a href="' + report + '#page=11">Martel 的图 9</a> 展示了同一生成网格在三个太阳位置下的样子。GPT-Ada 的动画案例展示了创作者调整光照和机位的过程。两组演示都没有在这座航标上测过影长误差。')}</p>
    </section>
    <section id="evidence">
      <h2>${t('Three shots we would ask for', '我们想再看三个镜头')}</h2>
      <aside class="viewpoint">
        <h3>${t('VI-Lab’s take', 'VI-Lab 的看法')}</h3>
        <p>${t('For a film, either balloon can work. Once the director chooses one, it should stay put across cuts. For a robot trying to reach the basket, we would ask for another observation before committing to a distance.', '拍电影时，两个气球都能用。导演选定一个，切换机位时它就应该待在原处。要让机器人伸手够到吊篮，我们会先让它换个角度看一眼，再决定伸多远。')}</p>
      </aside>
      <p>${t('First, return to the original camera to check persistence in a static scene. Then take an independently measured side view and compare corresponding landmarks. Finally, edit one cause, such as the sun angle, and check both the moving shadow and the unchanged roofline.', '先让相机回到起点，看看静态场景能否保持一致。再从侧面独立拍摄，对照同名地标的位置。最后只改一个因素，例如太阳高度角，一起检查应该移动的影子和应该保持不变的屋顶轮廓。')}</p>
      <p>${t('Our two balloons disagree by 276.5 pixels at the side. Until we take that independent photograph, we do not know which one is closer to the real scene. That is the shot we would take next.', '在侧面，两个气球的投影差了 276.5 像素。但在独立拍到那张照片之前，我们并不知道哪个气球更接近真实场景。这正是下一张照片的价值。')}</p>
    </section>`
  return article(ctx, post, sections, body + edits, next)
}
