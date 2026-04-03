const KEY_STORAGE = "xhs_openai_api_key";

const el = {
  apiKey: document.getElementById("apiKey"),
  saveKey: document.getElementById("saveKey"),
  clearKey: document.getElementById("clearKey"),
  toggleKey: document.getElementById("toggleKey"),
  topic: document.getElementById("topic"),
  audience: document.getElementById("audience"),
  tone: document.getElementById("tone"),
  length: document.getElementById("length"),
  extra: document.getElementById("extra"),
  model: document.getElementById("model"),
  generate: document.getElementById("generate"),
  result: document.getElementById("result"),
  copyBtn: document.getElementById("copyBtn"),
};

function readSavedKey() {
  const saved = localStorage.getItem(KEY_STORAGE);
  if (saved) {
    el.apiKey.value = saved;
  }
}

function setResult(text) {
  el.result.textContent = text;
  el.copyBtn.disabled = !text || text.startsWith("还没有内容");
}

function validateInput() {
  if (!el.apiKey.value.trim()) return "请先填写 API Key。";
  if (!el.topic.value.trim()) return "请先填写主题。";
  if (!el.audience.value.trim()) return "请先填写目标人群。";
  if (!el.model.value.trim()) return "请先填写模型名。";
  return "";
}

function buildPrompt() {
  return `请你作为小红书爆款文案助手，根据以下要求生成内容：\n\n主题：${el.topic.value.trim()}\n目标人群：${el.audience.value.trim()}\n语气风格：${el.tone.value}\n字数区间：${el.length.value}\n补充要求：${el.extra.value.trim() || "无"}\n\n输出格式（严格遵守）：\n【标题候选】给出3个\n【正文】给出1篇可直接发布的正文\n【标签】给出10个标签（含#）\n\n要求：\n1) 语言自然，不要AI腔\n2) 多给细节和场景\n3) 不要虚假承诺、违规表述\n4) 结尾带一个互动问题`;
}

async function generateNote() {
  const error = validateInput();
  if (error) {
    setResult(error);
    return;
  }

  el.generate.disabled = true;
  setResult("生成中，请稍候...");

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${el.apiKey.value.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: el.model.value.trim(),
        input: [
          {
            role: "system",
            content: "你是资深小红书内容策略师，擅长输出可直接发布的笔记。",
          },
          {
            role: "user",
            content: buildPrompt(),
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      setResult(`请求失败（${response.status}）：${errorText}`);
      return;
    }

    const data = await response.json();
    const output = data.output_text || "模型返回为空，请调整参数重试。";
    setResult(output);
  } catch (err) {
    setResult(`请求异常：${err.message}`);
  } finally {
    el.generate.disabled = false;
  }
}

el.saveKey.addEventListener("click", () => {
  localStorage.setItem(KEY_STORAGE, el.apiKey.value.trim());
  setResult("API Key 已保存到本地浏览器。");
});

el.clearKey.addEventListener("click", () => {
  localStorage.removeItem(KEY_STORAGE);
  el.apiKey.value = "";
  setResult("本地 API Key 已清空。");
});

el.toggleKey.addEventListener("click", () => {
  const isPwd = el.apiKey.type === "password";
  el.apiKey.type = isPwd ? "text" : "password";
  el.toggleKey.textContent = isPwd ? "隐藏" : "显示";
});

el.copyBtn.addEventListener("click", async () => {
  const text = el.result.textContent;
  await navigator.clipboard.writeText(text);
  el.copyBtn.textContent = "已复制";
  setTimeout(() => {
    el.copyBtn.textContent = "复制结果";
  }, 1200);
});

el.generate.addEventListener("click", generateNote);

readSavedKey();
