import {field, lab, story, bars} from './_field.mjs'

export const meta = t => field(t, 'spatial-nav', ['Object navigation', '目标导航'],
  ['Should the robot go back for a second look?', '机器人该回头再看一眼吗？'],
  ['A yellow mug, four side rooms and eight moves. Try to find it before spending your entire budget looking around.', '一只黄杯子、四间侧室、八次机会。试着在四处张望花光预算之前找到它。'],
  ['Search the hallway', '去走廊找杯子'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['hall', ['You walked past it', '刚才路过了'],
      ['There is a yellow mug somewhere along this corridor. The robot has already driven past two doors. Its map can honestly say “visited” for both locations. It can also honestly say “I have no idea what was on either shelf.” That gap between occupying a place and seeing what matters there is where we would start debugging a search policy.',
       '走廊边的某个房间里放着一只黄杯子。机器人已经经过两扇门。在地图上把两处标成“到过”，完全诚实。说“两个架子上放了什么我都不知道”，也完全诚实。要排查搜索策略，我们会从走到某处和看清那里究竟有什么之间的落差入手。'],
      lab(t('Eight actions to spot the mug','用八次行动找到杯子'),`
        <p>${t('You start at C. Move one door or look into the current room. Both cost one action. Your record remembers checked rooms. The mug stays put until you change layouts.', '从 C 出发，一次可以走到隔壁门口，或探看面前的房间，都花一次行动。看过的房间会留下记录。换布局之前杯子不会挪动。')}</p>
        <svg class="field-scene" viewBox="0 0 440 210" aria-hidden="true" id="hall-map"></svg>
        <div class="choices" id="hall-actions">
          <button id="west">← ${t('Left','左移')}</button><button id="peek">${t('Look inside','往里看')}</button><button id="east">${t('Right','右移')} →</button>
        </div>
        <div id="hall-record"></div>
        <div class="choices"><button id="retry-hall">${t('Try again','再试一次')}</button><button id="other-hall">${t('Next layout','换布局')}</button></div>`,
        t('Our hallway puzzle uses a simple action budget. It ends when you spot the mug, with no grasp required. The benchmark in the paper has continuous environments and different success criteria.', '自制走廊游戏用行动次数计费，看到杯子就结束，无须抓取。论文中的基准使用连续环境，成功条件也不同。')),
      ['Try a policy that checks every door on the first pass. Now walk to the far end without looking and search on the return. A scan may give a useful answer, repeat a fact you already know, or save a long detour. Giving each scan the same reward ignores the difference between those cases.',
       '试试每到一扇门就看一眼。再试试一路走到尽头，回程才开始找。转头这一下，可能拿到新答案，可能重复已有信息，也可能省掉很长的回头路。每转一次都给同样奖励，就忽略了这些区别。']],
    ['map', ['A map of what remains uncertain', '给没看清的地方画地图'],
      ['In the December 5 preprint, <a href="https://arxiv.org/abs/2612.08660">SpatialNav</a> keeps a spatial exploration score and can put earlier waypoints back on the candidate list. Along the way it chooses extra viewing directions by weighing likely information against the cost of rotating. Overlap matters because two nearby turns can reveal much the same patch of floor.',
       '12 月 5 日发布的 <a href="https://arxiv.org/abs/2612.08660">SpatialNav</a> 给空间打探索分，能把以前到过的路点重新列入候选。在移动途中，它还会权衡可能得到的信息和旋转成本，决定多朝哪里看。视野重叠也得算进去，相邻两次转头可能只看到同一块地板。'],
      bars(t('What if looking around were free?', '假如决策时不计转头成本？'),[
        [t('No active scans','不主动观察'),61.8,true],
        [t('Ignore turn cost','忽略旋转代价'),56.7,true],
        [t('Full policy','完整策略'),70.1]
      ],t('HM3D[@2109.08238] success, <a href="https://arxiv.org/html/2612.08660v1#S4.T2">Table 2</a>. Ignoring cost changes the choice of scans. The environment still charges actions for them.', 'HM3D[@2109.08238] 成功率，见<a href="https://arxiv.org/html/2612.08660v1#S4.T2">表 2</a>。忽略代价改变了观察决策，环境仍然会扣掉行动次数。'))],
    ['insight', ['The price of curiosity', '好奇心要花几步'],
      ['Try this route in the puzzle. Look into C, walk right, check D, then turn back through C to check B and A in order. Four moves and four looks guarantee a find, even if the mug sits in the last room. Spend just one extra action checking C on the return and the guarantee disappears. You will reach A with no budget left to look in. The map can be complete even when the search is unfinished.',
       '在谜题里试这条路线。先看 C，向右走，查 D，再经过 C 折返，依次查 B 和 A。四次移动加四次观察，即使杯子在最后一间也一定能找到。回程多花一次机会再查 C，这个保证就没了。你会走到 A 门口，却没有机会往里看。地图能画全，搜索仍然没做完。'],
      ['The cost-blind variant averages 148.5 additional 30-degree turns. The full policy averages 66.5. The intriguing comparison is against making no active scans at all. Looking around indiscriminately performs worse here. Running out of actions is one plausible explanation, though these aggregate rows cannot identify the exact failure in any episode.',
       '不计代价的版本平均多转 148.5 次，每次 30°，完整策略则是 66.5 次。最有意思的对照是彻底关掉主动观察。这里，不加节制地看反而更差。行动次数耗尽是一种合理解释，但汇总表没法替每一局失败定因。'],
      ['We would give the map two layers. One records where the robot has been. The other records whether it had a good angle on a shelf. Returning to a familiar place with an unanswered question then becomes a sensible action.',
       '我们会给地图分两层。一层记走过哪里，另一层记有没有从合适的角度看过架子。带着没回答的问题回到熟悉的地方，这时就成了合理的选择。']],
    ['takeaway', ['Time the first sighting', '记下第一次看见的时刻'],
      ['Log the first frame that reveals the target, the first pass within viewing range and the number of repeated scans. A large delay between passing and seeing points to camera direction. Never getting close calls for a route change.',
       '记下第一次拍到目标、第一次经过可视范围的时刻，以及重复观察次数。路过很久才看到，先查镜头朝向。一直没走近，就先改路线。']]
  ])
}
