/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 入口文件 - run.js
* */
IS_LOG = false       // 全局是否打印日志
IS_PROXY = true     // 开启 watch 代理
require('./env.js')
require('./target_code.js')

// 基本步骤
// 1,拿基础对象，在env编辑
// 2,拿源码，window导出
// 3,运行run.js

function get_a_bogus(url){
    var xhr = new XMLHttpRequest();
    var e = {
    "invokeList": [
        {
            "name": "addEventListener",
            "args": [
                "load",
                null
            ]
        },
        {
            "name": "addEventListener",
            "args": [
                "error",
                null
            ]
        }
    ],
    "secureOpenArgs": {
        "0": "GET",
        "1": "/aweme/v1/web/aweme/post/?device_platform=webapp&aid=6383&channel=channel_pc_web&sec_user_id=MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5&max_cursor=0&locate_query=false&show_live_replay_strategy=1&need_time_list=1&time_list_query=0&whale_cut_token=&cut_version=1&count=18&publish_video_strategy_type=2&from_user_page=1&update_version_code=170400&pc_client_type=1&pc_libra_divert=Windows&support_h265=1&support_dash=1&cpu_core_num=16&version_code=290100&version_name=29.1.0&cookie_enabled=true&screen_width=2560&screen_height=1440&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=148.0.0.0&browser_online=true&engine_name=Blink&engine_version=148.0.0.0&os_name=Windows&os_version=10&device_memory=16&platform=PC&downlink=10&effective_type=4g&round_trip_time=100&webid=7637122968241767972&uifid=e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
        "2": true
    },
    "_tnc_original_url": "/aweme/v1/web/aweme/post/?device_platform=webapp&aid=6383&channel=channel_pc_web&sec_user_id=MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5&max_cursor=0&locate_query=false&show_live_replay_strategy=1&need_time_list=1&time_list_query=0&whale_cut_token=&cut_version=1&count=18&publish_video_strategy_type=2&from_user_page=1&update_version_code=170400&pc_client_type=1&pc_libra_divert=Windows&support_h265=1&support_dash=1&cpu_core_num=16&version_code=290100&version_name=29.1.0&cookie_enabled=true&screen_width=2560&screen_height=1440&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=148.0.0.0&browser_online=true&engine_name=Blink&engine_version=148.0.0.0&os_name=Windows&os_version=10&device_memory=16&platform=PC&downlink=10&effective_type=4g&round_trip_time=100&webid=7637122968241767972&uifid=e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
    "_tnc_tncSchema": {
        "ttnet_dispatch_actions": [
            {
                "param": {
                    "dispatch_strategy": 0,
                    "host_group": [
                        "*"
                    ],
                    "prefixes_group": [
                        "/aweme/v1/web/ad/report",
                        "/aweme/v1/web/fancy/qrcode/info",
                        "/aweme/v1/web/api/suggest_words/",
                        "/aweme/v1/web/seo/",
                        "/aweme/v1/web/series/detail/",
                        "/aweme/v1/web/series/list/",
                        "/aweme/v1/web/series/aweme/",
                        "/aweme/v1/web/content_pay/order/submit",
                        "/aweme/v1/web/series/watched/list/",
                        "/aweme/v1/web/series/card/feed/",
                        "/aweme/v1/web/series/watch/record/",
                        "/aweme/v1/web/user/paid_content/get/"
                    ],
                    "service_name": "jump_east_path"
                },
                "rule_id": 350696,
                "set_req_priority": 9000002,
                "sign": "93fcfb3c45cac49e4612881eccb0601f",
                "act_priority": 9000000,
                "action": "dispatch"
            },
            {
                "act_priority": 9000001,
                "action": "dispatch",
                "param": {
                    "service_name": "idc_weight_www_multi_hj",
                    "strategy_info": {
                        "www.douyin.com": "www-hj.douyin.com"
                    },
                    "dispatch_strategy": 1,
                    "host_group": [
                        "www.douyin.com"
                    ],
                    "prefixes_group": [
                        "/aweme/v1/following/list/item/seen/",
                        "/aweme/v1/watchlater/count/",
                        "/aweme/v1/web/ab/params/",
                        "/aweme/v1/web/activity/banner/",
                        "/aweme/v1/web/activity/carnival/billboard/",
                        "/aweme/v1/web/activity/carnival/main/",
                        "/aweme/v1/web/activity/medal/",
                        "/aweme/v1/web/activity/task/",
                        "/aweme/v1/web/activity/yayun/match/",
                        "/aweme/v1/web/ad/hotspot/",
                        "/aweme/v1/web/address/disable/",
                        "/aweme/v1/web/address/getlist/",
                        "/aweme/v1/web/address/save/",
                        "/aweme/v1/web/admin/config/",
                        "/aweme/v1/web/app/installed/",
                        "/aweme/v1/web/appoint/live/list/",
                        "/aweme/v1/web/appoint/living/status/",
                        "/aweme/v1/web/appoint/write/",
                        "/aweme/v1/web/area/area/list/",
                        "/aweme/v1/web/area/city/list/",
                        "/aweme/v1/web/area/province/list/",
                        "/aweme/v1/web/area/street/list/",
                        "/aweme/v1/web/aweme/cancel/collect/multi/",
                        "/aweme/v1/web/aweme/collect/",
                        "/aweme/v1/web/aweme/delete/multi/",
                        "/aweme/v1/web/aweme/detail/",
                        "/aweme/v1/web/aweme/favorite/",
                        "/aweme/v1/web/aweme/listcollection/",
                        "/aweme/v1/web/aweme/post/",
                        "/aweme/v1/web/aweme/stats/",
                        "/aweme/v1/web/brand/ad/impression/",
                        "/aweme/v1/web/cancel/item/digg/multi/",
                        "/aweme/v1/web/challenge/aweme/",
                        "/aweme/v1/web/challenge/detail/",
                        "/aweme/v1/web/challenge/search/",
                        "/aweme/v1/web/channel/hotspot/",
                        "/aweme/v1/web/client/monitor/",
                        "/aweme/v1/web/collects/list/",
                        "/aweme/v1/web/collects/maintain/",
                        "/aweme/v1/web/collects/video/list/",
                        "/aweme/v1/web/collects/video/move/",
                        "/aweme/v1/web/college/entra/",
                        "/aweme/v1/web/comment/delete/",
                        "/aweme/v1/web/comment/digg",
                        "/aweme/v1/web/comment/list/",
                        "/aweme/v1/web/comment/list/reply/",
                        "/aweme/v1/web/comment/publish/",
                        "/aweme/v1/web/commerce/challenge/aweme/",
                        "/aweme/v1/web/commerce/order/getUserAuth/",
                        "/aweme/v1/web/commerce/order/saveUserAuth/",
                        "/aweme/v1/web/commit/dislike/item/",
                        "/aweme/v1/web/commit/follow/request/approve/",
                        "/aweme/v1/web/commit/follow/user/",
                        "/aweme/v1/web/commit/item/digg/",
                        "/aweme/v1/web/commit/user/",
                        "/aweme/v1/web/creator/external/highlight/",
                        "/aweme/v1/web/danmaku/conf/get/",
                        "/aweme/v1/web/danmaku/conf/set/",
                        "/aweme/v1/web/danmaku/delete_v2/",
                        "/aweme/v1/web/danmaku/digg/",
                        "/aweme/v1/web/danmaku/get_v2/",
                        "/aweme/v1/web/danmaku/list/",
                        "/aweme/v1/web/danmaku/post_v2/",
                        "/aweme/v1/web/dislike/dimension/update/",
                        "/aweme/v1/web/ecom/order/confirm/",
                        "/aweme/v1/web/ecom/order/confirm/edit/",
                        "/aweme/v1/web/ecom/order/create/",
                        "/aweme/v1/web/ecom/order/detail/",
                        "/aweme/v1/web/ecom/order/pay/refresh/",
                        "/aweme/v1/web/ecom/order/pay/status/",
                        "/aweme/v1/web/ecom/pay/notice/",
                        "/aweme/v1/web/ecom/product/detail/saas/pc/",
                        "/aweme/v1/web/ecom/product/sku/list/",
                        "/aweme/v1/web/ecom/warcraft/api/coupon/commit_follow/",
                        "/aweme/v1/web/ecom/warcraft/api/coupon/couponlist/v2/",
                        "/aweme/v1/web/ecom/warcraft/api/coupon/manualapply/",
                        "/aweme/v1/web/emoji/list/",
                        "/aweme/v1/web/external/notification/",
                        "/aweme/v1/web/familiar/atlist/",
                        "/aweme/v1/web/familiar/list/",
                        "/aweme/v1/web/follow/default/",
                        "/aweme/v1/web/history/clear/",
                        "/aweme/v1/web/history/read/",
                        "/aweme/v1/web/history/write/",
                        "/aweme/v1/web/homepage/impression/",
                        "/aweme/v1/web/hot/search/list/",
                        "/aweme/v1/web/hot/search/video/list/",
                        "/aweme/v1/web/im/conversation/info/other/",
                        "/aweme/v1/web/im/recent/sticker/fetch/",
                        "/aweme/v1/web/im/recent/sticker/record/",
                        "/aweme/v1/web/im/resource/emoticon/search/",
                        "/aweme/v1/web/im/resource/list/aggregation/",
                        "/aweme/v1/web/im/resource/sticker/collect/",
                        "/aweme/v1/web/im/resources/emoticon/trending/",
                        "/aweme/v1/web/im/spotlight/relation/",
                        "/aweme/v1/web/im/strategy/config/",
                        "/aweme/v1/web/im/user/active/config/get",
                        "/aweme/v1/web/im/user/active/status/",
                        "/aweme/v1/web/im/user/active/update/",
                        "/aweme/v1/web/im/user/friend/recommend/",
                        "/aweme/v1/web/im/user/group/online/",
                        "/aweme/v1/web/im/user/info/",
                        "/aweme/v1/web/image/upload/token/",
                        "/aweme/v1/web/locate/post/",
                        "/aweme/v1/web/login/ad/free/",
                        "/aweme/v1/web/long/video/detail/",
                        "/aweme/v1/web/long/video/meta/",
                        "/aweme/v1/web/lvideo/clear/history/",
                        "/aweme/v1/web/lvideo/query/album/history/",
                        "/aweme/v1/web/lvideo/query/history/",
                        "/aweme/v1/web/lvideo/spring/list/",
                        "/aweme/v1/web/lvideo/submit/history/",
                        "/aweme/v1/web/lvideo/theater/banner/",
                        "/aweme/v1/web/mix/aweme/",
                        "/aweme/v1/web/mix/cancel/collect/multi/",
                        "/aweme/v1/web/mix/collect/",
                        "/aweme/v1/web/mix/detail/",
                        "/aweme/v1/web/mix/list/",
                        "/aweme/v1/web/mix/listcollection/",
                        "/aweme/v1/web/mix/recommend/",
                        "/aweme/v1/web/mix/watch/record/",
                        "/aweme/v1/web/mobile/ab/params/",
                        "/aweme/v1/web/multi/aweme/detail/",
                        "/aweme/v1/web/multicast/query/",
                        "/aweme/v1/web/multicast/record/",
                        "/aweme/v1/web/music/aweme/",
                        "/aweme/v1/web/music/collect/",
                        "/aweme/v1/web/music/detail/",
                        "/aweme/v1/web/music/listcollection/",
                        "/aweme/v1/web/oasis/review/",
                        "/aweme/v1/web/olympics/data/",
                        "/aweme/v1/web/page/data/",
                        "/aweme/v1/web/pendant/listByUser/",
                        "/aweme/v1/web/pendant/sendToUser/",
                        "/aweme/v1/web/pendant/updateStatus/",
                        "/aweme/v1/web/privacy/batch_build_image/",
                        "/aweme/v1/web/privacy/batch_convert_image/",
                        "/aweme/v1/web/pull/notify/",
                        "/aweme/v1/web/query/account/type/",
                        "/aweme/v1/web/query/ip/location/",
                        "/aweme/v1/web/query/user/",
                        "/aweme/v1/web/recommend/user/dislike/",
                        "/aweme/v1/web/related/recommend/",
                        "/aweme/v1/web/remove/follower/",
                        "/aweme/v1/web/report/submit/",
                        "/aweme/v1/web/report/upload/auth/",
                        "/aweme/v1/web/search/sug/",
                        "/aweme/v1/web/series/cancel/collect/multi/",
                        "/aweme/v1/web/series/collect/",
                        "/aweme/v1/web/series/collections/",
                        "/aweme/v1/web/show/episode/enter/",
                        "/aweme/v1/web/show/episode/more_replay/",
                        "/aweme/v1/web/show/episode/replay_list/",
                        "/aweme/v1/web/show/search/replay_list/",
                        "/aweme/v1/web/social/count/",
                        "/aweme/v1/web/summer/activity/receive/",
                        "/aweme/v1/web/test/settings/",
                        "/aweme/v1/web/topic/module/message/wall/publish/",
                        "/aweme/v1/web/user/block/",
                        "/aweme/v1/web/user/collect/count/",
                        "/aweme/v1/web/user/dashboard/",
                        "/aweme/v1/web/user/follower/list/",
                        "/aweme/v1/web/user/following/author/",
                        "/aweme/v1/web/user/following/category/count/",
                        "/aweme/v1/web/user/following/list/",
                        "/aweme/v1/web/user/profile/other/",
                        "/aweme/v1/web/user/profile/scene/",
                        "/aweme/v1/web/user/recommend/",
                        "/aweme/v1/web/user/set/settings/",
                        "/aweme/v1/web/user/settings/",
                        "/aweme/v1/web/wallpaper/item/",
                        "/aweme/v1/web/watched/anchors/",
                        "/aweme/v1/web/watchlater/list/",
                        "/aweme/v1/web/watchlater/remove/",
                        "/aweme/v1/web/watchlater/upsert/",
                        "/aweme/v1/web/web/binge/watch/",
                        "/aweme/v1/web/write/impression/",
                        "/aweme/v2/shop/promotion/pack/",
                        "/aweme/v2/shop/promotion/pack/detail/",
                        "/aweme/v2/web/aweme/stats/",
                        "/cloudpush/update_sender/",
                        "/notice/",
                        "/notice/count/",
                        "/notice/del/",
                        "/notice/detail/"
                    ]
                },
                "set_req_priority": 10000011
            }
        ],
        "ttnet_local_dns_time_out": 120,
        "ttnet_request_retry_delay_interval_ms": 200,
        "ttnet_url_dispatcher_enabled": 1,
        "ttnet_dispatch_actions_epoch": -1418022743,
        "ttnet_request_retry_error_list": [
            -21,
            -109,
            -126,
            -324,
            -101
        ],
        "send_tnc_host_arrays": [
            "tnc0-alisc1.zijieapi.com",
            "tnc0-aliec2.zijieapi.com"
        ],
        "ttnet_request_retry_max_attempts": 20,
        "wpad_enabled": 0,
        "ttnet_http_dns_timeout": 2,
        "md5_check": 0,
        "ttnet_http_dns_prefer": 1,
        "ttnet_h2_enabled": 1,
        "ttnet_http_dns_addr": {
            "tnc0-alisc1.zijieapi.com": "47.106.88.76,47.106.84.116,120.78.234.27,120.78.189.22",
            "tnc0-bjlgy.zijieapi.com": "8.133.123.137,8.133.123.138,8.133.123.139,8.133.123.140",
            "tnc0-aliec2.zijieapi.com": "8.133.123.137,8.133.123.138,8.133.123.139,8.133.123.140"
        },
        "chromium_open": 1,
        "ttnet_http_dns_google": 0,
        "ttnet_http_dns_enabled": 1,
        "ttnet_h2_config": {
            "h2_session_check_interval": 65,
            "ping_keepalive_hosts": [],
            "ping_keepalive_interval": 30,
            "ping_probe_timeout": 5,
            "session_check_hosts": [],
            "h2_session_check_enabled": 1
        },
        "ttnet_enable_cronet_request_report": 1,
        "tnc_update_interval": 180
    },
    "_tnc_tncSchemaInfo": {
        "aid": "-1",
        "isCustomDefaultSchema": false,
        "originalTncConfig": {
            "aid": "6383",
            "device_id": "7637122968241767972",
            "user_id": "3782792210034430",
            "region": "internal"
        },
        "requestQueryPayload": {
            "tnc_js_sdk_version": "2.3.15.0",
            "device_platform": "pc",
            "aid": "6383",
            "device_id": "7637122968241767972",
            "user_id": "3782792210034430",
            "web_service": ""
        },
        "requestHeaders": {},
        "responseHeaders": {
            "content-type": "application/json"
        }
    },
    "_tnc_referrer_url": "https://www.douyin.com/user/MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5",
    "_tnc_url_process_result": [
        {
            "newUrl": "https://www-hj.douyin.com/aweme/v1/web/aweme/post/?device_platform=webapp&aid=6383&channel=channel_pc_web&sec_user_id=MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5&max_cursor=0&locate_query=false&show_live_replay_strategy=1&need_time_list=1&time_list_query=0&whale_cut_token=&cut_version=1&count=18&publish_video_strategy_type=2&from_user_page=1&update_version_code=170400&pc_client_type=1&pc_libra_divert=Windows&support_h265=1&support_dash=1&cpu_core_num=16&version_code=290100&version_name=29.1.0&cookie_enabled=true&screen_width=2560&screen_height=1440&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=148.0.0.0&browser_online=true&engine_name=Blink&engine_version=148.0.0.0&os_name=Windows&os_version=10&device_memory=16&platform=PC&downlink=10&effective_type=4g&round_trip_time=100&webid=7637122968241767972&uifid=e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
            "processResults": [
                {
                    "newUrl": "https://www-hj.douyin.com/aweme/v1/web/aweme/post/?device_platform=webapp&aid=6383&channel=channel_pc_web&sec_user_id=MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5&max_cursor=0&locate_query=false&show_live_replay_strategy=1&need_time_list=1&time_list_query=0&whale_cut_token=&cut_version=1&count=18&publish_video_strategy_type=2&from_user_page=1&update_version_code=170400&pc_client_type=1&pc_libra_divert=Windows&support_h265=1&support_dash=1&cpu_core_num=16&version_code=290100&version_name=29.1.0&cookie_enabled=true&screen_width=2560&screen_height=1440&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=148.0.0.0&browser_online=true&engine_name=Blink&engine_version=148.0.0.0&os_name=Windows&os_version=10&device_memory=16&platform=PC&downlink=10&effective_type=4g&round_trip_time=100&webid=7637122968241767972&uifid=e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
                    "newHost": "www-hj.douyin.com",
                    "actionConfig": {
                        "act_priority": 9000001,
                        "action": "dispatch",
                        "param": {
                            "service_name": "idc_weight_www_multi_hj",
                            "strategy_info": {
                                "www.douyin.com": "www-hj.douyin.com"
                            },
                            "dispatch_strategy": 1,
                            "host_group": [
                                "www.douyin.com"
                            ],
                            "prefixes_group": [
                                "/aweme/v1/following/list/item/seen/",
                                "/aweme/v1/watchlater/count/",
                                "/aweme/v1/web/ab/params/",
                                "/aweme/v1/web/activity/banner/",
                                "/aweme/v1/web/activity/carnival/billboard/",
                                "/aweme/v1/web/activity/carnival/main/",
                                "/aweme/v1/web/activity/medal/",
                                "/aweme/v1/web/activity/task/",
                                "/aweme/v1/web/activity/yayun/match/",
                                "/aweme/v1/web/ad/hotspot/",
                                "/aweme/v1/web/address/disable/",
                                "/aweme/v1/web/address/getlist/",
                                "/aweme/v1/web/address/save/",
                                "/aweme/v1/web/admin/config/",
                                "/aweme/v1/web/app/installed/",
                                "/aweme/v1/web/appoint/live/list/",
                                "/aweme/v1/web/appoint/living/status/",
                                "/aweme/v1/web/appoint/write/",
                                "/aweme/v1/web/area/area/list/",
                                "/aweme/v1/web/area/city/list/",
                                "/aweme/v1/web/area/province/list/",
                                "/aweme/v1/web/area/street/list/",
                                "/aweme/v1/web/aweme/cancel/collect/multi/",
                                "/aweme/v1/web/aweme/collect/",
                                "/aweme/v1/web/aweme/delete/multi/",
                                "/aweme/v1/web/aweme/detail/",
                                "/aweme/v1/web/aweme/favorite/",
                                "/aweme/v1/web/aweme/listcollection/",
                                "/aweme/v1/web/aweme/post/",
                                "/aweme/v1/web/aweme/stats/",
                                "/aweme/v1/web/brand/ad/impression/",
                                "/aweme/v1/web/cancel/item/digg/multi/",
                                "/aweme/v1/web/challenge/aweme/",
                                "/aweme/v1/web/challenge/detail/",
                                "/aweme/v1/web/challenge/search/",
                                "/aweme/v1/web/channel/hotspot/",
                                "/aweme/v1/web/client/monitor/",
                                "/aweme/v1/web/collects/list/",
                                "/aweme/v1/web/collects/maintain/",
                                "/aweme/v1/web/collects/video/list/",
                                "/aweme/v1/web/collects/video/move/",
                                "/aweme/v1/web/college/entra/",
                                "/aweme/v1/web/comment/delete/",
                                "/aweme/v1/web/comment/digg",
                                "/aweme/v1/web/comment/list/",
                                "/aweme/v1/web/comment/list/reply/",
                                "/aweme/v1/web/comment/publish/",
                                "/aweme/v1/web/commerce/challenge/aweme/",
                                "/aweme/v1/web/commerce/order/getUserAuth/",
                                "/aweme/v1/web/commerce/order/saveUserAuth/",
                                "/aweme/v1/web/commit/dislike/item/",
                                "/aweme/v1/web/commit/follow/request/approve/",
                                "/aweme/v1/web/commit/follow/user/",
                                "/aweme/v1/web/commit/item/digg/",
                                "/aweme/v1/web/commit/user/",
                                "/aweme/v1/web/creator/external/highlight/",
                                "/aweme/v1/web/danmaku/conf/get/",
                                "/aweme/v1/web/danmaku/conf/set/",
                                "/aweme/v1/web/danmaku/delete_v2/",
                                "/aweme/v1/web/danmaku/digg/",
                                "/aweme/v1/web/danmaku/get_v2/",
                                "/aweme/v1/web/danmaku/list/",
                                "/aweme/v1/web/danmaku/post_v2/",
                                "/aweme/v1/web/dislike/dimension/update/",
                                "/aweme/v1/web/ecom/order/confirm/",
                                "/aweme/v1/web/ecom/order/confirm/edit/",
                                "/aweme/v1/web/ecom/order/create/",
                                "/aweme/v1/web/ecom/order/detail/",
                                "/aweme/v1/web/ecom/order/pay/refresh/",
                                "/aweme/v1/web/ecom/order/pay/status/",
                                "/aweme/v1/web/ecom/pay/notice/",
                                "/aweme/v1/web/ecom/product/detail/saas/pc/",
                                "/aweme/v1/web/ecom/product/sku/list/",
                                "/aweme/v1/web/ecom/warcraft/api/coupon/commit_follow/",
                                "/aweme/v1/web/ecom/warcraft/api/coupon/couponlist/v2/",
                                "/aweme/v1/web/ecom/warcraft/api/coupon/manualapply/",
                                "/aweme/v1/web/emoji/list/",
                                "/aweme/v1/web/external/notification/",
                                "/aweme/v1/web/familiar/atlist/",
                                "/aweme/v1/web/familiar/list/",
                                "/aweme/v1/web/follow/default/",
                                "/aweme/v1/web/history/clear/",
                                "/aweme/v1/web/history/read/",
                                "/aweme/v1/web/history/write/",
                                "/aweme/v1/web/homepage/impression/",
                                "/aweme/v1/web/hot/search/list/",
                                "/aweme/v1/web/hot/search/video/list/",
                                "/aweme/v1/web/im/conversation/info/other/",
                                "/aweme/v1/web/im/recent/sticker/fetch/",
                                "/aweme/v1/web/im/recent/sticker/record/",
                                "/aweme/v1/web/im/resource/emoticon/search/",
                                "/aweme/v1/web/im/resource/list/aggregation/",
                                "/aweme/v1/web/im/resource/sticker/collect/",
                                "/aweme/v1/web/im/resources/emoticon/trending/",
                                "/aweme/v1/web/im/spotlight/relation/",
                                "/aweme/v1/web/im/strategy/config/",
                                "/aweme/v1/web/im/user/active/config/get",
                                "/aweme/v1/web/im/user/active/status/",
                                "/aweme/v1/web/im/user/active/update/",
                                "/aweme/v1/web/im/user/friend/recommend/",
                                "/aweme/v1/web/im/user/group/online/",
                                "/aweme/v1/web/im/user/info/",
                                "/aweme/v1/web/image/upload/token/",
                                "/aweme/v1/web/locate/post/",
                                "/aweme/v1/web/login/ad/free/",
                                "/aweme/v1/web/long/video/detail/",
                                "/aweme/v1/web/long/video/meta/",
                                "/aweme/v1/web/lvideo/clear/history/",
                                "/aweme/v1/web/lvideo/query/album/history/",
                                "/aweme/v1/web/lvideo/query/history/",
                                "/aweme/v1/web/lvideo/spring/list/",
                                "/aweme/v1/web/lvideo/submit/history/",
                                "/aweme/v1/web/lvideo/theater/banner/",
                                "/aweme/v1/web/mix/aweme/",
                                "/aweme/v1/web/mix/cancel/collect/multi/",
                                "/aweme/v1/web/mix/collect/",
                                "/aweme/v1/web/mix/detail/",
                                "/aweme/v1/web/mix/list/",
                                "/aweme/v1/web/mix/listcollection/",
                                "/aweme/v1/web/mix/recommend/",
                                "/aweme/v1/web/mix/watch/record/",
                                "/aweme/v1/web/mobile/ab/params/",
                                "/aweme/v1/web/multi/aweme/detail/",
                                "/aweme/v1/web/multicast/query/",
                                "/aweme/v1/web/multicast/record/",
                                "/aweme/v1/web/music/aweme/",
                                "/aweme/v1/web/music/collect/",
                                "/aweme/v1/web/music/detail/",
                                "/aweme/v1/web/music/listcollection/",
                                "/aweme/v1/web/oasis/review/",
                                "/aweme/v1/web/olympics/data/",
                                "/aweme/v1/web/page/data/",
                                "/aweme/v1/web/pendant/listByUser/",
                                "/aweme/v1/web/pendant/sendToUser/",
                                "/aweme/v1/web/pendant/updateStatus/",
                                "/aweme/v1/web/privacy/batch_build_image/",
                                "/aweme/v1/web/privacy/batch_convert_image/",
                                "/aweme/v1/web/pull/notify/",
                                "/aweme/v1/web/query/account/type/",
                                "/aweme/v1/web/query/ip/location/",
                                "/aweme/v1/web/query/user/",
                                "/aweme/v1/web/recommend/user/dislike/",
                                "/aweme/v1/web/related/recommend/",
                                "/aweme/v1/web/remove/follower/",
                                "/aweme/v1/web/report/submit/",
                                "/aweme/v1/web/report/upload/auth/",
                                "/aweme/v1/web/search/sug/",
                                "/aweme/v1/web/series/cancel/collect/multi/",
                                "/aweme/v1/web/series/collect/",
                                "/aweme/v1/web/series/collections/",
                                "/aweme/v1/web/show/episode/enter/",
                                "/aweme/v1/web/show/episode/more_replay/",
                                "/aweme/v1/web/show/episode/replay_list/",
                                "/aweme/v1/web/show/search/replay_list/",
                                "/aweme/v1/web/social/count/",
                                "/aweme/v1/web/summer/activity/receive/",
                                "/aweme/v1/web/test/settings/",
                                "/aweme/v1/web/topic/module/message/wall/publish/",
                                "/aweme/v1/web/user/block/",
                                "/aweme/v1/web/user/collect/count/",
                                "/aweme/v1/web/user/dashboard/",
                                "/aweme/v1/web/user/follower/list/",
                                "/aweme/v1/web/user/following/author/",
                                "/aweme/v1/web/user/following/category/count/",
                                "/aweme/v1/web/user/following/list/",
                                "/aweme/v1/web/user/profile/other/",
                                "/aweme/v1/web/user/profile/scene/",
                                "/aweme/v1/web/user/recommend/",
                                "/aweme/v1/web/user/set/settings/",
                                "/aweme/v1/web/user/settings/",
                                "/aweme/v1/web/wallpaper/item/",
                                "/aweme/v1/web/watched/anchors/",
                                "/aweme/v1/web/watchlater/list/",
                                "/aweme/v1/web/watchlater/remove/",
                                "/aweme/v1/web/watchlater/upsert/",
                                "/aweme/v1/web/web/binge/watch/",
                                "/aweme/v1/web/write/impression/",
                                "/aweme/v2/shop/promotion/pack/",
                                "/aweme/v2/shop/promotion/pack/detail/",
                                "/aweme/v2/web/aweme/stats/",
                                "/cloudpush/update_sender/",
                                "/notice/",
                                "/notice/count/",
                                "/notice/del/",
                                "/notice/detail/"
                            ]
                        },
                        "set_req_priority": 10000011
                    }
                }
            ]
        }
    ],
    "_tnc_request_url": "https://www-hj.douyin.com/aweme/v1/web/aweme/post/?device_platform=webapp&aid=6383&channel=channel_pc_web&sec_user_id=MS4wLjABAAAAhRrAznRjSkISnt8iGt4o30kj8fBqMM2be0Vn5w_1ufaHU-wwIWVXENymt3bHCqu5&max_cursor=0&locate_query=false&show_live_replay_strategy=1&need_time_list=1&time_list_query=0&whale_cut_token=&cut_version=1&count=18&publish_video_strategy_type=2&from_user_page=1&update_version_code=170400&pc_client_type=1&pc_libra_divert=Windows&support_h265=1&support_dash=1&cpu_core_num=16&version_code=290100&version_name=29.1.0&cookie_enabled=true&screen_width=2560&screen_height=1440&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=148.0.0.0&browser_online=true&engine_name=Blink&engine_version=148.0.0.0&os_name=Windows&os_version=10&device_memory=16&platform=PC&downlink=10&effective_type=4g&round_trip_time=100&webid=7637122968241767972&uifid=e8af8eec168e6006bb749042c72c8d2abad7941d853b8500624783ee98d61da60d6fb57a5ed945102bd8085161dc1373c3ac84bf00e3adf76860282313aa9df30e2dce8aa30ccf10d5241010a9edb9c4809696175adb986e3dc329fd463500ef6e88ac7bf61c2d437f0700d720f79b2f14c60a0fd40d3efe3459c229f6a251eee8bb1f95f2b9702d9863914fa25813355370411f6464a84d59c933907a432592",
    "bdmsInvokeList": [
        {
            "args": [
                "GET",
                `${url}`,
                true
            ]
        }
    ]
};
    Object.assign(xhr, e);
    xhr.send(null)
    return window.a_bogus;
}

console.log(get_a_bogus());





























youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
logToConsole(Console_Color.GREEN,youzi_ad,Console_Color.RESET)