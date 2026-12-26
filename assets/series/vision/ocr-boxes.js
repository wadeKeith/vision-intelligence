import {el, lab, label, t} from './lab.js'

lab('ocr-boxes',({shift,reading,copies})=>{
  const ratio=(24-shift)/(24+shift)
  const match=Number(ratio>.5 && reading!==2)
  const total=1+copies
  el('prediction').setAttribute('y',52+2*shift)
  label('shift',shift+' / 24')
  el('iou').textContent=ratio.toFixed(3)
  el('tp').textContent=match+' / '+total
  el('hmean').textContent=Number((200*match/(1+total)).toFixed(1))+'%'
  el('failure').textContent=ratio<=.5 ?
    t('The polygon needs more than half overlap.', '交并比必须严格大于一半。') :
    !match ? t('The last character is a digit.', '最后一个字符被识别成了数字。') :
    copies ? t('The duplicate adds a false positive.', '重复的框多算一次误检。') :
      t('One reference and one matching box.', '一个标注区域，恰好匹配一次。')
})
