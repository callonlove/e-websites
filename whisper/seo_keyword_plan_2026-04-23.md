# Whisper Transcribe SEO 关键词优化准备清单

更新日期：2026-04-23

## 1. 现状速览

- 站点定位清晰：`browser-based speech-to-text`、`private/no upload`、`Whisper AI`。
- 已有高意图工具页：`audio-to-text`、`video-to-text`、`mp3-to-text`、`meeting-transcript`、`subtitle-generator`。
- 已有博客内容，可承接信息型关键词。
- 当前主要缺口：
  - 缺少 `robots.txt` 与 `sitemap.xml`。
  - 仅工具页设置了 canonical，首页/博客/信任页未统一设置。
  - SEO 组件缺少 `og:image`、Twitter 卡片、结构化数据。
  - 博客文章 meta description 过弱（当前仅是发布日期）。
  - 多个工具页正文模板高度相似，存在关键词内耗风险。

## 2. 关键词分层（按搜索意图）

## 2.1 交易/工具型（优先级最高）

- speech to text
- audio to text
- video to text
- mp3 to text
- subtitle generator
- srt subtitle generator
- meeting transcript generator
- transcribe audio online free

## 2.2 格式长尾（快速扩词）

- wav to text
- m4a to text
- flac to text
- mp4 to text
- webm to text
- convert recording to text

## 2.3 差异化价值词（品牌护城河）

- private speech to text
- no upload transcription
- browser transcription
- local transcription
- offline speech to text

## 2.4 信息型（博客承接）

- how to transcribe audio in browser
- whisper speech to text guide
- cloud vs local transcription
- privacy-first transcription

## 3. 页面关键词映射（首轮）

| 页面 | 主关键词 | 次关键词 |
|---|---|---|
| `/` | speech to text online free | browser speech to text, private transcription, whisper ai transcription |
| `/audio-to-text` | audio to text converter | transcribe audio to text, wav to text, m4a to text |
| `/video-to-text` | video to text transcription | transcribe video to text, mp4 to text |
| `/mp3-to-text` | mp3 to text converter | convert mp3 to transcript, mp3 transcription online |
| `/meeting-transcript` | meeting transcript generator | meeting recording to text, meeting notes transcription |
| `/subtitle-generator` | subtitle generator | auto subtitle generator, srt generator, video subtitles |
| `/blog/*` | whisper / browser transcription guides | privacy-first transcription, local asr |

## 4. 两周执行优先级

## P0（本周先做）

- 补齐 `robots.txt` + `sitemap.xml`。
- 所有可索引页面加 canonical（首页、博客列表、博客详情、about/privacy/terms）。
- 为每个页面重写唯一的 title/description，避免模板化重复。
- 工具页正文加“场景段落”区分（播客/会议/课程/采访），降低关键词内耗。

## P1（下周做）

- 为工具页与博客页加 JSON-LD（SoftwareApplication、FAQPage、BlogPosting）。
- 增加 3-5 篇长尾文章（如 `wav-to-text`, `m4a-to-text`, `transcribe-lecture-recording`）。
- 增加内部链接：博客文章正文指向对应工具页，工具页反链到相关教程。

## 5. 关键词落地写作规范

- 每页只保留 1 个主关键词（用于 Title/H1/首段），2-4 个次关键词自然分布。
- 不堆词，关键词密度控制在可读范围，优先可理解表达。
- 标题建议：主词 + 核心卖点 + 品牌词。
- 描述建议：覆盖“免费/私密/无需上传/支持格式/速度”里的 2-3 个卖点。

## 6. 建议监控指标（上线后）

- Search Console：页面索引覆盖、查询词排名、CTR。
- 重点监控页：`/audio-to-text`、`/subtitle-generator`、`/mp3-to-text`。
- 每周复盘：
  - 新增关键词进入前 50/前 20 的数量
  - 高展现低 CTR 页面（优先改标题和描述）
  - 有排名无点击的长尾词（补专页或补段落）

