import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/live-video/',
  title: t('Can a live AI catch a 120 ms splash?', '全双工 AI 会错过 120 毫秒的水花吗？'),
  description: t('Move a camera’s sampling clock by a fraction of a second. A model that never stops listening can still miss the moment.', '把采样时钟挪动几十毫秒，结果就可能翻转。试着拍下水花，再看全双工助手能否及时提醒。'),
  kind: t('Live video','实时视频'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'live-video', cover: 'live-video', script: 'live-video', style: 'live-video',
  alt: t('An orange ball touches blue water and a crown of droplets rises','橙色小球触到水面，水滴在四周形成一圈皇冠'),
  demo: {id: 'splash-lab', label: t('Catch the splash','抓住水花')}
})

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const live = 'https://openai.com/index/introducing-gpt-live-1-2/'
  const inkling = 'https://thinkingmachines.ai/news/inkling-interaction/'
  const mini = 'https://github.com/OpenBMB/MiniCPM-o/blob/8d312b75aca6bc913717a15c08832d866511647b/README' + t('','_zh') + '.md'
  const headings = {
    shutter: t('Catch the splash','抓住水花'),
    odds: t('All start times','换个起始时刻'),
    overlap: t('While you speak','边说边做'),
    evidence: t('Reading the numbers','读懂实测数字'),
    verdict: t('Our timing test','我们会怎么测')
  }
  const body = `
    <section id="shutter">
      <h2>${t('Give the camera one chance','相机只有一次机会')}</h2>
      <p>${t('Imagine asking a live assistant to say “now” when a ball touches water. The splash lasts 120 milliseconds. Your friend standing beside the pool sees it. The assistant stays silent. Where would you look for the missing moment?', '你让实时助手在小球落水时喊一声“现在”。水花持续 120 毫秒。池边的朋友看见了，助手却没出声。你会从哪一环开始查？')}</p>
      <p>${t('Three launches put this question on our desk. Thinking Machines introduced ','最近有三次发布让我们想到这个问题。12 月 17 日，Thinking Machines 推出 ')}<a href="${inkling}">Inkling Interaction</a>${t(' on December 17, OpenAI introduced ','，18 日 OpenAI 发布 ')}<a href="${live}">GPT-Live-1.2</a>${t(' on December 18, and OpenBMB announced the ','，23 日 OpenBMB 宣布开放 ')}<a href="${mini}">MiniCPM-o 5.5 API</a>${t(' on December 23. All three address overlapping streams. The camera still has to sample the event. The answer still has to arrive in time to help.', '。三者都在处理多路输入输出的并发问题。放到水池边，还得先拍到水花，再赶上提醒的最后时刻。')} ${t('For the underlying interaction design, see the earlier Thinking Machines report[@interactionmodels]. OpenAI describes its deployment tests separately in the system card[@livecard].', '交互机制的来龙去脉见 Thinking Machines 较早的技术报告[@interactionmodels]。OpenAI 另在系统卡中披露部署测试[@livecard]。')}</p>
      <figure class="experiment splash" id="splash-lab">
        <div class="experiment-heading">
          <h3>${t('One second by the pool','水池边的一秒钟')}</h3>
          <button class="action" id="splash-replay">${icon('play')} ${t('Replay ¼×','慢放 ¼×')}</button>
        </div>
        <button class="frame-snap" aria-pressed="false" id="frame-snap">${t('Show the first frame at or after impact','查看触水后第一个采样帧')}</button>
        <canvas id="pool" width="1120" height="464" role="img" aria-label="${t('A simulated orange ball falls into a pool at 500 milliseconds','示意小球在 500 毫秒时落入水池')}"></canvas>
        <label class="scrub">${t('Time','时刻')} <input id="clock" type="range" min="0" max="1000" value="558"><output for="clock">558 ms</output></label>
        <div class="clock-ruler" aria-hidden="true"><i class="splash-window"></i><span id="exposures"></span><i id="clock-now"></i><i id="last-call"></i></div>
        <div class="clock-legend"><span>${t('Frame','采样帧')}</span><span>${t('Splash','水花')}</span><span>${t('Deadline','截止')}</span></div>
        <div class="splash-sliders">
          <label>${t('Sampling rate','采样频率')}<output for="rate">5 Hz</output><input id="rate" type="range" min="2" max="20" value="5"></label>
          <label>${t('Wait for next frame','等到下一帧')}<output for="phase">140 ms</output><input id="phase" type="range" min="0" max="99" value="70"></label>
          <label>${t('After capture','采样后处理')}<output for="lag">160 ms</output><input id="lag" type="range" min="0" max="400" step="10" value="160"></label>
        </div>
        <div class="choices" role="group" aria-label="${t('Example settings','示例设置')}">
          <button data-shot="5,70,160">${t('Between frames','两帧之间')}</button>
          <button data-shot="5,50,200">${t('Too late','慢了一步')}</button>
          <button data-shot="10,50,160">${t('On time','及时赶上')}</button>
        </div>
        <p id="shot-outcome" aria-live="polite"></p>
        <figcaption>${t('The drawing shows the continuous event. Lock to the first frame, then change the wait. Blue ticks mark the frames the observer receives. Impact is at 500 ms, the splash ends just before 620 ms and the default deadline is 760 ms. Change it in the second figure. All timings in this simulation are illustrative. No camera, microphone or AI service is used.', '画面展示连续事件。锁定第一个采样帧后，试着改变等待时间。蓝色刻度标出观察者收到的帧。500 毫秒触水，620 毫秒时水花已消失，默认截止时刻为 760 毫秒，可在下图调整。以上均为教学设定。演示不访问摄像头、麦克风或模型服务。')}</figcaption>
      </figure>
      <p>${t('At five frames a second, a frame arrives every 200 ms. In the first preset, the next frame is 140 ms after impact. Every pixel of the splash is missing. In the second, a frame catches it at 100 ms, but a further 200 ms of processing puts the response 40 ms past the deadline. A better image classifier cannot recover a frame that never arrived.', '每秒五帧，相邻帧相隔 200 毫秒。第一个预设里，触水后要等 140 毫秒才拍到下一帧，水花已经退去。第二个预设只等了 100 毫秒就拍到水花，但后续处理又用了 200 毫秒，提醒晚了 40 毫秒。哪怕分类器再准，也无法还原一次从未发生的曝光。')}</p>
    </section>
    <section id="odds">
      <h2>${t('How often would you get lucky?', '换个时刻落水，会有多大差别？')}</h2>
      <p>${t('Suppose the impact is equally likely to fall anywhere between two camera samples. A 120 ms event fills 60% of a 200 ms interval. If processing takes 200 ms of the 260 ms allowed, only the first 60 ms can yield a timely answer. That cuts the chance from 60% to 30%.', '假设触水时刻均匀分布在相邻两帧之间，120 毫秒的水花覆盖一个 200 毫秒采样周期的 60%。如果 260 毫秒的总时限里有 200 毫秒要留给处理，那么只有前 60 毫秒内拍到的帧能赶上。及时提醒的概率就从 60% 降到 30%。')}</p>
      <figure class="experiment splash" id="timing-budget">
        <h3>${t('Spend the response budget','分配响应时间')}</h3>
        <label class="scrub">${t('Deadline after impact','触水后的时限')}<input id="deadline" min="50" max="500" step="10" value="260" type="range"><output for="deadline">260 ms</output></label>
        <p id="budget-state"></p>
        <div id="phase-strip" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
        <div class="fractions" aria-live="polite">
          <div>${t('On time','按时')}<b></b></div>
          <div>${t('Seen late','看见但迟到')}<b></b></div>
          <div>${t('Missed','错过')}<b></b></div>
        </div>
        <div class="choices" role="group" aria-label="${t('Timing comparisons','时限对照')}">
          <button data-shot="5,50,200">5 Hz / 200 ms</button>
          <button data-shot="10,50,200">10 Hz / 200 ms</button>
          <button data-shot="5,50,60">5 Hz / 60 ms</button>
        </div>
        <figcaption>${t('The pin marks the current wait time as a fraction of the sample interval. These controls also update the replay. We assume periodic instantaneous samples, a constant delay, perfect recognition on a captured frame and no inference from later ripples.', '黑色指针表示当前等待时间占采样周期的比例。两个图共用设置。这里假定采样瞬间完成、间隔和后续延迟固定、只要拍到就能识别，也不允许根据后续波纹猜测之前的事件。')}</figcaption>
      </figure>
      <details class="aside-note">
        <summary>${t('How the strip is calculated','怎么算出这条色带？')} ${icon('plus')}</summary>
        <p>${t('Let T be the frame interval, W the visible window, D the deadline after impact and L the delay after a frame arrives, all in milliseconds. The usable window has length max(0, min(W, D − L)). Divide it by T and cap the result at one. Capture alone uses min(1, W/T). The difference is the fraction seen too late.', '用 T 表示帧间隔，W 表示事件可见时间，D 表示从触水起算的时限，L 表示拍到后所需的处理时间，单位都是毫秒。可用时间为 max(0, min(W, D − L))。将它除以 T，结果最高取 1。只看能否拍到时，概率为 min(1, W/T)。两者之差就是拍到却来不及的比例。')}</p>
      </details>
    </section>
    <section id="overlap">
      <h2>${t('What keeps moving while a tool runs?', '工具还在运行，谁继续听？')}</h2>
      <p>${t('Say your assistant is looking up the results of the last race when you drop the ball. If it stops observing while it waits for the lookup, the calculation above is too optimistic. Its camera has a blind interval exactly when you need it.', '如果球落水时，助手还在查询上一场比赛的结果呢？如果必须等查询结束才能继续观察，前面算出的概率就过于乐观了。查询占用的这段时间恰好可能是观察盲区。')}</p>
      <figure class="experiment fork-clock" id="lookup">
        <h3>${t('A 600 ms lookup overlaps the splash','一次查询占了 600 毫秒')}</h3>
        <div class="choices" role="group" aria-label="${t('Scheduling policy','调度方式')}">
          <button data-fork="wait" aria-pressed="true">${t('Wait for lookup','等待查询')}</button>
          <button data-fork="fork" aria-pressed="false">${t('Run in parallel','并行处理')}</button>
        </div>
        <div class="fork-lanes">
          <span>${t('Main stream','主路')}</span><div id="stream-line"><i></i><i></i><i></i><i></i><i></i></div>
          <span>${t('Lookup','查询')}</span><div class="lookup-line"><i>600 ms</i></div>
          <span>${t('Splash','水花')}</span><div class="event-line"><i></i></div>
        </div>
        <p id="fork-note" aria-live="polite"></p>
        <figcaption>${t('Five consecutive 200 ms intervals. Squares indicate opportunities to process input, not individual camera exposures. This separate example ignores contention for compute.', '这里固定为五个连续的 200 毫秒时间段。方格代表处理输入的机会，不代表一次摄像头曝光。这是另一个独立示例，没有模拟算力争用。')}</figcaption>
      </figure>
      <p>${t('In ','在 ')}<a href="${inkling}">Inkling Interaction</a>${t(', a time-aligned main stream can open a separate decoding branch to write a tool call. Its published example uses 200 ms micro-turns. That is a scheduling unit. It gives us no license to set a camera to 5 Hz and call it a measurement of the product.', ' 的设计中，按时间对齐的主路可以分出解码分支，让分支写完工具调用。官方示意中的微轮次是 200 毫秒。这是调度单位，不能把我们设定的 5 Hz 当成对产品采样频率的测量。')}</p>
      <p>${t('OpenAI describes a model that processes video and speech while deciding when to respond or delegate harder reasoning. In ','OpenAI 描述的系统会一边处理语音和视频，一边决定何时回答或把复杂推理交出去。')}<a href="https://github.com/OpenBMB/CPM-o-Desktop">CPM-o Desktop</a>${t(', the conversation and a background task model pass work and results over an asynchronous bus. In all three cases, we would measure the age of the last observation when a result returns. A correct answer about an old scene can arrive after the scene has changed.', ' 则让对话和后台任务模型经由异步通道交换请求与结果。对这三种系统，我们都会追问，结果返回时，它依据的那一帧已经过去多久？旧画面上的正确答案，到达时可能已经过期。')}</p>
    </section>
    <section id="evidence">
      <h2>${t('Two numbers with different units','两个不能排在一起的数字')}</h2>
      <p>${t('OpenAI reports a score of 50.6% for GPT-Live-1.2 on the WEB+EGO subset of ProactiveVideoQA[@2507.09313] in ','OpenAI 在')}<a href="${live}">${t('footnote 3 of its announcement','发布说明的脚注 3')}</a>${t('. The same post flags missed fast movements as a limitation. The subset score cannot tell us how often a splash is missed.', '中报告，GPT-Live-1.2 在 ProactiveVideoQA[@2507.09313] 的 WEB+EGO 子集上得分为 50.6%。文中也提到快速动作可能被漏掉。这个子集得分无法告诉我们模型错过水花的概率。')}</p>
      <p>${t('For ','对于 ')}<a href="${mini}">MiniCPM-o 5.5</a>${t(', the team reports that on-device optimizations lowered the 95th percentile of whole-frame decision latency from 2.28 s to 0.88 s. That measures one processing stage under their setup. Neither time is a measurement of when a listener hears the first word.', '，团队报告端侧优化将整帧判定延迟的第 95 百分位从 2.28 秒降至 0.88 秒。这是特定部署下一段处理过程的时间，并没有测量用户何时听到第一个字。')}</p>
    </section>
    <section id="verdict" class="viewpoint">
      <h2>${t('What we would log at VI-Lab','VI-Lab 会记录什么？')}</h2>
      <p>${t('Replay a short event at many start times, once with no background work and once during a fixed lookup. Log when it really happened, which input frames reached the model, when it chose to act and when the user heard the answer. Keep the misses in the denominator. Then we can tell whether a faster system saw more events, responded earlier or just stopped answering the hard ones.', '把同一段短事件放在不同起始时刻回放，分别测试后台空闲和执行固定查询的情况。记下事件真正发生的时刻、模型实际收到的帧、决定行动的时刻和用户听到答案的时刻。统计时保留所有漏报。这样才能判断，系统是看见了更多事件、反应更早，还是干脆跳过了难题。')}</p>
    </section>`
  return article(ctx, post, headings, body, next)
}
