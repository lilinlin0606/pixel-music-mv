# pixel-music-mv

用纯代码制作横版像素剧情 MV 的 Codex Skill。仓库内有中文制作指南、JavaScript 逐帧渲染示例和 Python 分镜检查工具。

示例《纸飞机》用 37 段分镜讲一个孩子回家的故事。从雨夜车窗切到晴天田野，纸飞机飞过河面和屋檐，最后回到孩子手里。画面全部由代码绘制。仓库不含歌曲、歌词、成片或第三方二进制文件。

## 安装技能

将 [skills/pixel-music-mv](skills/pixel-music-mv) 整个目录复制到 ~/.codex/skills/ 下。已有同名技能时先比较差异，保留本地改动。新会话中可以这样调用：

> $pixel-music-mv 请使用我提供的音频，从第一句唱到最后一句，保留间奏。先做 6 秒动作样片，再按歌词安排完整故事。纯代码绘制，输出 1080p 横屏。

## 不安装技能也能运行示例

在仓库根目录运行。需要 Node.js 18.12+、支持 libx264 的 FFmpeg，校验脚本需要 Python 3.9+。无需 npm 包、模型或密钥。FFmpeg 可通过 PATH 或 FFMPEG 环境变量指定。

~~~sh
node skills/pixel-music-mv/scripts/demo.cjs preview
node skills/pixel-music-mv/scripts/demo.cjs clip
node skills/pixel-music-mv/scripts/demo.cjs plan
node skills/pixel-music-mv/scripts/demo.cjs full
~~~

| 命令 | 输出 |
| --- | --- |
| preview | preview.png，24 张关键画面 |
| clip | clip.mp4，前 6 秒无声动画 |
| plan | storyboard.json，UTF-8 分镜表 |
| full | full.mp4，163 秒无声动画，1920×1080，30 fps |

文件输出到当前目录，重跑前请换目录或移走同名输出。示例有固定剧情和节奏，换歌时需重新编排镜头。调整 demo.cjs 中的 scene 调用和 seconds 后重新生成分镜。修改 JSON 只影响校验，不会驱动渲染。

## 使用自己的音乐

以下示例从自备音源第 0 秒开始，音频需覆盖 163 秒。先生成 plan 与 full，再执行：

~~~sh
python skills/pixel-music-mv/scripts/check.py song.mp3 storyboard.json
ffmpeg -n -i full.mp4 -ss 0 -i song.mp3 -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -t 163 -movflags +faststart music-video.mp4
~~~

若从原曲第 30 秒开始，把校验表的 start_ms 改为 30000，并把音频输入前的 -ss 改为 30。字幕按截取后时间编排。需要烧录字幕时，将 -c:v copy 替换为 -vf "ass=lyrics.ass" -c:v libx264 -crf 16，并确认 FFmpeg 支持 libass 和所用字体。

校验器检查帧区间连续、总帧数与音频范围。它只直接解析带 Info 或 Xing 帧数的 MPEG-1 Layer III。其他文件请传入 --duration 指定实际总秒数。仍需人工试听确认歌词和画面是否同步。
