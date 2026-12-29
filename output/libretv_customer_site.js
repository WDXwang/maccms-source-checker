// 由 maccms-source-checker 自动生成于 2026-12-29T07:34:48.588Z
// 检测通过 35/55 个接口。仅用于个人学习研究。
const CUSTOMER_SITES = {
    s360zy: {
        api: 'https://360zy.com/api.php/provide/vod',
        name: '360采集',
    },
    ffzyapi: {
        api: 'https://cj.ffzyapi.com/api.php/provide/vod',
        name: '非凡采集',
    },
    wujinapi: {
        api: 'https://api.wujinapi.net/api.php/provide/vod',
        name: '无尽采集',
    },
    jyzyapi: {
        api: 'https://jyzyapi.com/api.php/provide/vod',
        name: '金鹰采集',
    },
    subocaiji: {
        api: 'https://subocaiji.com/api.php/provide/vod',
        name: '速播采集',
    },
    dyttzyapi: {
        api: 'http://caiji.dyttzyapi.com/api.php/provide/vod',
        name: '天堂采集',
    },
    bfzyapi: {
        api: 'https://bfzyapi.com/api.php/provide/vod',
        name: '暴風采集',
    },
    hongniuzy2: {
        api: 'https://www.hongniuzy2.com/api.php/provide/vod',
        name: '红牛采集',
    },
    wujinapi2: {
        api: 'https://api.wujinapi.me/api.php/provide/vod',
        name: '无尽采集2',
    },
    guangsuapi: {
        api: 'https://api.guangsuapi.com/api.php/provide/vod',
        name: '光速采集',
    },
    xinlangapi: {
        api: 'https://api.xinlangapi.com/xinlangapi.php/provide//vod',
        name: '新浪采集',
    },
    ckzy: {
        api: 'https://ckzy.me/api.php/provide/vod',
        name: 'ckzy采集',
    },
    qijiyun: {
        api: 'http://cmsyun2.qijiyun.vip/api.php/provide/vod',
        name: '新4K采集',
    },
    lziapi: {
        api: 'https://cj.lziapi.com/api.php/provide/vod',
        name: '量子',
    },
    ffzy: {
        api: 'http://ffzy.tv/api.php/provide/vod',
        name: '影视 | 非凡[直连]',
    },
    dyttzyapi2: {
        api: 'http://caiji.dyttzyapi.com/api.php/provide/vod/at/m3u8',
        name: '️天堂┃采集',
    },
    guangsuapi2: {
        api: 'https://api.guangsuapi.com/api.php/provide/vod',
        name: '光速资源(切)',
    },
    xinlangapi2: {
        api: 'http://api.xinlangapi.com/xinlangapi.php/provide/vod',
        name: '新浪资源(切)',
    },
    ffzy5: {
        api: 'http://ffzy5.tv/api.php/provide/vod',
        name: '🍀┃非凡┃资源',
    },
    jyzyapi2: {
        api: 'https://jyzyapi.com/provide/vod',
        name: '金鹰┃资源',
    },
    subocj: {
        api: 'https://subocj.com/api.php/provide/vod',
        name: '速播┃资源',
    },
    hhzyapi: {
        api: 'https://hhzyapi.com/api.php/provide/vod',
        name: '豪华┃资源',
    },
    bfzy2: {
        api: 'https://bfzy2.tv/api.php/provide/vod',
        name: '暴风┃镜像',
    },
    yyzytv: {
        api: 'https://api.yyzy-tv.vip/inc/apijson.php',
        name: '优质┃采集',
    },
    huyazy: {
        api: 'https://huyazy.net/api.php/provide/vod',
        name: '虎牙┃资源',
    },
    ukuapi88: {
        api: 'https://api.ukuapi88.com/api.php/provide/vod',
        name: 'U酷┃资源',
    },
    lzizy8: {
        api: 'https://lzizy8.com/api.php/provide/vod',
        name: '量子┃二号',
    },
    jjzyapi: {
        api: 'http://caiji.jjzyapi.com/api.php/provide/vod',
        name: '巨量┃资源',
    },
    jisuziyuan: {
        api: 'http://www.jisuziyuan.com/api.php/provide/vod',
        name: '极速┃二号',
    },
    changzhang: {
        api: 'https://api.changzhang.tv/api.php/provide/vod',
        name: '厂长┃二号',
    },
    dyttzy5: {
        api: 'http://dyttzy5.tv/api.php/provide/vod',
        name: '天堂┃弹幕',
    },
    mdzyapi: {
        api: 'https://www.mdzyapi.com/api.php/provide/vod',
        name: '🥬魔都资源',
    },
    zuidapi: {
        api: 'https://api.zuidapi.com/api.php/provide/vod',
        name: '🥬最大资源',
    },
    dyttcj: {
        api: 'https://api.dyttcj.com/api.php/provide/vod',
        name: '🍀┃天堂┃资源',
    },
    juliang: {
        api: 'https://api.juliang.live/api/provide/vod',
        name: '🍀┃巨量┃资源',
    }
};

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}
