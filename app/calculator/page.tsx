'use client'

import { useState } from 'react'
import { provinceStandards, type ProvinceStandard } from '@/lib/provinceData'


interface CalculatorResult {
  minimumSentence: number
  maximumSentence: number
  description: string
  legalBasis: string
  factors: string[]
  recommendation: string
}

export default function TheftSentencingCalculator() {
  // 基础信息
  const [selectedProvince, setSelectedProvince] = useState<string>("DEFAULT")
  const [theftAmount, setTheftAmount] = useState<string>("")
  const [priorConvictions, setPriorConvictions] = useState<number>(0)
  
  // 加重情节
  const [isViolentHistory, setIsViolentHistory] = useState<boolean>(false)
  const [isOrganizedCrime, setIsOrganizedCrime] = useState<boolean>(false)
  const [isRecidivism, setIsRecidivism] = useState<boolean>(false)
  const [isBurglary, setIsBurglary] = useState<boolean>(false)
  const [isPickpocketing, setIsPickpocketing] = useState<boolean>(false)
  const [isWeaponTheft, setIsWeaponTheft] = useState<boolean>(false)
  
  // 从轻/减轻情节
  const [hasConfession, setHasConfession] = useState<boolean>(false)
  const [hasCooperation, setHasCooperation] = useState<boolean>(false)
  const [hasRestitution, setHasRestitution] = useState<boolean>(false)
  const [hasForgiveness, setHasForgiveness] = useState<boolean>(false)
  const [isJuvenile, setIsJuvenile] = useState<boolean>(false)
  
  const [result, setResult] = useState<CalculatorResult | null>(null)
  const [errors, setErrors] = useState<string[]>([])

  const validateInput = (): boolean => {
    const newErrors: string[] = []
    
    if (!theftAmount || Number(theftAmount) <= 0) {
      newErrors.push("请输入有效的盗窃金额")
    }
    
    if (Number(theftAmount) > 10000000) {
      newErrors.push("盗窃金额过大，请核实输入")
    }
    
    setErrors(newErrors)
    return newErrors.length === 0
  }

  const resetForm = () => {
    setSelectedProvince("DEFAULT")
    setTheftAmount("")
    setPriorConvictions(0)
    setIsViolentHistory(false)
    setIsOrganizedCrime(false)
    setIsRecidivism(false)
    setIsBurglary(false)
    setIsPickpocketing(false)
    setIsWeaponTheft(false)
    setHasConfession(false)
    setHasCooperation(false)
    setHasRestitution(false)
    setHasForgiveness(false)
    setIsJuvenile(false)
    setResult(null)
    setErrors([])
  }

  const calculateSentence = () => {
    if (!validateInput()) return
    
    const amount = Number(theftAmount)
    const province = provinceStandards.find(p => p.code === selectedProvince) || provinceStandards[provinceStandards.length - 1]
    
    let baseMinimum = 0
    let baseMaximum = 0
    let factors: string[] = []
    let description = ""
    let legalBasis = ""

    // 根据省份标准确定基础刑期
    if (amount < 1000) {
      baseMinimum = 0
      baseMaximum = 6
      description = "违法行为"
      legalBasis = "《治安管理处罚法》第四十九条"
      factors.push(`盗窃金额：${amount}元（未达到犯罪标准）`)
    } else if (amount < province.standards.large) {
      baseMinimum = 6
      baseMaximum = 12
      description = "盗窃罪（数额一般）"
      legalBasis = "《刑法》第二百六十四条"
      factors.push(`盗窃金额：${amount}元（一般数额，${province.name}标准）`)
    } else if (amount < province.standards.huge) {
      baseMinimum = 6
      baseMaximum = 36
      description = "盗窃罪（数额较大）"
      legalBasis = "《刑法》第二百六十四条第一款"
      factors.push(`盗窃金额：${amount}元（数额较大，${province.name}标准：${province.standards.large}元以上）`)
    } else if (amount < province.standards.extremely) {
      baseMinimum = 36
      baseMaximum = 120
      description = "盗窃罪（数额巨大）"
      legalBasis = "《刑法》第二百六十四条第二款"
      factors.push(`盗窃金额：${amount}元（数额巨大，${province.name}标准：${province.standards.huge}元以上）`)
    } else {
      baseMinimum = 120
      baseMaximum = 240
      description = "盗窃罪（数额特别巨大）"
      legalBasis = "《刑法》第二百六十四条第二款"
      factors.push(`盗窃金额：${amount}元（数额特别巨大，${province.name}标准：${province.standards.extremely}元以上）`)
    }

    // 特殊盗窃行为（无论数额大小都构成犯罪）
    if (isBurglary || isPickpocketing || isWeaponTheft) {
      if (baseMinimum < 6) {
        baseMinimum = 6
        baseMaximum = Math.max(baseMaximum, 36)
        description = "盗窃罪（特殊情形）"
        legalBasis = "《刑法》第二百六十四条"
      }
      
      if (isBurglary) factors.push("入户盗窃（无论数额大小均构成犯罪）")
      if (isPickpocketing) factors.push("扒窃（无论数额大小均构成犯罪）")
      if (isWeaponTheft) factors.push("携带凶器盗窃（无论数额大小均构成犯罪）")
    }

    // 前科记录影响
    if (priorConvictions > 0) {
      const increase = priorConvictions * 0.15
      baseMinimum += baseMinimum * increase
      baseMaximum += baseMaximum * increase
      factors.push(`前科记录：${priorConvictions}次（酌情从重处罚）`)
    }

    // 加重情节
    if (isViolentHistory) {
      baseMinimum += baseMinimum * 0.2
      baseMaximum += baseMaximum * 0.2
      factors.push("有暴力犯罪史（酌情从重处罚）")
    }

    if (isOrganizedCrime) {
      baseMinimum += baseMinimum * 0.3
      baseMaximum += baseMaximum * 0.3
      factors.push("有组织犯罪（酌情从重处罚）")
    }

    if (isRecidivism) {
      baseMinimum += baseMinimum * 0.5
      baseMaximum += baseMaximum * 0.5
      factors.push("累犯（应当从重处罚）")
    }

    // 从轻/减轻情节
    let mitigationCount = 0
    
    if (hasConfession) {
      baseMinimum -= baseMinimum * 0.2
      baseMaximum -= baseMaximum * 0.2
      factors.push("自首（可以从轻或减轻处罚）")
      mitigationCount++
    }

    if (hasCooperation) {
      baseMinimum -= baseMinimum * 0.15
      baseMaximum -= baseMaximum * 0.15
      factors.push("坦白/配合调查（可以从轻处罚）")
      mitigationCount++
    }

    if (hasRestitution) {
      baseMinimum -= baseMinimum * 0.25
      baseMaximum -= baseMaximum * 0.25
      factors.push("主动退赃（可以酌情从轻处罚）")
      mitigationCount++
    }

    if (hasForgiveness) {
      baseMinimum -= baseMinimum * 0.2
      baseMaximum -= baseMaximum * 0.2
      factors.push("取得被害人谅解（可以酌情从轻处罚）")
      mitigationCount++
    }

    if (isJuvenile) {
      baseMinimum -= baseMinimum * 0.3
      baseMaximum -= baseMaximum * 0.3
      factors.push("未成年人犯罪（应当从轻或减轻处罚）")
      mitigationCount++
    }

    // 确保刑期不为负数
    baseMinimum = Math.max(0, baseMinimum)
    baseMaximum = Math.max(baseMinimum, baseMaximum)

    // 生成法律建议
    let recommendation = ""
    if (baseMinimum === 0) {
      recommendation = "可能面临行政处罚，建议积极配合调查并主动承担责任。"
    } else if (mitigationCount >= 2) {
      recommendation = "存在多个从轻情节，可能适用缓刑或较轻刑罚，建议积极争取。"
    } else if (baseMinimum >= 36) {
      recommendation = "面临较重刑罚，强烈建议委托专业刑事辩护律师。"
    } else {
      recommendation = "建议积极配合调查，争取从轻处罚，并考虑寻求法律援助。"
    }

    setResult({
      minimumSentence: Math.round(baseMinimum),
      maximumSentence: Math.round(baseMaximum),
      description,
      legalBasis,
      factors,
      recommendation
    })
  }

  const formatSentence = (months: number): string => {
    if (months === 0) return "行政处罚"
    if (months < 12) return `${months}个月有期徒刑`
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12
    if (remainingMonths === 0) return `${years}年有期徒刑`
    return `${years}年${remainingMonths}个月有期徒刑`
  }

  const getLegalDescription = (result: CalculatorResult): string => {
    if (result.minimumSentence === 0) {
      return "可能面临治安管理处罚，包括警告、罚款或行政拘留"
    }
    
    if (result.maximumSentence <= 6) {
      return "可能被判处拘役或管制，并可能适用缓刑"
    }
    
    if (result.maximumSentence <= 36) {
      return "可能被判处三年以下有期徒刑、拘役或者管制，并处或者单处罚金"
    }
    
    if (result.maximumSentence <= 120) {
      return "可能被判处三年以上十年以下有期徒刑，并处罚金"
    }
    
    return "可能被判处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            盗窃刑期计算器
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
            基于各地区法律条文的参考性刑期计算工具
          </p>
          <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg p-3 max-w-2xl mx-auto">
            <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
              ⚠️ 本结果仅供参考，不具有法律效力，请咨询专业律师
            </p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="grid gap-8">
            {/* 省份选择 */}
            <div className="space-y-3">
              <label htmlFor="province" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                ⭐ 选择省份/地区（重要：不同地区标准不同）
              </label>
              <select
                id="province"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-lg"
              >
                {provinceStandards.map((province) => (
                  <option key={province.code} value={province.code}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 盗窃金额输入 */}
            <div className="space-y-3">
              <label htmlFor="theftAmount" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                盗窃金额（元）
              </label>
              <input
                type="number"
                id="theftAmount"
                value={theftAmount}
                onChange={(e) => setTheftAmount(e.target.value)}
                placeholder="请输入盗窃金额"
                min="0"
                max="10000000"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-lg"
              />
              {errors.length > 0 && (
                <div className="text-red-600 text-sm">
                  {errors.map((error, index) => (
                    <p key={index}>• {error}</p>
                  ))}
                </div>
              )}
            </div>

            {/* 前科记录 */}
            <div className="space-y-3">
              <label htmlFor="priorConvictions" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                前科记录次数
              </label>
              <select
                id="priorConvictions"
                value={priorConvictions}
                onChange={(e) => setPriorConvictions(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-lg"
              >
                <option value={0}>无前科</option>
                <option value={1}>1次</option>
                <option value={2}>2次</option>
                <option value={3}>3次及以上</option>
              </select>
            </div>

            {/* 影响因素 */}
            <div className="space-y-6">
              <label className="block text-lg font-bold text-gray-900 dark:text-white">
                犯罪情节评估
              </label>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 加重情节 */}
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-red-600 dark:text-red-400 border-b border-red-200 dark:border-red-700 pb-2">
                    加重情节
                  </h4>
                  
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={isViolentHistory}
                        onChange={(e) => setIsViolentHistory(e.target.checked)}
                        className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        有暴力犯罪史
                      </span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={isOrganizedCrime}
                        onChange={(e) => setIsOrganizedCrime(e.target.checked)}
                        className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        有组织犯罪
                      </span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={isRecidivism}
                        onChange={(e) => setIsRecidivism(e.target.checked)}
                        className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        累犯
                      </span>
                    </label>

                    <div className="border-t border-red-200 dark:border-red-700 pt-3 mt-4">
                      <p className="text-xs text-red-600 dark:text-red-400 font-medium mb-3">特殊盗窃行为（无论数额均构成犯罪）</p>
                      
                      <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors mb-2">
                        <input
                          type="checkbox"
                          checked={isBurglary}
                          onChange={(e) => setIsBurglary(e.target.checked)}
                          className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          入户盗窃
                        </span>
                      </label>
                      
                      <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors mb-2">
                        <input
                          type="checkbox"
                          checked={isPickpocketing}
                          onChange={(e) => setIsPickpocketing(e.target.checked)}
                          className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          扒窃
                        </span>
                      </label>
                      
                      <label className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                        <input
                          type="checkbox"
                          checked={isWeaponTheft}
                          onChange={(e) => setIsWeaponTheft(e.target.checked)}
                          className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          携带凶器盗窃
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* 从轻/减轻情节 */}
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-green-600 dark:text-green-400 border-b border-green-200 dark:border-green-700 pb-2">
                    从轻/减轻情节
                  </h4>
                  
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={hasConfession}
                        onChange={(e) => setHasConfession(e.target.checked)}
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 dark:focus:ring-green-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        自首
                      </span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={hasCooperation}
                        onChange={(e) => setHasCooperation(e.target.checked)}
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 dark:focus:ring-green-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        坦白/配合调查
                      </span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={hasRestitution}
                        onChange={(e) => setHasRestitution(e.target.checked)}
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 dark:focus:ring-green-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">主动退赃</span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={hasForgiveness}
                        onChange={(e) => setHasForgiveness(e.target.checked)}
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 dark:focus:ring-green-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        取得被害人谅解
                      </span>
                    </label>
                    
                    <label className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                      <input
                        type="checkbox"
                        checked={isJuvenile}
                        onChange={(e) => setIsJuvenile(e.target.checked)}
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 dark:focus:ring-green-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        未成年人犯罪
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* 按钮组 */}
            <div className="flex gap-4">
              <button 
                onClick={calculateSentence}
                disabled={!theftAmount || Number(theftAmount) <= 0}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:transform-none text-lg"
              >
                计算刑期
              </button>
              
              <button 
                onClick={resetForm}
                className="px-8 py-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 font-semibold rounded-lg transition-colors text-lg"
              >
                重置
              </button>
            </div>

            {/* 计算结果 */}
            {result && (
              <div className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {result.description}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    法律依据：{result.legalBasis}
                  </p>
                  
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-blue-100 dark:border-blue-800 mb-6">
                    <div className="text-xl text-gray-700 dark:text-gray-300 mb-4">
                      <span className="font-semibold">预估刑期范围：</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold text-2xl">
                        {formatSentence(result.minimumSentence)} 至 {formatSentence(result.maximumSentence)}
                      </span>
                    </div>
                    
                    <div className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                      <span className="font-semibold">法律描述：</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {getLegalDescription(result)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">影响因素分析：</h4>
                  <div className="grid gap-3">
                    {result.factors.map((factor, index) => (
                      <div key={index} className="flex items-start bg-white dark:bg-gray-800 p-3 rounded-lg">
                        <span className="inline-block w-3 h-3 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700 dark:text-gray-300">{factor}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6">
                  <h5 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">律师建议</h5>
                  <p className="text-blue-700 dark:text-blue-300 leading-relaxed">
                    {result.recommendation}
                  </p>
                </div>
                
                <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <h5 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2 text-lg">重要免责声明</h5>
                      <div className="text-sm text-yellow-700 dark:text-yellow-300 leading-relaxed space-y-2">
                        <p>• 此计算器结果仅供参考，不具有法律效力</p>
                        <p>• 实际判决受具体案情、证据、辩护情况、法官自由裁量权等多因素影响</p>
                        <p>• 不同地区司法实践可能存在差异</p>
                        <p>• 强烈建议咨询专业刑事辩护律师获取准确法律建议</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 返回首页链接 */}
        <div className="text-center mt-8">
          <a 
            href="/" 
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回首页
          </a>
        </div>
      </div>
    </div>
  )
}