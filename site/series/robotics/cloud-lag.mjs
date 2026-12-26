import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'cloud-lag', ['Cloud robotics', '云端机器人'],
  ['The robot gets one call a second. Who moves the hand?', '每秒只能问云端一次，谁来控制机械手？'],
  ['A reply can arrive on time with an outdated view. Move a cup between packets and see when the server catches up.', '消息按时到了，里面的场景却已经过期。在两次通信之间移动杯子，找出云端与本地看法不一致的那段时间。'],
  ['Move the cup', '挪动杯子'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['packets', ['A cup moves between calls', '两次通话之间'],
      ['You send a photograph of a red cup to a friend and ask where to put your hand. While the answer is on its way, someone moves the cup. The friend can still tell you to pick the red one. The exact hand position in the photograph is now bad advice. A single message contained two facts with very different lifetimes.',
       '你拍了一张红杯子的照片发给朋友，问手该伸到哪里。答复还在路上，有人挪动了杯子。朋友说“拿红的”依然有用，按照照片告诉你的下手位置却已经过期。同一条消息里，两条信息的有效期差了很多。'],
      ['The December 1 paper on <a href="https://arxiv.org/abs/2612.00984">Cloud-assisted Robot Control</a> puts a vision-language model on a server and a smaller policy near the robot. The server sends compressed internal features. The local policy uses them alongside a fresh observation to make actions. Both sides are trained together with simulated delay. The features are learned vectors, so the friend’s sentence is only an analogy.',
       '12 月 1 日的 <a href="https://arxiv.org/abs/2612.00984">Cloud-assisted Robot Control</a> 研究在服务器上运行视觉语言模型，在机器人一侧放一个小策略。云端传回压缩后的内部特征，本地策略把它们和新观测一起用来生成动作。两端在模拟延迟下共同训练。特征是学出来的向量，朋友那句话只是便于理解的比喻。'],
      lab(t('When does the new location reach the robot?', '新位置什么时候才能传回来？'),`
        <p>${t('The cup jumps from left to right. Dots mark outgoing frames and returning messages. Move it just before and just after the one-second mark.', '杯子从左边跳到右边。圆点分别表示发出的画面和收到的消息。把挪动时间调到一秒前后试试。')}</p>
        <div id="packet-lines"></div>
        ${range('when',t('Cup moves at','挪动时刻'),50,1950,1050,' ms',50)}
        ${range('roundtrip',t('Return delay','返回延迟'),50,750,150,' ms',50)}
        ${range('period',t('Send every','发送间隔'),200,1000,1000,' ms',100)}`,
        t('Illustration with a fixed return delay and instantaneous local sensing. Motion on a send tick happens immediately before capture. The shaded band ends at the first reply based on the new scene.', '示意模型假设返回延迟固定、本地即时感知。若移动和发送同刻发生，先移动再拍摄。色带终点是第一条基于新场景的回信到达时刻。')),
      ['With a one-second interval and 150 milliseconds of delay, a move at 950 milliseconds gets reported at 1,150. A move at 1,050 waits until 2,150. Shifting the disturbance by a tenth of a second increases the blind interval by nine tenths. The network has not slowed down at all.',
       '当间隔一秒、返回延迟 150 毫秒时，在 950 毫秒挪动，1,150 毫秒就能收到新消息。在 1,050 毫秒挪动，却要等到 2,150 毫秒。干扰时间只推迟十分之一秒，盲区却长了十分之九秒。网络根本没有变慢。']],
    ['traffic', ['What travels on the wire', '线路上跑的是什么'],
      bars(t('One CRC message in each direction','CRC 一次通信的双向数据量'),[
        [t('Robot to server','机器人到云端'),132],[t('Server to robot','云端到机器人'),1.34,true]
      ],t('Serialized sizes without headers, <a href="https://arxiv.org/html/2612.00984v1#S4.T2">Table II</a>. The upload includes two losslessly compressed images. The return carries a compressed representation.', '序列化后、不含包头的大小，见<a href="https://arxiv.org/html/2612.00984v1#S4.T2">表 II</a>。上传包含两张无损压缩的图像，回传的是压缩表征。'),132,' kB'),
      ['The server reply is tiny, but each additional query also sends two images uphill. The authors report 91% success on simulated LIBERO-Long[@2306.03310] at one query per second under both emulated network conditions. Those experiments ran the two sides on separate GPUs. They do not establish the same timing on an embedded board.',
       '云端回复很小，但每多问一次也得再上传两张图。作者在 LIBERO-Long[@2306.03310] 仿真里，每秒查询一次，两种模拟网络条件下都报告了 91% 的成功率。评测把两端放在不同 GPU 上，这个结果无法保证嵌入式板卡也有同样的时序。']],
    ['insight', ['Staleness has two clocks', '旧消息有两只钟'],
      ['A quick bandwidth calculation shows the price of asking more often. With one call per second, the table gives 132 kilobytes per second of outgoing data before headers. With five calls, that becomes 660. Even a magical compressor that erased every reply could not undo the extra 528 kilobytes sent each second. For this setup, changing the camera upload deserves a place in the same experiment as compressing the answer.',
       '粗算带宽就知道多问几次的代价。每秒一次，按表里数字，上行每秒 132 千字节，尚未计包头。每秒五次，就变成 660 千字节。即便有个神奇的压缩器把所有回信都变成零字节，也抵不掉每秒多传的 528 千字节。在这个设置中，怎么上传相机画面，值得和怎么压缩答案一起测。'],
      ['We would measure the wait until the next useful photograph separately from its return trip. Optimizing server inference by another ten milliseconds may leave the dominant wait untouched. A local view can help if the cup moves. Whether it helps if the requested object changes is a more demanding test of what the returned features carry.',
       '我们会把“等下一张有用的照片”和“等照片对应的答复”分开计时。服务器再快十毫秒，最长的那段等待可能纹丝不动。杯子挪了位置，本地新画面也许能补救。假若换掉的是要拿的目标，就更能检验回传特征里究竟装了什么。']],
    ['takeaway', ['Move the cup twice', '在上传前后各挪一次'],
      ['In a simulator, replay the same disturbance immediately before and after each upload boundary. Record time to the first corrected action, upload volume and task success together. A reply timestamp alone cannot tell you when the hand changed course.',
       '在仿真器里，紧贴每次上传的前后两侧重放同一个扰动。把首次纠正动作的时间、上传量和任务成功率一起记下来。单看回包时间，无法知道手在什么时候改了方向。']]
  ])
}
