# 采集接口与直播源检测报告

- **检测时间**：2027-01-01T07:29:02.165Z
- **模式**：full（含播放流抽查）
- **点播结果**：40 个可用 / 共检测 57 个接口
- **直播结果**：1 个可用 / 共检测 6 个源

| 状态 | 名称 | 接口地址 | 片库总数 | 搜索耗时 | 播放抽查 | 来源 |
|---|---|---|---|---|---|---|
| ✅ | 巨量资源 | `https://api.juliang.live/api/provide/vod` | 18 | 726ms | ❌ fail(HTTP 403) | applecms-sources |
| ✅ | 暴风资源 | `https://bfzyapi.com/api.php/provide/vod` | 1000 | 232ms | ❌ fail(HTTP 404) | applecms-sources |
| ✅ | 量子资源 | `https://cj.lziapi.com/api.php/provide/vod` | 1000 | 278ms | ❌ fail(HTTP 404) | applecms-sources |
| ⚠️ 搜索空 | 索尼资源 | `https://suoniapi.com/api.php/provide/vod` | - | -ms | — | applecms-sources |
| ⚠️ 搜索空 | 闪电资源 | `http://sdzyapi.com/api.php/provide/vod` | - | -ms | — | applecms-sources |
| ✅ | 光速资源 | `https://api.guangsuapi.com/api.php/provide/vod` | 12 | 46ms | ❌ fail(UND_ERR_SOCKET) | applecms-sources |
| ✅ | 金鹰资源 | `http://jyzyapi.com/api.php/provide/vod` | 12 | 51ms | ✅ | applecms-sources |
| ✅ | 素博资源 | `https://subocaiji.com/api.php/provide/vod` | 12 | 239ms | ❌ fail(UND_ERR_SOCKET) | applecms-sources |
| ✅ | 红牛资源 | `https://www.hongniuzy2.com/api.php/provide/vod` | 12 | 42ms | ✅ | applecms-sources |
| ✅ | 豪华资源 | `https://hhzyapi.com/api.php/provide/vod` | 12 | 203ms | ❌ fail(UND_ERR_SOCKET) | applecms-sources |
| ✅ | 虎牙资源 | `https://www.huyaapi.com/api.php/provide/vod` | 12 | 48ms | ❌ fail(UND_ERR_SOCKET) | applecms-sources |
| ✅ | 极速资源 | `https://jszyapi.com/api.php/provide/vod` | 9 | 86ms | ❌ fail(UND_ERR_SOCKET) | applecms-sources |
| ✅ | 非凡资源 | `https://cj.ffzyapi.com/api.php/provide/vod` | 4 | 21ms | ❌ fail(HTTP 403) | applecms-sources |
| ✅ | 魔都资源 | `https://caiji.moduapi.cc/api.php/provide/vod` | 4 | 553ms | ✅ | applecms-sources |
| ✅ | 如意资源 | `https://cj.rycjapi.com/api.php/provide/vod` | 8 | 405ms | ✅ | applecms-sources |
| ✅ | 电影天堂资源 | `https://caiji.dyttzyapi.com/api.php/provide/vod` | 3 | 25ms | ❌ fail(HTTP 403) | applecms-sources |
| ⚠️ 搜索空 | 天涯资源 | `https://tyyszyapi.com/api.php/provide/vod` | - | -ms | — | applecms-sources |
| ✅ | U酷资源 | `https://api.ukuapi.com/api.php/provide/vod` | 6 | 50ms | ❌ fail(HTTP 403) | applecms-sources |
| ✅ | 360采集 | `https://360zy.com/api.php/provide/vod` | 7 | 329ms | ✅ | tvbox-config |
| ✅ | 无尽采集 | `https://api.wujinapi.net/api.php/provide/vod` | 128594 | 113ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 无尽采集2 | `https://api.wujinapi.me/api.php/provide/vod` | 128594 | 33ms | ❌ fail(HTTP 403) | tvbox-config |
| ✅ | 光速采集 | `https://api.guangsuapi.com/api.php/provide/vod` | 12 | 12ms | ❌ fail(UND_ERR_SOCKET) | tvbox-config |
| ✅ | 新浪采集 | `https://api.xinlangapi.com/xinlangapi.php/provide//vod` | 12 | 101ms | ❌ fail(UND_ERR_SOCKET) | tvbox-config |
| ❌ 不可达 | 百度采集 | `https://api.apibdzy.com/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ✅ | ckzy采集 | `https://ckzy.me/api.php/provide/vod` | 2 | 91ms | ✅ | tvbox-config |
| ⚠️ 搜索空 | 纯净采集 | `https://api.wsyzy.net/api.php/provide/vod` | - | -ms | — | tvbox-config |
| ✅ | 新4K采集 | `http://cmsyun2.qijiyun.vip/api.php/provide/vod` | 1 | 249ms | ❌ no-m3u8(mp4) | tvbox-config |
| ❌ 不可达 | 海外看 | `https://haiwaikan.com/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ❌ 不可达 | 快帆 | `https://api.kuaifan.tv/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ❌ 不可达 | 乐视 | `https://leshiapi.com/api.php/provide/vod` | - | -ms | — | gao-0825 |
| ⚠️ 搜索空 | 影视 \| 天涯 | `http://tyyszy.com/api.php/provide/vod` | - | -ms | — | xiaoma |
| ✅ | 影视 \| 非凡[直连] | `http://ffzy.tv/api.php/provide/vod` | 4 | 314ms | ❌ fail(HTTP 403) | xiaoma |
| ⚠️ 无播放地址 | 影视 \| 建安 | `http://154.219.117.232:9981/jacloudapi.php/provide/vod` | 66616 | 642ms | — | xiaoma |
| ✅ | ️天堂┃采集 | `http://caiji.dyttzyapi.com/api.php/provide/vod/at/m3u8` | 3 | 35ms | ❌ fail(HTTP 403) | xiaoma |
| ✅ | 新浪资源(切) | `http://api.xinlangapi.com/xinlangapi.php/provide/vod` | 12 | 101ms | ❌ fail(UND_ERR_SOCKET) | xiaoma |
| ✅ | 🍀┃非凡┃资源 | `http://ffzy5.tv/api.php/provide/vod` | 4 | 26ms | ❌ fail(HTTP 403) | eryuehong |
| ⚠️ 搜索空 | 极速┃零一 | `https://ww96.taiee.xyz/api.php/provide/vod` | - | -ms | — | canglan |
| ✅ | 金鹰┃资源 | `https://jyzyapi.com/provide/vod` | 12 | 53ms | ✅ | canglan |
| ✅ | 速播┃资源 | `https://subocj.com/api.php/provide/vod` | 12 | 578ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ⚠️ 搜索空 | 第一┃资源 | `https://caiji.diyizy.net/api.php/provide/vod` | - | -ms | — | canglan |
| ✅ | 暴风┃镜像 | `https://bfzy2.tv/api.php/provide/vod` | 1000 | 260ms | ❌ fail(HTTP 404) | canglan |
| ✅ | 优质┃采集 | `https://api.yyzy-tv.vip/inc/apijson.php` | 6 | 56ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 虎牙┃资源 | `https://huyazy.net/api.php/provide/vod` | 12 | 73ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ✅ | U酷┃资源 | `https://api.ukuapi88.com/api.php/provide/vod` | 6 | 37ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 量子┃二号 | `https://lzizy8.com/api.php/provide/vod` | 1000 | 855ms | ❌ fail(HTTP 404) | canglan |
| ✅ | 巨量┃资源 | `http://caiji.jjzyapi.com/api.php/provide/vod` | 7 | 1148ms | ❌ fail(HTTP 403) | canglan |
| ✅ | 极速┃二号 | `http://www.jisuziyuan.com/api.php/provide/vod` | 9 | 207ms | ❌ fail(UND_ERR_SOCKET) | canglan |
| ✅ | 厂长┃二号 | `https://api.changzhang.tv/api.php/provide/vod` | 8 | 423ms | ✅ | canglan |
| ✅ | 天堂┃弹幕 | `http://dyttzy5.tv/api.php/provide/vod` | 3 | 345ms | ❌ fail(HTTP 403) | canglan |
| ⚠️ 无播放地址 | DD┃资源 | `https://dd.jzcbed.xyz/api.php/provide/vod` | 26 | 1744ms | — | canglan |
| ❌ 不可达 | 天天┃影视 | `http://www.zitv.cc/api.php/provide/vod` | - | -ms | — | canglan |
| ⚠️ 搜索空 | 闪电┃二号 | `https://shandianzy.com/api.php/provide/vod` | - | -ms | — | canglan |
| ⚠️ 搜索空 | 🥬牛牛资源 | `https://api.niuniuzy.me/api.php/provide/vod` | - | -ms | — | fengdou |
| ⚠️ 搜索空 | 🥬丫丫资源 | `https://cj.yayazy.net/api.php/provide/vod` | - | -ms | — | fengdou |
| ✅ | 🥬魔都资源 | `https://www.mdzyapi.com/api.php/provide/vod` | 4 | 62ms | ✅ | fengdou |
| ✅ | 🥬最大资源 | `https://api.zuidapi.com/api.php/provide/vod` | 127826 | 97ms | ❌ fail(HTTP 403) | fengdou |
| ✅ | 🍀┃天堂┃资源 | `https://api.dyttcj.com/api.php/provide/vod` | 3 | 30ms | ❌ fail(HTTP 403) | uuccc |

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
