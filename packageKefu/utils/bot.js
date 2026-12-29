// 智能客服：知识库召回 + AI写作润色
const WXAPI = require('apifm-wxapi')

const NO_ANSWER = '抱歉，我暂时没有找到相关的答案。您可以换个说法再问一次，或点击下方“人工客服”“给我们留言”，我们会尽快帮您处理。'
const BUSY_ANSWER = '当前服务繁忙，请稍后再试。'
const POLL_INTERVAL = 1000
const POLL_TIMEOUT = 5 * 60 * 1000 // AI 回复最长等待时间
const KNOWLEDGE_TOP_N = 5
const KNOWLEDGE_MAX_LENGTH = 3000

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

// 召回知识库，没有匹配内容时返回空数组
async function recall(question) {
  const kbId = wx.getStorageSync('kbId')
  if (!kbId) {
    throw new Error('智能客服暂未开通，请使用下方“人工客服”或“给我们留言”。')
  }
  const res = await WXAPI.knowledgeSearch(kbId, wx.getStorageSync('kbApiKey') || '', question)
  if (res.code == 700) {
    return []
  }
  if (res.code != 0) {
    console.error('知识库召回失败', res)
    throw new Error('知识库暂时无法访问，请稍后再试。')
  }
  // 只取最相关的前几条，减少提交给 AI 的内容
  return (res.data || []).slice(0, KNOWLEDGE_TOP_N)
}

function buildPrompt(question, knowledge) {
  return '你是一名专业、亲切的智能客服。请严格依据下面【知识库内容】回答【用户问题】，' +
        '用简洁自然的口语组织答复；知识库内容里没有答案时，请如实告知暂时无法回答，不要编造。' +
        '请直接输出完整的答复内容。\n' +
        '【知识库内容】\n' + knowledge.join('\n') + '\n【用户问题】\n' + question
}

// AI写作是异步接口：先提交任务，再轮询结果（code 700 表示还在创作中）
async function polish(prompt, isCancelled) {
  const task = await WXAPI.volcesArkCreateChatCompletion(prompt)
  if (task.code != 0) {
    throw new Error(task.msg)
  }
  const deadline = Date.now() + POLL_TIMEOUT
  while (Date.now() < deadline) {
    await sleep(POLL_INTERVAL)
    if (isCancelled()) {
      return ''
    }
    const res = await WXAPI.volcesArkChatCompletionResult(task.data)
    if (res.code == 700) {
      continue
    }
    if (res.code != 0) {
      throw new Error(res.msg)
    }
    // data 是 JSON 字符串，其中 result 是最终回答的字符串数组
    const answer = (JSON.parse(res.data).result || []).join('\n').trim()
    if (!answer) {
      throw new Error('AI 回复内容为空')
    }
    return answer
  }
  throw new Error('AI 回复超时')
}

async function reply(question, isCancelled) {
  const knowledge = await recall(question)
  if (!knowledge.length) {
    return NO_ANSWER
  }
  // 召回期间用户已离开页面，不再提交 AI 任务
  if (isCancelled()) {
    return ''
  }
  try {
    return await polish(buildPrompt(question, knowledge), isCancelled)
  } catch (error) {
    // 超时或 AI 不可用时，不向用户展示知识库原文
    console.error('AI写作失败', error)
    return BUSY_ANSWER
  }
}

module.exports = { reply }
