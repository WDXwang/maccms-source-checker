# 采集接口与直播源检测报告

- **检测时间**：2026-12-29T07:34:48.588Z
- **模式**：full（含播放流抽查）
- **点播结果**：35 个可用 / 共检测 55 个接口
- **直播结果**：1 个可用 / 共检测 6 个源

| 状态 | 名称 | 接口地址 | 片库总数 | 搜索耗时 | 播放抽查 | 来源 |
|---|---|---|---|---|---|---|
| ✅ | 360采集 | `https://360zy.com/api.php/provide/vod` | 7 | 1810ms | ✅ | tvbox-config |
| ⚠️ 搜索空 | 索尼采集 | `https://suoniapi.com/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ✅ | 非凡采集 | `https://cj.ffzyapi.com/api.php/provide/vod` | 4 | 19ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 无尽采集 | `https://api.wujinapi.net/api.php/provide/vod` | 128544 | 112ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 金鹰采集 | `https://jyzyapi.com/api.php/provide/vod` | 12 | 65ms | ❌ fail(UND_ERR_CONNECT_TIMEOUT) | tvbox-config |
| ✅ | 速播采集 | `https://subocaiji.com/api.php/provide/vod` | 12 | 253ms | ❌ fail(UND_ERR_SOCKET) | tvbox-config |
| ✅ | 天堂采集 | `http://caiji.dyttzyapi.com/api.php/provide/vod` | 3 | 27ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 暴風采集 | `https://bfzyapi.com/api.php/provide/vod` | 1000 | 399ms | ❌ fail(HTTP 404) | tvbox-config |
| ✅ | 红牛采集 | `https://www.hongniuzy2.com/api.php/provide/vod` | 12 | 51ms | ✅ | tvbox-config |
| ✅ | 无尽采集2 | `https://api.wujinapi.me/api.php/provide/vod` | 128544 | 23ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 光速采集 | `https://api.guangsuapi.com/api.php/provide/vod` | 12 | 26ms | ❌ fail(UND_ERR_SOCKET) | tvbox-config |
| ✅ | 新浪采集 | `https://api.xinlangapi.com/xinlangapi.php/provide//vod` | 12 | 92ms | ❌ fail(UND_ERR_SOCKET) | tvbox-config |
| ❌ 不可达 | 百度采集 | `https://api.apibdzy.com/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ⚠️ 搜索空 | 闪电采集 | `https://sdzyapi.com/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ✅ | ckzy采集 | `https://ckzy.me/api.php/provide/vod` | 2 | 107ms | ✅ | tvbox-config |
| ⚠️ 搜索空 | 纯净采集 | `https://api.wsyzy.net/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ✅ | 新4K采集 | `http://cmsyun2.qijiyun.vip/api.php/provide/vod` | 1 | 257ms | ❌ no-m3u8(mp4) | tvbox-config |
| ✅ | 量子 | `https://cj.lziapi.com/api.php/provide/vod` | 1000 | 321ms | ❌ fail(HTTP 404) | gao-0825 |
| ❌ 不可达 | 海外看 | `https://haiwaikan.com/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ❌ 不可达 | 快帆 | `https://api.kuaifan.tv/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ❌ 不可达 | 乐视 | `https://leshiapi.com/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ⚠️ 搜索空 | 影视 \| 天涯 | `http://tyyszy.com/api.php/provide/vod` | - | -ms | — | xiaoma |
| ✅ | 影视 \| 非凡[直连] | `http://ffzy.tv/api.php/provide/vod` | 4 | 24ms | ❌ fail(HTTP 403) | xiaoma |
| ⚠️ 无播放地址 | 影视 \| 极速[直连] | `https://jszyapi.com/api.php/provide/vod/?ac=list` | 9 | 199ms | — | xiaoma |
| ⚠️ 无播放地址 | 影视 \| 建安 | `http://154.219.117.232:9981/jacloudapi.php/provide/vod` | 66498 | 503ms | — | xiaoma |
| ✅ | ️天堂┃采集 | `http://caiji.dyttzyapi.com/api.php/provide/vod/at/m3u8` | 3 | 34ms | ❌ fail(HTTP 403) | xiaoma |
| ✅ | 光速资源(切) | `https://api.guangsuapi.com/api.php/provide/vod` | 12 | 20ms | ❌ fail(UND_ERR_SOCKET) | xiaoma |
| ✅ | 新浪资源(切) | `http://api.xinlangapi.com/xinlangapi.php/provide/vod` | 12 | 93ms | ❌ fail(UND_ERR_SOCKET) | xiaoma |
| ✅ | 🍀┃非凡┃资源 | `http://ffzy5.tv/api.php/provide/vod` | 4 | 344ms | ❌ fail(HTTP 403) | eryuehong |
| ⚠️ 搜索空 | 极速┃零一 | `https://ww96.taiee.xyz/api.php/provide/vod` | - | -ms | — | canglan |
| ✅ | 金鹰┃资源 | `https://jyzyapi.com/provide/vod` | 12 | 23ms | ✅ | canglan |
| ✅ | 速播┃资源 | `https://subocj.com/api.php/provide/vod` | 12 | 584ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ✅ | 豪华┃资源 | `https://hhzyapi.com/api.php/provide/vod` | 12 | 364ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ⚠️ 搜索空 | 天涯┃影视 | `https://tyyszyapi.com/api.php/provide/vod` | - | -ms | — | canglan |
| ⚠️ 搜索空 | 第一┃资源 | `https://caiji.diyizy.net/api.php/provide/vod` | - | -ms | — | canglan |
| ✅ | 暴风┃镜像 | `https://bfzy2.tv/api.php/provide/vod` | 1000 | 278ms | ❌ fail(HTTP 404) | canglan |
| ❌ 不可达 | 麒麟┃影音 | `https://www.qlys.cc/api.php/provide/vod` | - | -ms | — | canglan |
| ✅ | 优质┃采集 | `https://api.yyzy-tv.vip/inc/apijson.php` | 6 | 193ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 虎牙┃资源 | `https://huyazy.net/api.php/provide/vod` | 12 | 144ms | ✅ | canglan |
| ✅ | U酷┃资源 | `https://api.ukuapi88.com/api.php/provide/vod` | 6 | 33ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 量子┃二号 | `https://lzizy8.com/api.php/provide/vod` | 1000 | 311ms | ❌ fail(HTTP 404) | canglan |
| ✅ | 巨量┃资源 | `http://caiji.jjzyapi.com/api.php/provide/vod` | 7 | 1100ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 极速┃二号 | `http://www.jisuziyuan.com/api.php/provide/vod` | 9 | 183ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ✅ | 厂长┃二号 | `https://api.changzhang.tv/api.php/provide/vod` | 8 | 1095ms | ✅ | canglan |
| ✅ | 天堂┃弹幕 | `http://dyttzy5.tv/api.php/provide/vod` | 3 | 346ms | ❌ fail(HTTP 403) | canglan |
| ⚠️ 无播放地址 | DD┃资源 | `https://dd.jzcbed.xyz/api.php/provide/vod` | 26 | 1747ms | — | canglan |
| ❌ 不可达 | HG┃资源 | `https://hong.hgyx.vip/api.php/provide/vod` | - | -ms | — | canglan |
| ❌ 不可达 | 天天┃影视 | `http://www.zitv.cc/api.php/provide/vod` | - | -ms | — | canglan |
| ⚠️ 搜索空 | 闪电┃二号 | `https://shandianzy.com/api.php/provide/vod` | - | -ms | — | canglan |
| ⚠️ 搜索空 | 🥬牛牛资源 | `https://api.niuniuzy.me/api.php/provide/vod` | - | -ms | — | fengdou |
| ⚠️ 搜索空 | 🥬丫丫资源 | `https://cj.yayazy.net/api.php/provide/vod` | - | -ms | — | fengdou |
| ✅ | 🥬魔都资源 | `https://www.mdzyapi.com/api.php/provide/vod` | 4 | 112ms | ✅ | fengdou |
| ✅ | 🥬最大资源 | `https://api.zuidapi.com/api.php/provide/vod` | 127724 | 79ms | ❌ fail(HTTP 403) | fengdou |
| ✅ | 🍀┃天堂┃资源 | `https://api.dyttcj.com/api.php/provide/vod` | 3 | 33ms | ❌ fail(HTTP 403) | uuccc |
| ✅ | 🍀┃巨量┃资源 | `https://api.juliang.live/api/provide/vod` | 18 | 580ms | ❌ fail(HTTP 403) | uuccc |

## 直播（TV）源检测

| 状态 | 名称 | 频道/分组/抽样 | 频道可达率 | 原始地址 |
|---|---|---|---|---|
| ❌ 不可达 | 聚合直播IPTV4 | fetch failed | — | https://raw.githubusercontent.com/vbskycn/iptv/master/tv/iptv4.m3u |
| ❌ 不可达 | 直播聚合lite | fetch failed | — | https://raw.githubusercontent.com/kimwang1978/collect-tv-txt/main/bbxx365_lite.txt |
| ❌ 不可达 | 全球中文台 | fetch failed | — | https://raw.githubusercontent.com/iptv-org/iptv/master/streams/cn.m3u |
| ❌ 不可达 | 广东电信IPTV | fetch failed | — | https://raw.githubusercontent.com/YueChan/Live/main/GNTV.m3u |
| ❌ 不可达 | 北京联通IPTV | fetch failed | — | https://raw.githubusercontent.com/YueChan/Live/main/IPTV.m3u |
| ✅ | 肥羊IPv6 | 82 台 / 4 组 / 抽样 1/8 | 13% | https://live.fanmingming.com/tv/m3u/ipv6.m3u |

> 抽样探测仅验证频道 HTTP 可达性，不等于实际可播放（部分源有地区/网络限制）。GitHub 托管的直播列表在配置中已替换为国内加速地址。

> 采集接口与直播列表均来自公开社区分享，本工具仅做可用性检测，仅供学习研究，请勿用于商业用途。
