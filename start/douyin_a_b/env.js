/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index').window

// =========================补全动态参数=============================


my_sessionStorage = {
  length: 8
}

my_localStorage = {
  length: 97
}

my_history = {
  length: 1,
  scrollRestoration: "manual",
  state: {}
}

my_location = {
  href: "https://www.douyin.com/user/MS4wLjABAAAA_wzGMiXZYdHFRVg7m6z1GghXxRprVbEVewiKBk521igjJ9QprFhq-_NSYJ0w6XxK?from_tab_name=main&vid=7639368488007650596",
  protocol: "https:",
  host: "www.douyin.com",
  hostname: "www.douyin.com",
  port: "",
  pathname: "/user/MS4wLjABAAAA_wzGMiXZYdHFRVg7m6z1GghXxRprVbEVewiKBk521igjJ9QprFhq-_NSYJ0w6XxK",
  search: "?from_tab_name=main&vid=7639368488007650596",
  hash: "",
  origin: "https://www.douyin.com"
}

my_navigator = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
  appCodeName: "Mozilla",
  appName: "Netscape",
  appVersion: "5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
  platform: "Win32",
  product: "Gecko",
  vendor: "Google Inc.",
  vendorSub: "",
  language: "zh-CN",
  languages: [
  "zh-CN",
  "zh"
],
  cookieEnabled: true,
  onLine: true,
  hardwareConcurrency: 32,
  maxTouchPoints: 0,
  webdriver: false,
  deviceMemory: 16,
  doNotTrack: null,
  userAgentData: {
  "brands": [
    {
      "brand": "Chromium",
      "version": "148"
    },
    {
      "brand": "Google Chrome",
      "version": "148"
    },
    {
      "brand": "Not/A)Brand",
      "version": "99"
    }
  ],
  "mobile": false,
  "platform": "Windows"
},
  plugins: [
  {
    "name": "PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Chrome PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Chromium PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Microsoft Edge PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "WebKit built-in PDF",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  }
],
  mimeTypes: [
  {
    "type": "application/pdf",
    "suffixes": "pdf",
    "description": "Portable Document Format"
  },
  {
    "type": "text/pdf",
    "suffixes": "pdf",
    "description": "Portable Document Format"
  }
]
}

my_document = {
  title: "蔡老板家的长工的抖音 - 抖音",
  URL: "https://www.douyin.com/user/MS4wLjABAAAA_wzGMiXZYdHFRVg7m6z1GghXxRprVbEVewiKBk521igjJ9QprFhq-_NSYJ0w6XxK?from_tab_name=main&vid=7639368488007650596",
  referrer: "",
  characterSet: "UTF-8",
  contentType: "text/html",
  visibilityState: "visible",
  compatMode: "CSS1Compat",
  dir: "",
  domain: "www.douyin.com",
  readyState: "interactive",
  lastModified: "05/19/2026 16:51:49",
  cookie: "douyin.com; enter_pc_once=1; UIFID_TEMP=b684c79658e5909c916769b2e80c406ed39ea89d6c7cce823581f3f595501a34c63a5618717e4dd7d1ec67e8732852234adb4222a21f97d0032a9a67ac7304c491bd01c62807ee780a7bf41b7502b954d31db02873f4c5e987d762efb51f0014c388b5a5f2c89533cede29e5e41d7fe2; s_v_web_id=verify_mnuqr1cu_jD74YpKS_hOZq_4JxN_8O5A_3q1vM4ajckAb; hevc_supported=true; fpk1=U2FsdGVkX18zHoYImxclO+DGSLDALjTIY8AbQehdqs/ydjhtaE1OmbvY4cozCVafbxMR68r2wuq43l43ArlYUA==; fpk2=b87543ecbc0ba610d9f06f9f2c432a46; passport_csrf_token=4c9eb2c1785a66fda6b66ae32c30ce62; passport_csrf_token_default=4c9eb2c1785a66fda6b66ae32c30ce62; bd_ticket_guard_client_web_domain=2; UIFID=b684c79658e5909c916769b2e80c406ed39ea89d6c7cce823581f3f595501a34b98a778ca56ca91372c8e5a0b5a18adbcb1b388ee4e7489dc4a8df022f61a0707317d9215b200444f52ebd3ec06cac4ce3aa5c496b6b579d25da9b7ebc6ef80acf1454adddba7a6d48fde54663c8b86762865359199942032b79827957c89c858d0424b97e6a1b7302619209ce1bad54d6e7bf6ebc77e44819fffdf9c4260401f7f237d7947378c8eba621088a94bcd154621b2646f186ef67390eab259d09d7; _bd_ticket_crypt_doamin=2; __security_server_data_status=1; __live_version__=%221.1.5.1577%22; live_use_vvc=%22false%22; is_dash_user=1; SEARCH_UN_LOGIN_PV_CURR_DAY=%7B%22date%22%3A1778147953353%2C%22count%22%3A3%7D; passport_assist_user=CkG6_grHcRcSkZjgc8FDhHT9qjXFlWjtjhokTqBHElTSS3W92znqso_K-alnk_BaUSFM3TPvaQP3RDP6OlVHe_aUSRpKCjwAAAAAAAAAAAAAUGTxj01Fz0k6zzngPzGZwcJ3OhlfdPjuHRYlFJbX0xyyxzO3HFTlBrFrG35OD7298tkQ0OmQDhiJr9ZUIAEiAQOnBrAu; _bd_ticket_crypt_cookie=c27b7e8c4adb11195379a298c996eba9; login_time=1778148018479; live_private_user=0; PhoneResumeUidCacheV1=%7B%223068065953099427%22%3A%7B%22time%22%3A1778597818302%2C%22noClick%22%3A1%7D%7D; playRecommendGuideTagCount=3; totalRecommendGuideTagCount=3; LivePausePop=%22%257B%2522todayCount%2522%253A3%252C%2522closeNum%2522%253A0%252C%2522todayShowRoom%2522%253A%25227638958112955632427%252C7639026798910851886%2522%252C%2522lastTimer%2522%253A1778602981287%257D%22; volume_info=%7B%22isUserMute%22%3Afalse%2C%22isMute%22%3Afalse%2C%22volume%22%3A0.554%7D; download_guide=%222%2F20260513%2F0%22; stream_player_status_params=%22%7B%5C%22is_auto_play%5C%22%3A0%2C%5C%22is_full_screen%5C%22%3A0%2C%5C%22is_full_webscreen%5C%22%3A0%2C%5C%22is_mute%5C%22%3A0%2C%5C%22is_speed%5C%22%3A1%2C%5C%22is_visible%5C%22%3A0%7D%22; __security_mc_1_s_sdk_crypt_sdk=98dc028a-423d-9b56; __security_mc_1_s_sdk_cert_key=fac54e51-4fcd-b668; __security_mc_1_s_sdk_sign_data_key_web_protect=1dba3d00-4b3e-91f0; __ac_nonce=06a0c249400a2b975d523; __ac_signature=_02B4Z6wo00f01XwDAgAAAIDDzjLafgaNhnl8IwaAADUQa5; douyin.com; device_web_cpu_core=32; device_web_memory_size=16; architecture=amd64; is_support_rtm_web_ts=1; dy_swidth=2048; dy_sheight=1153; SelfTabRedDotControl=%5B%7B%22id%22%3A%227618387856557361203%22%2C%22u%22%3A35%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227615128372204570659%22%2C%22u%22%3A24%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227495921604266821670%22%2C%22u%22%3A45%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227503923363770566683%22%2C%22u%22%3A33%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227405920541217687591%22%2C%22u%22%3A53%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227557029072308537378%22%2C%22u%22%3A3%2C%22c%22%3A0%7D%2C%7B%22id%22%3A%227580205461530478626%22%2C%22u%22%3A3%2C%22c%22%3A0%7D%5D; FOLLOW_NUMBER_YELLOW_POINT_INFO=%22MS4wLjABAAAAyEbG6SaWJ8-kGg0_PqClUeysYsAV0Is_PPaBUNUCC5h0Ur9HJsmRGnPZTinjikd2%2F1779206400000%2F0%2F1779180693252%2F0%22; __druidClientInfo=JTdCJTIyY2xpZW50V2lkdGglMjIlM0E1ODUlMkMlMjJjbGllbnRIZWlnaHQlMjIlM0E5NTclMkMlMjJ3aWR0aCUyMiUzQTU4NSUyQyUyMmhlaWdodCUyMiUzQTk1NyUyQyUyMmRldmljZVBpeGVsUmF0aW8lMjIlM0ExLjI1JTJDJTIydXNlckFnZW50JTIyJTNBJTIyTW96aWxsYSUyRjUuMCUyMChXaW5kb3dzJTIwTlQlMjAxMC4wJTNCJTIwV2luNjQlM0IlMjB4NjQpJTIwQXBwbGVXZWJLaXQlMkY1MzcuMzYlMjAoS0hUTUwlMkMlMjBsaWtlJTIwR2Vja28pJTIwQ2hyb21lJTJGMTQ4LjAuMC4wJTIwU2FmYXJpJTJGNTM3LjM2JTIyJTdE; strategyABtestKey=%221779180697.934%22; biz_trace_id=3be465fb; sdk_source_info=7e276470716a68645a606960273f276364697660272927676c715a6d6069756077273f276364697660272927666d776a68605a607d71606b766c6a6b5a7666776c7571273f275e58272927666a6b766a69605a696c6061273f27636469766027292762696a6764695a7364776c6467696076273f275e582729277672715a646971273f2763646976602729277f6b5a666475273f2763646976602729276d6a6e5a6b6a716c273f2763646976602729276c6b6f5a7f6367273f27636469766027292771273f273d30363c3c33353d343c323234272927676c715a75776a716a666a69273f2763646976602778; bit_env=sCnTkKDo8yVtoqmDgGtsaiNjIX0Vxyu6EPBpC80wWNuCiytY1d3Q4J4lkOXip_gmq2Y7hWsmp311DCbn3sIHggdS9qrSJbvoMP_DcIc-fkRXsFp-wFL_8nkHLu0YTptyckCOUkejYQ_8l3ji2BRA1xegHpFty2tzpnrbam3L4RyaTPTeGq07M1QoPRUeNJSF2YNFW_SlN6RsGU8wtsknM3IIUmzLBmIB1IiFqB8zDb_6KSXOXyrMYcQOyjZ6Sm_Q8RE9ZKCK4Vn4hlwhhn-oZ7wRjoLN_02oLn7qeIXCG8k9CPTiOcTdLj-Md_x4DRjz3-O385BoUKhtylJWIGq0tf68MslRUxK41Rvlu1DsArsq8gNelO-i1wiPMecZHE6m850BiG5SJymkkyNfyuKlZNU3ZzbRn2KRFcH4mvPIILBnzHc6kFfEnyZRgZqCoGiAsc0InmdpK0pIFfbMSaRrkFim8D1cUOnV4ziLnij0a0QdSsFL18Oqpm6056QFXOw2; gulu_source_res=eyJwX2luIjoiYzI2YmJhYzE0ZTUwZDg3M2I0OGE2ZmEwMGJiODE4NzA5MzQ3N2ZhODY1MmFkYmNjODJkZDcyOWQxOTJhZjhlNCJ9; passport_auth_mix_state=mab81ikr6stctmhhhyynfb56qmmxzalq; IsDouyinActive=true; home_can_add_dy_2_desktop=%220%22; stream_recommend_feed_params=%22%7B%5C%22cookie_enabled%5C%22%3Atrue%2C%5C%22screen_width%5C%22%3A2048%2C%5C%22screen_height%5C%22%3A1153%2C%5C%22browser_online%5C%22%3Atrue%2C%5C%22cpu_core_num%5C%22%3A32%2C%5C%22device_memory%5C%22%3A16%2C%5C%22downlink%5C%22%3A10%2C%5C%22effective_type%5C%22%3A%5C%224g%5C%22%2C%5C%22round_trip_time%5C%22%3A50%7D%22; bd_ticket_guard_client_data=eyJiZC10aWNrZXQtZ3VhcmQtdmVyc2lvbiI6MiwiYmQtdGlja2V0LWd1YXJkLWl0ZXJhdGlvbi12ZXJzaW9uIjoxLCJiZC10aWNrZXQtZ3VhcmQtcmVlLXB1YmxpYy1rZXkiOiJCTXRrOTdlNkIzb1FWZ1Fxd2ZyV2VPUmdSR2EzOTFFeG1SZXJqOVJlRW5ySng5VmtDdE1KM1RFekJrWWVEY1oxblJwZ3pyTDVsbG8zcmZCcXZlSDVaQm89IiwiYmQtdGlja2V0LWd1YXJkLXdlYi12ZXJzaW9uIjoyfQ%3D%3D; bd_ticket_guard_client_data_v2=eyJyZWVfcHVibGljX2tleSI6IkJNdGs5N2U2QjNvUVZnUXF3ZnJXZU9SZ1JHYTM5MUV4bVJlcmo5UmVFbnJKeDlWa0N0TUozVEV6QmtZZURjWjFuUnBnenJMNWxsbzNyZkJxdmVINVpCbz0iLCJ0c19zaWduIjoidHMuMi4xZTRlYmJiNjhmNWVkYjA1MGI4NzA0ZDY3NzYzNjRkZDVlNGU5Y2ViZjBkYjhjMjU0MzFjZWI4YzFiOGFlMTEyYzRmYmU4N2QyMzE5Y2YwNTMxODYyNGNlZGExNDkxMWNhNDA2ZGVkYmViZWRkYjJlMzBmY2U4ZDRmYTAyNTc1ZCIsInJlcV9jb250ZW50Ijoic2VjX3RzIiwicmVxX3NpZ24iOiJGU21yWisxTDVzMnBERTAvOVVsZjR2ak9QaEdLd0VBWGptSGlZcFZISldVPSIsInNlY190cyI6IiNVRmliV1Z4SExPL0drM0JGaERseXVSV1lJUTRiNk1pY05TeUdaY2hFTjNKWG1hV205S0wyOXEycFh6ZkQifQ%3D%3D; publish_badge_show_info=%220%2C0%2C0%2C1779180707323%22"
}




//=========================配置固定数据=============================

my_screen = {
    width: 1536,
    height: 864,

    availWidth: 1536,
    availHeight: 824,

    colorDepth: 24,
    pixelDepth: 24,

    availLeft: 0,
    availTop: 0,

    isExtended: false,

    orientation: {
        angle: 0,
        type: "landscape-primary",

        onchange: null
    }
};

my_window = {
    name : "",
    devicePixelRatio: 1.25,

    innerWidth: 1519,
    innerHeight: 725,

    outerWidth: 1536,
    outerHeight: 824,

    screenX: 0,
    screenY: 0,

    pageXOffset: 0,
    pageYOffset: 0,

    scrollX: 0,
    scrollY: 0,

    visualViewport: {
        width: 1519,
        height: 725,
        scale: 1,

        offsetLeft: 0,
        offsetTop: 0,

        pageLeft: 0,
        pageTop: 0
    }
};

// ==========================原型环境=============================
require('../../src/env/1_index.js')

