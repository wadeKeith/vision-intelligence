import {article, repo} from './layout.mjs'

export const meta = t => ({
  path: 'blog/eta-rl/',
  title: t('Why did OpenETA‑RL lose 11 points?', 'OpenETA‑RL 为何相差 11 个百分点？'),
  description: t('Hold the robot model fixed, change the evaluation rules, then rescore the main suite’s 2,190 simulated runs.', '同一份权重，三组评测条件。先选一个托盘，再给主评测的 2,190 个仿真回合重新计分。'),
  kind: t('Robot agents', '机器人智能体'), group: 'robotics',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'eta-rl', cover: 'eta-rl', script: 'eta-rl', style: 'eta-rl',
  alt: t('An illustration of a gripper holding an orange cube between blue and white trays', '示意图中，夹爪把橙色方块悬在蓝白两个托盘之间'),
  demo: {id: 'tray', label: t('Pick a tray','选一个托盘')}
})

const card = 'https://huggingface.co/OpenMOSS-Team/ETA-RL-27B/blob/e665f27da8660e6e1cd08e77fa85420795da91a5/README.md'
const project = 'https://openmoss.ai/OpenETA-RL/'
export const manifest = 'https://github.com/OpenMOSS/OpenETA-RL/blob/647b6a352e55d4738d49c648504e3c6b23d4b5e5/datasets/control_v1/fullbench438.json'
// Model card totals paired with VI-Lab's count of task entries per harness.
export const suites = [
  ['LIBERO-Std', 565, 650, [26,26,26,26,26]],
  ['LIBERO-Pro', 650, 800, [32,32,32,32,32]],
  ['LIBERO-Pro2', 172, 200, [8,8,8,8,8]],
  ['RoboSuite', 41, 55, [2,2,3,2,2]],
  ['RoboTwin 2.0', 165, 250, [10,10,10,10,10]],
  ['RoboCasa', 143, 235, [10,10,9,9,9]]
]

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const sections = {
    instruction: t('Pick a tray', '你会选哪边'),
    protocol: t('Three instructions','三种评测条件'),
    arithmetic: t('Count the runs','重算总分'),
    assignment: t('Who took which test?', '谁拿到哪张试卷'),
    swap: t('Our proposed test','我们想做的对照')
  }
  const body = `
    <section id="instruction">
      <h2>${t('“Put the block back in the tray.”','“把方块放回托盘里。”')}</h2>
      <p>${t('The gripper is already holding the orange block. Both trays are empty. You get one observation and the instruction above. What would you do?', '夹爪已经抓住橙色方块，两个托盘都是空的。你只有眼前这一帧和标题里的指令。接下来怎么办？')}</p>
      <figure class="experiment" id="tray">
        <div class="sorting">
          <svg viewBox="0 0 580 282" role="img" aria-label="${t('An orange cube between two empty trays','橙色方块悬在两个空托盘之间')}">
            <defs>
              <linearGradient id="tray-blue" x2="0" y2="1"><stop stop-color="#1d45ad"/><stop offset="1" stop-color="#5b91e8"/></linearGradient>
              <linearGradient id="tray-white" x2="0" y2="1"><stop stop-color="#b8c8d9"/><stop offset="1" stop-color="#f9fcff"/></linearGradient>
            </defs>
            <path d="M48 130H532L570 238H10Z" fill="#c7d7e5"/>
            <path d="M56 135H217L205 205H35Z" stroke="#11379b" stroke-width="13" fill="url(#tray-blue)" stroke-linejoin="round"/>
            <path d="M363 135H524L545 205H375Z" stroke="white" stroke-width="13" fill="url(#tray-white)" stroke-linejoin="round"/>
            <path d="M290 0V28M254 91V46L269 31H311L326 46V91" stroke="#394862" stroke-width="14" fill="none" stroke-linejoin="round"/>
            <g id="block">
              <path d="M260 64 277 53H320L304 64Z" fill="#ffb959"/>
              <path d="M304 64 320 53V96L304 108Z" fill="#aa3809"/>
              <path d="M260 64H304V108H260Z" fill="#fa7318"/>
            </g>
            <g text-anchor="middle" font-size="22" font-weight="650" fill="#1d354c"><text x="130" y="268">${t('Blue','蓝色')}</text><text x="450" y="268">${t('White','白色')}</text></g>
          </svg>
        </div>
        <div class="choices" role="group" aria-label="${t('Choose the next action','选择下一步动作')}">
          <button data-place="blue" aria-pressed="false">${t('Blue tray','蓝色托盘')}</button>
          <button data-place="white" aria-pressed="false">${t('White tray','白色托盘')}</button>
          <button data-place="ask" aria-pressed="false">${t('Check the previous frame','查看上一帧')}</button>
        </div>
        <p class="answer" aria-live="polite">${t('The scorer remembers where the cube started. Do you?', '评分程序记得方块原来的位置。你知道吗？')}</p>
        <button class="action" id="tray-reset">${t('Reset','复位')}</button>
        <figcaption>${t('A VI-Lab teaching scene. The starting tray is fixed before your choice. This is not a recorded OpenETA-RL trial.', '这是 VI-Lab 设计的教学场景，初始托盘预先固定。画面没有使用 OpenETA-RL 的评测轨迹。')}</figcaption>
      </figure>
      <p>${t('“Back” is an ordinary word with a hidden dependency. It refers to a state of the world that the scorer knows and the robot may never have seen. Naming the tray and exposing the scoring rule are two different interventions. A new model release lets us separate them.', '一个“回”字就需要额外的信息。评分程序知道方块曾经在哪里，执行者却未必见过。明确托盘的颜色和公开判分条件，分别改变了不同的信息。这一周发布的新模型正好给了我们一次拆开看的机会。')}</p>
    </section>
    <section id="protocol">
      <h2>${t('What did the model get to read?', '模型能读到哪些信息？')}</h2>
      <p>${t('On December 26, OpenMOSS published the ','12 月 26 日，OpenMOSS 公开了 ')}<a href="${card}">ETA-RL-27B</a>${t(' checkpoint at training step 436. Its starting point was Qwen3.8-27B. According to the ', ' 第 436 步的模型权重，起点是 Qwen3.8-27B。根据')}<a href="${project}#method">${t('team’s account','项目组的说明')}</a>${t(', the robot training used verifiable rewards on 186 simulated tasks with no human demonstrations. The model can observe a scene, write code, call tools and inspect the outcome before choosing the next action.', '，机器人强化学习阶段用到 186 项仿真任务，由程序判定成败，没有用人类示范。模型可以观察场景、写代码、调用工具，看到结果后再决定下一步。')} ${t('The earlier ETA paper describes this interaction loop[@2608.03924]. The results here are for the later RL checkpoint.', '这套交互循环可追溯到早期 ETA 论文[@2608.03924]。本文的成绩来自后续强化学习权重。')}</p>
      <p>${t('In the released 438-task test manifest, two switches govern what the agent sees. One selects the audited or upstream instruction. The other controls whether success criteria are exposed in the workspace. The evaluator still checks the result when the criteria are hidden.', '在公开的 438 项任务清单里，有两个开关决定智能体能读到什么。一个选择经过核对的指令或上游原始指令，另一个决定是否在工作区提供成功条件。隐藏条件后，评测程序仍会判分。')}</p>
      <figure class="experiment protocol" id="protocol-chart">
        <h3>${t('Same checkpoint, paired seeds','同一份权重，配对的随机种子')}</h3>
        ${[
          [t('Audited + criteria','核对指令，提供条件'),79.27],
          [t('Audited, criteria hidden','核对指令，隐藏条件'),79.73],
          [t('Original, criteria hidden','原始指令，隐藏条件'),68.24]
        ].map(([label,score])=>`<div class="eta-row"><span>${label}</span><b>${score}%</b><div><i style="width:${score}%"></i></div></div>`).join('')}
        <figcaption>${t('Team-reported BF16 simulation rates. The 2,190 denominator in the next figure applies to the main table. We do not infer ablation counts from these percentages.','图中为团队报告的 BF16 仿真成功率。下图的 2,190 是主表分母，这里不从消融百分比反推成功次数。')} <a href="${card}">${t('Model card','模型卡')}</a> · <a href="${manifest}">${t('Protocol switches','评测开关')}</a></figcaption>
      </figure>
      <p>${t('Read the first two rows. Hiding the criteria changes the score by <strong>+0.46 percentage points</strong>. Now compare the last two. With the criteria hidden in both, going back to the upstream instruction costs <strong>11.49 points</strong>. The often-quoted end-to-end gap of 11.03 points changes both variables.', '先看前两行。隐藏成功条件，分数变化了 <strong>+0.46 个百分点</strong>。再比较后两行，同样隐藏条件，把指令换回原版，分数下降了 <strong>11.49 个百分点</strong>。首尾两行相差 11.03 个百分点，里面同时改变了两个变量。')}</p>
      <p>${t('That pattern makes instruction quality worth investigating. It does not tell us which words helped, or whether a few tasks explain most of the gain. And a small aggregate difference can hide changes in opposite directions on individual tasks.', '这个现象值得让人回去逐条读指令。汇总表没有告诉我们哪些词起了作用、收益是否集中在少数任务上。平均值差得很小，也可能是不同任务上的变化恰好抵消。')}</p>
    </section>
    <section id="arithmetic">
      <h2>${t('What counts as one vote?', '一票究竟算多大？')}</h2>
      <p>${t('You can reproduce the headline number without running a 27B model. Start with the model card’s six pairs of counts. Count each episode once, then give each suite one vote instead. Nothing about the robot has changed.', '复算标题数字不需要运行 27B 模型。从模型卡的六组分子、分母开始，先让每次尝试各算一票，再给每套基准相同的权重。机器人的表现没有任何变化。')}</p>
      <figure class="experiment" id="suite-mix">
        <h3>${t('Build your own test mix','重组测试集')}</h3>
        <div class="choices" role="group" aria-label="${t('Aggregation weights','汇总权重')}">
          <button data-average="episodes" aria-pressed="true">${t('Per episode','按回合')}</button>
          <button data-average="suites" aria-pressed="false">${t('Equal suites','基准等权')}</button>
        </div>
        <div class="eta-score" aria-live="polite"><output id="eta-total">79.27%</output><span id="eta-detail">1,736 / 2,190</span></div>
        <div class="eta-items">
          ${suites.map(([name,hits,total])=>`<label>
            <input type="checkbox" checked data-hits="${hits}" data-runs="${total}">
            <span>${name}<small>${hits} / ${total}</small></span>
            <span class="weight-bar"><i style="width:${100*total/2190}%"></i></span>
            <b>${(100*hits/total).toFixed(2)}%</b>
          </label>`).join('')}
        </div>
        <button class="action" id="all-suites">${t('Restore all six','恢复六项')}</button>
        <figcaption>${t('The blue strips show each suite’s share of the total score. The percentages at right are the suite success rates. Try leaving only RoboTwin and RoboCasa checked. This reweights published aggregates and creates no new runs.', '蓝条表示各基准在总分里的权重，右侧数字表示该基准的成功率。试试只保留 RoboTwin 和 RoboCasa。这里重算的是公开汇总数据，没有新增仿真回合。')} [@etamodel][@etasuite]</figcaption>
      </figure>
      <p>${t('All six together yield 1,736 successes in 2,190 episodes, or 79.27%. The three LIBERO rows supply 1,650 episodes. Equal suite weights bring the result to <strong>75.93%</strong>. Keeping only RoboTwin and RoboCasa gives 308 successes in 485 episodes, or 63.51%. That is an answer about a different workload.', '六项合计 2,190 回合，成功 1,736 次，即 79.27%。仅三行 LIBERO 就贡献了 1,650 回合。给六项相同权重，总分变成 <strong>75.93%</strong>。只保留 RoboTwin 和 RoboCasa，则是 485 回合成功 308 次，即 63.51%。这最后一个数字描述的是另一组工作负载。')}</p>
      <p class="small">${t('The six test suites are', '六项评测分别来自')} LIBERO[@2306.03310], LIBERO-PRO[@2510.03827], LIBERO-Pro2.0[@2610.24587], robosuite[@2009.12293], RoboTwin 2.0[@2506.18088] ${t('and','及')} RoboCasa[@2406.02523]${t('. The counts in the chart come from the OpenETA-RL release[@etamodel][@etasuite].', '。图中的试验计数取自 OpenETA-RL 发布的数据[@etamodel][@etasuite]。')}</p>
      <p>${t('The separate 76% result comes from 190 successes in 250 VLABench[@2412.18194] episodes on unseen tasks. Those episodes sit outside this chart. The ','另一个受到关注的 76%，来自未见任务 VLABench[@2412.18194] 的 250 回合，成功 190 次。这批回合没有混进上图。')}<a href="${project}#real-world">${t('physical trials','真机试验')}</a>${t(' have their own tasks and denominators too.', '也有各自的任务和分母。')}</p>
    </section>
    <section id="assignment">
      <h2>${t('Five tools, five seeds. Which one was repeated?', '五种框架，五个种子，重复的是哪一个？')}</h2>
      <p>${t('We counted the public manifest entries. Each row names one task, one agent harness and five seeds. The harness is the software that runs the agent and handles its tools. Across this roster, the harnesses split the tasks. An individual harness received 87 or 88 of the 438 task slots.', '我们逐行统计了公开清单。每行写着一项任务、一种负责运行智能体和管理工具的框架，还有五个种子。这批任务由五种框架分担。每种框架分到 87 或 88 个槽位。')}</p>
      <figure class="experiment" id="roster">
        <h3>${t('Explore the task assignments','查看任务分配')}</h3>
        <div class="choices" role="group" aria-label="${t('Select a suite','选择基准')}">
          ${[t('All','全部'), ...suites.map(x=>x[0])].map((label,i)=>`<button data-assign="${i}" data-counts="${i ? suites[i-1][3].join(',') : suites[0][3].map((_,k)=>suites.reduce((n,row)=>n+row[3][k],0)).join(',')}" aria-pressed="${i===0}">${label}</button>`).join('')}
        </div>
        <div class="assignment" aria-live="polite">
          ${['pi','Codex','Kimi Code','OpenCode','DeepSeek'].map(name=>`<div><span>${name}</span><div><i></i></div><b></b></div>`).join('')}
        </div>
        <figcaption>${t('Counts are task slots, not scores. Each slot carries five seeds.','数字表示任务槽位数量，每个槽位有五个种子。')} <a href="${manifest}">fullbench438.json</a> · <a href="${repo}/blob/main/experiments/check-eta.mjs">${t('Recount script','复算脚本')}</a></figcaption>
      </figure>
      <p>${t('Balanced row counts are helpful. But if two harnesses see different tasks, a difference between their scores can reflect the tasks as well as the software. Compare the same checkpoints across the same task–seed pairs before ranking the harnesses themselves.', '每列数量相近是好事。可只要框架拿到的任务不同，分数差异就可能来自分工。想给框架本身排出高下，应该用同一份模型权重，在相同的任务和种子组合上交换框架。')}</p>
    </section>
    <section id="swap" class="viewpoint">
      <h2>${t('The test we would add','VI-Lab 想再做的一组测试')}</h2>
      <p>${t('Write two versions of each instruction with the same goal and the same amount of information. Then make a third version that restores exactly one missing fact, like the color of the original tray. Keep the initial scene, tools and budget fixed. Report which failures turn into successes and which successes disappear. That separates sensitivity to wording from the ability to use new evidence.', '为每项任务写两条目标相同、信息量相同、措辞不同的指令。再写第三条，只补回一个原先缺少的事实，比如托盘的颜色。固定初始场景、工具和预算，分别报告多少次从失败变成成功，又有多少次反过来。这样才能区分模型对措辞的敏感度和它利用新信息的能力。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
