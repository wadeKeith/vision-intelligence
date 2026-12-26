import {article} from '../../layout.mjs'
import {select, result, bars} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/beyond-recall/',
  title: t('Three photos, one desk and the missing dates', '三张照片、一张桌子和消失的日期'),
  description: t('Three photos show the same desk on different days. Give a memory system the right image but take away the dates. What can it still tell you?', '三张照片拍下了不同日期的同一张桌子。把正确照片交给记忆系统，却拿走日期，它还能回答什么？'),
  kind: t('Visual memory', '视觉记忆'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'beyond-recall', cover: 'beyond-recall', alt: '',
  script: 'series/agents/beyond-recall', style: 'series/agents/figures',
  demo: {id: 'album', label: t('Open the album', '打开相册')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    'album-case': t('An old desk', '旧工位'),
    insight: t('Access and use', '找回与使用'),
    takeaway: t('A repair test', '修复实验')
  }
  const body = `
    <section id="album-case">
      <h2>${t('Where was the key last seen?', '最后一次见到钥匙时，它在哪个托盘里？')}</h2>
      <p>${t('You are leaving the lab and someone asks where you last saw the cabinet key. Your assistant finds three photographs of the desk. They are all relevant. They all show the key. They also disagree. One photograph answers the question and the other two answer it beautifully for the wrong date.', '你正准备离开实验室，同事问你最后一次看到柜门钥匙是在什么位置。助手找回了三张工位照片，每张都相关，每张都拍到了钥匙，可答案并不一致。只有一张能回答这个问题，另外两张在各自的拍摄日期也完全正确。')}</p>
      <p>${t('Look at the album in the order returned by a search. Which tray contained the key at the latest recorded time? You can ask for captions, pictures, or their timestamps. Try getting it right before asking whether you had enough information to know.', '下面是按检索顺序排列的相册。最近一次记录里，钥匙放在什么颜色的托盘中？可以选择看图注、看照片，或者取回时间戳。先尝试作答，再想想手头的证据是否真的足够。')}</p>
      <figure class="experiment ag" id="album">
        <h3>${t('Find the most recent tray','找出最近一次记录里的托盘')}</h3>
        ${select('format',t('What did search return?', '检索返回了什么？'),[['picture',t('Images','图像')],['caption',t('Captions','图注')]])}
        <label class="ag-check"><input type="checkbox" id="dates">${t('Include timestamps','附带时间戳')}</label>
        <div class="ag-album">
          ${[['16',0],['09',0],['22',1]].map(([day,pos]) => `<div>
            <svg viewBox="0 0 164 112" role="img" aria-label="${pos?t('Key on orange tray','钥匙在橙盘'):t('Key on blue tray','钥匙在蓝盘')}">
              <rect width="164" height="112" rx="9" fill="#d3dfe9"/>
              <rect x="8" y="14" width="70" height="84" rx="9" fill="#275ac6"/>
              <rect x="86" y="14" width="70" height="84" rx="9" fill="#cf510d"/>
              <g transform="translate(${pos ? 120 : 43} 54) rotate(31)" stroke="white" stroke-width="7" fill="none">
                <circle cy="-14" r="10"/><path d="M0-4V25H13M0 13H10"/>
              </g>
            </svg>
            <small hidden>${t('Key in a tray','托盘里有钥匙')}</small>
            <b data-day="${day}">—</b>
          </div>`).join('')}
        </div>
        <div class="choices" role="group" aria-label="${t('Your answer','你的选择')}">
          <button data-guess="blue" aria-pressed="false">${t('Blue','蓝盘')}</button>
          <button data-guess="orange" aria-pressed="false">${t('Orange','橙盘')}</button>
          <button data-guess="unknown" aria-pressed="false">${t('Need more evidence','证据不够')}</button>
        </div>
        ${result}
        <figcaption>${t('A constructed album with one photo per day shown. Captions deliberately omit color. The retrieval order is unrelated to time.','教学相册，每个所示日期只有一张照片。图注故意省略颜色，检索顺序不代表拍摄顺序。')}</figcaption>
      </figure>
      <p>${t('The two blue trays make a persuasive majority. The orange tray wins on recency. Giving a reader captions and dates preserves the ordering but loses the distinction between the trays. Giving the reader photographs without dates preserves the distinction and loses the ordering. The same three memory records support different conclusions depending on what survives delivery.', '蓝色托盘出现两次，按多数投票颇有说服力。按时间看，橙色托盘才是最近一次。只有图注和日期时，先后次序保住了，托盘之间的差异却消失了。只有照片没有日期时，情况正好相反。同样三条记忆，交付时保留了哪些信息，决定了读者可以得出什么结论。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Where does the evidence disappear?', '证据在哪一步消失了？')}</h2>
      <p>${t('The <a href="https://arxiv.org/html/2612.18117v1">Beyond Recall preprint</a> of December 11, 2026 follows multimodal evidence through 23,775 time-stamped sessions. Its 1,269 questions cover 11 tasks across retrieval, reasoning and memory management. Some answers require combining records. Some require understanding that a later record changes the meaning of an earlier one.', '2026 年 12 月 11 日发布的 <a href="https://arxiv.org/html/2612.18117v1">Beyond Recall 预印本</a>研究了分布在 23,775 段带时间戳会话中的多模态证据。1,269 个问题覆盖检索、推理和记忆管理三类共 11 项任务。有的问题需要合并多条记录，有的则要理解后来的一条记录如何改变早先信息的含义。')}</p>
      <figure class="ag">
        <h3>${t('Four questions about seven systems','关于七套系统的四个问题')}</h3>
        ${bars([[t('At least one evidence hit','至少命中一项证据'),89.45],[t('All annotated evidence accessed','触及全部标注证据'),70.02],[t('Correct answers overall','整体答对'),36.59,'sun'],[t('Correct given complete access','证据齐全时答对'),40.69,'sea']])}
        <figcaption>${t('Table 3 and its analysis. Means across seven retrieval and memory configurations. The last row conditions on complete access within each system. Some systems use a session-level proxy for access.', '据论文表 3 及其分析。数字是七种检索与记忆配置的平均值。末行在每个系统内部仅统计证据齐全的样本。部分系统用会话层面的命中作为近似。')} [@2612.18117]</figcaption>
      </figure>
      <p>${t('It is tempting to subtract 40.69 from 70.02 and call the difference a reasoning loss. That would compare a fraction of all questions with a fraction of a selected subset. A system can also find evidence more often on easier questions. The conditional figure tells us where to inspect mistakes, but it cannot predict how much a perfect retriever would help.', '很容易把 70.02 减去 40.69，再把差值叫作推理损失。可是前者的分母是所有问题，后者只看筛选过的子集。系统也可能更容易在简单题上找到完整证据。条件正确率能提醒我们去哪里查错误，却无法预告完美检索器能提高多少分。')}</p>
      <p>${t('The pattern even changes by medium. In Table 5, full-context captions score 55.71% on chart questions against 32.86% for the multimodal context. On video questions the order reverses, 24.17% versus 32.50%. These are results for the tested pipelines and question sets. A caption can make a label easy to find or erase a detail forever.', '不同媒介上的表现甚至会反转。表 5 里，完整上下文使用图注时，图表题得分为 55.71%，多模态版本为 32.86%。视频题则分别为 24.17% 和 32.50%。结果受这组处理流程和题目影响。图注可能让某个标签更容易找到，也可能永久抹掉一个细节。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Change one field at a time', '一次只补回一个字段')}</h2>
      <p>${t('We would replay a failed query with the very same records in the very same order. Restore only timestamps, then only original pixels, then both. Keep a copy of what actually reached the model. If success requires both repairs, a headline about retrieval recall would have hidden the interaction that matters.', '我们会对一次失败的查询做配对回放，保留同样的记录和顺序。先只补时间戳，再只补原始图像，最后两者都补。每次都保存模型实际收到的内容。如果两项一起修才有效，只盯着检索召回率就会漏掉最关键的相互作用。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
