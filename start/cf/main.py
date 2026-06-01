import subprocess
from functools import partial
subprocess.Popen =partial(subprocess.Popen,encoding="utf-8")
import requests,execjs,json, time,re

# with open("./run.js","r",encoding="utf-8") as f:
#     js = f.read()
#     js = execjs.compile(js)
#     res = js.call("get_info")

headers = {
    "Accept": "*/*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
    "Proxy-Connection": "keep-alive",
    "Referer": "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36"
}
url = "http://www.jxyy.gov.cn/1eeb27c_268ab095d.js"
response = requests.get(url, headers=headers, verify=False)

with open("./target_code.js","w",encoding="utf-8")as f:
    f.write(response.text.replace('var ',''))


headers = {
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
    "Accept-Language": "zh-CN,zh;q=0.9",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
    "Proxy-Connection": "keep-alive",
    "Referer": "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
    "Upgrade-Insecure-Requests": "1",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36"
}

ck = requests.get("http://127.0.0.1:3000/get_info").json()["data"]["value"]
cookie_dict = {}
for item in ck.split("; "):
    if "=" in item:
        key, value = item.split("=", 1)
        cookie_dict[key] = value
print("✅ 转换完成，Cookie 字典：")
print(cookie_dict)

# cookies = {
#     "CT_16eadf26c": "mPmld20PTw66g6HaKuLcQiduzYnzH0Rhg7SsKRPQlHLicUAK4Z0OsZnZrkRw2xFS",
#     "CT_1f7ba0eb8": "e356f5f681317d87af48196b203383020efb",
#     "CT_1g9aa1ec2": "00045dd-1035XkLg-a74a-4d39-86e0-82ad6cecdfa5",
#     "CT_1e6tzab00": "2dgBQ9zEIzCBRP9IbBljl1qOKLQtkQ5eAXQ9f6V0i77WltVLFYQSLDsjbV7NKDi48U+YoA5Dug94ulD2Ae4SQpTzMuN97MP3gVuciCy0Xy4=",
#     "CT_1rqu7ab01": "pjRIy+eIymxso5xCoc8mI+MB4auNiv3NTboPfYtq1VSR+5xm+e9g8xJ2kCVfydG+ZHGcjOo+ia9kHqO5DDTpCA=="
# }
url = "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml"
response = requests.get(url, headers=headers,verify=False,cookies=cookie_dict)

print(response.text)
print(response)