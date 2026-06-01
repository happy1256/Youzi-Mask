import subprocess
from functools import partial
subprocess.Popen =partial(subprocess.Popen,encoding="utf-8")
import requests,execjs,json, time,re

# with open("./run.js","r",encoding="utf-8") as f:
#     js = f.read()
#     js = execjs.compile(js)
#     res = js.call("get_info")
