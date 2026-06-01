import subprocess
from functools import partial
subprocess.Popen =partial(subprocess.Popen,encoding="utf-8")
import requests,execjs,json, time,re

subprocess.Popen(["node", "run.js"])

data = {
    "cursor_score": "1.780208673930005E9",
    "num": 35,
    "refresh_type": 3,
    "note_index": 99,
    "unread_begin_note_id": "",
    "unread_end_note_id": "",
    "unread_note_count": 0,
    "category": "homefeed_recommend",
    "search_key": "",
    "need_num": 10,
    "image_formats": [
        "jpg",
        "webp",
        "avif"
    ],
    "need_filter_image": False
}
x_s = requests.post("http://127.0.0.1:3000/get_info", json={"e":"/api/sns/web/v1/homefeed","a":data}).json()["data"]["value"]
print("生成的 x-s:", x_s)



headers = {
    "accept": "application/json, text/plain, */*",
    "accept-language": "zh-CN,zh;q=0.9",
    "cache-control": "no-cache",
    "content-type": "application/json;charset=UTF-8",
    "origin": "https://www.xiaohongshu.com",
    "pragma": "no-cache",
    "priority": "u=1, i",
    "referer": "https://www.xiaohongshu.com/",
    "sec-ch-ua": "\"Google Chrome\";v=\"149\", \"Chromium\";v=\"149\", \"Not)A;Brand\";v=\"24\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Windows\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-site",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
    "x-b3-traceid": "dce2844fa1f46d71",
    # "x-rap-param": "ByQBBAAAAAEAAAAUAAACVG1Bva8AACg8MMMAAAAJAAAAAAAAAAAYmY1Z6F4eeYgjgeSvtdppGFuqpIAAAAQmb25GVDP2t4Gi05ag/aYaknOc7moWZ2GdnF16DgZJXuJOW9hpJO03mn6KOPQ5RTI4lxG+qfY9WzH2944DZTwJXUxPkHbjWUjxAEzHkon0MBhdTOPl/FqfUjnN9SPNgv75E68VdrCmZDfgeLRZB9JH4ZSS7Y25N+r66tjb38gfXH09QI8XKsK7tp84TpxPYc8zQF9nkv5lDmR6QUz22RVqPRDgoyi8iYIK3Ud5MCEnD7IyfhDe+3mG9+BtGNY41Nvp0LqxvrHPjg2klCHfxPNyFRPJe05bktttfKwvMvHo/nwGNHujdEJ99xCoeHXpz2mBajS8/evTnm+8R9G1q+TQuZXEdfuHLFYy4KoTk/PIdlH1HZALD9xREatgYU4xroszQX4FVEDpCpt6qZluq362wUYrjQTELkeojjoqXeAf7D+hZLh/rcysOOTPdCINdsCWM0poGvJ/m8E7TMmLA/X4IS3Ql8k2P11nEjAfUldOEAGFCf86I3/ivHdTp/XmpdSx5C//c0UYx807R1t6nd1TAis8Cvid71tdq+TxnA8NJT7d2ayeKCo79O5pbBALHXRGL9HarAqptE5PqqoLaIi9wur51YaqM6EjVb3iSwdRiFmYM+Bxju4yVF1+YLGR+NN3IpM0fH1E0kTd34t9P1AqxwJZ0yFibkePq3oLOcK4FSOFaEcK/1bZXVg69jlVO/peTTQCT2v7KIwN5arJWPMVfcQgm9Ss4ooHsGbRR4ZQikiUvuNVGIbfetC7gB4hHvnJmkcFqkP5Hqw6A2GEhyWLQAAAk0=",
    "x-s":x_s,
    "x-s-common": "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",
    "x-t": "1780208672464",
    "x-xray-traceid": "cf3e5a4f5d9ed439a4eb18c334baf938",
    "xy-direction": "67"
}

cookies = {
    "abRequestId": "d97d5ed4-883d-5573-84c1-9a809d6f4834",
    "ets": "1779201724682",
    "xsecappid": "xhs-pc-web",
    "a1": "19e40afd150rnlc0cjph8ovm985b6vueazp3p1iph50000183546",
    "webId": "75b5bc0ad4b5a514bff0598e7c61c7d5",
    "web_session": "030037ad3f22c96c4577f130742d4aed8420af",
    "gid": "yjd480idyj0qyjd480ifyuy328FI1S8SVUxYUUxlh6jY2q28DKh7dU888yYq24K8yjdKqDKW",
    "webBuild": "6.13.7",
    "loadts": "1780208630095",
    "websectiga": "7750c37de43b7be9de8ed9ff8ea0e576519e8cd2157322eb972ecb429a7735d4",
    "sec_poison_id": "d640c70c-2ebe-4204-9989-9c42dedbf25c",
    "acw_tc": "0a0b14e217802086324796131ecd966cd31a6b1b06de101be5fb3358ee9bde",
    "unread": "{%22ub%22:%2269f552c8000000003601d92b%22%2C%22ue%22:%2269fac9eb000000003502e823%22%2C%22uc%22:15}"
}
url = "https://edith.xiaohongshu.com/api/sns/web/v1/homefeed"
data = {
    "cursor_score": "",
    "num": 35,
    "refresh_type": 1,
    "note_index": 35,
    "unread_begin_note_id": "",
    "unread_end_note_id": "",
    "unread_note_count": 0,
    "category": "homefeed_recommend",
    "search_key": "",
    "need_num": 10,
    "image_formats": [
        "jpg",
        "webp",
        "avif"
    ],
    "need_filter_image": False
}
data = json.dumps(data, separators=(',', ':'))
response = requests.post(url, headers=headers, cookies=cookies, data=data)

print(response.text)
print(response)