import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/mintzero/',
  title: t('Eight LoRA jobs and a very long queue', '八份 LoRA 任务排起了长队'),
  description: t('Reassign four short requests and four long ones. Then check whether a throughput win translates to a shorter wait for each customer.', '把四个短请求和四个长请求重新安排一次。再看看，整机吞吐提高时，每位用户都能更早拿到结果吗？'),
  date: '2026-12-27', group: 'models', kind: t('Training', '训练系统'), authors: 'VI-Lab',
  demo: {id: 'adapter-lab', label: t('Dispatch the jobs', '分配任务')},
  image: 'mintzero', cover: 'mintzero', alt: '',
  script: 'series/models/mintzero', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('Independent jobs', '独立任务'),
    mechanism: t('Idle time', '空等时间'),
    insight: t('Throughput', '吞吐与等待'),
    takeaway: t('A service test', '服务测试')
  }
  const body = `
    <section id="question">
      <h2>${t('One set of weights, several customers', '同一份权重，好几位客户')}</h2>
      <p>${t('One customer is adapting a model to short receipts. Another is fine-tuning it on long legal documents. They can share the frozen backbone while each trains a small set of extra matrices called a LoRA[@2106.09685] adapter. Now imagine making every worker stop at the same point in the network, waiting for the longest document to catch up.', '一位客户在用短收据适配模型，另一位客户拿长文档做微调。他们可以共用冻结的主干，各自训练一小组额外矩阵，也就是 LoRA[@2106.09685] 适配器。现在想象一下，每个工人都必须在网络中的同一个位置停下，等待处理最长文档的同伴赶过来。')}</p>
      <p>${t('<a href="https://arxiv.org/abs/2612.15016">MintZero, submitted on December 9, 2026</a>, starts from an observation about dependencies. If two customers never update the same parameters, one can make progress while the other is busy. Each GPU fetches frozen weight shards from peers without asking those peers to join a collective operation. The small adapter gradients travel to host memory for updates.', '<a href="https://arxiv.org/abs/2612.15016">2026 年 12 月 9 日提交的 MintZero 论文</a>从一条依赖关系入手。如果两位客户从不更新同一批参数，一方忙碌时，另一方就可以继续推进。每张 GPU 从其他卡读取冻结的权重分片，无需对方同步参加集体通信。体积较小的适配器梯度则送到主机内存更新。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('How much does a barrier cost?', '一次同步会多等多久？')}</h2>
      <p>${t('Try eight independent jobs on four workers. In the first schedule the workers start four jobs together and wait until all four finish. In the second schedule the next job goes to the first free worker. Change the order while keeping the total amount of work fixed.', '让四个工人处理八项独立工作。第一种排法每四项同时开工，全部完成才启动下一组。第二种排法让最先空下来的工人直接接下一项。保持工作量不变，试试只调整顺序。')}</p>
      <figure class="experiment model-lab" id="adapter-lab">
        <h3>${t('Make the gap disappear','让两种排法同时完工')}</h3>
        ${select('queue',t('Queue order','队列顺序'),[t('Mixed pairs','长短交错'),t('Long jobs first','长任务优先'),t('Short jobs first','短任务优先')])}
        ${range('long-job',t('Duration of a long job','长任务用时'),1,9,5)}
        <div class="adapter-rows"></div>
        <p id="finished" class="model-answer" aria-live="polite"></p>
        <figcaption>${t('Orange is a long job, blue a one-unit job. Each row is one worker. Gray shows idle time before that schedule completes. Both plots end their scale at the slower finish. This queue model ignores data movement and dependencies within a customer’s training session.', '橙色代表长任务，蓝色代表用时一个单位的短任务。每一行是一名工人，灰色为该排法完工前的空闲时间。两图用相同的时间尺度。教学排程忽略搬运成本和同一客户训练会话中的依赖。')}</figcaption>
      </figure>
      <p>${t('With long jobs of five units, the mixed queue takes ten units in two synchronized waves. The last two long jobs in the open queue start at times one and two, so the final worker finishes at seven. Put all the long jobs first and the two schedules both finish in six. Knowing the work distribution can matter as much as removing the barrier.', '长任务耗时五个单位时，交错排队要用两轮同步，共花十个单位。改成空闲即接单后，最后两项长任务分别在第 1、2 个时间单位启动，整批在第 7 个单位结束。把长任务全部排在前面，两种排法都能在六个单位内完成。知道工作量怎样分布，有时与取消同步同样重要。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A faster cluster can have slower customers', '集群更快，用户却等得更久')}</h2>
      ${bars(t('Throughput relative to synchronous FSDP2','相对同步 FSDP2 的吞吐'),[
        [t('1 session · 8 samples','1 个会话 · 8 条样本'),1.02,'1.02×'],
        [t('16 sessions · 8 samples','16 个会话 · 8 条样本'),1.90,'1.90×'],
        [t('16 sessions · 2 samples','16 个会话 · 2 条样本'),4.94,'4.94×',true],
        [t('32 sessions · 2 samples','32 个会话 · 2 条样本'),5.58,'5.58×',true]
      ],t('Table 2. Qwen3.5-9B on eight H20 GPUs, LoRA rank 32 and maximum sequence length 64K. Sample counts are per request. Fewer samples than GPUs can leave ranks without distinct inputs.', '表 2，Qwen3.5-9B，八张 H20，LoRA 秩 32，最大序列长度 64K。样本数按每次请求计。当样本比显卡少，有的卡分不到独立输入。') + ' [@2612.15016]')}
      <p>${t('The 5.58× result depends on a particular baseline. Across the paper’s concurrent comparisons with a stronger FSDP2 setup that already packs sessions and overlaps host updates, the advantage spans 1.04× to 1.45×. Much of the opportunity was in how the work got assigned.', '5.58 倍这个结果依赖特定基线。换成已经能把不同会话合批、并在后台执行主机更新的强化版 FSDP2，论文在并发测试中观察到的优势范围是 1.04 至 1.45 倍。工作如何分配，本身就提供了很大一部分优化空间。')}</p>
      <p>${t('Look at <a href="https://arxiv.org/html/2612.15016v1">Table 2</a> again for Qwen3.8-27B, eight GPUs, 16 sessions and eight samples per request. Throughput improves 1.85×, but the ratio of baseline to MintZero mean completion time is 0.95. The cluster processed more tokens per second while an average session took about 5% longer.', '再看<a href="https://arxiv.org/html/2612.15016v1">表 2</a>中 Qwen3.8-27B、八张卡、16 个会话、每请求八条样本的设置。吞吐达到 1.85 倍，而基线平均完成时间除以 MintZero 的平均完成时间是 0.95。每秒处理的词元更多，单个会话平均却多等了约 5%。')}</p>
      <p>${t('One clue is the order in which sessions finish. Clearing a large backlog quickly can leave a small request behind it. We would ask for the distribution of individual waits before assuming that a higher token rate improves every customer’s experience.', '一个线索是各个会话完成的顺序。快速消化大批积压任务时，一个小请求仍可能被排在后面。要判断词元速率提高能否让每个用户都受益，我们还想看看每个请求各自等了多久。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Track the last receipt', '盯住最后一张收据')}</h3>
      <p>${t('Replay the same arrivals with session IDs intact. Report aggregate throughput alongside median and tail completion times for each length group. We would also check which adapter update each job read. A scheduler that trains on stale weights has quietly changed the experiment.', '按原来的到达顺序重放请求，保留会话编号。除了总吞吐，还要按长度分组报告完成时间的中位数和尾部表现。我们也会检查每项工作读取的是哪一版适配器。如果调度器用了过期权重，实验条件已经悄悄变了。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
