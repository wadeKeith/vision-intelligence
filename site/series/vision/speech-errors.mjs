import {article} from '../../layout.mjs'
import {choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/speech-errors/',
  title: t('One wrong word, one misrouted order', '听错一个词，送错一笔订单'),
  description: t('Drop a polite word, change a number or write it as a digit. The transcript score and the delivery instructions tell different stories.', '少一个礼貌用语，换一个数字，或把英文数词写成阿拉伯数字。试试转写分数和配送指令会怎样变化。'),
  kind: t('Speech recognition', '语音识别'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'speech-errors', cover: 'speech-errors', alt: '',
  script: 'series/vision/speech-errors', style: 'series/vision/vision',
  demo: {id: 'dispatch', label: t('Check the order', '核对订单')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    order:t('One order','一张订单'),results:t('Seven datasets','七组数据'),
    insight:t('Which errors matter?','哪种错更重要'),takeaway:t('Separate the checks','分开验收')
  }
  const body = `
    <section id="order">
      <h2>${t('The driver hears “gate five”', '司机听到的是“五号门”')}</h2>
      <p>${t('A dispatcher says ten English words. The transcription system has to capture a quantity and a destination before a courier leaves. One version of the transcript drops the opening courtesy. Another changes the gate. Both are a single edit away from the reference.', '调度员说了十个英文单词。快递员出发之前，转写系统得记清数量和送达地点。有一版把开头的礼貌用语漏掉了，另一版却把门牌号改了。和原句相比，两者都只差一个词。')}</p>
      <figure class="experiment v-chart" id="dispatch">
        <h3>${t('Would you send the order?', '你会照这张单子发货吗？')}</h3>
        <div class="v-paper">
          <div class="v-order"><small>${t('Reference','参考文本')}</small><p id="spoken" lang="en"></p></div>
          <div class="v-order"><small>${t('Transcript','转写结果')}</small><p id="heard" lang="en"></p></div>
        </div>
        ${choice('text',t('Transcript variant','转写版本'),[t('No “please”','漏掉 please'),t('Wrong gate','门牌错了'),t('Digits','改用数字'),t('Repeat a word','重复一个词')])}
        ${choice('norm',t('Scoring convention','评分规则'),[t('Literal words','逐词比对'),t('Normalize numbers','统一数字格式')])}
        <div class="v-numbers"><span>WER<b id="wer"></b></span><span>${t('Boxes','箱数')}<b>10</b></span><span>${t('Gate','送达门号')}<b id="gate"></b></span></div>
        <p id="dispatch-note" class="v-status" aria-live="polite"></p>
        <figcaption>${t('Invented English transcripts. Green underlines match, orange marks substitutions, and a dash marks a missing word. We compute minimum word edits on these strings. The two fields are checked against the known order.', '这里使用虚构的英文转写案例。绿色下划线表示匹配，橙色标出有差别的词，横线代表缺词。按字符串计算最少词级编辑次数，再对照原订单核查两个字段。英文原句意为“请在中午前把十个蓝箱子送到五号门”。')}</figcaption>
      </figure>
      <p>${t('Word error rate counts the minimum number of substitutions, deletions and insertions required to turn the reference into the transcript, divided by the reference word count. Each of our first two errors costs 10%. A transcript that repeats one word also costs 10%, despite containing eleven words. The denominator stays at ten.', '词错误率 WER 先求把参考句变成转写句最少要替换、删除和插入多少个词，再除以参考词数。前两个例子各错 10%。如果只重复一个单词，虽然转写结果有十一个词，得分仍是 10%，因为分母一直是十。')}</p>
      <p>${t('Switch to digits. Literal scoring counts two edits because “ten” and “five” have changed spelling. Normalizing both sides gives zero. The delivery details are identical in both readings. A comparison can move twenty percentage points before a single acoustic model changes. You can also have more errors than reference words. If a system writes the entire order three times, deleting the two extra copies would take twenty edits. The resulting word error rate would be 200%.', '切到数字版本。逐词比对时，ten 和 five 都换了写法，算两次编辑。双方统一数字格式后，错误率降为零。两次读到的配送信息完全相同。不改动任何声学模型，仅评分约定就让这个例子的分数差了二十个百分点。错误次数甚至可以超过参考词数。如果系统把整句写了三遍，删掉多出的两遍就得编辑二十次，这时词错误率是 200%。')}</p>
    </section>
    <section id="results">
      <h2>${t('What belongs in a fair comparison?', '什么样的比较才公平？')}</h2>
      <p>${t('On December 7, 2026, <a href="https://cohere.com/blog/transcribe-2">Cohere released Transcribe 2 and Nano</a>. Its launch post reports an average English word error rate of 4.39% for the larger model and 5.22% for Nano on seven public datasets. Both figures belong to the same English track. That makes them useful for a first comparison.', '2026 年 12 月 7 日，<a href="https://cohere.com/blog/transcribe-2">Cohere 发布 Transcribe 2 和 Nano</a>。发布文章给出七个公开英文数据集上的平均词错误率。较大的模型为 4.39%，Nano 为 5.22%。两者来自同一条英文评测赛道，可以用作第一轮比较。')} ${t('The accompanying paper describes the model and its timestamp training[@2612.19230].', '配套技术论文介绍了模型和时间戳训练方法[@2612.19230]。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('English word error rate','英文词错误率')}</h3>
        ${bars([['Transcribe 2',4.39],['Transcribe 2 Nano',5.22]],6,'%')}
        <figcaption>${t('Scale from 0 to 6%. Lower is better. Seven-dataset English average reported at launch in','横轴范围为 0 至 6%，越低越好。数据为发布时七个英文数据集的平均值，见')} <a href="https://cohere.com/blog/transcribe-2">${t('Cohere’s Figure 1','Cohere 图 1')}</a>${t('. No synthetic order appears in those scores.','。上面的虚构订单没有参与这些结果的计算。')}</figcaption>
      </figure>
      <p>${t('The difference is 0.83 percentage points. On a different test, CHiME-6[@chime2020], the same announcement reports 13.26% for Transcribe 2[@coherepost]. Those conversations have multiple speakers and distant microphones. The change of test alters several conditions together. It cannot isolate a microphone effect or predict how often a courier goes to the wrong gate.', '两者差距为 0.83 个百分点。同一篇文章里，Transcribe 2 在另一项测试 CHiME-6[@chime2020] 上为 13.26%[@coherepost]。那里的录音包含多位说话人和远距离麦克风。换一套测试会同时改变多项条件，无法只分离出麦克风的作用，更不能推算配送员跑错门的概率。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Two normalizers have different jobs', '两套归一化规则各管什么？')}</h2>
      <p>${t('For a transcript, “five” and “5” may be interchangeable. A delivery form might need “05” preserved as a literal location code. The evaluator and the application can legitimately disagree. Keeping the original transcript beside the normalized fields lets you tell a recognition error from a conversion error later.', '在转写文本里，five 和 5 可以等价。配送表单里，“05”却可能是需要保留前导零的地点编码。评分程序和实际应用可以有不同的要求。把原始转写和转换后的字段并排存下来，事后才能分清错在识别还是格式转换。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Score the destination before dispatch', '出发前先核对目的地')}</h2>
      <p>${t('Choose a held-out set of representative instructions. Fix the word normalization rules in advance. Alongside WER, report exact matches for quantity, destination and time, then count orders where every required field is right. Compare the same recordings across systems and listen back to disagreements. A lower WER earns a trial. The field audit decides whether to change the workflow.', '留出一批能代表实际情况的指令，提前定好词级归一化规则。报告 WER 时，另列数量、地点、时间三个字段的精确匹配率，再统计所有必填项都正确的订单比例。让不同系统处理同一批录音，逐条回听分歧。词错误率更低值得试用，是否改变流程则看字段复核结果。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
