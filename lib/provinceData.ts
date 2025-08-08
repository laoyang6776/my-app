// 各省份盗窃罪数额认定标准
export interface ProvinceStandard {
  code: string
  name: string
  standards: {
    large: number        // 数额较大标准（元）
    huge: number         // 数额巨大标准（元）
    extremely: number    // 数额特别巨大标准（元）
  }
}

export const provinceStandards: ProvinceStandard[] = [
  {
    code: "BJ",
    name: "北京市",
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "SH", 
    name: "上海市",
    standards: { large: 5000, huge: 50000, extremely: 500000 }
  },
  {
    code: "GD",
    name: "广东省", 
    standards: { large: 3000, huge: 100000, extremely: 500000 }
  },
  {
    code: "ZJ",
    name: "浙江省",
    standards: { large: 4000, huge: 60000, extremely: 400000 }
  },
  {
    code: "JS",
    name: "江苏省", 
    standards: { large: 2000, huge: 50000, extremely: 400000 }
  },
  {
    code: "SD",
    name: "山东省",
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "HN",
    name: "河南省",
    standards: { large: 1000, huge: 50000, extremely: 300000 }
  },
  {
    code: "HB",
    name: "河北省", 
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "SC",
    name: "四川省",
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "HUB",
    name: "湖北省",
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "HUN",
    name: "湖南省", 
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "FJ",
    name: "福建省",
    standards: { large: 3000, huge: 80000, extremely: 400000 }
  },
  {
    code: "AH",
    name: "安徽省",
    standards: { large: 2000, huge: 50000, extremely: 350000 }
  },
  {
    code: "JX",
    name: "江西省", 
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "LN",
    name: "辽宁省",
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "SX",
    name: "山西省",
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "SN",
    name: "陕西省", 
    standards: { large: 1500, huge: 50000, extremely: 300000 }
  },
  {
    code: "JL",
    name: "吉林省",
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "HLJ",
    name: "黑龙江省",
    standards: { large: 2000, huge: 60000, extremely: 400000 }
  },
  {
    code: "DEFAULT",
    name: "其他地区（参考标准）",
    standards: { large: 3000, huge: 50000, extremely: 300000 }
  }
]

// 专业术语解释（精简版）
export const legalTerms = {
  recidivism: {
    title: "累犯",
    explanation: "刑满释放后5年内再犯"
  },
  organizedCrime: {
    title: "有组织犯罪",
    explanation: "三人以上团伙·有预谋·多次作案"
  },
  violentHistory: {
    title: "暴力犯罪史",
    explanation: "杀人·伤害·抢劫·强奸等重罪"
  },
  burglary: {
    title: "入户盗窃",
    explanation: "非法进入他人住所实施盗窃"
  },
  pickpocketing: {
    title: "扒窃",
    explanation: "在公共场所盗窃他人随身财物"
  },
  weaponTheft: {
    title: "携带凶器盗窃",
    explanation: "携带刀具·枪支·爆炸物等"
  },
  confession: {
    title: "自首",
    explanation: "主动投案·如实供述罪行"
  },
  cooperation: {
    title: "坦白/配合调查",
    explanation: "如实供述·积极配合·协助破案"
  },
  forgiveness: {
    title: "取得被害人谅解",
    explanation: "退赔损失·赔礼道歉·获得原谅"
  },
  juvenile: {
    title: "未成年人犯罪",
    explanation: "14-18周岁·应当从轻处罚"
  }
}