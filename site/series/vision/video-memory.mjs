import {article} from '../../layout.mjs'
import {choice, paired} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/video-memory/',
  title: t('When old frames drown out a live video', '旧画面盖过了眼前这一帧'),
  description: t('A blue bag moves through a station. Decide which frames and captions to keep, then check whether your memory still answers the next question.', '蓝色旅行包在车站里换了几次位置。挑选要保留的画面与文字，再看看这份记忆能否回答下一个问题。'),
  kind: t('Video understanding', '视频理解'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'video-memory', cover: 'video-memory', alt: '',
  script: 'series/vision/video-memory', style: 'series/vision/vision',
  demo: {id: 'memory', label: t('Choose a memory', '选择记忆')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    now:t('The lost bag','遗失的旅行包'),teachers:t('What the model retains','模型保留了什么'),
    insight:t('A misleading note','误导性笔记'),takeaway:t('Set an expiry test','设计过期测试')
  }
  const body=`
    <section id="now">
      <h2>${t('Where is the bag now?', '包现在在哪儿？')}</h2>
      <p>${t('Three cameras show a blue bag on a station bench, at a ticket desk, then in a locker. An old note says the bag was at the desk. A fresh frame shows the locker number. Now a passenger asks which bench they first left it on. The newest frame is beautifully sharp and completely unhelpful.', '三次画面里，蓝色旅行包先出现在车站长椅上，接着到了售票处，最后被放进储物柜。一条旧笔记写着包在售票处。最新一帧清楚拍到了柜号。现在旅客问，自己最初把包落在哪张长椅上？最新的图再清晰也帮不上忙。')}</p>
      <figure class="experiment v-chart" id="memory">
        <h3>${t('What did your memory keep?', '记忆里还剩什么？')}</h3>
        ${choice('memoryType',t('Evidence retained','保留的证据'),[t('Latest only','仅末帧'),t('First and last','首尾帧'),t('Notes and last','笔记加末帧'),t('Edited note','修改笔记')])}
        <div class="v-film" id="bag-film"></div>
        ${choice('ask',t('Question','问题'),[t('First bench number?','最初的长椅编号？'),t('Middle stop?','中途在哪儿？'),t('Current locker number?','现在的柜号？')])}
        <p class="v-status" id="reply" aria-live="polite"></p>
        <figcaption>${t('A fictional station. The readout uses only facts explicitly present in the selected records. Gray frames were discarded. The edited note deliberately replaces one location. These are evidence checks with no model calls or matched token budgets.', '虚构车站。读数只依据所选记录里明确保留的事实。灰色画面已丢弃，修改笔记时故意替换了一个地点。这里检查信息是否还在，没有调用模型，也没有对齐 token 预算。')}</figcaption>
      </figure>
      <p>${t('Keep the first and last images. You recover both numbers but lose the middle stop. Write two brief notes instead and you can name the middle stop while losing the bench number. Compression has made an editorial decision about which future question matters. It made that decision before the passenger spoke. This is easy to overlook if you write the test questions first. A note composed after reading the question can always include the relevant number. An online memory has to decide what to retain without that hint.', '留下首尾两张图片，你能找回两个编号，却丢了中间的停留地点。换成两条简短笔记和末帧，你可以说出中途去了哪里，却不知道长椅编号。压缩信息时，系统已经提前选择了哪些未来问题更重要。那时旅客还没开口。如果先写好测试问题，再根据它编笔记，这一点很容易被忽略。带着问题做笔记，当然可以特意抄下相关编号。在线记忆却得在没有提示时决定留什么。')}</p>
    </section>
    <section id="teachers">
      <h2>${t('History can compete with a fresh view','旧画面也会干扰当前判断')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.26075">StreamDuo paper</a> of December 16, 2026 studies a tension in streaming video understanding. Old visual inputs can supply missing evidence and distract a model from current details. The authors train a student using complementary supervision. One teacher sees compact descriptions of the past. The other focuses on recent frames. A routing rule considers which source has useful evidence for the question.', '2026 年 12 月 16 日发布的 <a href="https://arxiv.org/abs/2612.26075">StreamDuo 论文</a>讨论视频流理解中的一个矛盾。旧画面既能补充缺失证据，也可能分散模型对当前细节的注意力。作者用两路互补监督训练学生模型。一路教师读取概括过去的简短描述，另一路关注最近画面，再根据哪一路掌握答题证据来选择监督信号。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('OVO-Bench[@2501.05510] accuracy on the 8B backbone','8B 骨干的 OVO-Bench[@2501.05510] 准确率')}</h3>
        ${paired([[t('Recent frames','近期画面'),67.12,67.92],[t('Add older frames','增加旧画面'),64.49,66.71],[t('Add captions','增加历史描述'),71.77,74.51]],[t('Training-free (%)','未经额外训练（%）'),t('Duo supervision (%)','双教师监督（%）')],100)}
        <figcaption>${t('Qwen3-VL-8B results from','选取 Qwen3-VL-8B 的结果，见')} <a href="https://arxiv.org/pdf/2612.26075#page=9">${t('Table 3','表 3')}</a>${t('. Each row is a different inference input. The two bars in a row differ in training.', '。不同行改变推理输入，同一行的两根柱子改变训练方式。')}</figcaption>
      </figure>
      <p>${t('Hold training fixed at the first column. Adding older images costs 2.63 points relative to recent frames, while adding captions gains 4.65. Hold the caption input fixed and add supervision. That gains another 2.74 points. Comparing 67.12 with 74.51 in one jump would mix those interventions.', '先只看未经额外训练的一列。以近期画面为基准，增加旧画面损失 2.63 个百分点，增加历史描述得到 4.65 个百分点。再固定描述输入，加入双教师监督，又提高 2.74 个百分点。直接把 67.12 与 74.51 相减，就把两种干预混在了一起。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A wrong note can be worse than no note','有一条错笔记，可能还不如没有')}</h2>
      <p>${t('Ask about the middle stop and replace the note. Our simple reader now gives a confident wrong location instead of withholding an answer. A real case in the paper’s Figure 3 changes the answer when a closet becomes a dresser in the captions while the recent video stays fixed. This establishes sensitivity in one example. It does not tell us how often a captioning system makes that substitution.', '选择中途地点问题，再改写笔记。这个简单的读取规则会给出一个确定却错误的地点，而证据缺失时它本可以暂不回答。论文图 3 的案例也显示，固定最近的视频，把文字历史中的衣柜改成斗柜，选出的答案随之改变。这个案例说明答案对笔记敏感，却没有测量描述系统多常写错。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Ask about now and then separately', '把现在与过去分开问')}</h2>
      <p>${t('Build pairs of questions about the same object at two times. Keep the recent window identical and try accurate, missing and stale notes. Record errors on current details separately from errors on old facts. If the notes recover history while corrupting current answers, add timestamps and test a rule that checks the newest observation before answering a question about now.', '给同一件物品设计一对问题，分别询问两个时刻。保持近期画面不变，依次提供准确、缺失和过时的笔记。把当前细节错误和历史事实错误分开记录。若笔记找回了历史，却带偏了当前回答，就给笔记加上时间戳，并测试回答现状前先核查最新观察的规则。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
